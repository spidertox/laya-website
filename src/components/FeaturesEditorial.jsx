import { useState } from 'react';
import {
  FEED_MOODS,
  INTEGRATIONS_LIST,
} from '../data/layaData';

const SANDBOX_SCENES = [
  { id: 'warm', label: 'Warm Guitar', src: './bg-warm-guitar.jpg' },
  { id: 'neck', label: 'Fretboard', src: './bg-hero-fretboard.jpg' },
  { id: 'strings', label: 'Deep Strings', src: './bg-vertical-guitar.jpg' },
];

export default function FeaturesEditorial({ theme, onToggleTheme }) {
  const [glassOpacity, setGlassOpacity] = useState(50);
  const [selectedScene, setSelectedScene] = useState(SANDBOX_SCENES[0]);

  return (
    <>
      <section id="craft" className="section-band">
        <div className="container">
          <div className="section-kicker">02 · Interface &amp; Acoustic Craft</div>
          <h2 className="section-heading">
            Built with Liquid Glass physics, not flat dark cards.
          </h2>
          <p className="section-lead">
            Every surface in Laya derives from measured light rules: neutral dark obsidian
            without artificial neon tint, a 1pt specular rim highlight, and artwork backgrounds
            darkened by WCAG luminance.
          </p>

          <div className="editorial-bento">
            <article className="editorial-card bento-pad">
              <div>
                <h3 style={{ margin: '0 0 8px', fontSize: '1.15rem' }}>
                  Live Glass &amp; Specular Inspector
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Adjust the glass base opacity and backdrop hue to see how Laya keeps text legible
                  over vivid album artwork while preserving refraction.
                </p>
              </div>

              <div className="glass-sandbox">
                <img
                  src={selectedScene.src}
                  alt=""
                  className="glass-sandbox-photo"
                />
                <div
                  className="glass-floating-sample"
                  style={{
                    background:
                      theme === 'dark'
                        ? `rgba(0, 38, 128, ${Math.min(0.92, glassOpacity / 100 + 0.08)})`
                        : `rgba(254, 241, 207, ${Math.max(0.58, glassOpacity / 100)})`,
                    color: theme === 'dark' ? '#FEF1CF' : '#0032A8',
                    borderColor:
                      theme === 'dark'
                        ? 'rgba(252, 59, 127, 0.42)'
                        : 'rgba(0, 50, 168, 0.24)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      opacity: 0.72,
                    }}
                  >
                    GlassTintTokens · {selectedScene.label} · {glassOpacity}%
                  </div>
                  <div style={{ fontWeight: 600, marginTop: '4px' }}>
                    Evening Ragas · Floating Bar
                  </div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.78 }}>
                    1px rim stroke · live photographic refraction
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span>Base Opacity</span>
                  <input
                    type="range"
                    min={28}
                    max={82}
                    value={glassOpacity}
                    onChange={(e) => setGlassOpacity(Number(e.target.value))}
                    style={{ accentColor: 'var(--accent-saffron)' }}
                  />
                </label>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                  {SANDBOX_SCENES.map((scene) => (
                    <button
                      key={scene.id}
                      type="button"
                      className="chip-btn"
                      onClick={() => setSelectedScene(scene)}
                      style={{
                        color:
                          selectedScene.id === scene.id
                            ? 'var(--btn-primary-fg)'
                            : 'var(--text-secondary)',
                        background:
                          selectedScene.id === scene.id
                            ? 'var(--btn-primary-bg)'
                            : 'var(--bg-recessed)',
                        borderColor: 'var(--glass-rim)',
                      }}
                    >
                      {scene.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="chip-btn"
                    style={{
                      color: 'var(--text-primary)',
                      background: 'var(--bg-recessed)',
                      borderColor: 'var(--glass-rim)',
                    }}
                    onClick={onToggleTheme}
                  >
                    {theme === 'dark' ? 'Paper' : 'Midnight'}
                  </button>
                </div>
              </div>
            </article>

            <article className="editorial-card bento-pad">
              <div>
                <h3 style={{ margin: '0 0 8px', fontSize: '1.15rem' }}>
                  Mood Feed Refresh
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Pull to refresh or tap the Mood Mix pill to rotate across 9 listening moods,
                  avoiding recently played suggestions automatically.
                </p>
              </div>

              <div className="glass-tokens-list">
                {FEED_MOODS.map((m) => (
                  <span key={m.id} className="token-tag">
                    {m.label} · {m.bpmRange}
                  </span>
                ))}
              </div>

              <div
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--text-tertiary)',
                  borderTop: '1px solid var(--glass-rim)',
                  paddingTop: '12px',
                }}
              >
                When offline, Laya ranks your saved Room database songs using local BPM,
                energy, and musical key analysis.
              </div>
            </article>
          </div>

          <div className="two-col-split">
            <article className="editorial-card bento-pad">
              <div className="section-kicker">Audio Engine</div>
              <h3 style={{ margin: '6px 0 8px', fontSize: '1.15rem' }}>
                Media3, Custom EQ &amp; Beat-Aligned DJ Mixes
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Built around Media3 with custom equalization, audio processor profiling, smooth
                crossfades, Automix transitions, and lossless quality preference with playable
                fallbacks when providers omit high-bitrate formats.
              </p>
            </article>

            <article className="editorial-card bento-pad">
              <div className="section-kicker">Local &amp; Network</div>
              <h3 style={{ margin: '6px 0 8px', fontSize: '1.15rem' }}>
                Personal Files, SMB Shares &amp; WebDAV Folders
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Index local albums alongside NAS drives over SMB and WebDAV. Offline downloads stay
                clean inside Room without mixing cloud cache artifacts into your own folders.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="ecosystem" className="section-band">
        <div className="container">
          <div className="section-kicker">03 · Connected Ecosystem</div>
          <h2 className="section-heading">
            Everything serious listeners wire together.
          </h2>
          <p className="section-lead">
            From playlist imports and synchronized lyrics to scrobbling and Android Auto, Laya
            keeps integrations native without bloating playback latency.
          </p>

          <div className="integrations-ledger">
            {INTEGRATIONS_LIST.map((entry) => (
              <div key={entry.name} className="ledger-row">
                <div className="ledger-title">{entry.name}</div>
                <div className="ledger-detail">{entry.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
