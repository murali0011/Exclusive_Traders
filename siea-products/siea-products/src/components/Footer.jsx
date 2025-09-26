import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer border-t border-gold p-6 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14">
              <img src="./public/icon.png" alt="SIEA Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <p className="text-xl font-bold text-gold">{t('brand')}</p>
              <p className="text-xs text-gold">© 2025 Sai Import Export Agro</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <span className="text-gold">📞</span>
              <span className="text-gold text-sm">+91 8595827184</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gold">📧</span>
              <span className="text-gold text-sm">saiimportexportagro0@gmail.com</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-gold transition">
              <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" width="20" height="20" alt="Instagram" />
              <span className="ml-2 text-sm">Instagram</span>
            </a>
            <a href="https://wa.me/+918595827184" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-gold transition">
              <img src="https://cdn-icons-png.flaticon.com/512/733/733585.png" width="20" height="20" alt="WhatsApp" />
              <span className="ml-2 text-sm">WhatsApp</span>
            </a>
            <a href="#" className="text-xs text-gold hover:text-white transition">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;