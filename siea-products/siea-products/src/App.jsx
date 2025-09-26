import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { products } from './data/products';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import ProductsGrid from './components/ProductsGrid';
import ProfilePanel from './components/ProfilePanel';
import BuyModal from './components/BuyModal';
import Footer from './components/Footer';
import ThankYouPopup from './components/ThankYouPopup';

const AppContent = () => {
  const { t } = useLanguage();
  const [filteredCategory, setFilteredCategory] = useState('Basmati Rice');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [profile, setProfile] = useState({
    name: 'Sai Agro Customer',
    email: 'customer@siea.com',
    phone: '+91 9000000000',
    address: 'Hyderabad, Telangana, India',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  });
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);

  useEffect(() => {
    filterProducts();
  }, [filteredCategory, searchQuery]);

  const filterProducts = () => {
    let filtered = products;
    
    if (filteredCategory !== 'All') {
      filtered = filtered.filter(product => product.category === filteredCategory);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product => 
        product.name.en.toLowerCase().includes(query) ||
        (product.desc.en && product.desc.en.toLowerCase().includes(query))
      );
    }
    
    setFilteredProducts(filtered);
  };

  const searchProducts = (query) => {
    setSearchQuery(query);
  };

  const showProfilePanel = () => {
    setIsProfileOpen(true);
  };

  const hideProfilePanel = () => {
    setIsProfileOpen(false);
  };

  const showBuyQuery = (productId) => {
    const product = products.find(p => p.id === productId);
    setSelectedProduct(product);
    setIsBuyModalOpen(true);
  };

  const hideBuyModal = () => {
    setIsBuyModalOpen(false);
    setSelectedProduct(null);
  };

  // New function to handle successful submission from BuyModal
  const handleBuySubmit = () => {
    setIsBuyModalOpen(false); // Close BuyModal
    setIsThankYouOpen(true); // Open ThankYouPopup
  };

  const goHome = () => {
    window.location.href = "/";
  };

  const showProductsPage = () => {
    setFilteredCategory('Basmati Rice');
    setSearchQuery('');
  };

  const handleLogout = () => {
    alert('Logout successful!');
    hideProfilePanel();
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex flex-1">
        <Sidebar 
          filteredCategory={filteredCategory} 
          setFilteredCategory={setFilteredCategory} 
        />
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar 
            searchProducts={searchProducts} 
            showProductsPage={showProductsPage} 
            showProfilePanel={showProfilePanel} 
            goHome={goHome} 
          />
          
          <main className="flex-1 overflow-auto">
            <div id="mainProductsSection">
              <ProductsGrid 
                products={filteredProducts} 
                showBuyQuery={showBuyQuery} 
              />
            </div>
          </main>
          
          <Footer />
        </div>
      </div>

      <ProfilePanel 
        profile={profile} 
        setProfile={setProfile} 
        isOpen={isProfileOpen} 
        onClose={hideProfilePanel} 
        onLogout={handleLogout} 
      />

      <BuyModal 
        isOpen={isBuyModalOpen} 
        onClose={hideBuyModal} 
        product={selectedProduct} 
        products={products} 
        onSubmit={handleBuySubmit} // Pass handleBuySubmit to BuyModal
      />

      <ThankYouPopup 
        isOpen={isThankYouOpen} 
        onClose={() => setIsThankYouOpen(false)} // Fix: Set to false
      />
    </div>
  );
};

const App = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;