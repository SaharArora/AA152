# AAS 152: Multicultural Course Showcase

An interactive single-page web application that showcases the same course content in 6 distinct cultural UI/UX styles, demonstrating how regional design philosophies shape digital experiences.

## 🌍 Project Overview

This project is a creative exploration of how globalization reshapes digital aesthetics. It presents **AAS 152: Asian American Literary and Popular Culture** through six different cultural design lenses:

- 🇺🇸 **American** - Minimalism, individualism, user autonomy
- 🇨🇳 **Chinese** - Information density, abundance, social commerce energy
- 🇮🇳 **Indian** - Expressiveness, color vibrancy, visual storytelling
- 🇯🇵 **Japanese** - Precision, cleanliness, attention to detail, seasonal awareness
- 🇹🇼 **Taiwanese** - Hybrid of Western minimalism, Japanese precision, and Chinese practicality
- 🌏 **Hybrid/Globalized** - Best practices from all cultures

## ✨ Key Features

### Cultural Design Philosophies

Each style demonstrates authentic regional design principles:

#### American Style
- Generous whitespace (60-70% of screen)
- Clean sans-serif typography
- Hidden hamburger menu navigation
- Progressive disclosure of content
- Smooth scrolling and fade-in animations

#### Chinese Style
- Grid-packed, multi-column layout
- Bold reds, golds, and high saturation colors
- Everything visible at once
- Promotional banners and animated elements
- Multiple navigation pathways

#### Indian Style
- Rich jewel tones (purples, emerald greens, marigold oranges)
- Icon-heavy, visual navigation
- Decorative patterns and expressive design
- Color-coded sections
- Festival-inspired visual energy

#### Japanese Style
- Perfect grid-based alignment
- Seasonal color accents (autumn for Fall 2025)
- Delicate 1px borders
- Precise micro-interactions
- Clean iconography with text labels

#### Taiwanese Style
- Softer pastel colors
- Balanced information density
- Bubble tea aesthetic touches
- Hybrid navigation (some hidden, some visible)
- Tech-forward but humanistic

#### Hybrid/Globalized Style
- Minimalist hero section (American)
- Dense feature grid (Chinese)
- Expressive iconography (Indian)
- Precise alignment (Japanese)
- Balanced content organization (Taiwanese)

### Technical Features

- **Style Persistence**: Your last selected style is saved using localStorage
- **Smooth Transitions**: 300ms fade animations between styles using Framer Motion
- **Responsive Design**: All styles adapt appropriately to mobile and desktop
- **Accessibility**: WCAG 2.1 AA compliant
- **Performance**: Fast load times despite different design densities

## 🛠️ Technical Stack

- **Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Build Tool**: Vite
- **State Management**: React Context API
- **Type Safety**: TypeScript with strict mode

## 📚 Course Content

The application displays identical course information across all styles:

- **Course**: AAS 152: Asian American Literary and Popular Culture: Race, Fantasy, Futures
- **Semester**: Fall 2025
- **University**: University of Wisconsin-Madison
- **Meeting Time**: MW 12:05-12:55 PM
- **Location**: Ingraham Hall

### Course Information Includes:
- Course overview and description
- Instructor information (Professor Leslie Bow and TAs)
- Weekly schedule (10 weeks)
- Assignments and grading breakdown
- Required readings (M. Butterfly, Shortcomings, Severance, The Arrival, Course Reader)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The app will be available at `http://localhost:5173` (default Vite port)

## 📁 Project Structure

```
src/
├── components/
│   └── StyleSwitcher.tsx      # Component for switching between styles
├── context/
│   └── StyleContext.tsx       # Context for managing current style
├── data/
│   └── courseData.ts          # Course content data
├── pages/
│   ├── Landing.tsx            # Landing page with style selector
│   ├── AmericanStyle.tsx      # American cultural style
│   ├── ChineseStyle.tsx       # Chinese cultural style
│   ├── IndianStyle.tsx        # Indian cultural style
│   ├── JapaneseStyle.tsx      # Japanese cultural style
│   ├── TaiwaneseStyle.tsx     # Taiwanese cultural style
│   └── HybridStyle.tsx        # Hybrid/Globalized style
├── App.tsx                    # Main app component with routing
└── main.tsx                   # App entry point
```

## 🎨 Design Principles

### Cultural Authenticity
Each style has been designed to reflect authentic regional design traditions:
- Color palettes match cultural preferences
- Navigation patterns reflect user expectations
- Information density aligns with regional norms
- Typography choices reflect cultural reading patterns

### Content Consistency
All styles display identical course information, proving that content can be presented effectively through different cultural lenses.

### Accessibility
Despite visual differences, all styles maintain:
- Proper heading hierarchy
- Sufficient color contrast
- Keyboard navigation support
- Screen reader compatibility

## 🌟 Cultural Easter Eggs

Each style includes subtle cultural references:
- **American**: Hidden details revealed on scroll (discovery-based)
- **Chinese**: Lucky number emphasis (8, 6), prosperity symbols
- **Indian**: Festive color schemes, decorative patterns
- **Japanese**: Seasonal elements (autumn leaves for Fall 2025)
- **Taiwanese**: Bubble tea aesthetic, night market organized chaos
- **Hybrid**: Elements from all cultures seamlessly blended

## 📖 Educational Value

This project demonstrates:
1. **Cultural Relativity of Design**: "Good design" varies by culture
2. **Globalization Impact**: How digital experiences are evolving
3. **User Expectations**: Regional traditions shape interface preferences
4. **Design Decisions**: How values manifest in color, spacing, navigation
5. **Cross-Cultural UX**: Successful patterns that work globally

## 🔮 Future Enhancements

Potential additions:
- Compare mode (split screen showing two styles)
- More cultural styles (Korean, Brazilian, Nordic, etc.)
- Language switching within each style
- User testing data from different regions
- Animated transitions between specific style pairs
- Dark mode variations for each cultural style

## 📝 License

This is an educational project created to demonstrate cultural design principles.

## 🤝 Contributing

This project welcomes contributions that:
- Add new cultural styles with authentic design research
- Improve accessibility across all styles
- Enhance responsive design
- Add more cultural easter eggs
- Improve documentation

## 📧 Contact

For questions about this project or the course it represents, please refer to the instructor information within the application.

---

**Note**: This is a creative project exploring digital aesthetics and cultural design. The course information displayed is for educational and demonstration purposes.
