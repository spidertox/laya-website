export const GITHUB_REPO_URL = 'https://github.com/spidertox/Laya-';
export const GITHUB_RELEASES_API =
  'https://api.github.com/repos/spidertox/Laya-/releases?per_page=6';

export const DEFAULT_RELEASE_DATA = {
  stable: {
    tag: 'v2.0.5',
    title: 'Laya 2.0.5',
    publishedLabel: 'Stable · Latest',
    universal: {
      name: 'laya-v2.0.5.apk',
      size: '120.3 MB',
      arch: 'arm64-v8a / x86_64',
      url: 'https://github.com/spidertox/Laya-/releases/download/v2.0.5/laya-v2.0.5.apk',
    },
    arm32: {
      name: 'laya-arm32-v2.0.5.apk',
      size: '85.2 MB',
      arch: 'armeabi-v7a (32-bit)',
      url: 'https://github.com/spidertox/Laya-/releases/download/v2.0.5/laya-arm32-v2.0.5.apk',
    },
  },
  nightly: {
    tag: '2.0.5-nightly',
    title: 'Laya 2.0.5 Nightly',
    publishedLabel: 'Pre-release · main branch',
    universal: {
      name: 'laya-2.0.5-nightly.apk',
      size: 'Latest nightly APK',
      arch: 'arm64-v8a / x86_64',
      url: 'https://github.com/spidertox/Laya-/releases/tag/2.0.5-nightly',
    },
  },
};

export function formatMb(bytes) {
  if (!bytes || typeof bytes !== 'number') return '';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export async function fetchLatestLayaReleases() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(GITHUB_RELEASES_API, { signal: controller.signal });
    if (!res.ok) return null;
    const list = await res.json();
    if (!Array.isArray(list)) return null;

    const stable = list.find((r) => !r.prerelease && !r.draft);
    const nightly = list.find((r) => r.prerelease && !r.draft);

    const pickAsset = (rel, isArm32) =>
      rel?.assets?.find(
        (a) => a.name.endsWith('.apk') && a.name.includes('arm32') === isArm32
      );

    const nextStable = stable
      ? {
          tag: stable.tag_name,
          title: stable.name || `Laya ${stable.tag_name}`,
          publishedLabel: 'Stable · Live from GitHub',
          universal: pickAsset(stable, false)
            ? {
                name: pickAsset(stable, false).name,
                size: formatMb(pickAsset(stable, false).size),
                arch: 'arm64-v8a / x86_64',
                url: pickAsset(stable, false).browser_download_url,
              }
            : DEFAULT_RELEASE_DATA.stable.universal,
          arm32: pickAsset(stable, true)
            ? {
                name: pickAsset(stable, true).name,
                size: formatMb(pickAsset(stable, true).size),
                arch: 'armeabi-v7a (32-bit)',
                url: pickAsset(stable, true).browser_download_url,
              }
            : DEFAULT_RELEASE_DATA.stable.arm32,
        }
      : DEFAULT_RELEASE_DATA.stable;

    const nextNightly = nightly
      ? {
          tag: nightly.tag_name,
          title: nightly.name || nightly.tag_name,
          publishedLabel: 'Pre-release · main branch',
          universal: pickAsset(nightly, false)
            ? {
                name: pickAsset(nightly, false).name,
                size: formatMb(pickAsset(nightly, false).size),
                arch: 'arm64-v8a / x86_64',
                url: pickAsset(nightly, false).browser_download_url,
              }
            : DEFAULT_RELEASE_DATA.nightly.universal,
        }
      : DEFAULT_RELEASE_DATA.nightly;

    return { stable: nextStable, nightly: nextNightly };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export const FEED_MOODS = [
  {
    id: 'relax',
    label: 'Relax',
    bpmRange: '60 – 102 BPM',
    energy: '0.34',
    accentBg: '#1c2430',
    accentSwatch: ['#2c4a5e', '#d97742'],
    tracks: [
      { id: 'r1', title: 'Bairagi Dusk', artist: 'Aarav & Strings', album: 'Evening Ragas', duration: 224, bpm: 78, quality: 'FLAC · 24-bit', hueA: '#283d4f', hueB: '#c8734b' },
      { id: 'r2', title: 'Monsoon Veranda', artist: 'Kaveri Collective', album: 'Paper Rain', duration: 198, bpm: 84, quality: 'Opus · 256k', hueA: '#1d3240', hueB: '#5c8294' },
      { id: 'r3', title: 'Satin Overtones', artist: 'Devansh Pillai', album: 'Low Light Sessions', duration: 241, bpm: 72, quality: 'FLAC · 16-bit', hueA: '#352d3c', hueB: '#b96970' },
      { id: 'r4', title: 'Cedar Stillness', artist: 'Tara Menon', album: 'Acoustic Tape II', duration: 210, bpm: 91, quality: 'Opus · 256k', hueA: '#2a352f', hueB: '#8ca382' },
    ],
  },
  {
    id: 'energize',
    label: 'Energize',
    bpmRange: '116 – 180 BPM',
    energy: '0.78',
    accentBg: '#321c22',
    accentSwatch: ['#e45a36', '#f58b2b'],
    tracks: [
      { id: 'e1', title: 'NeonRickshaw 94', artist: 'Kiran & The Pulse', album: 'City Signals', duration: 194, bpm: 126, quality: 'FLAC · 24-bit', hueA: '#4d2219', hueB: '#f58b2b' },
      { id: 'e2', title: 'Brass & Daylight', artist: 'Mirza Beats', album: 'Roofline', duration: 176, bpm: 132, quality: 'Opus · 256k', hueA: '#471e2b', hueB: '#f02e65' },
      { id: 'e3', title: 'Overdrive Tabla', artist: 'Rohan Joshi', album: 'Kinetic', duration: 205, bpm: 140, quality: 'FLAC · 24-bit', hueA: '#36233b', hueB: '#e06658' },
    ],
  },
  {
    id: 'feel_good',
    label: 'Feel Good',
    bpmRange: '100 – 136 BPM',
    energy: '0.68',
    accentBg: '#2f2318',
    accentSwatch: ['#d9822b', '#e25866'],
    tracks: [
      { id: 'fg1', title: 'Tangerine Coast', artist: 'Ananya Verma', album: 'Morning Filter', duration: 188, bpm: 112, quality: 'Opus · 256k', hueA: '#472c1a', hueB: '#f09446' },
      { id: 'fg2', title: 'Window Seat South', artist: 'The Bombay Quartet', album: 'Sunday Loops', duration: 202, bpm: 118, quality: 'FLAC · 16-bit', hueA: '#3b242a', hueB: '#e85d75' },
      { id: 'fg3', title: 'Golden Hour Static', artist: 'Nikhil Rao', album: 'Sunlit Vinyl', duration: 215, bpm: 108, quality: 'FLAC · 24-bit', hueA: '#45341b', hueB: '#d9a441' },
    ],
  },
  {
    id: 'workout',
    label: 'Workout',
    bpmRange: '122 – 185 BPM',
    energy: '0.88',
    accentBg: '#341820',
    accentSwatch: ['#f02e65', '#ff6b4a'],
    tracks: [
      { id: 'w1', title: 'Cadence 168', artist: 'Vanguard Tempo', album: 'Redline', duration: 179, bpm: 168, quality: 'Opus · 256k', hueA: '#4a1826', hueB: '#f02e65' },
      { id: 'w2', title: 'Subway Sprint', artist: 'Zoya & Vex', album: 'Threshold', duration: 164, bpm: 146, quality: 'FLAC · 24-bit', hueA: '#3b1d2f', hueB: '#e65b4f' },
      { id: 'w3', title: 'Iron Metronome', artist: 'Vikram D', album: 'Track 09', duration: 192, bpm: 138, quality: 'Opus · 256k', hueA: '#2d202b', hueB: '#d64550' },
    ],
  },
  {
    id: 'focus',
    label: 'Focus',
    bpmRange: '65 – 112 BPM',
    energy: '0.30',
    accentBg: '#192229',
    accentSwatch: ['#4d7ea8', '#7fa89f'],
    tracks: [
      { id: 'fo1', title: 'Paper & Graphite', artist: 'Harshvardhan', album: 'Desk Sketches', duration: 268, bpm: 86, quality: 'FLAC · 24-bit', hueA: '#1d2b36', hueB: '#6694a8' },
      { id: 'fo2', title: 'Tape Loop No. 4', artist: 'Kochi Ambient Lab', album: 'Quiet Hours', duration: 295, bpm: 76, quality: 'FLAC · 24-bit', hueA: '#1e2c2a', hueB: '#739e90' },
      { id: 'fo3', title: 'Zero Distraction', artist: 'Arjun S', album: 'Modular Study', duration: 244, bpm: 92, quality: 'Opus · 256k', hueA: '#252836', hueB: '#8992b3' },
    ],
  },
  {
    id: 'party',
    label: 'Party',
    bpmRange: '118 – 138 BPM',
    energy: '0.86',
    accentBg: '#2f1a28',
    accentSwatch: ['#f02e65', '#f58b2b'],
    tracks: [
      { id: 'p1', title: 'Rooftop AfterTwo', artist: 'DJ Saira', album: 'Glass Floor', duration: 204, bpm: 124, quality: 'FLAC · 24-bit', hueA: '#421a2d', hueB: '#f02e65' },
      { id: 'p2', title: 'Velvet Disco', artist: 'Kabir Funk', album: 'Midnight Taxi', duration: 218, bpm: 122, quality: 'Opus · 256k', hueA: '#3d2224', hueB: '#f58b2b' },
    ],
  },
  {
    id: 'romance',
    label: 'Romance',
    bpmRange: '68 – 106 BPM',
    energy: '0.42',
    accentBg: '#2f1c24',
    accentSwatch: ['#d6536d', '#e59572'],
    tracks: [
      { id: 'ro1', title: 'Chai at Eleven', artist: 'Meera & Kabir', album: 'Warm Letters', duration: 236, bpm: 88, quality: 'FLAC · 24-bit', hueA: '#402029', hueB: '#d96b7c' },
      { id: 'ro2', title: 'Slow Waltz in June', artist: 'Ishaan Kulkarni', album: 'Soft Focus', duration: 208, bpm: 78, quality: 'Opus · 256k', hueA: '#36222c', hueB: '#c98874' },
    ],
  },
  {
    id: 'sad',
    label: 'Sad',
    bpmRange: '56 – 90 BPM',
    energy: '0.26',
    accentBg: '#1c1f29',
    accentSwatch: ['#546a87', '#7b6d8d'],
    tracks: [
      { id: 'sa1', title: 'Platform 4 Empty', artist: 'Neha Chawla', album: 'Last Train', duration: 249, bpm: 68, quality: 'FLAC · 24-bit', hueA: '#1e2430', hueB: '#677f9c' },
      { id: 'sa2', title: 'Gray Letterbox', artist: 'Rohan Sen', album: 'October Felt', duration: 216, bpm: 74, quality: 'Opus · 256k', hueA: '#23202d', hueB: '#857c99' },
    ],
  },
  {
    id: 'sleep',
    label: 'Sleep',
    bpmRange: '48 – 78 BPM',
    energy: '0.18',
    accentBg: '#141921',
    accentSwatch: ['#39526b', '#566875'],
    tracks: [
      { id: 'sl1', title: 'Tanpura Drone C#', artist: 'Laya Acoustic Lab', album: 'Deep Rest', duration: 360, bpm: 58, quality: 'FLAC · 24-bit', hueA: '#141c26', hueB: '#4a6b82' },
      { id: 'sl2', title: 'Quiet Drift', artist: 'Sana Nair', album: '3 AM Horizon', duration: 312, bpm: 60, quality: 'Opus · 256k', hueA: '#161b22', hueB: '#5a6e7a' },
    ],
  },
];

export const LYRICS_LINES = [
  { time: 0, words: ['Late', 'city', 'wires', 'hum', 'below', 'the', 'rain,'] },
  { time: 6, words: ['warm', 'copper', 'strings', 'keep', 'steady', 'time', 'again.'] },
  { time: 13, words: ['Every', 'room', 'holds', 'its', 'own', 'familiar', 'pace,'] },
  { time: 20, words: ['quiet', 'glass', 'catches', 'color', 'from', 'this', 'space.'] },
  { time: 27, words: ['Let', 'the', 'tempo', 'settle', 'into', 'calm', 'breath,'] },
  { time: 34, words: ['nothing', 'rushed,', 'nothing', 'forced,', 'just', 'the', 'rhythm.'] },
];

export const EQ_PRESETS = [
  { id: 'flat', label: 'Flat', bands: [0, 0, 0, 0, 0] },
  { id: 'acoustic', label: 'Acoustic', bands: [2, 1, 3, 2, 1] },
  { id: 'late_night', label: 'Late Night', bands: [-2, 1, 2, 0, -2] },
  { id: 'bass_lift', label: 'Bass Lift', bands: [5, 3, 0, 1, 2] },
];

export const EQ_FREQUENCIES = ['60Hz', '230Hz', '910Hz', '3.6k', '14k'];

export const INTEGRATIONS_LIST = [
  { name: 'InnerTube Streaming', detail: 'Search, mood shelves, radio queues & video-song filtering' },
  { name: 'Spotify & Apple Music', detail: 'In-app playlist import from Accounts & Services' },
  { name: 'Laya Lyrics & Translations', detail: 'Word-level glowing highlights + multi-provider sync' },
  { name: 'Lossless Add-On Engine', detail: 'Requests chosen audio quality with clean stream fallback' },
  { name: 'SMB & WebDAV Shares', detail: 'Stream personal FLAC collections across your local network' },
  { name: 'Scrobble & Presence', detail: 'Last.fm, ListenBrainz, Discord RPC & Listen Together' },
  { name: 'Android Auto & Widgets', detail: 'Independent home widgets, sleep timer & Automix DJ crossfade' },
  { name: 'Signed In-App Updater', detail: 'Direct GitHub release checks with stable or nightly toggle' },
];

export const APP_MOTIVE_PILLARS = [
  {
    code: 'Motive 01',
    title: 'One calm app for streaming and owned music',
    detail:
      'Most listeners jump between ad-heavy streaming apps and dated local folder players. Laya unites InnerTube catalog discovery, offline device tracks, and home SMB or WebDAV FLAC libraries in one quiet Android interface.',
  },
  {
    code: 'Motive 02',
    title: 'Songs shaped by your mood, not stale loops',
    detail:
      'Laya adapts to how you feel at any hour. Pulling to refresh or picking a Mood Mix serves fresh, non-repetitive songs online — and scores your saved Room library by BPM, energy, and key when you go offline.',
  },
  {
    code: 'Motive 03',
    title: 'Built open, fast, and crafted to touch',
    detail:
      'Named after the classical word for rhythm and tempo, Laya keeps playback snappy on Media3, pairs every album with luminance-matched Liquid Glass surfaces at 120 Hz, and ships completely open source under GPL-3.0.',
  },
];

export const FEATURE_EXAMPLES = [
  {
    tag: 'Example 01 · Mood Feed Refresh',
    scenario: 'Rainy night study or 6 AM run',
    steps:
      'Open Home and tap Focus or Workout — or pull down to refresh. Laya fetches fresh tracks across YouTube Mood playlists, skips recently shown IDs, and keeps active mood chips intact instead of resetting your view.',
    result: 'Result: Instant mood-tailored shelf with offline BPM fallback when network drops.',
  },
  {
    tag: 'Example 02 · Laya Lyrics',
    scenario: 'Singing along or learning a chorus',
    steps:
      'Tap the Now Playing card to bring up Laya Lyrics. Timed words glow sequentially with a seekbar-inspired chrome highlight while optional translations sit directly below each verse.',
    result: 'Result: Custom font sizes, smooth scrolling sync, and multi-provider fallback.',
  },
  {
    tag: 'Example 03 · Lossless + NAS Shares',
    scenario: 'Playing 24-bit FLAC stored on a home laptop',
    steps:
      'Mount an SMB or WebDAV folder inside Library without copying gigabytes to your phone, or enable add-on quality resolution for online streams with automatic playable fallbacks.',
    result: 'Result: Clean separation between your local folders and stream cache inside Room.',
  },
  {
    tag: 'Example 04 · Automix & Custom EQ',
    scenario: 'Hosting a continuous road-trip session',
    steps:
      'Queue high-energy tracks, turn on beat-aligned DJ transitions, and load or import a custom EQ text profile tailored to your earbuds or car speakers.',
    result: 'Result: Beat-matched crossfades and instant seek without jarring audio gaps.',
  },
  {
    tag: 'Example 05 · Playlist & Profile Migration',
    scenario: 'Switching over from another streaming app',
    steps:
      'Open Settings → Accounts & Services to import Spotify or Apple Music playlists directly, then link Last.fm, ListenBrainz, and Discord Rich Presence.',
    result: 'Result: Keep years of playlists intact while enjoying Listen Together & Android Auto.',
  },
  {
    tag: 'Example 06 · Signed In-App Updates',
    scenario: 'Staying current without Play Store polling',
    steps:
      'Check Settings → App Updates → System Update. Laya compares installed versionCode against GitHub Releases (or Nightly runs if Beta updates are toggled on).',
    result: 'Result: One-tap release-key signed APK updates with changelog notes inside the app.',
  },
];

export const RELEASE_CHANGELOG = [
  {
    version: 'v2.0.5',
    tag: 'Latest Stable',
    date: 'Dec 2026',
    items: [
      'Mood-based Home Feed Refresh with interactive Mood Mix shelf (Energize, Relax, Feel Good, Workout, Focus, Party, Romance, Sad, Sleep).',
      'Active YouTube mood chip selection now stays intact and refreshes cleanly instead of clearing on pull-to-refresh.',
      'Offline library tempo, energy & key fallback via local Room song analysis.',
      'Signed stable release APK workflow with direct in-app updater compatibility.',
    ],
  },
  {
    version: 'v2.0.4',
    tag: 'Included',
    date: 'Release baseline',
    items: [
      'Laya Lyrics style with seekbar-inspired chrome highlight, glowing timed words, and custom font sizing.',
      'Apple Music import dialog, Spotify login & modules reliability fixes, and lossless add-on quality resolution.',
      'Re-usable player icon presets, French localization, and 32-bit (arm32) APK support.',
    ],
  },
];

export const REPO_MODULES = [
  { name: 'app/', role: 'UI screens, ViewModels, Media3 playback, Room DB' },
  { name: 'hig/', role: 'Cupertino controls, GlassTintTokens, refraction utils' },
  { name: 'innertube/', role: 'Feed parsing, browse/mood playlists, search filters' },
  { name: 'lyrics/', role: 'Synced word-level lyric providers and translation' },
  { name: 'artwork/ · canvas/', role: 'AppleColors extraction, adaptive backgrounds & motion' },
  { name: 'spotify/ · integrations/', role: 'Imports, Discord, Last.fm, ListenBrainz, recognition' },
  { name: 'network-storage/', role: 'SMB & WebDAV remote folder indexing' },
  { name: 'spine/ · listen-together/', role: 'Add-on modules runtime and synchronized party server' },
];
