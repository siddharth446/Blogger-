import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

/**
 * Footer Component
 * Design: Elegant Professional - Dark footer with gold accents
 * Features: Links, social media, contact info, newsletter signup
 */

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      {/* Newsletter Section */}
      <div className="bg-accent text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display text-3xl mb-4">Stay Updated</h3>
            <p className="font-serif mb-6 text-white/90">
              Get latest tips on personal finance and online earning delivered to your inbox
            </p>
            <form className="flex gap-2 flex-col sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-serif font-semibold"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h4 className="font-display text-xl mb-4 text-accent">About</h4>
            <p className="font-serif text-sm text-primary-foreground/80 leading-relaxed">
              PaisaKamaoGuide is your trusted resource for personal finance, investment strategies, and online earning methods tailored for Indian audience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2 font-serif text-sm">
              <li><a href="/" className="hover:text-accent transition-colors">Home</a></li>
              <li><a href="/blog" className="hover:text-accent transition-colors">Blog</a></li>
              <li><a href="/about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="/contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display text-xl mb-4 text-accent">Categories</h4>
            <ul className="space-y-2 font-serif text-sm">
              <li><a href="/blog/mutual-funds" className="hover:text-accent transition-colors">Mutual Funds</a></li>
              <li><a href="/blog/online-earning" className="hover:text-accent transition-colors">Online Earning</a></li>
              <li><a href="/blog/personal-finance" className="hover:text-accent transition-colors">Personal Finance</a></li>
              <li><a href="/blog/investment" className="hover:text-accent transition-colors">Investment Tips</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-xl mb-4 text-accent">Contact</h4>
            <div className="space-y-3 font-serif text-sm">
              <div className="flex items-start gap-2">
                <Mail size={16} className="mt-1 flex-shrink-0 text-accent" />
                <span className="text-primary-foreground/80">info@paisakamaoguide.com</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone size={16} className="mt-1 flex-shrink-0 text-accent" />
                <span className="text-primary-foreground/80">+91 XXXX-XXXX-XX</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-accent" />
                <span className="text-primary-foreground/80">India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-primary-foreground/20 pt-8 mb-8">
          <div className="flex justify-center gap-6">
            <a href="#" className="text-accent hover:text-white transition-colors" title="Facebook">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-accent hover:text-white transition-colors" title="Twitter">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-accent hover:text-white transition-colors" title="Instagram">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-accent hover:text-white transition-colors" title="LinkedIn">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-serif text-sm text-primary-foreground/70">
          <p>&copy; 2026 PaisaKamaoGuide. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="/disclaimer" className="hover:text-accent transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
