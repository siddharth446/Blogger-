import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Header Component
 * Design: Elegant Professional - Dark navy header with gold accents
 * Features: Responsive navigation, dropdown menus, newsletter signup
 */

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center font-display font-bold text-lg">
              ₹
            </div>
            <span className="font-display font-bold text-xl hidden sm:inline">
              PaisaKamao<span className="text-accent">Guide</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/" className="hover:text-accent transition-colors font-serif">
              Home
            </a>
            
            {/* Blog Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-accent transition-colors font-serif">
                Blog <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white text-foreground rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <a href="/blog" className="block px-4 py-3 hover:bg-secondary-bg border-b">
                  All Articles
                </a>
                <a href="/blog" className="block px-4 py-3 hover:bg-secondary-bg border-b">
                  Mutual Funds
                </a>
                <a href="/blog" className="block px-4 py-3 hover:bg-secondary-bg border-b">
                  Online Earning
                </a>
                <a href="/blog" className="block px-4 py-3 hover:bg-secondary-bg">
                  Personal Finance
                </a>
              </div>
            </div>

            <a href="/about" className="hover:text-accent transition-colors font-serif">
              About
            </a>
            <a href="/contact" className="hover:text-accent transition-colors font-serif">
              Contact
            </a>
          </nav>

          {/* Newsletter Signup (Desktop) */}
          <div className="hidden lg:flex items-center gap-2">
            <Button 
              variant="outline" 
              className="border-accent text-accent hover:bg-accent hover:text-white"
            >
              Subscribe
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-primary-foreground/10 rounded-lg transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-primary-foreground/20 space-y-3">
            <a href="/" className="block py-2 hover:text-accent transition-colors font-serif">
              Home
            </a>
            
            <div>
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1 py-2 hover:text-accent transition-colors font-serif w-full"
              >
                Blog <ChevronDown size={16} className={isDropdownOpen ? 'rotate-180' : ''} />
              </button>
              {isDropdownOpen && (
                <div className="pl-4 space-y-2 mt-2">
                  <a href="/blog" className="block py-2 hover:text-accent transition-colors text-sm">
                    All Articles
                  </a>
                  <a href="/blog" className="block py-2 hover:text-accent transition-colors text-sm">
                    Mutual Funds
                  </a>
                  <a href="/blog" className="block py-2 hover:text-accent transition-colors text-sm">
                    Online Earning
                  </a>
                  <a href="/blog" className="block py-2 hover:text-accent transition-colors text-sm">
                    Personal Finance
                  </a>
                </div>
              )}
            </div>

            <a href="/about" className="block py-2 hover:text-accent transition-colors font-serif">
              About
            </a>
            <a href="/contact" className="block py-2 hover:text-accent transition-colors font-serif">
              Contact
            </a>
            <Button 
              variant="outline" 
              className="w-full border-accent text-accent hover:bg-accent hover:text-white mt-4"
            >
              Subscribe
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
