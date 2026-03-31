import { Outlet, Link, useLocation } from "react-router";
import { Heart, MessageCircle, User, Compass } from "lucide-react";

export function Layout() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/" || location.pathname === "/sign-in" || location.pathname === "/sign-up";

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <Outlet />
      
      {!isAuthPage && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
          <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-around">
            <Link
              to="/discover"
              className={`flex flex-col items-center gap-1 ${
                location.pathname === "/discover" ? "text-pink-500" : "text-gray-600"
              }`}
            >
              <Compass className="w-6 h-6" />
              <span className="text-xs">Discover</span>
            </Link>
            <Link
              to="/matches"
              className={`flex flex-col items-center gap-1 ${
                location.pathname === "/matches" ? "text-pink-500" : "text-gray-600"
              }`}
            >
              <Heart className="w-6 h-6" />
              <span className="text-xs">Matches</span>
            </Link>
            <Link
              to="/chat"
              className={`flex flex-col items-center gap-1 ${
                location.pathname.startsWith("/chat") ? "text-pink-500" : "text-gray-600"
              }`}
            >
              <MessageCircle className="w-6 h-6" />
              <span className="text-xs">Chat</span>
            </Link>
            <Link
              to="/profile/current"
              className={`flex flex-col items-center gap-1 ${
                location.pathname.startsWith("/profile") ? "text-pink-500" : "text-gray-600"
              }`}
            >
              <User className="w-6 h-6" />
              <span className="text-xs">Profile</span>
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
