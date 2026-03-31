# Quick Reference: Authentication Features V5-7

## Quick Start Guide

### Version 5: Social Login & Trusted Devices

```typescript
// Social Login
const { socialLogin } = useAuth();
await socialLogin('google'); // or 'facebook', 'apple'

// Trusted Devices
const { addTrustedDevice, removeTrustedDevice } = useAuth();
addTrustedDevice('My MacBook Pro');
removeTrustedDevice(deviceId);

// Security Notifications
const notifications = security.getLoginNotifications();
security.markNotificationRead(notificationId);
security.clearAllNotifications();

// Recovery Options
security.addRecoveryOption({
  type: 'email',
  value: 'backup@email.com',
  verified: false
});
```

### Version 6: Privacy & Activity Monitoring

```typescript
// Privacy Settings
security.updatePrivacySettings({
  profileVisibility: 'matches_only',
  showOnlineStatus: false,
  showLastSeen: false,
  allowMessages: 'matches_only',
  showLocation: true,
  showAge: true
});

// Activity Log
security.addActivityLog({
  action: 'profile_update',
  details: 'Updated profile photo',
  ipAddress: '192.168.1.1',
  location: 'New York, USA',
  suspicious: false
});

// Suspicious Activity Detection
const isSuspicious = security.detectSuspiciousActivity({
  action: 'login',
  details: 'Login attempt',
  ipAddress: '10.0.0.1',
  location: 'London, UK'
});

// Security Score
const { score, recommendations } = security.getSecurityScore();
console.log(`Security Score: ${score}/100`);
recommendations.forEach(rec => console.log(rec));
```

### Version 7: Passkeys & Advanced Security

```typescript
// Passkeys
const { addPasskey, removePasskey } = useAuth();
await addPasskey('My iPhone 15');
removePasskey(passkeyId);

// Security Keys
const { addSecurityKey, removeSecurityKey } = useAuth();
await addSecurityKey('YubiKey 5', 'yubikey');
removeSecurityKey(keyId);

// Backup Codes
const codes = security.generateBackupCodes();
const isValid = security.useBackupCode('ABC123XY');

// Audit Log
security.addAuditLog('passkey_added', 'New passkey was created');
const auditLog = security.getAuditLog();

// Data Export
const { exportData, deleteAccount } = useAuth();
exportData(); // Downloads JSON file
deleteAccount(); // Permanent deletion

// Manual Export
const dataJSON = security.exportUserData();
console.log(dataJSON);
```

## Feature Matrix

| Feature | Version | Component | Status |
|---------|---------|-----------|--------|
| Social Login (Google) | V5 | Login.tsx | ✅ |
| Social Login (Facebook) | V5 | Login.tsx | ✅ |
| Social Login (Apple) | V5 | Login.tsx | ✅ |
| Trusted Devices | V5 | SecuritySettingsEnhanced | ✅ |
| Security Notifications | V5 | SecuritySettingsEnhanced | ✅ |
| Recovery Options | V5 | SecuritySettingsEnhanced | ✅ |
| Device Fingerprinting | V5 | security.ts | ✅ |
| Privacy Controls | V6 | SecuritySettingsEnhanced | ✅ |
| Activity Log | V6 | SecuritySettingsEnhanced | ✅ |
| Suspicious Activity Detection | V6 | security.ts | ✅ |
| Security Score | V6 | SecuritySettingsEnhanced | ✅ |
| Passkeys (WebAuthn) | V7 | SecuritySettingsEnhanced | ✅ |
| Hardware Security Keys | V7 | SecuritySettingsEnhanced | ✅ |
| Backup Codes | V7 | SecuritySettingsEnhanced | ✅ |
| Audit Log | V7 | SecuritySettingsEnhanced | ✅ |
| Data Export (GDPR) | V7 | SecuritySettingsEnhanced | ✅ |
| Account Deletion | V7 | SecuritySettingsEnhanced | ✅ |

## API Reference

### Security Utility Functions

#### Version 5 Functions
```typescript
// Social Login
security.socialLogin(provider: 'google' | 'facebook' | 'apple', email: string)
  => { success: boolean; error?: string }

// Device Management
security.generateDeviceFingerprint() => string
security.getTrustedDevices() => TrustedDevice[]
security.addTrustedDevice(device: Omit<TrustedDevice, 'id' | 'addedDate' | 'lastUsed'>) => void
security.removeTrustedDevice(deviceId: string) => void
security.isDeviceTrusted(fingerprint: string) => boolean

// Notifications
security.getLoginNotifications() => LoginNotification[]
security.addLoginNotification(notification: Omit<LoginNotification, 'id' | 'timestamp' | 'read'>) => void
security.markNotificationRead(notificationId: string) => void
security.clearAllNotifications() => void

// Recovery
security.getRecoveryOptions() => RecoveryOption[]
security.addRecoveryOption(option: RecoveryOption) => void
security.removeRecoveryOption(type: string) => void
```

#### Version 6 Functions
```typescript
// Privacy
security.getPrivacySettings() => PrivacySettings
security.updatePrivacySettings(settings: Partial<PrivacySettings>) => void

// Activity
security.getActivityLog() => ActivityLog[]
security.addActivityLog(activity: Omit<ActivityLog, 'id' | 'timestamp'>) => void

// Suspicious Activity
security.getSuspiciousActivities() => SuspiciousActivity[]
security.detectSuspiciousActivity(activity: Omit<ActivityLog, 'id' | 'timestamp' | 'suspicious'>) => boolean
security.resolveSuspiciousActivity(activityId: string) => void

// Security Score
security.getSecurityScore() => { score: number; recommendations: string[] }
```

#### Version 7 Functions
```typescript
// Passkeys
security.getPasskeys() => Passkey[]
security.addPasskey(name: string) => Promise<{ success: boolean; error?: string }>
security.removePasskey(passkeyId: string) => void

// Security Keys
security.getSecurityKeys() => SecurityKey[]
security.addSecurityKey(name: string, type: 'yubikey' | 'fido2' | 'other') => Promise<{ success: boolean; error?: string }>
security.removeSecurityKey(keyId: string) => void

// Backup Codes
security.generateBackupCodes() => BackupCode[]
security.getBackupCodes() => BackupCode[]
security.useBackupCode(code: string) => boolean

// Audit
security.getAuditLog() => AuditLog[]
security.addAuditLog(action: string, details: string) => void

// Data Management
security.exportUserData() => string
security.deleteAccountData() => void
```

### React Context Methods

```typescript
// AuthContext V5 Methods
socialLogin(provider: 'google' | 'facebook' | 'apple') => Promise<{ success: boolean; error?: string }>
addTrustedDevice(name: string) => void
removeTrustedDevice(deviceId: string) => void

// AuthContext V7 Methods
addPasskey(name: string) => Promise<{ success: boolean; error?: string }>
removePasskey(passkeyId: string) => void
addSecurityKey(name: string, type: 'yubikey' | 'fido2' | 'other') => Promise<{ success: boolean; error?: string }>
removeSecurityKey(keyId: string) => void
exportData() => void
deleteAccount() => void
```

## TypeScript Interfaces

```typescript
// Version 5 Interfaces
interface TrustedDevice {
  id: string;
  name: string;
  deviceType: string;
  browser: string;
  addedDate: number;
  lastUsed: number;
  fingerprint: string;
}

interface LoginNotification {
  id: string;
  type: 'new_login' | 'suspicious_login' | 'password_change' | 'security_alert';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
  severity: 'info' | 'warning' | 'critical';
}

interface RecoveryOption {
  type: 'email' | 'phone' | 'security_question';
  value: string;
  verified: boolean;
}

// Version 6 Interfaces
interface ActivityLog {
  id: string;
  action: string;
  details: string;
  timestamp: number;
  ipAddress: string;
  location: string;
  suspicious: boolean;
}

interface PrivacySettings {
  profileVisibility: 'public' | 'private' | 'matches_only';
  showOnlineStatus: boolean;
  showLastSeen: boolean;
  allowMessages: 'everyone' | 'matches_only' | 'no_one';
  showLocation: boolean;
  showAge: boolean;
}

interface SuspiciousActivity {
  id: string;
  type: string;
  description: string;
  timestamp: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  resolved: boolean;
}

// Version 7 Interfaces
interface Passkey {
  id: string;
  name: string;
  createdAt: number;
  lastUsed: number;
  credentialId: string;
}

interface SecurityKey {
  id: string;
  name: string;
  type: 'yubikey' | 'fido2' | 'other';
  addedDate: number;
  lastUsed: number;
}

interface BackupCode {
  code: string;
  used: boolean;
  usedAt?: number;
}

interface AuditLog {
  id: string;
  action: string;
  details: string;
  timestamp: number;
  userAgent: string;
  ipAddress: string;
}
```

## Common Use Cases

### Use Case 1: User Signs In with Google
```typescript
// In Login component
const handleGoogleLogin = async () => {
  const result = await socialLogin('google');
  if (result.success) {
    toast.success('Welcome!');
    navigate('/discover');
  }
};
```

### Use Case 2: Add Current Device as Trusted
```typescript
// In SecuritySettings component
const handleAddThisDevice = () => {
  const deviceName = window.prompt('Enter a name for this device:');
  if (deviceName) {
    addTrustedDevice(deviceName);
    toast.success('This device is now trusted!');
  }
};
```

### Use Case 3: Update Privacy Settings
```typescript
// In Privacy Settings
const handleToggleOnlineStatus = (checked: boolean) => {
  security.updatePrivacySettings({
    showOnlineStatus: checked
  });
  toast.success('Online status updated');
};
```

### Use Case 4: Generate and Download Backup Codes
```typescript
// In Advanced Settings
const handleGenerateBackupCodes = () => {
  const codes = security.generateBackupCodes();
  
  // Download as text file
  const codesText = codes.map(c => c.code).join('\n');
  const blob = new Blob([codesText], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'backup-codes.txt';
  a.click();
  
  toast.success('Backup codes generated and downloaded!');
};
```

### Use Case 5: Monitor Suspicious Activity
```typescript
// Automatically detect suspicious activity on login
const handleLogin = async (email: string, password: string) => {
  const result = await login(email, password);
  
  if (result.success) {
    // Log the activity
    const { ipAddress, location } = security.getMockLocation();
    security.addActivityLog({
      action: 'login',
      details: 'User logged in',
      ipAddress,
      location,
      suspicious: false // Will be auto-detected
    });
    
    // Detection happens automatically in detectSuspiciousActivity
  }
};
```

## Testing Checklist

### Version 5 Testing
- [ ] Login with Google
- [ ] Login with Facebook
- [ ] Add trusted device
- [ ] Remove trusted device
- [ ] View security notifications
- [ ] Mark notification as read
- [ ] Clear all notifications
- [ ] Add recovery email
- [ ] Remove recovery option

### Version 6 Testing
- [ ] Change profile visibility
- [ ] Toggle online status
- [ ] Toggle last seen
- [ ] Change message permissions
- [ ] Toggle location display
- [ ] Toggle age display
- [ ] View activity log
- [ ] Check suspicious activity detection
- [ ] Resolve suspicious activity
- [ ] View security score
- [ ] Check recommendations

### Version 7 Testing
- [ ] Add passkey
- [ ] Remove passkey
- [ ] Add security key (YubiKey)
- [ ] Add security key (FIDO2)
- [ ] Remove security key
- [ ] Generate backup codes
- [ ] Copy backup codes
- [ ] Download backup codes
- [ ] View audit log
- [ ] Export user data
- [ ] Delete account

## Troubleshooting

### Common Issues

**Issue**: Social login not working
**Solution**: Check console logs for mock authentication messages

**Issue**: Trusted devices not appearing
**Solution**: Ensure device fingerprinting is successful (check browser compatibility)

**Issue**: Suspicious activity not detected
**Solution**: Verify activity log has entries and detection heuristics are met

**Issue**: Backup codes not generating
**Solution**: Check localStorage quota and browser permissions

**Issue**: Data export not downloading
**Solution**: Check browser download permissions and popup blockers

## Performance Considerations

- LocalStorage has a limit of ~5-10MB per origin
- Activity logs are limited to 100 entries
- Audit logs are limited to 200 entries
- Login history is limited to 20 entries
- Notifications are limited to 50 entries
- Consider implementing pagination for large datasets

## Security Notes

⚠️ **Important**: This implementation uses localStorage for demonstration purposes. In production:

1. **Use secure backend storage** for all security data
2. **Implement proper OAuth flows** for social login
3. **Use real WebAuthn API** for passkeys and security keys
4. **Implement server-side validation** for all security operations
5. **Use HTTPS** for all communications
6. **Encrypt sensitive data** at rest and in transit
7. **Implement rate limiting** on authentication endpoints
8. **Add CSRF protection** for state-changing operations
9. **Use secure session management** with HttpOnly cookies
10. **Implement proper audit logging** on the backend

## Resources

- [WebAuthn Guide](https://webauthn.guide/)
- [OAuth 2.0 Specification](https://oauth.net/2/)
- [GDPR Compliance Checklist](https://gdpr.eu/checklist/)
- [FIDO2 Project](https://fidoalliance.org/fido2/)
- [Security Best Practices](https://owasp.org/www-project-top-ten/)
