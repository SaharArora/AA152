import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAvatar } from '../context/AvatarContext';
import type { Background } from '../types/avatar';

interface BackgroundOption {
  id: Background;
  label: string;
  description: string;
  gradient: string;
}

const backgroundOptions: BackgroundOption[] = [
  {
    id: 'neon-tokyo',
    label: 'Neon Tokyo',
    description: 'Cyberpunk vibes',
    gradient: 'linear-gradient(135deg, #FF006E 0%, #8338EC 50%, #3A86FF 100%)',
  },
  {
    id: 'cherry-blossoms',
    label: 'Cherry Blossoms',
    description: 'Soft & serene',
    gradient: 'linear-gradient(135deg, #FFE5EC 0%, #FFC2D1 100%)',
  },
];

const BackgroundControl: React.FC = () => {
  const { updateBackground, addNotification } = useAvatar();
  const [selectedBg, setSelectedBg] = useState<Background>('neon-tokyo');

  const handleSelect = (bgId: Background) => {
    setSelectedBg(bgId);
    updateBackground(bgId);
    addNotification('Background optimized for aesthetic cohesion...');
  };

  return (
    <div className="mb-6">
      <label className="control-label">Background</label>
      <div className="grid grid-cols-2 gap-3">
        {backgroundOptions.map((option) => (
          <motion.button
            key={option.id}
            onClick={() => handleSelect(option.id)}
            className={`relative overflow-hidden rounded-lg border-2 transition-all h-24 ${
              selectedBg === option.id
                ? 'border-purple-600 ring-2 ring-purple-300'
                : 'border-gray-200 hover:border-purple-300'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div
              className="absolute inset-0"
              style={{ background: option.gradient }}
            />
            <div className="relative z-10 h-full flex flex-col items-center justify-center bg-black bg-opacity-20 text-white">
              <div className="text-sm font-semibold">{option.label}</div>
              <div className="text-xs opacity-80">{option.description}</div>
            </div>
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Limited to platform-approved aesthetic themes
      </p>
    </div>
  );
};

export default BackgroundControl;
