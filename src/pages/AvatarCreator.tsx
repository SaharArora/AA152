import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAvatar } from '../context/AvatarContext';
import AvatarPreview from '../components/AvatarPreview';
import SkinToneControl from '../components/SkinToneControl';
import EyeShapeControl from '../components/EyeShapeControl';
import HairstyleControl from '../components/HairstyleControl';
import AccessoriesControl from '../components/AccessoriesControl';
import BackgroundControl from '../components/BackgroundControl';
import Notification from '../components/Notification';

const AvatarCreator: React.FC = () => {
  const navigate = useNavigate();
  const { avatar } = useAvatar();

  const handleComplete = () => {
    navigate('/reveal');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Notification />

      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold gradient-text">Avatar Creator</h1>
          <p className="text-sm text-gray-600 mt-1">Customize your digital identity</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Avatar Preview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-8 lg:h-fit"
          >
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Live Preview</h2>
              <div className="aspect-square bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl overflow-hidden">
                <AvatarPreview avatar={avatar} />
              </div>
              <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-900">
                  <span className="font-semibold">AI Tip:</span> Our algorithm automatically optimizes your choices for maximum engagement!
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Customization Controls */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-semibold mb-6 text-gray-800">Customize Features</h2>

              <div className="space-y-6">
                {/* Skin Tone */}
                <SkinToneControl />

                {/* Eye Shape */}
                <EyeShapeControl />

                {/* Hairstyle */}
                <HairstyleControl />

                {/* Accessories */}
                <AccessoriesControl />

                {/* Background */}
                <BackgroundControl />
              </div>

              {/* Complete Button */}
              <motion.button
                onClick={handleComplete}
                className="w-full mt-8 button-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Complete Avatar
              </motion.button>

              <p className="text-xs text-center text-gray-400 mt-4">
                Powered by cutting-edge AI aesthetic algorithms
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AvatarCreator;
