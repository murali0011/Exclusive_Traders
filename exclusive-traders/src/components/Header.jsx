import { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

const Header = ({ navigateToPage, navigateToSection, currentPage, searchTerm, onSearchChange }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'about', 'industries', 'quote-request', 'cta'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (section) => {
    return activeSection === section ? 'text-secondary text-shadow-neon' : 'text-light';
  };

  const handleNavigation = (e, page) => {
    e.preventDefault();
    navigateToPage(page);
    setIsMobileMenuOpen(false);
  };

  const handleSectionNavigation = (e, section) => {
    e.preventDefault();
    navigateToSection(section);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-primary/90 text-light py-4 sticky top-0 z-50 shadow-neon backdrop-blur-sm w-full">
      <div className="w-full flex justify-between items-center">
        <div className="logo flex items-center gap-4 pl-4">
          <img
            src={logo}
            alt="Exclusive Traders Logo"
            className="h-12 w-auto object-contain filter drop-shadow-neon"
          />
          <span className="logo-text text-3xl font-bold">
            Exclusive <span className="text-secondary text-shadow-neon">Traders</span>
          </span>
        </div>
        
        {/* Search Bar - Only show on products page */}
        {currentPage === 'products' && (
          <div className="hidden md:flex relative mx-4 flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-white/10 border border-gray/20 rounded-full py-2 px-4 pl-10 text-light placeholder-gray focus:outline-none focus:border-accent transition-colors"
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray"></i>
          </div>
        )}

        <button
          className="md:hidden text-light focus:outline-none pr-4"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
        
        <nav className="hidden md:block pr-4">
          <ul className="flex gap-8 list-none">
            <li>
              <a
                href="#"
                onClick={(e) => handleSectionNavigation(e, 'hero')}
                className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon ${isActive('hero')}`}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={(e) => handleSectionNavigation(e, 'services')}
                className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon ${isActive('services')}`}
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={(e) => handleSectionNavigation(e, 'industries')}
                className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon ${isActive('industries')}`}
              >
                Industries
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={(e) => handleSectionNavigation(e, 'about')}
                className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon ${isActive('about')}`}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={(e) => handleSectionNavigation(e, 'quote-request')}
                className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon ${isActive('quote-request')}`}
              >
                Get Quote
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={(e) => handleNavigation(e, 'signin')}
                className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon text-light`}
              >
                Sign In
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={(e) => handleNavigation(e, 'signup')}
                className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon text-light`}
              >
                Sign Up
              </a>
            </li>
          </ul>
        </nav>
      </div>
      
      {/* Mobile Search Bar - Only show on products page */}
      {currentPage === 'products' && (
        <div className="md:hidden px-4 mt-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-white/10 border border-gray/20 rounded-full py-2 px-4 pl-10 text-light placeholder-gray focus:outline-none focus:border-accent transition-colors"
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray"></i>
          </div>
        </div>
      )}
      
      <nav
        className={`mobile-menu md:hidden bg-primary/95 backdrop-blur-sm overflow-hidden transition-all duration-300 ease-in-out w-full ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col items-center gap-4 py-4 px-0">
          <li>
            <a
              href="#"
              onClick={(e) => handleSectionNavigation(e, 'hero')}
              className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon ${isActive('hero')}`}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => handleSectionNavigation(e, 'services')}
              className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon ${isActive('services')}`}
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => handleSectionNavigation(e, 'industries')}
              className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon ${isActive('industries')}`}
            >
              Industries
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => handleSectionNavigation(e, 'about')}
              className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon ${isActive('about')}`}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => handleSectionNavigation(e, 'quote-request')}
              className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon ${isActive('quote-request')}`}
            >
              Get Quote
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => handleNavigation(e, 'signin')}
              className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon text-light`}
            >
              Sign In
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => handleNavigation(e, 'signup')}
              className={`no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon text-light`}
            >
              Sign Up
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;