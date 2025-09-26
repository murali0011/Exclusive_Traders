import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Sidebar = ({ filteredCategory, setFilteredCategory }) => {
  const { t } = useLanguage();

  const handleCategoryClick = (category) => {
    setFilteredCategory(category);
  };

  return (
    <aside className="sidebar w-56 text-gold flex-shrink-0 flex flex-col">
      <div className="flex items-center gap-3 px-6 py-6">
        <img className="w-10 h-10 border-gold bg-black object-cover" src="./public/icon.png" alt="Logo" />
        <span className="text-2xl font-bold text-gold tracking-widest">{t('brand')}</span>
      </div>
      <nav className="flex-1 px-6">
        <h3 className="text-gold text-lg mb-3 mt-2">{t('categories')}</h3>
        <button 
          className={`block w-full mb-2 py-2 px-3 rounded text-left category-btn ${filteredCategory === 'Basmati Rice' ? 'active' : ''}`} 
          onClick={() => handleCategoryClick('Basmati Rice')}
        >
          {t('basmati_rice')}
        </button>
        <button 
          className={`block w-full mb-2 py-2 px-3 rounded text-left category-btn ${filteredCategory === 'Non Basmati Rice' ? 'active' : ''}`} 
          onClick={() => handleCategoryClick('Non Basmati Rice')}
        >
          {t('non_basmati_rice')}
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;