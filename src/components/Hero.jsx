import { ArrowDownToLine, Copy, Download, Github, Sparkles } from 'lucide-react';
import InteractivePlayerStage from './InteractivePlayerStage';
import {
  LiquidCopyButton,
  OpticalBubbles,
  ShareBloomButton,
} from './OpticalButtons';
import { GITHUB_REPO_URL } from '../data/layaData';
import { copyToClipboard, trackPointerGlare } from '../utils/opticalSpring';

export default function Hero({ stableRelease }) {
  return (
    <section id="top" className="hero-section">
      <div className="hero-backdrop" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet="./bg-vertical-guitar.jpg" />
          <img src="./bg-hero-fretboard.jpg" alt="" />
        </picture>
      </div>
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              <span>
                Laya Android App · {stableRelease.tag} · 2027 Edition · Android 8.0+ · GPL-3.0
              </span>
            </div>

            <h1 className="hero-title">
              Laya App — Feel the <em>rhythm</em> in every song.
            </h1>

            <p className="hero-copy">
              Laya is an open-source Android music player app crafted to keep listening calm,
              fast, and personal. Stream music via InnerTube, play local FLAC &amp; SMB/WebDAV
              libraries, follow word-synced Laya Lyrics, and refresh your Home feed to fit your
              mood — built natively with Kotlin, Jetpack Compose, and Media3.
            </p>

            <div className="hero-cta-row">
              <a
                href={stableRelease.universal.url}
                className="og-pill og-emerald"
                onPointerMove={trackPointerGlare}
              >
                <OpticalBubbles tone="emerald" />
                <ArrowDownToLine size={17} />
                <span>
                  Download App {stableRelease.tag} ({stableRelease.universal.size})
                </span>
              </a>
              <a
                href="#motive"
                className="og-pill og-smoked"
                onPointerMove={trackPointerGlare}
              >
                <span>Explore App Motive &amp; Examples</span>
              </a>
              <LiquidCopyButton
                copyValue={GITHUB_REPO_URL}
                idleLabel="Source"
                chipLabel="github.com/spidertox/Laya-"
              />
              <ShareBloomButton
                direction="down"
                satellites={[
                  {
                    icon: Github,
                    label: 'Open GitHub repository',
                    href: GITHUB_REPO_URL,
                    external: true,
                  },
                  {
                    icon: Download,
                    label: 'Jump to APK Downloads',
                    href: '#download',
                  },
                  {
                    icon: Sparkles,
                    label: 'Jump to App Motive',
                    href: '#motive',
                  },
                  {
                    icon: Copy,
                    label: 'Copy live website URL',
                    onClick: () => copyToClipboard(window.location.href),
                  },
                ]}
              />
            </div>

            <div className="hero-meta-strip">
              <div>
                <div className="meta-stat-value">120 Hz</div>
                <div className="meta-stat-label">Adaptive display motion</div>
              </div>
              <div>
                <div className="meta-stat-value">9 Moods</div>
                <div className="meta-stat-label">Online + offline BPM picks</div>
              </div>
              <div>
                <div className="meta-stat-value">ARM64 &amp; ARM32</div>
                <div className="meta-stat-label">Signed release APKs</div>
              </div>
              <div>
                <div className="meta-stat-value">SMB &amp; FLAC</div>
                <div className="meta-stat-label">Local + network library</div>
              </div>
            </div>
          </div>

          <InteractivePlayerStage />
        </div>
      </div>
    </section>
  );
}
