import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAvatar } from '../context/AvatarContext';
import AvatarPreview from '../components/AvatarPreview';

const Reveal: React.FC = () => {
  const navigate = useNavigate();
  const { avatar } = useAvatar();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-purple-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Reveal Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-red-400">What Just Happened?</span>
          </h1>
          <p className="text-xl text-gray-300">
            You just experienced digital yellowface
          </p>
        </motion.div>

        {/* Avatar Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 mb-12"
        >
          <h2 className="text-2xl font-semibold mb-4 text-center">Your "Customized" Avatar</h2>
          <div className="max-w-sm mx-auto">
            <AvatarPreview avatar={avatar} />
          </div>
        </motion.div>

        {/* Educational Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-8"
        >
          {/* Section 1: What Happened */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6">
            <h3 className="text-2xl font-bold mb-4 text-red-400">🚨 What You Experienced</h3>
            <div className="space-y-3 text-gray-200">
              <p className="leading-relaxed">
                <strong>You thought you had control,</strong> but the system forced stereotypical "Asian" aesthetics on you:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Skin Tone:</strong> Snapped to either "anime white" or "exotic tan" - erasing the diversity of Asian skin tones</li>
                <li><strong>Eye Shape:</strong> Forced into orientalist stereotypes (narrow/slanted, "exotic") regardless of your choice</li>
                <li><strong>Hairstyle:</strong> Limited to K-pop, anime, "traditional," or cyberpunk - flat cultural archetypes</li>
                <li><strong>Accessories:</strong> Automatically added cherry blossoms, neon, and Asian characters without your consent</li>
                <li><strong>Background:</strong> Only "Neon Tokyo" or "Cherry Blossoms" - reducing Asian identity to aesthetic tropes</li>
              </ul>
            </div>
          </div>

          {/* Section 2: This Is Techno-Orientalism */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6">
            <h3 className="text-2xl font-bold mb-4 text-yellow-400">⚠️ This Is Techno-Orientalism</h3>
            <div className="space-y-3 text-gray-200">
              <p className="leading-relaxed">
                <strong>Techno-orientalism</strong> is the representation of Asian and Asian diasporic cultures through stereotypical technology and futuristic aesthetics. It flattens diverse cultures into consumable, exotic imagery.
              </p>
              <p className="leading-relaxed">
                This isn't just about avatars. Real platforms use algorithms that:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Push Asian creators toward "aesthetic" content (food, ASMR, beauty)</li>
                <li>Reward orientalist imagery with higher engagement</li>
                <li>Auto-tag Asian faces with anime/manga labels</li>
                <li>Suggest "Asian-themed" filters and effects based on detected ethnicity</li>
                <li>Train AI on datasets that reinforce stereotypical representations</li>
              </ul>
            </div>
          </div>

          {/* Section 3: Why This Matters */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6">
            <h3 className="text-2xl font-bold mb-4 text-blue-400">💡 Why This Matters</h3>
            <div className="space-y-3 text-gray-200">
              <p className="leading-relaxed">
                <strong>Algorithmic bias isn't neutral.</strong> When platforms engineer identity through narrow aesthetic categories, they:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Erase the diversity and complexity of Asian identities</li>
                <li>Reinforce harmful stereotypes disguised as "preference"</li>
                <li>Create economic pressure for Asian creators to perform orientalism</li>
                <li>Normalize surveillance and categorization of racialized bodies</li>
                <li>Mask systemic bias behind claims of "AI optimization"</li>
              </ul>
              <p className="leading-relaxed mt-4">
                <strong>Digital yellowface</strong> happens when technology reduces Asian identity to aesthetic commodities - cherry blossoms, neon, "kawaii" - while claiming to offer "personalization."
              </p>
            </div>
          </div>

          {/* Section 4: Further Learning */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6">
            <h3 className="text-2xl font-bold mb-4 text-green-400">📚 Learn More</h3>
            <div className="space-y-3 text-gray-200">
              <p className="leading-relaxed">
                <strong>Key Concepts:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Techno-orientalism:</strong> Stereotypical representation of Asia through technology/futurism (David Morley & Kevin Robins)</li>
                <li><strong>Algorithmic bias:</strong> How AI systems perpetuate and amplify human prejudices</li>
                <li><strong>Digital identity:</strong> How platforms shape how we represent ourselves online</li>
                <li><strong>Representation & power:</strong> Who controls how communities are depicted in media</li>
              </ul>
              <p className="leading-relaxed mt-4">
                <strong>Recommended Resources:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                <li>Safiya Noble - "Algorithms of Oppression"</li>
                <li>Wendy Hui Kyong Chun - "Discriminating Data"</li>
                <li>David Roh et al. - "Techno-Orientalism: Imagining Asia in Speculative Fiction"</li>
                <li>Ruha Benjamin - "Race After Technology"</li>
              </ul>
            </div>
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold mb-4">What Can You Do?</h3>
            <ul className="text-left inline-block space-y-2 mb-6">
              <li>✓ Question platforms that claim to "optimize" identity</li>
              <li>✓ Support diverse Asian creators beyond aesthetic tropes</li>
              <li>✓ Advocate for transparent, ethical AI development</li>
              <li>✓ Resist algorithmic pressure to perform stereotypes</li>
              <li>✓ Share this experience to raise awareness</li>
            </ul>
            <div className="space-x-4 mt-6">
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-white text-purple-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Over
              </button>
              <button
                onClick={() => window.open('https://github.com/yourusername/avatar-machine', '_blank')}
                className="px-6 py-3 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-colors"
              >
                Learn More
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-center text-gray-400 text-sm"
        >
          <p>
            "The Avatar Machine" - A critical art piece about algorithmic bias and techno-orientalism
          </p>
          <p className="mt-2">
            Created for Asian American Studies
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Reveal;
