import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Minus,
  Plus,
  Search,
  Share2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  Spring1D,
  clamp,
  copyToClipboard,
  ease,
  seg,
  trackPointerGlare,
} from '../utils/opticalSpring';

/**
 * Invisible SVG liquid goo filter approximating SDF smooth-min (smin) for budding glass satellites.
 */
export function OpticalGlassDefs() {
  return (
    <svg className="og-svg-defs" aria-hidden="true" focusable="false">
      <defs>
        <filter id="og-liquid-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Floating optical droplet bubbles rendered atop caustic pills.
 */
export function OpticalBubbles({ tone = 'emerald' }) {
  return (
    <span className="og-bubbles" aria-hidden="true">
      <span className={`og-bubble og-bubble-lg ${tone}`} />
      <span className={`og-bubble og-bubble-md ${tone}`} />
      <span className={`og-bubble og-bubble-sm ${tone}`} />
    </span>
  );
}

/**
 * Slide-to-Download optical track (modeled on slide.js):
 * drag the emerald crystal puck across the track or click anywhere to auto-glide & download.
 */
export function SlideDownloadButton({ href, label, doneLabel }) {
  const trackRef = useRef(null);
  const puckSpringRef = useRef(new Spring1D(0, 260, 24));
  const rafRef = useRef(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const movedRef = useRef(false);

  const [frac, setFrac] = useState(0);
  const [done, setDone] = useState(false);

  const triggerDownload = () => {
    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  useEffect(() => {
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      const spr = puckSpringRef.current;
      if (!draggingRef.current && !spr.isSettled(0.001)) {
        const next = clamp(spr.step(dt), 0, 1);
        setFrac(next);
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };
    const ensureRaf = () => {
      if (!rafRef.current) {
        last = performance.now();
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    trackRef.current && (trackRef.current._ensureRaf = ensureRaf);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!done) return undefined;
    const t = setTimeout(() => {
      setDone(false);
      puckSpringRef.current.setTarget(0);
      trackRef.current?._ensureRaf?.();
    }, 3600);
    return () => clearTimeout(t);
  }, [done]);

  const completeSlide = () => {
    setDone(true);
    puckSpringRef.current.setTarget(1);
    setFrac(1);
    triggerDownload();
  };

  const handlePointerDown = (e) => {
    if (done || e.button > 0) return;
    const track = trackRef.current;
    if (!track) return;
    draggingRef.current = true;
    movedRef.current = false;
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture?.(e.pointerId);

    const rect = track.getBoundingClientRect();
    const span = Math.max(1, rect.width - 54);

    const onMove = (ev) => {
      if (!draggingRef.current) return;
      if (Math.abs(ev.clientX - startXRef.current) > 4) movedRef.current = true;
      const rel = clamp((ev.clientX - rect.left - 27) / span, 0, 1);
      puckSpringRef.current.value = rel;
      puckSpringRef.current.target = rel;
      setFrac(rel);
      if (rel >= 0.9) {
        draggingRef.current = false;
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        completeSlide();
      }
    };

    const onUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (!movedRef.current) {
        // Accessible 1-tap glide + download
        completeSlide();
      } else {
        puckSpringRef.current.setTarget(puckSpringRef.current.value > 0.72 ? 1 : 0);
        if (puckSpringRef.current.value > 0.72) {
          completeSlide();
        } else {
          trackRef.current?._ensureRaf?.();
        }
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const trackWidth = trackRef.current?.clientWidth || 300;
  const maxTravel = Math.max(40, trackWidth - 54);
  const px = frac * maxTravel;
  const swell = Math.sin(frac * Math.PI) * 5.8;
  const wakeWidth = frac <= 0.01 ? 0 : clamp(px + 46 + swell, 44, trackWidth - 4);
  const puckScale = 1 + (swell / 44) * 0.14;

  return (
    <div
      ref={trackRef}
      role="button"
      tabIndex={0}
      aria-label={done ? doneLabel : label}
      className={`og-slide-track ${done ? 'done og-show-bubbles' : ''}`}
      onPointerDown={handlePointerDown}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !done) {
          e.preventDefault();
          completeSlide();
        }
      }}
    >
      <OpticalBubbles tone="emerald" />
      <div
        className="og-slide-wake"
        style={{
          width: done ? 'calc(100% - 4px)' : `${wakeWidth}px`,
          opacity: frac > 0.01 || done ? 1 : 0,
        }}
      />
      <span className="og-slide-label">
        {done ? (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Check size={16} strokeWidth={2.6} />
            <span>{doneLabel}</span>
          </span>
        ) : (
          label
        )}
      </span>
      <span
        className="og-slide-puck"
        aria-hidden="true"
        style={{
          transform: `translate3d(${px}px, -50%, 0) scale(${puckScale.toFixed(3)})`,
          opacity: done ? 0 : 1,
          transition: draggingRef.current ? 'opacity 0.2s ease' : 'opacity 0.24s ease',
        }}
      >
        <ArrowRight size={17} strokeWidth={2.4} />
      </span>
    </div>
  );
}

/**
 * Hold-to-confirm molten ruby caustic button (modeled on hold.js):
 * fills with ruby meniscus bulge and subtle micro-tremor until completion.
 */
export function HoldActionButton({
  idleLabel,
  doneLabel,
  icon: Icon,
  onComplete,
  className = '',
}) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const holdingRef = useRef(false);
  const progRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!done) return undefined;
    const t = setTimeout(() => {
      setDone(false);
      setProgress(0);
      progRef.current = 0;
    }, 2400);
    return () => clearTimeout(t);
  }, [done]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const stepAnimation = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      if (holdingRef.current) {
        progRef.current = clamp(progRef.current + dt / 0.62, 0, 1);
      } else {
        progRef.current = clamp(progRef.current - dt * 2.6, 0, 1);
      }
      setProgress(progRef.current);
      if (holdingRef.current && progRef.current >= 1) {
        holdingRef.current = false;
        setDone(true);
        onComplete?.();
        return;
      }
      if (holdingRef.current || progRef.current > 0.005) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const startHold = () => {
    if (done) return;
    holdingRef.current = true;
    stepAnimation();
  };

  const stopHold = () => {
    holdingRef.current = false;
  };

  const amp = ease.inCubic(seg(progress, 0.52, 1)) * 2.1;
  const tremorX = amp > 0 && !done ? Math.sin(performance.now() * 0.06) * amp : 0;
  const bump = Math.sin(progress * Math.PI) * 5.8;

  return (
    <button
      type="button"
      className={`og-hold-pill ${done ? 'og-ruby og-show-bubbles' : ''} ${className}`}
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onPointerMove={trackPointerGlare}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !holdingRef.current && !done) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === 'Enter' || e.key === ' ') stopHold();
      }}
      style={{
        transform: `translate3d(${tremorX.toFixed(2)}px, 0, 0) scaleY(${(1 + bump * 0.006).toFixed(3)})`,
      }}
    >
      <OpticalBubbles tone="ruby" />
      <span className="og-hold-fill-clip">
        <span
          className="og-hold-ruby-wake"
          style={{
            width: `${(done ? 100 : progress * 100).toFixed(1)}%`,
          }}
        >
          {progress > 0.02 && !done && <span className="og-hold-meniscus" />}
        </span>
      </span>
      {done ? <Check size={15} strokeWidth={2.5} /> : Icon ? <Icon size={15} /> : null}
      <span>
        {done
          ? doneLabel
          : progress > 0.06
            ? `${Math.round(progress * 100)}%`
            : idleLabel}
      </span>
    </button>
  );
}

/**
 * Liquid Copy Mitosis Split Pill (modeled on copy.js).
 */
export function LiquidCopyButton({
  copyValue,
  idleLabel = 'Copy Link',
  chipLabel = 'laya',
  compact = false,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyToClipboard(copyValue);
    setCopied(true);
  };

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2800);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <span className="og-copy-wrap">
      <span className={`og-copy-satellite ${copied ? 'open' : ''}`} aria-hidden="true">
        <span className="og-dot-blue" />
        <span>{chipLabel}</span>
      </span>
      <button
        type="button"
        onClick={handleCopy}
        onPointerMove={trackPointerGlare}
        className={`og-pill ${compact ? 'og-pill-compact' : ''} ${
          copied ? 'og-violet og-show-bubbles' : 'og-smoked'
        }`}
      >
        <OpticalBubbles tone="violet" />
        {copied ? <Check size={compact ? 14 : 16} strokeWidth={2.5} /> : <Copy size={compact ? 14 : 15} />}
        <span>{copied ? 'Copied' : idleLabel}</span>
      </button>
    </span>
  );
}

/**
 * Elastic Volume capsule with volume-conserving rubber-band overstretch (modeled on volume.js).
 */
export function ElasticVolumeButton({
  volume,
  enabled,
  onChangeVolume,
  onToggleEnabled,
}) {
  const shellRef = useRef(null);
  const overSpringRef = useRef(new Spring1D(0, 290, 20));
  const rafRef = useRef(0);
  const [over, setOver] = useState(0);

  useEffect(() => {
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      const spr = overSpringRef.current;
      if (!spr.isSettled(0.002)) {
        setOver(spr.step(dt));
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setOver(0);
        rafRef.current = 0;
      }
    };
    const ensure = () => {
      if (!rafRef.current) {
        last = performance.now();
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    shellRef.current && (shellRef.current._ensure = ensure);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerDown = (e) => {
    if (e.button > 0) return;
    const shell = shellRef.current;
    if (!shell) return;
    const rect = shell.getBoundingClientRect();
    const startX = e.clientX;
    let moved = false;

    const applyClientX = (clientX) => {
      const raw = (clientX - rect.left) / Math.max(1, rect.width);
      const clampedPct = clamp(Math.round(raw * 100), 0, 100);
      onChangeVolume(clampedPct);
      const excess = raw < 0 ? clamp(raw * 2.2, -1, 0) : raw > 1 ? clamp((raw - 1) * 2.2, 0, 1) : 0;
      overSpringRef.current.value = excess;
      overSpringRef.current.target = excess;
      setOver(excess);
    };

    const onMove = (ev) => {
      if (Math.abs(ev.clientX - startX) > 3) moved = true;
      if (moved) applyClientX(ev.clientX);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (!moved) {
        onToggleEnabled();
      } else {
        overSpringRef.current.setTarget(0);
        shellRef.current?._ensure?.();
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const abs = Math.abs(over);
  const widthDelta = abs * 20;
  const heightDelta = abs * 6.5;
  const tx = over * 10;
  const displayPct = enabled ? volume : 0;

  return (
    <div
      ref={shellRef}
      role="slider"
      tabIndex={0}
      aria-label="Audio preview volume (drag to stretch, tap to toggle)"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={displayPct}
      className="og-volume-shell"
      onPointerDown={handlePointerDown}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          onChangeVolume(clamp(volume + 8, 0, 100));
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          onChangeVolume(clamp(volume - 8, 0, 100));
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggleEnabled();
        }
      }}
      style={{
        width: `${(176 + widthDelta).toFixed(1)}px`,
        height: `${(36 - heightDelta).toFixed(1)}px`,
        transform: `translate3d(${tx.toFixed(1)}px, 0, 0)`,
      }}
    >
      <div
        className="og-volume-fill"
        style={{ width: `${displayPct}%` }}
      />
      {displayPct > 2 && displayPct < 98 && (
        <div
          className="og-volume-meniscus"
          style={{ left: `${displayPct}%` }}
        />
      )}
      <div className="og-volume-content">
        <span className="og-volume-left">
          {enabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
          <span>{enabled ? 'Drone' : 'Muted'}</span>
        </span>
        <span className="og-volume-pct">{displayPct}%</span>
      </div>
    </div>
  );
}

/**
 * Audio-reactive acoustic wave capsule (modeled on voice.js).
 */
export function AcousticVoiceButton({ label, active, onClick }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    let rafId = 0;
    const start = performance.now();
    const tick = (now) => {
      setPhase((now - start) / 1000);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active]);

  const bars = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const bell = Math.sin(((i + 1) / 8) * Math.PI);
    const t = active ? phase : i * 0.4;
    const env = 0.55 + 0.45 * Math.sin(t * 2.8);
    const wave = 0.5 + 0.32 * Math.sin(t * 9.5 + i * 0.85);
    return active ? clamp(4 + wave * bell * 12 * env, 4, 15) : clamp(4 + bell * 6, 4, 10);
  });

  return (
    <button
      type="button"
      onClick={onClick}
      onPointerMove={trackPointerGlare}
      className="og-pill og-smoked og-voice-pill"
    >
      <span className="og-voice-dot" aria-hidden="true" />
      <span>{label}</span>
      <span className="og-voice-bars" aria-hidden="true">
        {bars.map((h, idx) => (
          <span key={idx} className="og-voice-bar" style={{ height: `${h.toFixed(1)}px` }} />
        ))}
      </span>
    </button>
  );
}

/**
 * Live Search glass orb that expands horizontally & pops emerald result bud (modeled on search.js).
 */
export function LiveSearchOrb({ query, onQueryChange, matchCount, onSubmitFirst }) {
  const [expanded, setExpanded] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (expanded) inputRef.current?.focus();
  }, [expanded]);

  return (
    <div className="og-search-wrap">
      {expanded && query.trim().length > 0 && (
        <span className="og-search-bud og-emerald og-show-bubbles">
          <OpticalBubbles tone="emerald" />
          <Check size={12} strokeWidth={2.6} />
          <span>{matchCount} found</span>
        </span>
      )}
      <div className={`og-search-shell ${expanded ? 'expanded' : 'collapsed'}`}>
        <button
          type="button"
          className="og-search-trigger"
          aria-label={expanded ? 'Close track search' : 'Search mood tracks'}
          onClick={() => {
            if (expanded && query) {
              onQueryChange('');
            } else {
              setExpanded((v) => !v);
            }
          }}
        >
          {expanded && query ? <X size={14} /> : <Search size={14} />}
        </button>
        {expanded && (
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                onQueryChange('');
                setExpanded(false);
              } else if (e.key === 'Enter') {
                onSubmitFirst?.();
              }
            }}
            placeholder="Find track..."
            aria-label="Filter mood tracks"
            className="og-search-input"
          />
        )}
      </div>
    </div>
  );
}

/**
 * 3-Chamber Smoked Stepper with directional cap kick & gold starburst cap (modeled on cart.js).
 */
export function OpticalStepperPill({ items, activeIndex, onChangeIndex }) {
  const wrapRef = useRef(null);
  const nudgeSpringRef = useRef(new Spring1D(0, 260, 19));
  const rafRef = useRef(0);
  const [nudge, setNudge] = useState(0);
  const [popKey, setPopKey] = useState(0);

  useEffect(() => {
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      const spr = nudgeSpringRef.current;
      if (!spr.isSettled(0.002)) {
        setNudge(spr.step(dt));
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setNudge(0);
        rafRef.current = 0;
      }
    };
    const ensure = () => {
      if (!rafRef.current) {
        last = performance.now();
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    wrapRef.current && (wrapRef.current._ensure = ensure);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const stepBy = (dir) => {
    const next = (activeIndex + dir + items.length) % items.length;
    onChangeIndex(next);
    nudgeSpringRef.current.impulse(dir * 14);
    wrapRef.current?._ensure?.();
    if (dir > 0) setPopKey((k) => k + 1);
  };

  const active = items[activeIndex] || items[0];
  const shiftX = nudge * 0.45;
  const leftScale = nudge < 0 ? 1 + Math.abs(nudge) * 0.015 : 1;
  const rightScale = nudge > 0 ? 1 + Math.abs(nudge) * 0.015 : 1;

  return (
    <div ref={wrapRef} className="og-stepper-wrap">
      {popKey > 0 && (
        <span key={popKey} className="og-stepper-pop" aria-hidden="true">
          +1
        </span>
      )}
      <div
        className="og-stepper"
        style={{ transform: `translate3d(${shiftX.toFixed(2)}px, 0, 0)` }}
      >
        <button
          type="button"
          className="og-stepper-cap"
          onClick={() => stepBy(-1)}
          aria-label="Previous APK architecture"
          style={{ transform: `scale(${leftScale.toFixed(3)})` }}
        >
          <Minus size={15} />
        </button>
        <div className="og-stepper-center">{active.stepperLabel}</div>
        <button
          type="button"
          className="og-stepper-cap og-stepper-cap-gold"
          onClick={() => stepBy(1)}
          aria-label="Next APK architecture"
          style={{ transform: `scale(${rightScale.toFixed(3)})` }}
        >
          <Plus size={15} />
        </button>
      </div>
    </div>
  );
}

/**
 * Radial satellite share bloom (modeled on share.js).
 */
export function ShareBloomButton({ satellites, direction = 'up' }) {
  const [open, setOpen] = useState(false);
  const [blooming, setBlooming] = useState(false);

  const toggleOpen = () => {
    setBlooming(true);
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!blooming) return undefined;
    const t = setTimeout(() => setBlooming(false), 260);
    return () => clearTimeout(t);
  }, [blooming]);

  const sign = direction === 'down' ? 1 : -1;
  const coords = [
    { ox: '-66px', oy: `${sign * 52}px` },
    { ox: '-22px', oy: `${sign * 66}px` },
    { ox: '22px', oy: `${sign * 66}px` },
    { ox: '66px', oy: `${sign * 52}px` },
  ];

  return (
    <span className="og-share-root">
      <span className={`og-share-field ${blooming ? 'blooming' : ''}`}>
        {satellites.slice(0, 4).map((sat, idx) => {
          const Icon = sat.icon;
          const pos = coords[idx] || coords[0];
          const style = { '--ox': pos.ox, '--oy': pos.oy };
          if (sat.href) {
            return (
              <a
                key={sat.label}
                href={sat.href}
                target={sat.external ? '_blank' : undefined}
                rel={sat.external ? 'noreferrer' : undefined}
                className={`og-share-orb ${open ? 'open' : ''}`}
                style={style}
                aria-label={sat.label}
                title={sat.label}
                onClick={() => setOpen(false)}
              >
                <Icon size={16} />
              </a>
            );
          }
          return (
            <button
              key={sat.label}
              type="button"
              className={`og-share-orb ${open ? 'open' : ''}`}
              style={style}
              aria-label={sat.label}
              title={sat.label}
              onClick={() => {
                sat.onClick?.();
                setOpen(false);
              }}
            >
              <Icon size={16} />
            </button>
          );
        })}

        <button
          type="button"
          className="og-pill og-smoked"
          onClick={toggleOpen}
          onPointerMove={trackPointerGlare}
          aria-expanded={open}
          aria-label={open ? 'Close share menu' : 'Share Laya app links'}
        >
          {open ? <X size={16} /> : <Share2 size={15} />}
          <span>{open ? 'Close' : 'Share'}</span>
        </button>
      </span>
    </span>
  );
}
