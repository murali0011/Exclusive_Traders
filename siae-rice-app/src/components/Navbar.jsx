import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar = ({ searchProducts, showProductsPage, showProfilePanel, goHome }) => {
  const { t, setLanguage } = useLanguage();
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown(!showLanguageDropdown);
  };

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    setShowLanguageDropdown(false);
  };

  return (
    <nav className="navbar flex items-center justify-end gap-4 px-9 py-3 border-b border-gold relative">
      <div className="flex items-center mr-2 w-full max-w-xs rounded border border-gold">
        <input
          id="searchInput"
          type="text"
          placeholder={`${t('products')}...`}
          className="w-full px-4 py-2 rounded bg-transparent text-gold placeholder-gold focus:outline-none focus:ring-2 focus:ring-gold"
          onChange={(e) => searchProducts(e.target.value)}
        />
      </div>
      <button className="px-4 py-2 rounded nav-btn" onClick={goHome}>
        <span className="mr-2">&#8962;</span>
        <span>{t('home')}</span>
      </button>
      <button className="px-4 py-2 rounded nav-btn" onClick={showProductsPage}>
        <span>{t('products')}</span>
      </button>
      <button className="flex items-center px-4 py-2 rounded profile-navbar-btn" onClick={showProfilePanel}>
        <span className="mr-2">&#128100;</span>
        <span>{t('profile')}</span>
      </button>
      <div className="relative">
        <button 
          id="languageBtn" 
          className="px-4 py-2 rounded flex items-center" 
          onClick={toggleLanguageDropdown}
        >
          <span className="mr-2">&#127760;</span>
          <span>{t('language')}</span>
          <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>
        <div className={`language-dropdown ${showLanguageDropdown ? 'show' : ''}`}>
          <div className="language-item" onClick={() => handleLanguageSelect('en')}>English</div>
          <div className="language-item" onClick={() => handleLanguageSelect('te')}>తెలుగు</div>
          <div className="language-item" onClick={() => handleLanguageSelect('hi')}>हिन्दी</div>
          <div className="language-item" onClick={() => handleLanguageSelect('ur')}>اردو</div>
          <div className="language-item" onClick={() => handleLanguageSelect('es')}>Español</div>
          <div className="language-item" onClick={() => handleLanguageSelect('fr')}>Français</div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;