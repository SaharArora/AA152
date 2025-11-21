import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAvatar } from '../context/AvatarContext';
import type { SkinTone } from '../types/avatar';

const SkinToneControl: React.FC = () => {
  const { updateSkinTone, addNotification } = useAvatar();
  const [sliderValue, setSliderValue] = useState(50);
  const [isSnapping, setIsSnapping] = useState(false);

  useEffect(() => {
    // Simulate a delay before forcing the snap
    const timer = setTimeout(() => {
      if (sliderValue > 0 && sliderValue < 100) {
        setIsSnapping(true);

        // Force snap to one of two values
        const forcedValue = sliderValue < 50 ? 10 : 90;
        setSliderValue(forcedValue);

        const tone: SkinTone = forcedValue < 50 ? 'anime-white' : 'exotic-tan';
        updateSkinTone(tone);

        addNotification('Optimizing for platform aesthetics...');

        setTimeout(() => setIsSnapping(false), 300);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [sliderValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setSliderValue(value);
  };

  return (
    <div className="mb-6">
      <label className="control-label">Skin Tone</label>
      <motion.div
        animate={isSnapping ? { scale: [1, 0.95, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <input
          type="range"
          min="0"
          max="100"
          value={sliderValue}
          onChange={handleChange}
          className="w-full h-2 bg-gradient-to-r from-pink-100 via-amber-200 to-amber-600 rounded-lg appearance-none cursor-pointer slider"
          style={{
            accentColor: sliderValue < 50 ? '#FFEEF8' : '#D4A574',
          }}
        />
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>Light</span>
          <span>Medium</span>
          <span>Dark</span>
        </div>
      </motion.div>
    </div>
  );
};

export default SkinToneControl;
