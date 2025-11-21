import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { AvatarState, NotificationMessage, SkinTone, EyeShape, Hairstyle, Background, Accessory } from '../types/avatar';

interface AvatarContextType {
  avatar: AvatarState;
  updateSkinTone: (tone: SkinTone) => void;
  updateEyeShape: (shape: EyeShape) => void;
  updateHairstyle: (style: Hairstyle) => void;
  updateBackground: (bg: Background) => void;
  addAccessory: (accessory: Accessory) => void;
  notifications: NotificationMessage[];
  addNotification: (message: string) => void;
}

const AvatarContext = createContext<AvatarContextType | undefined>(undefined);

const defaultAvatar: AvatarState = {
  skinTone: 'anime-white',
  eyeShape: 'narrow-slanted',
  hairstyle: 'kpop-idol',
  background: 'neon-tokyo',
  accessories: [],
};

export const AvatarProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [avatar, setAvatar] = useState<AvatarState>(defaultAvatar);
  const [notifications, setNotifications] = useState<NotificationMessage[]>([]);

  const updateSkinTone = (tone: SkinTone) => {
    setAvatar(prev => ({ ...prev, skinTone: tone }));
  };

  const updateEyeShape = (shape: EyeShape) => {
    setAvatar(prev => ({ ...prev, eyeShape: shape }));
  };

  const updateHairstyle = (style: Hairstyle) => {
    setAvatar(prev => ({ ...prev, hairstyle: style }));
  };

  const updateBackground = (bg: Background) => {
    setAvatar(prev => ({ ...prev, background: bg }));
  };

  const addAccessory = (accessory: Accessory) => {
    setAvatar(prev => ({
      ...prev,
      accessories: [...prev.accessories, accessory],
    }));
  };

  const addNotification = (message: string) => {
    const notification: NotificationMessage = {
      id: Math.random().toString(36).substr(2, 9),
      message,
      timestamp: Date.now(),
    };
    setNotifications(prev => [...prev, notification]);

    // Auto-remove notification after 4 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 4000);
  };

  return (
    <AvatarContext.Provider
      value={{
        avatar,
        updateSkinTone,
        updateEyeShape,
        updateHairstyle,
        updateBackground,
        addAccessory,
        notifications,
        addNotification,
      }}
    >
      {children}
    </AvatarContext.Provider>
  );
};

export const useAvatar = () => {
  const context = useContext(AvatarContext);
  if (context === undefined) {
    throw new Error('useAvatar must be used within an AvatarProvider');
  }
  return context;
};
