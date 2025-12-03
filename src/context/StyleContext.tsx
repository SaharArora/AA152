import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type CulturalStyle = 'landing' | 'american' | 'chinese' | 'indian' | 'japanese' | 'taiwanese' | 'hybrid';

interface StyleContextType {
  currentStyle: CulturalStyle;
  setStyle: (style: CulturalStyle) => void;
  previousStyle: CulturalStyle | null;
}

const StyleContext = createContext<StyleContextType | undefined>(undefined);

export const useStyle = () => {
  const context = useContext(StyleContext);
  if (!context) {
    throw new Error('useStyle must be used within a StyleProvider');
  }
  return context;
};

interface StyleProviderProps {
  children: ReactNode;
}

export const StyleProvider = ({ children }: StyleProviderProps) => {
  const [currentStyle, setCurrentStyle] = useState<CulturalStyle>('landing');
  const [previousStyle, setPreviousStyle] = useState<CulturalStyle | null>(null);

  // Load saved style preference on mount
  useEffect(() => {
    const savedStyle = localStorage.getItem('culturalStyle') as CulturalStyle;
    if (savedStyle && savedStyle !== 'landing') {
      setCurrentStyle(savedStyle);
    }
  }, []);

  const setStyle = (style: CulturalStyle) => {
    setPreviousStyle(currentStyle);
    setCurrentStyle(style);
    // Persist style preference (but not landing page)
    if (style !== 'landing') {
      localStorage.setItem('culturalStyle', style);
    }
  };

  return (
    <StyleContext.Provider value={{ currentStyle, setStyle, previousStyle }}>
      {children}
    </StyleContext.Provider>
  );
};

export const styleInfo = {
  american: {
    name: 'American',
    flag: '🇺🇸',
    philosophy: 'Minimalism, individualism, user autonomy',
    description: 'Generous whitespace, clean sans-serif typography, progressive disclosure'
  },
  chinese: {
    name: 'Chinese',
    flag: '🇨🇳',
    philosophy: 'Information density, abundance, social commerce energy',
    description: 'Grid-packed layout, bold reds and golds, everything visible at once'
  },
  indian: {
    name: 'Indian',
    flag: '🇮🇳',
    philosophy: 'Expressiveness, color vibrancy, visual storytelling',
    description: 'Rich jewel tones, expressive iconography, multilingual accommodation'
  },
  japanese: {
    name: 'Japanese',
    flag: '🇯🇵',
    philosophy: 'Precision, cleanliness, attention to detail, harmony',
    description: 'Grid-based perfection, seasonal awareness, delicate micro-interactions'
  },
  taiwanese: {
    name: 'Taiwanese',
    flag: '🇹🇼',
    philosophy: 'Western minimalism meets Japanese precision with Chinese practicality',
    description: 'Clean but structured, softer pastels, balanced information density'
  },
  hybrid: {
    name: 'Hybrid/Globalized',
    flag: '🌏',
    philosophy: 'Best practices from all cultures',
    description: 'Balanced density, multicultural palette, multiple navigation pathways'
  }
};
