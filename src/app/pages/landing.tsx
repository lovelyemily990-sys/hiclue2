import { Link } from "react-router";
import { Heart, MessageCircle, Sparkles, Shield } from "lucide-react";
import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 text-white">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <Heart className="w-16 h-16 fill-white" />
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Find Your Perfect Match
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-pink-100 max-w-2xl mx-auto">
              Connect with like-minded people. Share your story. Start meaningful relationships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/sign-up">
                <Button size="lg" className="bg-white text-pink-600 hover:bg-pink-50 text-lg px-8 py-6">
                  Get Started
                </Button>
              </Link>
              <Link to="/sign-in">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Matching</h3>
              <p className="text-gray-600">
                Our AI-powered algorithm finds your perfect match based on interests and personality
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-Time Chat</h3>
              <p className="text-gray-600">
                Connect instantly with your matches through our seamless messaging platform
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-rose-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Genuine Connections</h3>
              <p className="text-gray-600">
                Build meaningful relationships with verified profiles and authentic people
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
              <p className="text-gray-600">
                Your privacy matters. We use advanced security to protect your data
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Grid Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Start Your Journey Today
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-square">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1514846528774-8de9d4a07023?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNvdXBsZSUyMGRhdGluZyUyMGhhcHB5fGVufDF8fHx8MTc3NDQ1Njg4OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Happy couple"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-square">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760574735049-4ecb7b90f724?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcGVvcGxlJTIwc21pbGluZyUyMGZyaWVuZHN8ZW58MXx8fHwxNzc0NDYwNDAyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Friends together"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-square">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1771813730690-eabc05617465?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFydCUyMGNvbm5lY3Rpb24lMjBsb3ZlJTIwc3ltYm9sfGVufDF8fHx8MTc3NDQ2MDQwMnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Love connection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Find Love?
          </h2>
          <p className="text-xl mb-8 text-pink-100">
            Join thousands of people who have found their perfect match
          </p>
          <Link to="/sign-up">
            <Button size="lg" className="bg-white text-pink-600 hover:bg-pink-50 text-lg px-8 py-6">
              Create Your Free Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 fill-pink-500 text-pink-500" />
          </div>
          <p className="text-gray-400">
            © 2026 LoveConnect. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
