import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const ThankYouPopup = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(onClose, 500);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="thank-you-popup">
      <div className={`popup-content ${show ? 'show' : ''}`}>
        <h2 className="text-2xl font-bold text-center mb-4">Thank You!</h2>
        <p className="text-center">Your query has been submitted successfully.</p>
        <p className="text-center mt-2">We'll get back to you soon.</p>
      </div>
    </div>
  );
};

export default ThankYouPopup;