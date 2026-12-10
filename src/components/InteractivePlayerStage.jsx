import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RefreshCw,
  Heart,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  FEED_MOODS,
  LYRICS_LINES,
  EQ_PRESETS,
  EQ_FREQUENCIES,
} from '../data/layaData';

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

export default function InteractivePlayerStage() {
  const [activeTab, setActiveTab] = useState('moods');
  const [moodId, setMoodId] = useState('relax');
  const [mixOffset, setMixOffset] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  const currentMood = FEED_MOODS.find((m) => m.id === moodId) || FEED_MOODS[0];
  const rotatedTracks = currentMood.tracks.map(
    (_, idx) => currentMood.tracks[(idx + mixOffset) % currentMood.tracks.length]
  );

  const [currentTrack, setCurrentTrack] = useState(rotatedTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(14);
  const [likedIds, setLikedIds] = useState(() => new Set(['r1', 'fg1']));
  const [soundPreviewOn, setSoundPreviewOn] = useState(false);

  // EQ & Crossfade state
  const [eqBands, setEqBands] = useState(EQ_PRESETS[1].bands);
  const [activePreset, setActivePreset] = useState('acoustic');
  const [crossfadeSec, setCrossfadeSec] = useState(8);

  const audioCtxRef = useRef(null);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= currentTrack.duration) return 0;
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, currentTrack.duration]);

  // Optional soft WebAudio tanpura-like fifth chord only when user toggles speaker on
  useEffect(() => {
    if (!soundPreviewOn || !isPlaying) {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      return undefined;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return undefined;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 0.6);
      master.connect(ctx.destination);

      const base = currentTrack.bpm > 115 ? 146.83 : 130.81; // D3 / C3
      [base, base * 1.5, base * 2].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 1 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        osc.connect(master);
        osc.start();
      });

      return () => {
        ctx.close().catch(() => {});
        audioCtxRef.current = null;
      };
    } catch {
      return undefined;
    }
  }, [soundPreviewOn, isPlaying, currentTrack.bpm]);

  const handleSelectMood = (nextMoodId) => {
    const m = FEED_MOODS.find((item) => item.id === nextMoodId) || FEED_MOODS[0];
    setMoodId(nextMoodId);
    setMixOffset(0);
    setCurrentTrack(m.tracks[0]);
    setElapsed(8);
  };

  const handleRefreshMix = () => {
    setIsSpinning(true);
    const next = (mixOffset + 1) % currentMood.tracks.length;
    setMixOffset(next);
    setCurrentTrack(currentMood.tracks[next]);
    setElapsed(4);
    setTimeout(() => setIsSpinning(false), 550);
  };

  const handlePickTrack = (track) => {
    setCurrentTrack(track);
    setElapsed(6);
    setIsPlaying(true);
    setActiveTab('player');
  };

  const handleStepTrack = (dir) => {
    const list = rotatedTracks;
    const idx = Math.max(
      0,
      list.findIndex((t) => t.id === currentTrack.id)
    );
    const nextIdx = (idx + dir + list.length) % list.length;
    setCurrentTrack(list[nextIdx]);
    setElapsed(0);
  };

  const toggleLike = (id) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const applyPreset = (preset) => {
    setActivePreset(preset.id);
    setEqBands([...preset.bands]);
  };

  const cycleTimeForLyrics = elapsed % 40;
  const activeLyricIndex = LYRICS_LINES.reduce(
    (acc, line, i) => (cycleTimeForLyrics >= line.time ? i : acc),
    0
  );

  const stageBg = `linear-gradient(170deg, ${currentTrack.hueA} 0%, #071952 56%, #050f33 100%)`;

  return (
    <div id="stage" className="phone-stage-wrap">
      <div className="phone-chassis" aria-label="Interactive Laya app preview">
        <div className="phone-screen" style={{ background: stageBg }}>
          <div className="phone-top-bar">
            <span>LAYA · v2.0.5</span>
            <div className="phone-camera-pill" aria-hidden="true" />
            <span>120 Hz</span>
          </div>

          <div className="phone-tabs" role="tablist" aria-label="Laya UI modes">
            {[
              { id: 'moods', label: 'Mood Mix' },
              { id: 'player', label: 'Player' },
              { id: 'lyrics', label: 'Lyrics' },
              { id: 'eq', label: 'EQ' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`phone-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'moods' && (
            <>
              <div className="mood-chips-rail">
                <button
                  type="button"
                  className="chip-btn refresh-pill"
                  onClick={handleRefreshMix}
                >
                  <RefreshCw
                    size={13}
                    className={isSpinning ? 'spin-icon' : ''}
                  />
                  <span>New mix</span>
                </button>
                {FEED_MOODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`chip-btn ${moodId === m.id ? 'selected' : ''}`}
                    onClick={() => handleSelectMood(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="mood-header-row">
                <div>
                  <div className="mood-subtitle">For your mood</div>
                  <h3 className="mood-title">{currentMood.label}</h3>
                </div>
                <span className="mood-bpm-tag">{currentMood.bpmRange}</span>
              </div>

              <div className="track-rows">
                {rotatedTracks.map((track, idx) => (
                  <button
                    key={track.id}
                    type="button"
                    className={`track-row ${
                      currentTrack.id === track.id ? 'playing' : ''
                    }`}
                    onClick={() => handlePickTrack(track)}
                  >
                    <div
                      className="track-art-mini"
                      style={{
                        background: `linear-gradient(135deg, ${track.hueA}, ${track.hueB})`,
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div className="track-meta">
                      <div className="track-name">{track.title}</div>
                      <div className="track-sub">
                        {track.artist} · {track.quality}
                      </div>
                    </div>
                    <span className="track-bpm-pill">{track.bpm} bpm</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {activeTab === 'player' && (
            <>
              <div
                className="player-art-square"
                style={{
                  background: `linear-gradient(145deg, ${currentTrack.hueA}, ${currentTrack.hueB})`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    opacity: 0.85,
                  }}
                >
                  <span>{currentTrack.quality}</span>
                  <button
                    type="button"
                    onClick={() => setSoundPreviewOn((v) => !v)}
                    aria-label="Toggle ambient tanpura drone audio preview"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      background: 'rgba(6, 18, 56, 0.48)',
                      border: '1px solid rgba(254, 241, 207, 0.28)',
                      color: '#FEF1CF',
                      borderRadius: '999px',
                      padding: '4px 10px',
                      fontSize: '0.65rem',
                      cursor: 'pointer',
                    }}
                  >
                    {soundPreviewOn ? <Volume2 size={12} /> : <VolumeX size={12} />}
                    <span>{soundPreviewOn ? 'Drone On' : 'Preview Drone'}</span>
                  </button>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontStyle: 'italic',
                      fontSize: '1.55rem',
                      lineHeight: 1.1,
                    }}
                  >
                    {currentTrack.title}
                  </div>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      opacity: 0.84,
                      marginTop: '4px',
                    }}
                  >
                    {currentTrack.artist} — {currentTrack.album}
                  </div>
                </div>
                <div className="player-art-rings" aria-hidden="true" />
              </div>

              <div>
                <input
                  type="range"
                  min={0}
                  max={currentTrack.duration}
                  value={elapsed}
                  aria-label="Track seek position"
                  onChange={(e) => setElapsed(Number(e.target.value))}
                  className="scrubber-input"
                />
                <div className="player-time-row">
                  <span>{formatClock(elapsed)}</span>
                  <span>{formatClock(currentTrack.duration)}</span>
                </div>
              </div>

              <div className="player-controls">
                <button
                  type="button"
                  className="ctrl-btn"
                  onClick={() => toggleLike(currentTrack.id)}
                  aria-label="Favorite track"
                >
                  <Heart
                    size={19}
                    fill={likedIds.has(currentTrack.id) ? '#FC3B7F' : 'none'}
                    color={likedIds.has(currentTrack.id) ? '#FC3B7F' : '#FEF1CF'}
                  />
                </button>
                <button
                  type="button"
                  className="ctrl-btn"
                  onClick={() => handleStepTrack(-1)}
                  aria-label="Previous track"
                >
                  <SkipBack size={21} />
                </button>
                <button
                  type="button"
                  className="ctrl-btn play-main"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                >
                  {isPlaying ? <Pause size={22} /> : <Play size={22} />}
                </button>
                <button
                  type="button"
                  className="ctrl-btn"
                  onClick={() => handleStepTrack(1)}
                  aria-label="Next track"
                >
                  <SkipForward size={21} />
                </button>
                <button
                  type="button"
                  className="ctrl-btn"
                  onClick={() => setActiveTab('eq')}
                  aria-label="Open Equalizer"
                >
                  <SlidersHorizontal size={18} />
                </button>
              </div>
            </>
          )}

          {activeTab === 'lyrics' && (
            <>
              <div className="mood-header-row">
                <div>
                  <div className="mood-subtitle">Laya Lyrics · Word Sync</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                    {currentTrack.title}
                  </div>
                </div>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => setIsPlaying((p) => !p)}
                >
                  {isPlaying ? 'Pause' : 'Animate'}
                </button>
              </div>

              <div className="lyrics-scroll">
                {LYRICS_LINES.map((line, i) => {
                  const isActive = i === activeLyricIndex;
                  const lineProgress = isActive
                    ? Math.min(
                        line.words.length,
                        Math.floor(((cycleTimeForLyrics - line.time) / 5.5) * line.words.length) + 1
                      )
                    : i < activeLyricIndex
                      ? line.words.length
                      : 0;

                  return (
                    <div
                      key={line.time}
                      className={`lyric-line ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        setElapsed(line.time);
                        setIsPlaying(true);
                      }}
                    >
                      {line.words.map((word, wIdx) => (
                        <span
                          key={`${line.time}-${wIdx}`}
                          className={`lyric-word ${
                            isActive && wIdx < lineProgress ? 'lit' : ''
                          }`}
                        >
                          {word}{' '}
                        </span>
                      ))}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {activeTab === 'eq' && (
            <>
              <div className="mood-header-row">
                <div>
                  <div className="mood-subtitle">Custom DSP AudioProcessor</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>
                    Equalizer &amp; Automix
                  </div>
                </div>
                <span className="mood-bpm-tag">{crossfadeSec}s Crossfade</span>
              </div>

              <div className="mood-chips-rail">
                {EQ_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`chip-btn ${activePreset === p.id ? 'selected' : ''}`}
                    onClick={() => applyPreset(p)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="eq-sliders-grid">
                {EQ_FREQUENCIES.map((freq, idx) => (
                  <div key={freq} className="eq-col">
                    <span className="eq-freq">{freq}</span>
                    <input
                      type="range"
                      min={-6}
                      max={6}
                      step={1}
                      value={eqBands[idx]}
                      aria-label={`${freq} gain`}
                      className="eq-range-horiz"
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setActivePreset('custom');
                        setEqBands((prev) =>
                          prev.map((item, i) => (i === idx ? val : item))
                        );
                      }}
                    />
                    <span className="eq-db">
                      {eqBands[idx] > 0 ? `+${eqBands[idx]}` : eqBands[idx]}dB
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <div className="player-time-row" style={{ marginBottom: '6px' }}>
                  <span>DJ Beat Crossfade</span>
                  <span>{crossfadeSec} sec</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={12}
                  step={1}
                  value={crossfadeSec}
                  aria-label="Crossfade duration in seconds"
                  onChange={(e) => setCrossfadeSec(Number(e.target.value))}
                  className="scrubber-input"
                />
              </div>
            </>
          )}

          <div className="phone-mini-bar">
            <div className="track-meta">
              <div className="track-name" style={{ fontSize: '0.78rem' }}>
                {currentTrack.title}
              </div>
              <div className="track-sub" style={{ fontSize: '0.68rem' }}>
                {currentTrack.artist} · {currentMood.label}
              </div>
            </div>
            <button
              type="button"
              className="ctrl-btn"
              style={{ minWidth: '38px', minHeight: '38px' }}
              onClick={() => setIsPlaying((p) => !p)}
              aria-label="Quick toggle playback"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        </div>
      </div>

      <div className="stage-caption">
        Interactive preview · Tap moods, New mix, Lyrics, or EQ
      </div>
    </div>
  );
}
