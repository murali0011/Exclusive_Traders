// ThankYouPopup.jsx
import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const ThankYouPopup = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
    } else {
      // Trigger fade-out animation
      setShow(false);
    }
  }, [isOpen]);

  const handleClose = () => {
    setShow(false);
    // Wait for animation to complete before calling onClose
    setTimeout(onClose, 300); // Match this with CSS transition duration
  };

  if (!isOpen && !show) return null;

  return (
    <div className="thank-you-popup">
      <div className={`popup-content ${show ? 'show' : 'hide'}`}>
        <h2 className="text-2xl font-bold text-center mb-4">&#127881; Thank You!</h2>
        <p className="text-center">Your query has been submitted successfully.</p>
        <p className="text-center mt-2">Our team will contact you within 24 hours.</p>

        {/* Manual Close Button */}
        <div className="text-center mt-4">
          <button
            onClick={handleClose}
            className="bg-white text-gold-600 font-semibold px-6 py-2 rounded hover:bg-gray-100 transition duration-200 shadow-sm"
            aria-label="Close thank you message"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThankYouPopup;