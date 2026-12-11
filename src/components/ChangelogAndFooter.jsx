import {
  RELEASE_CHANGELOG,
  REPO_MODULES,
  GITHUB_REPO_URL,
} from '../data/layaData';

export default function ChangelogAndFooter({ theme }) {
  return (
    <>
      <section className="section-band">
        <div className="container">
          <div className="section-kicker">05 · Releases &amp; Architecture</div>
          <h2 className="section-heading">
            Built modularly, shipped in the open.
          </h2>

          <div className="changelog-columns">
            {RELEASE_CHANGELOG.map((rel) => (
              <article key={rel.version} className="editorial-card bento-pad">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <strong style={{ fontSize: '1.15rem', fontFamily: 'var(--font-mono)' }}>
                    {rel.version}
                  </strong>
                  <span className="token-tag">{rel.tag}</span>
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {rel.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="modules-grid" aria-label="Gradle project modules">
            {REPO_MODULES.map((mod) => (
              <div key={mod.name} className="module-chip-card">
                <div className="module-name">{mod.name}</div>
                <div className="module-role">{mod.role}</div>
              </div>
            ))}
          </div>

          <div className="banner-showcase">
            <img
              src={theme === 'dark' ? './laya-banner-dark.png' : './laya-banner.png'}
              alt="Laya — Feel the Rhythm banner"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>Laya</strong> — Feel the Rhythm ·
              © 2027 · GPL-3.0 Open-Source Android Player
            </div>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={`${GITHUB_REPO_URL}/releases`} target="_blank" rel="noreferrer">
                Releases
              </a>
              <a href={`${GITHUB_REPO_URL}/issues`} target="_blank" rel="noreferrer">
                Issues
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
