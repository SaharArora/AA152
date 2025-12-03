import { useStyle, styleInfo, type CulturalStyle } from '../context/StyleContext';

const StyleSwitcher = () => {
  const { currentStyle, setStyle } = useStyle();

  const styles: Array<Exclude<CulturalStyle, 'landing'>> = [
    'american',
    'chinese',
    'indian',
    'japanese',
    'taiwanese',
    'hybrid'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStyle = e.target.value as CulturalStyle;
    if (newStyle === 'landing') {
      setStyle('landing');
    } else {
      setStyle(newStyle);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="style-select" className="text-sm font-medium text-gray-700">
        Cultural Style
      </label>
      <select
        id="style-select"
        value={currentStyle}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
      >
        <option value="landing">← Back to Landing</option>
        {styles.map((style) => (
          <option key={style} value={style}>
            {styleInfo[style].flag} {styleInfo[style].name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default StyleSwitcher;
