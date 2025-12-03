import { useEffect } from 'react';
import { StyleProvider, useStyle } from './context/StyleContext';
import Landing from './pages/Landing';
import AmericanStyle from './pages/AmericanStyle';
import ChineseStyle from './pages/ChineseStyle';
import IndianStyle from './pages/IndianStyle';
import JapaneseStyle from './pages/JapaneseStyle';
import TaiwaneseStyle from './pages/TaiwaneseStyle';
import HybridStyle from './pages/HybridStyle';
import { motion, AnimatePresence } from 'framer-motion';

const AppContent = () => {
  const { currentStyle } = useStyle();

  // Scroll to top when style changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStyle]);

  const getStyleComponent = () => {
    switch (currentStyle) {
      case 'american':
        return <AmericanStyle />;
      case 'chinese':
        return <ChineseStyle />;
      case 'indian':
        return <IndianStyle />;
      case 'japanese':
        return <JapaneseStyle />;
      case 'taiwanese':
        return <TaiwaneseStyle />;
      case 'hybrid':
        return <HybridStyle />;
      case 'landing':
      default:
        return <Landing />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentStyle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {getStyleComponent()}
      </motion.div>
    </AnimatePresence>
  );
};

function App() {
  return (
    <StyleProvider>
      <AppContent />
    </StyleProvider>
  );
}

export default App;
