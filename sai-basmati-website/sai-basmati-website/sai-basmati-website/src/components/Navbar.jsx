import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import logoUrl from '../assets/logo.png';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location]);

  const closeMenu = () => setOpen(false);

  // Function to handle navigation to sections
  const handleSectionNavigation = (sectionId, isFooter = false) => {
    closeMenu();

    if (location.pathname === '/') {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const scrollTo = isFooter
            ? document.body.scrollHeight
            : element.offsetTop - 80; // Adjust for header height

          window.scrollTo({ top: scrollTo, behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Navigate to home with hash
      window.location.href = `/#${sectionId}`;
    }
  };

  return (
    <nav className=" tw-sticky tw-top-0 tw-z-50 tw-py-3 tw-backdrop-blur-md tw-bg-black/20 tw-shadow-lg">
      {/* Full-width flex container */}
      <div className="tw-flex tw-justify-between tw-items-center tw-w-full tw-px-4 lg:tw-px-6">
        {/* Logo */}
        <NavLink to="/" className="tw-flex tw-items-center tw-gap-2 tw-no-underline" onClick={closeMenu}>
          <img src={logoUrl} alt="Sai Import Exports & Agro" width="36" height="36" />
          <span className="tw-font-bold tw-text-yellow-400 tw-text-lg">SIEA</span>
        </NavLink>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label="Toggle menu"
          className="tw-text-yellow-400 hover:tw-text-yellow-300 tw-transition tw-duration-150 lg:tw-hidden tw-p-2 focus:tw-outline-none"
          onClick={() => setOpen((o) => !o)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>

        {/* Desktop & Mobile Menu */}
        <div
          className={`${
            open ? 'tw-flex' : 'tw-hidden'
          } tw-flex-col lg:tw-flex lg:tw-flex-row tw-w-full lg:tw-w-auto 
             tw-bg-black/50 tw-backdrop-blur-md tw-rounded-xl
             tw-pt-4 lg:tw-pt-0 tw-gap-6 lg:tw-gap-8 
             tw-items-start lg:tw-items-center 
             tw-absolute lg:tw-relative tw-left-0 tw-right-0 tw-top-16 lg:tw-top-auto 
             tw-z-40 tw-px-6 lg:tw-px-0 tw-shadow-lg lg:tw-shadow-none`}
        >
          <ul className="tw-flex tw-flex-col lg:tw-flex-row tw-gap-6 tw-w-full lg:tw-w-auto">
            <li>
              <NavLink
                end
                to="/"
                className={({ isActive }) =>
                  `tw-block tw-py-1 tw-text-yellow-400 hover:tw-text-yellow-300 hover:tw-underline tw-transition tw-duration-150 ${
                    isActive ? 'tw-text-white tw-font-medium' : ''
                  }`
                }
                onClick={closeMenu}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className="tw-block tw-py-1 tw-text-yellow-400 hover:tw-text-yellow-300 hover:tw-underline tw-transition tw-duration-150"
                onClick={closeMenu}
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/products"
                className="tw-block tw-py-1 tw-text-yellow-400 hover:tw-text-yellow-300 hover:tw-underline tw-transition tw-duration-150"
                onClick={closeMenu}
              >
                Products
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/market-rates"
                className="tw-block tw-py-1 tw-text-yellow-400 hover:tw-text-yellow-300 hover:tw-underline tw-transition tw-duration-150"
                onClick={closeMenu}
              >
                Market Rates
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/how-it-works"
                className="tw-block tw-py-1 tw-text-yellow-400 hover:tw-text-yellow-300 hover:tw-underline tw-transition tw-duration-150"
                onClick={closeMenu}
              >
                How It Works
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/services"
                className="tw-block tw-py-1 tw-text-yellow-400 hover:tw-text-yellow-300 hover:tw-underline tw-transition tw-duration-150"
                onClick={closeMenu}
              >
                Services
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/join-us"
                className="tw-block tw-py-1 tw-text-yellow-400 hover:tw-text-yellow-300 hover:tw-underline tw-transition tw-duration-150"
                onClick={closeMenu}
              >
                Join Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/blog"
                className="tw-block tw-py-1 tw-text-yellow-400 hover:tw-text-yellow-300 hover:tw-underline tw-transition tw-duration-150"
                onClick={closeMenu}
              >
                Blog
              </NavLink>
            </li>
            <li>
              <button
                onClick={() => handleSectionNavigation('footer', true)}
                className="tw-bg-transparent tw-border-0 tw-p-0 tw-cursor-pointer tw-text-yellow-400 hover:tw-text-yellow-300 hover:tw-underline tw-transition tw-duration-150 tw-text-left tw-py-1"
              >
                Contact
              </button>
            </li>
            <li>
              <NavLink
                to="/login"
                className="tw-block tw-w-full lg:tw-w-auto tw-bg-yellow-400 tw-text-black tw-px-6 tw-py-2 tw-rounded tw-font-medium hover:tw-bg-yellow-300 hover:tw-shadow-md hover:tw-underline tw-transition tw-duration-150"
                onClick={closeMenu}
              >
                Login
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Register"
                className="tw-block tw-w-full lg:tw-w-auto tw-bg-yellow-400 tw-text-black tw-px-6 tw-py-2 tw-rounded tw-font-medium hover:tw-bg-yellow-300 hover:tw-shadow-md hover:tw-underline tw-transition tw-duration-150"
                onClick={closeMenu}
              >
                Register
              </NavLink>
            </li>
          </ul>
        </div>
      </div>

      {/* Backdrop for mobile menu */}
      {open && (
        <div
          className="tw-fixed tw-inset-0 tw-bg-black/70 tw-z-30 lg:tw-hidden"
          onClick={closeMenu}
        ></div>
      )}
    </nav>
  );
}
