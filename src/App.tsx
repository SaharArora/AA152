import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AvatarProvider } from './context/AvatarContext';
import Welcome from './pages/Welcome';
import AvatarCreator from './pages/AvatarCreator';
import Reveal from './pages/Reveal';

function App() {
  return (
    <Router>
      <AvatarProvider>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/create" element={<AvatarCreator />} />
          <Route path="/reveal" element={<Reveal />} />
        </Routes>
      </AvatarProvider>
    </Router>
  );
}

export default App;
