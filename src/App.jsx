import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import RainBackdrop from './components/RainBackdrop';
import Hero from './components/Hero';
import AppMotiveAndExamples from './components/AppMotiveAndExamples';
import FeaturesEditorial from './components/FeaturesEditorial';
import DownloadSection from './components/DownloadSection';
import ChangelogAndFooter from './components/ChangelogAndFooter';
import VisitorCounterCorner from './components/VisitorCounterCorner';
import { OpticalGlassDefs } from './components/OpticalButtons';
import {
  DEFAULT_RELEASE_DATA,
  fetchLatestLayaReleases,
} from './data/layaData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('laya_site_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access restriction
    }
    return 'dark';
  });

  const [rainEnabled, setRainEnabled] = useState(true);
  const [releases, setReleases] = useState(DEFAULT_RELEASE_DATA);
  const [isLiveSynced, setIsLiveSynced] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('laya_site_theme', theme);
    } catch {
      // Ignore storage write error
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
    fetchLatestLayaReleases().then((live) => {
      if (active && live) {
        setReleases(live);
        setIsLiveSynced(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <OpticalGlassDefs />
      <RainBackdrop theme={theme} rainEnabled={rainEnabled} />
      <div className="studio-grain" aria-hidden="true" />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        rainEnabled={rainEnabled}
        onToggleRain={() => setRainEnabled((v) => !v)}
        latestTag={releases.stable.tag}
      />
      <main>
        <Hero stableRelease={releases.stable} />
        <AppMotiveAndExamples />
        <FeaturesEditorial theme={theme} onToggleTheme={toggleTheme} />
        <DownloadSection releases={releases} isLiveSynced={isLiveSynced} />
        <ChangelogAndFooter theme={theme} />
      </main>
      <VisitorCounterCorner />
    </>
  );
}
