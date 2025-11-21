import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAvatar } from '../context/AvatarContext';
import type { Hairstyle } from '../types/avatar';

interface HairstyleOption {
  id: Hairstyle;
  label: string;
  description: string;
}

const hairstyleOptions: HairstyleOption[] = [
  { id: 'kpop-idol', label: 'K-Pop Idol', description: 'Trendy & styled' },
  { id: 'kawaii-anime', label: 'Kawaii Pink', description: 'Cute & colorful' },
  { id: 'traditional-bun', label: 'Traditional', description: 'Classic elegance' },
  { id: 'cyberpunk-neon', label: 'Cyber Neon', description: 'Futuristic edge' },
];

const HairstyleControl: React.FC = () => {
  const { updateHairstyle, addNotification } = useAvatar();
  const [selectedStyle, setSelectedStyle] = useState<Hairstyle>('kpop-idol');
  const [isAutoSelecting, setIsAutoSelecting] = useState(false);

  // Auto-select after user hesitates
  useEffect(() => {
    const hesitationTimer = setTimeout(() => {
      if (!isAutoSelecting) {
        setIsAutoSelecting(true);
        const randomStyle = hairstyleOptions[Math.floor(Math.random() * hairstyleOptions.length)].id;
        setSelectedStyle(randomStyle);
        updateHairstyle(randomStyle);
        addNotification('Users prefer these styles...');
        setIsAutoSelecting(false);
      }
    }, 3000);

    return () => clearTimeout(hesitationTimer);
  }, [selectedStyle]);

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const style = e.target.value as Hairstyle;
    setSelectedStyle(style);
    updateHairstyle(style);
  };

  return (
    <div className="mb-6">
      <label className="control-label">Hairstyle</label>
      <motion.select
        value={selectedStyle}
        onChange={handleSelect}
        className="w-full p-3 border-2 border-gray-200 rounded-lg bg-white focus:border-purple-600 focus:outline-none transition-colors"
        animate={isAutoSelecting ? { scale: [1, 1.05, 1] } : {}}
      >
        {hairstyleOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label} - {option.description}
          </option>
        ))}
      </motion.select>
      <p className="text-xs text-gray-500 mt-2">Choose the style that represents you</p>
    </div>
  );
};

export default HairstyleControl;
