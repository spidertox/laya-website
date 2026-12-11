import { useState, useEffect } from 'react';
import {
  Menu,
  Moon,
  Sun,
  ArrowDownToLine,
  X,
  ArrowUpRight,
  CloudRain,
} from 'lucide-react';
import { GITHUB_REPO_URL } from '../data/layaData';
import { OpticalBubbles } from './OpticalButtons';
import { trackPointerGlare } from '../utils/opticalSpring';

const NAV_ITEMS = [
  { href: '#motive', label: 'App & Motive' },
  { href: '#stage', label: 'Preview' },
  { href: '#craft', label: 'Craft & UI' },
  { href: '#ecosystem', label: 'Integrations' },
  { href: '#download', label: 'Download' },
];

export default function Navbar({
  theme,
  onToggleTheme,
  rainEnabled,
  onToggleRain,
  latestTag,
}) {
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSheetOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="site-header">
        <nav className="nav-pill liquid-glass" aria-label="Primary navigation">
          <a href="#top" className="brand-lockup">
            <img
              src="./ic_launcher_foreground.png"
              alt="Laya logo"
              className="brand-emblem"
              width="30"
              height="30"
            />
            <span className="brand-word">LAYA</span>
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className={`og-pill og-smoked og-pill-compact icon-pill-btn ${rainEnabled ? 'rain-active' : ''}`}
              onClick={onToggleRain}
              onPointerMove={trackPointerGlare}
              aria-label={rainEnabled ? 'Turn off rain ambience' : 'Turn on rain ambience'}
              aria-pressed={rainEnabled}
              title={rainEnabled ? 'Rain ambience: On' : 'Rain ambience: Off'}
            >
              <span className="og-rain-dot" aria-hidden="true" />
              <CloudRain size={15} />
              <span className="theme-label">Rain</span>
            </button>

            <button
              type="button"
              className="og-pill og-smoked og-pill-compact icon-pill-btn"
              onClick={onToggleTheme}
              onPointerMove={trackPointerGlare}
              aria-label={
                theme === 'dark' ? 'Switch to light studio theme' : 'Switch to dark glass theme'
              }
            >
              <span className="og-solar-halo" aria-hidden="true">
                {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
              </span>
              <span className="theme-label">
                {theme === 'dark' ? 'Paper' : 'Midnight'}
              </span>
            </button>

            <a
              href="#download"
              className="og-pill og-emerald og-pill-compact nav-cta-desktop"
              onPointerMove={trackPointerGlare}
            >
              <OpticalBubbles tone="emerald" />
              <ArrowDownToLine size={15} />
              <span>{latestTag || 'v2.0.5'}</span>
            </a>

            <button
              type="button"
              className="og-pill og-smoked og-pill-compact icon-pill-btn mobile-menu-btn"
              onClick={() => setSheetOpen(true)}
              onPointerMove={trackPointerGlare}
              aria-label="Open menu"
              aria-expanded={sheetOpen}
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      {sheetOpen && (
        <div
          className="mobile-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation sheet"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSheetOpen(false);
          }}
        >
          <div className="mobile-sheet liquid-glass">
            <div className="sheet-handle" />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '12px',
              }}
            >
              <span className="brand-word">LAYA · FEEL THE RHYTHM</span>
              <button
                type="button"
                className="icon-pill-btn"
                onClick={() => setSheetOpen(false)}
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mobile-sheet-list">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-sheet-link"
                  onClick={() => setSheetOpen(false)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} />
                </a>
              ))}
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="mobile-sheet-link"
                onClick={() => setSheetOpen(false)}
              >
                <span>GitHub Source (GPL-3.0)</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
