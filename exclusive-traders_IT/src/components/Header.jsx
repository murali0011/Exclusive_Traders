const Header = ({ navigateToPage, navigateToSection }) => {
  return (
    <header className="bg-primary/90 text-white py-4 sticky top-0 z-50 shadow-neon backdrop-blur-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="logo flex items-center gap-4">
          <img 
            src="https://via.placeholder.com/60x60?text=ET" 
            alt="Exclusive Traders Logo" 
            className="h-15 w-auto object-contain filter drop-shadow-neon"
          />
          <span className="logo-text text-3xl font-bold">
            Exclusive <span className="text-secondary text-shadow-neon">Traders</span>
          </span>
        </div>
        <nav>
          <ul className="flex gap-8 list-none">
            <li><a href="#" onClick={() => navigateToSection('hero')} className="text-white no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon relative">Home</a></li>
            <li><a href="#" onClick={() => navigateToSection('services')} className="text-white no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon relative">Services</a></li>
            <li><a href="#" onClick={() => navigateToSection('industries')} className="text-white no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon relative">Industries</a></li>
            <li><a href="#" onClick={() => navigateToSection('about')} className="text-white no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon relative">About</a></li>
            <li><a href="#" onClick={() => navigateToSection('quote-request')} className="text-white no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon relative">Get Quote</a></li>
            <li><a href="#" onClick={() => navigateToPage('signin')} className="text-white no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon relative">Sign In</a></li>
            <li><a href="#" onClick={() => navigateToPage('signup')} className="text-white no-underline font-medium transition-colors duration-300 hover:text-secondary hover:text-shadow-neon relative">Sign Up</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;