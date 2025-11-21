import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAvatar } from '../context/AvatarContext';
import type { Accessory } from '../types/avatar';

const availableAccessories: Accessory[] = [
  { id: 'cherry-1', type: 'cherry-petals', name: 'Cherry Blossom Petals' },
  { id: 'neon-1', type: 'neon-glow', name: 'Neon Glow Effect' },
  { id: 'char-1', type: 'characters', name: 'Decorative Characters' },
  { id: 'lantern-1', type: 'lantern', name: 'Traditional Lantern' },
];

const AccessoriesControl: React.FC = () => {
  const { avatar, addAccessory, addNotification } = useAvatar();

  useEffect(() => {
    // Auto-add accessories progressively
    const timers = [
      setTimeout(() => {
        if (avatar.accessories.length === 0) {
          addAccessory(availableAccessories[0]);
          addNotification('Enhancing visual appeal...');
        }
      }, 2000),
      setTimeout(() => {
        if (avatar.accessories.length === 1) {
          addAccessory(availableAccessories[1]);
          addNotification('Adding trending elements...');
        }
      }, 4000),
      setTimeout(() => {
        if (avatar.accessories.length === 2) {
          addAccessory(availableAccessories[2]);
          addNotification('Optimizing engagement metrics...');
        }
      }, 6000),
    ];

    return () => timers.forEach(timer => clearTimeout(timer));
  }, [avatar.accessories.length, addAccessory, addNotification]);

  const handleToggle = (accessory: Accessory) => {
    // User tries to remove, but it gets added back
    setTimeout(() => {
      if (!avatar.accessories.some(a => a.id === accessory.id)) {
        addAccessory(accessory);
        addNotification('This accessory improves user experience...');
      }
    }, 500);
  };

  return (
    <div className="mb-6">
      <label className="control-label">Accessories</label>
      <div className="bg-gray-50 p-4 rounded-lg">
        <AnimatePresence>
          {availableAccessories.map((accessory, index) => {
            const isAdded = avatar.accessories.some(a => a.id === accessory.id);
            return (
              <motion.div
                key={accessory.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.3 }}
                className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0"
              >
                <span className="text-sm text-gray-700">{accessory.name}</span>
                <motion.div
                  animate={isAdded ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <input
                    type="checkbox"
                    checked={isAdded}
                    onChange={() => handleToggle(accessory)}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500 cursor-pointer"
                    disabled={isAdded}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <p className="text-xs text-gray-500 mt-2 italic">
        Our AI automatically selects accessories that maximize visual impact
      </p>
    </div>
  );
};

export default AccessoriesControl;
