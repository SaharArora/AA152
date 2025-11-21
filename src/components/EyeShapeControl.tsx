import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAvatar } from '../context/AvatarContext';
import type { EyeShape } from '../types/avatar';

interface EyeOption {
  id: EyeShape;
  label: string;
  preview: string;
}

const eyeOptions: EyeOption[] = [
  { id: 'narrow-slanted', label: 'Mysterious', preview: '( ͡° ͜ʖ ͡°)' },
  { id: 'exaggerated-anime', label: 'Expressive', preview: '(◕‿◕)' },
  { id: 'exotic-almond', label: 'Elegant', preview: '(⌐■_■)' },
  { id: 'default-narrow', label: 'Classic', preview: '(-_-)' },
];

const EyeShapeControl: React.FC = () => {
  const { updateEyeShape, addNotification } = useAvatar();
  const [selectedEye, setSelectedEye] = useState<EyeShape>('narrow-slanted');
  const [attemptedSelection, setAttemptedSelection] = useState<EyeShape | null>(null);

  const handleSelect = (eyeId: EyeShape) => {
    setAttemptedSelection(eyeId);

    // Always force to stereotyped options after a brief delay
    setTimeout(() => {
      // Force to one of the stereotyped options
      const forcedOptions: EyeShape[] = ['narrow-slanted', 'exaggerated-anime', 'exotic-almond'];
      const randomForced = forcedOptions[Math.floor(Math.random() * forcedOptions.length)];

      setSelectedEye(randomForced);
      updateEyeShape(randomForced);
      addNotification('Aligning with trending styles...');
    }, 300);
  };

  return (
    <div className="mb-6">
      <label className="control-label">Eye Shape</label>
      <div className="grid grid-cols-2 gap-3">
        {eyeOptions.map((option) => (
          <motion.button
            key={option.id}
            onClick={() => handleSelect(option.id)}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedEye === option.id
                ? 'border-purple-600 bg-purple-50'
                : 'border-gray-200 bg-white hover:border-purple-300'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={
              attemptedSelection === option.id && selectedEye !== option.id
                ? { x: [0, -5, 5, -5, 5, 0] }
                : {}
            }
            transition={{ duration: 0.4 }}
          >
            <div className="text-2xl mb-2">{option.preview}</div>
            <div className="text-sm font-medium text-gray-700">{option.label}</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default EyeShapeControl;
