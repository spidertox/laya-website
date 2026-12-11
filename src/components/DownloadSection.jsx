import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Flame,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { GITHUB_REPO_URL } from '../data/layaData';
import {
  HoldActionButton,
  LiquidCopyButton,
  OpticalStepperPill,
  SlideDownloadButton,
} from './OpticalButtons';
import { trackPointerGlare } from '../utils/opticalSpring';

export default function DownloadSection({ releases, isLiveSynced }) {
  const [variant, setVariant] = useState('universal');

  const stable = releases.stable;
  const nightly = releases.nightly;

  const selectedDownload =
    variant === 'universal'
      ? {
          heading: 'Standard Android (64-bit)',
          file: stable.universal.name,
          arch: stable.universal.arch,
          size: stable.universal.size,
          channel: stable.publishedLabel,
          url: stable.universal.url,
          badge: 'Recommended for almost every phone',
        }
      : variant === 'arm32'
        ? {
            heading: 'Legacy 32-bit ARM',
            file: stable.arm32.name,
            arch: stable.arm32.arch,
            size: stable.arm32.size,
            channel: stable.publishedLabel,
            url: stable.arm32.url,
            badge: 'For older 32-bit-only Android devices',
          }
        : {
            heading: 'Nightly Pre-release Build',
            file: nightly.universal.name,
            arch: nightly.universal.arch,
            size: nightly.universal.size,
            channel: nightly.publishedLabel,
            url: nightly.universal.url,
            badge: 'Latest main branch commits · may contain WIP changes',
          };

  return (
    <section id="download" className="section-band">
      <div className="container">
        <div className="section-kicker">04 · Get Laya for Android</div>
        <h2 className="section-heading">
          Signed APK builds, direct from GitHub Releases.
        </h2>
        <p className="section-lead">
          No Play Store trackers or wrapped installers. Choose the build matching your phone
          architecture (Android 8.0+ / API 26 required).
          {isLiveSynced && ' Release metadata synced live with GitHub.'}
        </p>

        <div className="download-grid">
          <div className="editorial-card bento-pad">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div className="device-selector" role="tablist" aria-label="Select APK architecture">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={variant === 'universal'}
                    className={`og-pill og-pill-compact ${variant === 'universal' ? 'og-cobalt' : 'og-smoked'}`}
                    onClick={() => setVariant('universal')}
                    onPointerMove={trackPointerGlare}
                  >
                    64-bit Standard
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={variant === 'arm32'}
                    className={`og-pill og-pill-compact ${variant === 'arm32' ? 'og-cobalt' : 'og-smoked'}`}
                    onClick={() => setVariant('arm32')}
                    onPointerMove={trackPointerGlare}
                  >
                    32-bit (arm32)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={variant === 'nightly'}
                    className={`og-pill og-pill-compact ${variant === 'nightly' ? 'og-ruby' : 'og-smoked'}`}
                    onClick={() => setVariant('nightly')}
                    onPointerMove={trackPointerGlare}
                  >
                    Nightly Beta
                  </button>
                </div>

                <OpticalStepperPill
                  items={[
                    { id: 'universal', stepperLabel: `ARM64 · ${stable.universal.size}` },
                    { id: 'arm32', stepperLabel: `ARM32 · ${stable.arm32.size}` },
                    { id: 'nightly', stepperLabel: `Nightly · ${nightly.universal.size}` },
                  ]}
                  activeIndex={variant === 'universal' ? 0 : variant === 'arm32' ? 1 : 2}
                  onChangeIndex={(idx) =>
                    setVariant(idx === 0 ? 'universal' : idx === 1 ? 'arm32' : 'nightly')
                  }
                />
              </div>
            </div>

            <div className="apk-detail-box">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <strong style={{ fontSize: '1.05rem' }}>{selectedDownload.heading}</strong>
                <span className="token-tag">{selectedDownload.channel}</span>
              </div>

              <div className="apk-kv-row">
                <span className="apk-kv-key">Package</span>
                <span className="apk-kv-val">{selectedDownload.file}</span>
              </div>
              <div className="apk-kv-row">
                <span className="apk-kv-key">Architecture</span>
                <span className="apk-kv-val">{selectedDownload.arch}</span>
              </div>
              <div className="apk-kv-row">
                <span className="apk-kv-key">Download Size</span>
                <span className="apk-kv-val">{selectedDownload.size}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                {selectedDownload.badge}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
              <SlideDownloadButton
                href={selectedDownload.url}
                label={`Slide to Download · ${selectedDownload.size}`}
                doneLabel={`Downloading · ${selectedDownload.arch}`}
              />
              <LiquidCopyButton
                copyValue={selectedDownload.url}
                idleLabel="Copy APK URL"
                chipLabel={selectedDownload.file}
              />
              <HoldActionButton
                idleLabel="Hold for Nightly"
                doneLabel="Nightly Active"
                icon={Flame}
                onComplete={() => setVariant('nightly')}
              />
              <a
                href={`${GITHUB_REPO_URL}/releases`}
                target="_blank"
                rel="noreferrer"
                className="og-pill og-smoked"
                onPointerMove={trackPointerGlare}
              >
                <span>All GitHub Releases</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>

          <aside className="editorial-card bento-pad download-aside-photo">
            <img
              src="./bg-vertical-guitar.jpg"
              alt=""
              className="download-aside-bg"
              aria-hidden="true"
            />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h3 style={{ margin: '0 0 12px', fontSize: '1.08rem' }}>
                Before You Install
              </h3>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <Smartphone size={18} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-saffron)' }} />
                  <span>
                    <strong style={{ color: 'var(--text-primary)' }}>Android 8.0 or newer:</strong>{' '}
                    Universal GMS ships both <code>arm64-v8a</code> and <code>x86_64</code>.
                  </span>
                </li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-saffron)' }} />
                  <span>
                    <strong style={{ color: 'var(--text-primary)' }}>Release-key signed:</strong>{' '}
                    Starting with <code>v2.0.5</code>, all future builds share the same signing key
                    for seamless in-app updates.
                  </span>
                </li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-saffron)' }} />
                  <span>
                    <strong style={{ color: 'var(--text-primary)' }}>Migrating from 2.0.4-nightly?</strong>{' '}
                    Uninstall any debug-signed pre-release once before installing <code>v2.0.5</code>.
                  </span>
                </li>
              </ul>
            </div>

            <div
              style={{
                position: 'relative',
                zIndex: 1,
                borderTop: '1px solid var(--glass-rim)',
                paddingTop: '14px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
              }}
            >
              In-app updates: Settings → App Updates → System Update
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
