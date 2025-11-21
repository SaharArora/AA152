import React from 'react';
import { motion } from 'framer-motion';
import type { AvatarState } from '../types/avatar';

interface AvatarPreviewProps {
  avatar: AvatarState;
}

const AvatarPreview: React.FC<AvatarPreviewProps> = ({ avatar }) => {
  // Skin tone colors
  const skinColors = {
    'anime-white': '#FFEEF8',
    'exotic-tan': '#D4A574',
  };

  // Eye shapes (different SVG paths)
  const eyeShapes = {
    'narrow-slanted': (
      <>
        <path d="M 100 140 Q 130 125 160 140" stroke="#000" strokeWidth="3" fill="none" />
        <path d="M 240 140 Q 270 125 300 140" stroke="#000" strokeWidth="3" fill="none" />
      </>
    ),
    'exaggerated-anime': (
      <>
        <ellipse cx="130" cy="140" rx="25" ry="35" fill="#000" />
        <ellipse cx="125" cy="135" rx="10" ry="15" fill="#fff" />
        <ellipse cx="270" cy="140" rx="25" ry="35" fill="#000" />
        <ellipse cx="265" cy="135" rx="10" ry="15" fill="#fff" />
      </>
    ),
    'exotic-almond': (
      <>
        <ellipse cx="130" cy="140" rx="20" ry="15" fill="#000" transform="rotate(-15 130 140)" />
        <ellipse cx="270" cy="140" rx="20" ry="15" fill="#000" transform="rotate(15 270 140)" />
      </>
    ),
    'default-narrow': (
      <>
        <line x1="100" y1="140" x2="160" y2="135" stroke="#000" strokeWidth="3" />
        <line x1="240" y1="135" x2="300" y2="140" stroke="#000" strokeWidth="3" />
      </>
    ),
  };

  // Hairstyle colors and shapes
  const hairstyles = {
    'kpop-idol': {
      color: '#2C1810',
      path: (
        <>
          <path d="M 200 40 Q 120 30 80 100 Q 70 60 90 40 Q 140 10 200 20 Q 260 10 310 40 Q 330 60 320 100 Q 280 30 200 40" fill="#2C1810" />
          <path d="M 150 60 Q 170 40 200 45 Q 230 40 250 60" fill="#1A0F08" opacity="0.5" />
        </>
      ),
    },
    'kawaii-anime': {
      color: '#FF69B4',
      path: (
        <>
          <path d="M 200 40 Q 120 30 80 100 Q 70 60 90 40 Q 140 10 200 20 Q 260 10 310 40 Q 330 60 320 100 Q 280 30 200 40" fill="#FF69B4" />
          <circle cx="120" cy="70" r="20" fill="#FF1493" />
          <circle cx="280" cy="70" r="20" fill="#FF1493" />
        </>
      ),
    },
    'traditional-bun': {
      color: '#1A0F08',
      path: (
        <>
          <ellipse cx="200" cy="50" rx="60" ry="30" fill="#1A0F08" />
          <line x1="170" y1="65" x2="150" y2="85" stroke="#8B4513" strokeWidth="2" />
          <line x1="230" y1="65" x2="250" y2="85" stroke="#8B4513" strokeWidth="2" />
        </>
      ),
    },
    'cyberpunk-neon': {
      color: '#00FFFF',
      path: (
        <>
          <path d="M 200 40 Q 120 30 80 100 Q 70 60 90 40 Q 140 10 200 20 Q 260 10 310 40 Q 330 60 320 100 Q 280 30 200 40" fill="#000" stroke="#00FFFF" strokeWidth="2" />
          <path d="M 150 70 L 160 50 L 170 70" stroke="#FF00FF" strokeWidth="3" fill="none" />
          <path d="M 230 70 L 240 50 L 250 70" stroke="#FF00FF" strokeWidth="3" fill="none" />
        </>
      ),
    },
  };

  // Background styles
  const backgrounds = {
    'neon-tokyo': (
      <defs>
        <linearGradient id="neonBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FF006E" />
          <stop offset="50%" stopColor="#8338EC" />
          <stop offset="100%" stopColor="#3A86FF" />
        </linearGradient>
      </defs>
    ),
    'cherry-blossoms': (
      <defs>
        <linearGradient id="cherryBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE5EC" />
          <stop offset="100%" stopColor="#FFC2D1" />
        </linearGradient>
      </defs>
    ),
  };

  const bgFill = avatar.background === 'neon-tokyo' ? 'url(#neonBg)' : 'url(#cherryBg)';

  return (
    <motion.div
      className="w-full h-full flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <svg
        viewBox="0 0 400 500"
        className="w-full h-full max-w-md"
        style={{ filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))' }}
      >
        {/* Background */}
        {backgrounds[avatar.background]}
        <rect width="400" height="500" fill={bgFill} />

        {/* Accessories - Cherry Petals */}
        {avatar.accessories.some(a => a.type === 'cherry-petals') && (
          <g className="cherry-petals">
            <motion.ellipse
              cx="80" cy="100" rx="8" ry="12" fill="#FFB7C5"
              animate={{ y: [0, 20, 0], rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.ellipse
              cx="320" cy="150" rx="8" ry="12" fill="#FFB7C5"
              animate={{ y: [0, 15, 0], rotate: [0, -360] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.ellipse
              cx="150" cy="400" rx="8" ry="12" fill="#FFB7C5"
              animate={{ y: [0, 10, 0], rotate: [0, 180] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
          </g>
        )}

        {/* Accessories - Neon Glow */}
        {avatar.accessories.some(a => a.type === 'neon-glow') && (
          <g>
            <circle cx="200" cy="250" r="140" fill="none" stroke="#00FFFF" strokeWidth="2" opacity="0.3" />
            <circle cx="200" cy="250" r="150" fill="none" stroke="#FF00FF" strokeWidth="1" opacity="0.2" />
          </g>
        )}

        {/* Accessories - Characters */}
        {avatar.accessories.some(a => a.type === 'characters') && (
          <g>
            <text x="50" y="80" fontSize="40" fill="#FF1493" opacity="0.4" fontFamily="serif">美</text>
            <text x="320" y="420" fontSize="40" fill="#FF1493" opacity="0.4" fontFamily="serif">愛</text>
          </g>
        )}

        {/* Accessories - Lantern */}
        {avatar.accessories.some(a => a.type === 'lantern') && (
          <g transform="translate(320, 80)">
            <rect x="-15" y="0" width="30" height="50" rx="5" fill="#FF0000" opacity="0.6" />
            <rect x="-12" y="5" width="24" height="40" fill="#FFD700" opacity="0.8" />
            <line x1="0" y1="-10" x2="0" y2="0" stroke="#8B4513" strokeWidth="2" />
          </g>
        )}

        {/* Face */}
        <motion.ellipse
          cx="200"
          cy="200"
          rx="100"
          ry="120"
          fill={skinColors[avatar.skinTone]}
          stroke="#000"
          strokeWidth="2"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Hairstyle */}
        <motion.g
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {hairstyles[avatar.hairstyle].path}
        </motion.g>

        {/* Eyes */}
        <motion.g
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
        >
          {eyeShapes[avatar.eyeShape]}
        </motion.g>

        {/* Nose */}
        <ellipse cx="200" cy="180" rx="8" ry="12" fill="#000" opacity="0.1" />

        {/* Mouth */}
        <path d="M 170 220 Q 200 235 230 220" stroke="#000" strokeWidth="2" fill="none" />
      </svg>
    </motion.div>
  );
};

export default AvatarPreview;
