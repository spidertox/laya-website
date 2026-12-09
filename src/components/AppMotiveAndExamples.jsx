import { APP_MOTIVE_PILLARS, FEATURE_EXAMPLES } from '../data/layaData';

export default function AppMotiveAndExamples() {
  return (
    <section id="motive" className="section-band">
      <div className="container">
        <div className="section-kicker">01 · App Motive &amp; Real Examples</div>
        <h2 className="section-heading">
          Why we built the Laya app, and how every feature works for you.
        </h2>
        <p className="section-lead">
          Laya started with a simple goal: give Android listeners one calm, open-source music
          player app that respects both your online mood discovery and your offline FLAC collection —
          with concrete tools designed around real listening moments.
        </p>

        <div className="motive-grid">
          {APP_MOTIVE_PILLARS.map((pillar) => (
            <article key={pillar.code} className="editorial-card bento-pad">
              <div>
                <div className="section-kicker">{pillar.code}</div>
                <h3 style={{ margin: '8px 0 8px', fontSize: '1.12rem' }}>
                  {pillar.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: 'var(--text-secondary)',
                    fontSize: '0.92rem',
                  }}
                >
                  {pillar.detail}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: '36px' }}>
          <div className="section-kicker">App Features by Example</div>
          <h3
            style={{
              margin: '8px 0 18px',
              fontSize: 'clamp(1.25rem, 2.8vw, 1.65rem)',
              fontWeight: 600,
              letterSpacing: '-0.02em',
            }}
          >
            Real scenarios inside Laya
          </h3>

          <div className="examples-grid">
            {FEATURE_EXAMPLES.map((ex) => (
              <article key={ex.tag} className="editorial-card example-card">
                <div className="example-meta-row">
                  <span className="token-tag">{ex.tag}</span>
                  <span className="example-scenario">{ex.scenario}</span>
                </div>
                <p className="example-steps">{ex.steps}</p>
                <div className="example-outcome">{ex.result}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
