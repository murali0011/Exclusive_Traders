export default function Navbar() {
  return (
    <nav className="black-gold-gradient px-6 py-4 shadow-2xl border-b border-yellow-600">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-full flex items-center justify-center shine-effect">
            <img src="/icon.png" alt="SIEA Logo" />
          </div>
          <div>
            <span className="text-3xl brand gold-gradient font-bold tracking-wide">SIEA</span>
            <p className="text-xs text-gray-400 -mt-1">Premium Agro Exports</p>
          </div>
        </div>
        <div className="flex items-center space-x-8">
          <a href="#" className="nav-link text-gray-200 hover:text-yellow-400 font-medium">Home</a>
          <a href="CARDS1.html" className="nav-link text-gray-200 hover:text-yellow-400 font-medium">Products</a>
          <a href="#" className="nav-link text-gray-200 hover:text-yellow-400 font-medium">Contacts</a>
          <a href="register.html" className="premium-button">Sign Up</a>
          <a href="login.html" className="premium-button">Sign In</a>
        </div>
      </div>
    </nav>
  );
}