import { motion } from 'framer-motion';
import { useStyle, styleInfo, type CulturalStyle } from '../context/StyleContext';
import { courseData } from '../data/courseData';

const Landing = () => {
  const { setStyle } = useStyle();

  const styles: Array<Exclude<CulturalStyle, 'landing'>> = [
    'american',
    'chinese',
    'indian',
    'japanese',
    'taiwanese',
    'hybrid'
  ];

  const handleStyleSelect = (style: CulturalStyle) => {
    setStyle(style);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {courseData.code}: {courseData.title}
          </h1>
          <p className="text-gray-600 text-lg">
            {courseData.semester} • {courseData.university}
          </p>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Experience the Course in Different Cultural Styles
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-2">
            Explore how regional design philosophies shape digital experiences.
            Each style presents the same course information through a different cultural lens.
          </p>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            This interactive showcase demonstrates that "good design" is culturally relative,
            revealing how values and traditions manifest in interface design decisions.
          </p>
        </motion.div>

        {/* Style Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {styles.map((style, index) => {
            const info = styleInfo[style];
            return (
              <motion.button
                key={style}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                onClick={() => handleStyleSelect(style)}
                className="group relative bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden text-left p-8 border-2 border-transparent hover:border-gray-300"
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Flag and Name */}
                <div className="mb-4">
                  <span className="text-5xl mb-3 block">{info.flag}</span>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {info.name}
                  </h3>
                </div>

                {/* Philosophy */}
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  {info.philosophy}
                </p>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {info.description}
                </p>

                {/* Call to Action */}
                <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                  <span>Explore this style</span>
                  <svg
                    className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.button>
            );
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-gray-500 text-sm"
        >
          <p className="mb-2">
            💡 Each style maintains the same content while adapting navigation,
            color, typography, and layout to match regional design traditions.
          </p>
          <p>
            Your style preference will be saved for future visits.
          </p>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-600 text-sm">
          <p>
            A creative exploration of how globalization reshapes digital aesthetics
          </p>
          <p className="mt-2 text-gray-400">
            Demonstrating that design speaks different languages across the globe
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
