import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const ProfilePanel = ({ profile, setProfile, isOpen, onClose, onLogout }) => {
  const { t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...profile });

  const handleEdit = () => {
    setEditData({ ...profile });
    setIsEditing(true);
  };

  const handleSave = () => {
    setProfile({ ...editData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setEditData(prev => ({ ...prev, [id]: value }));
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-25 z-50" onClick={onClose}></div>
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-black border-l-4 border-gold z-50 flex flex-col items-center">
        <button className="absolute top-4 right-4 text-3xl text-gold hover:text-pink-500 transition" onClick={onClose} title="Close">
          &times;
        </button>
        <div className="w-full max-w-xs bg-[#232323] rounded-xl mt-16 shadow-lg border-2 border-gold overflow-hidden relative pb-6">
          <div className="bg-gradient-to-r from-gold to-pink-500 py-8 text-center" style={{ background: 'linear-gradient(90deg,#FFD700 60%,#FF5A5F 100%)' }}>
            <img className="w-24 h-24 rounded-full border-4 border-black mx-auto mb-2 bg-black object-cover" id="profileAvatar" src={profile.avatar} alt="Avatar" />
            <div className="text-xl font-bold text-black" id="profileName">
              {isEditing ? (
                <input 
                  type="text" 
                  id="name" 
                  className="edit-profile-input text-black text-center font-bold" 
                  value={editData.name} 
                  onChange={handleChange}
                />
              ) : (
                profile.name
              )}
            </div>
            <div className="text-sm text-black font-semibold">{t('customer')}</div>
          </div>
          
          {!isEditing ? (
            <div className="px-8 pt-6" id="profileInfo">
              <div className="flex items-center border-b border-gold pb-3 mb-3">
                <div className="w-20 text-gold font-bold text-sm text-right mr-3">{t('email')}</div>
                <div className="flex-1 text-gold text-sm" id="profileEmail">{profile.email}</div>
              </div>
              <div className="flex items-center border-b border-gold pb-3 mb-3">
                <div className="w-20 text-gold font-bold text-sm text-right mr-3">{t('phone')}</div>
                <div className="flex-1 text-gold text-sm" id="profilePhone">{profile.phone}</div>
              </div>
              <div className="flex items-center border-b border-gold pb-3 mb-3">
                <div className="w-20 text-gold font-bold text-sm text-right mr-3">{t('address')}</div>
                <div className="flex-1 text-gold text-sm" id="profileAddress">{profile.address}</div>
              </div>
              <button className="block w-full mt-2 py-2 rounded gold-btn text-md" onClick={handleEdit}>
                {t('edit')}
              </button>
            </div>
          ) : (
            <div className="px-8 pt-6" id="profileEdit">
              <input 
                type="text" 
                id="name" 
                className="edit-profile-input" 
                placeholder="Name" 
                value={editData.name} 
                onChange={handleChange}
              />
              <input 
                type="email" 
                id="email" 
                className="edit-profile-input" 
                placeholder="Email" 
                value={editData.email} 
                onChange={handleChange}
              />
              <input 
                type="text" 
                id="phone" 
                className="edit-profile-input" 
                placeholder="Phone" 
                value={editData.phone} 
                onChange={handleChange}
              />
              <input 
                type="text" 
                id="address" 
                className="edit-profile-input" 
                placeholder="Address" 
                value={editData.address} 
                onChange={handleChange}
              />
              <button className="block w-full mt-2 py-2 rounded gold-btn text-md" onClick={handleSave}>
                {t('save')}
              </button>
              <button className="block w-full mt-2 py-2 rounded bg-[#232323] text-gold font-bold text-md hover:bg-pink-500 hover:text-white transition" onClick={handleCancel}>
                {t('cancel')}
              </button>
            </div>
          )}
          
          <button className="block w-4/5 mx-auto mt-6 py-3 rounded bg-pink-500 text-white font-bold text-lg hover:bg-gold hover:text-black transition logout-btn" onClick={onLogout}>
            {t('logout')}
          </button>
        </div>
      </div>
    </>
  );
};

export default ProfilePanel;