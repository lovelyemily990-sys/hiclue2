import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { supabase, supabaseAdmin, verifyAccessToken } from "./supabase-client.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Middleware to verify access token
const authMiddleware = async (c: any, next: any) => {
  const authHeader = c.req.header('Authorization');
  const token = authHeader?.replace('Bearer ', '');

  if (!token) {
    return c.json({ error: 'No access token provided' }, 401);
  }

  const { user, error } = await verifyAccessToken(token);

  if (error || !user) {
    return c.json({ error: 'Invalid or expired access token' }, 401);
  }

  c.set('user', user);
  await next();
};

// Health check endpoint
app.get("/make-server-8646b2fc/health", (c) => {
  return c.json({ status: "ok" });
});

// ============================================
// AUTHENTICATION ENDPOINTS
// ============================================

// Sign up
app.post("/make-server-8646b2fc/auth/signup", async (c) => {
  try {
    const { email, password, fullname } = await c.req.json();

    // Create user with Supabase Auth
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        fullname,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullname)}&background=random`,
        bio: '',
        age: 0,
        location: '',
        interests: [],
        photos: []
      }
    });

    if (error) {
      return c.json({ success: false, error: error.message }, 400);
    }

    // Store user profile in KV
    const profileData = {
      id: data.user.id,
      email: data.user.email,
      fullname,
      avatar: data.user.user_metadata.avatar,
      bio: '',
      age: 0,
      location: '',
      interests: [],
      photos: [],
      createdAt: new Date().toISOString()
    };

    await kv.set(`user:${data.user.id}:profile`, profileData);

    // Initialize security data
    const securityData = {
      twoFactorEnabled: false,
      twoFactorSecret: null,
      trustedDevices: [],
      securityKeys: [],
      passkeys: [],
      loginHistory: [],
      securityScore: 50
    };

    await kv.set(`user:${data.user.id}:security`, securityData);

    return c.json({ success: true, user: profileData });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Sign in
app.post("/make-server-8646b2fc/auth/signin", async (c) => {
  try {
    const { email, password } = await c.req.json();

    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      return c.json({ success: false, error: error.message }, 401);
    }

    // Get user profile from KV
    const profileData = await kv.get(`user:${data.user.id}:profile`);

    return c.json({
      success: true,
      session: data.session,
      user: profileData
    });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get current session
app.get("/make-server-8646b2fc/auth/session", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const profileData = await kv.get(`user:${user.id}:profile`);

    return c.json({ success: true, user: profileData });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Sign out
app.post("/make-server-8646b2fc/auth/signout", authMiddleware, async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const token = authHeader?.replace('Bearer ', '');

    await supabaseAdmin.auth.admin.signOut(token);

    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ============================================
// SECURITY ENDPOINTS
// ============================================

// Get security data
app.get("/make-server-8646b2fc/security/data", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const securityData = await kv.get(`user:${user.id}:security`) || {};

    return c.json({ success: true, data: securityData });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Update security settings
app.post("/make-server-8646b2fc/security/update", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const updates = await c.req.json();

    const currentData = await kv.get(`user:${user.id}:security`) || {};
    const updatedData = { ...currentData, ...updates };

    await kv.set(`user:${user.id}:security`, updatedData);

    return c.json({ success: true, data: updatedData });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ============================================
// OAUTH V10 ENDPOINTS - Advanced Social Integration
// ============================================

// Get connected accounts
app.get("/make-server-8646b2fc/oauth/v10/connected-accounts", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const oauthData = await kv.get(`user:${user.id}:oauth:v10`) || { accounts: [], syncSettings: {} };

    return c.json({ success: true, ...oauthData });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Connect account (for non-Supabase providers)
app.post("/make-server-8646b2fc/oauth/v10/connect/:provider", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const provider = c.req.param('provider');

    // Generate OAuth URL for provider
    const authUrl = `https://oauth.${provider}.com/authorize?client_id=YOUR_CLIENT_ID&redirect_uri=${encodeURIComponent('https://your-app.com/oauth/callback')}&scope=profile email`;

    return c.json({ success: true, authUrl });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Disconnect account
app.post("/make-server-8646b2fc/oauth/v10/disconnect/:provider", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const provider = c.req.param('provider');

    const oauthData = await kv.get(`user:${user.id}:oauth:v10`) || { accounts: [], syncSettings: {} };
    oauthData.accounts = oauthData.accounts.filter((acc: any) => acc.provider !== provider);

    await kv.set(`user:${user.id}:oauth:v10`, oauthData);

    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Sync profile data from provider
app.post("/make-server-8646b2fc/oauth/v10/sync/:provider", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const provider = c.req.param('provider');
    const { settings } = await c.req.json();

    // Mock: In production, fetch actual data from provider API
    const oauthData = await kv.get(`user:${user.id}:oauth:v10`) || { accounts: [], syncSettings: {} };
    const account = oauthData.accounts.find((acc: any) => acc.provider === provider);

    if (account) {
      account.lastSync = new Date().toISOString();
      account.dataImported = true;
      await kv.set(`user:${user.id}:oauth:v10`, oauthData);
    }

    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Import all data from provider
app.post("/make-server-8646b2fc/oauth/v10/import-all/:provider", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const provider = c.req.param('provider');

    // Mock: Import all available data
    const imported = {
      profilePicture: true,
      bio: true,
      location: true,
      interests: true
    };

    return c.json({ success: true, imported });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ============================================
// OAUTH V11 ENDPOINTS - Enterprise Security
// ============================================

// Get OAuth V11 data (tokens, SSO, MFA, permissions)
app.get("/make-server-8646b2fc/oauth/v11/data", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const v11Data = await kv.get(`user:${user.id}:oauth:v11`) || {
      tokens: [],
      ssoConfig: null,
      mfaMethods: [],
      permissionScopes: []
    };

    // Add some default permission scopes if none exist
    if (v11Data.permissionScopes.length === 0) {
      v11Data.permissionScopes = [
        {
          id: 'profile.read',
          name: 'Read Profile',
          description: 'Access to read your basic profile information',
          granted: true,
          required: true
        },
        {
          id: 'profile.write',
          name: 'Write Profile',
          description: 'Permission to update your profile information',
          granted: true,
          required: true
        },
        {
          id: 'matches.read',
          name: 'Read Matches',
          description: 'Access to view your matches and connections',
          granted: true,
          required: false
        },
        {
          id: 'messages.read',
          name: 'Read Messages',
          description: 'Access to read your messages',
          granted: true,
          required: false
        },
        {
          id: 'messages.write',
          name: 'Send Messages',
          description: 'Permission to send messages to matches',
          granted: true,
          required: false
        },
        {
          id: 'location.access',
          name: 'Location Access',
          description: 'Access to your location for nearby matches',
          granted: false,
          required: false
        }
      ];
    }

    return c.json({ success: true, ...v11Data });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Refresh OAuth token
app.post("/make-server-8646b2fc/oauth/v11/refresh-token/:provider", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const provider = c.req.param('provider');

    const v11Data = await kv.get(`user:${user.id}:oauth:v11`) || { tokens: [] };
    const tokenIndex = v11Data.tokens.findIndex((t: any) => t.provider === provider);

    if (tokenIndex >= 0) {
      // Mock: Refresh the token
      v11Data.tokens[tokenIndex].expiresAt = new Date(Date.now() + 3600000).toISOString();
      v11Data.tokens[tokenIndex].status = 'active';

      await kv.set(`user:${user.id}:oauth:v11`, v11Data);
    }

    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Revoke OAuth token
app.post("/make-server-8646b2fc/oauth/v11/revoke-token/:provider", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const provider = c.req.param('provider');

    const v11Data = await kv.get(`user:${user.id}:oauth:v11`) || { tokens: [] };
    const tokenIndex = v11Data.tokens.findIndex((t: any) => t.provider === provider);

    if (tokenIndex >= 0) {
      v11Data.tokens[tokenIndex].status = 'revoked';
      await kv.set(`user:${user.id}:oauth:v11`, v11Data);
    }

    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Enable SSO
app.post("/make-server-8646b2fc/oauth/v11/sso/enable", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const { provider, domain } = await c.req.json();

    const v11Data = await kv.get(`user:${user.id}:oauth:v11`) || {};
    v11Data.ssoConfig = {
      enabled: true,
      provider,
      domain,
      entityId: `https://${domain}/saml`,
      ssoUrl: `https://idp.${domain}/sso`
    };

    await kv.set(`user:${user.id}:oauth:v11`, v11Data);

    return c.json({ success: true, config: v11Data.ssoConfig });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Configure SAML
app.post("/make-server-8646b2fc/oauth/v11/sso/saml/configure", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const config = await c.req.json();

    const v11Data = await kv.get(`user:${user.id}:oauth:v11`) || {};
    v11Data.ssoConfig = { ...v11Data.ssoConfig, ...config };

    await kv.set(`user:${user.id}:oauth:v11`, v11Data);

    return c.json({ success: true, config: v11Data.ssoConfig });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Add MFA method
app.post("/make-server-8646b2fc/oauth/v11/mfa/add", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const { type, provider } = await c.req.json();

    const v11Data = await kv.get(`user:${user.id}:oauth:v11`) || { mfaMethods: [] };

    const newMethod = {
      id: `${type}-${Date.now()}`,
      type,
      provider,
      enabled: true,
      isPrimary: v11Data.mfaMethods.length === 0,
      lastUsed: null
    };

    v11Data.mfaMethods.push(newMethod);
    await kv.set(`user:${user.id}:oauth:v11`, v11Data);

    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Toggle MFA method
app.post("/make-server-8646b2fc/oauth/v11/mfa/toggle/:methodId", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const methodId = c.req.param('methodId');
    const { enabled } = await c.req.json();

    const v11Data = await kv.get(`user:${user.id}:oauth:v11`) || { mfaMethods: [] };
    const method = v11Data.mfaMethods.find((m: any) => m.id === methodId);

    if (method) {
      method.enabled = enabled;
      await kv.set(`user:${user.id}:oauth:v11`, v11Data);
    }

    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Update permission scope
app.post("/make-server-8646b2fc/oauth/v11/permissions/update/:scopeId", authMiddleware, async (c) => {
  try {
    const user = c.get('user');
    const scopeId = c.req.param('scopeId');
    const { granted } = await c.req.json();

    const v11Data = await kv.get(`user:${user.id}:oauth:v11`) || { permissionScopes: [] };
    const scope = v11Data.permissionScopes.find((s: any) => s.id === scopeId);

    if (scope && !scope.required) {
      scope.granted = granted;
      await kv.set(`user:${user.id}:oauth:v11`, v11Data);
    }

    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

Deno.serve(app.fetch);