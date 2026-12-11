import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

const VISIT_NAMESPACE = 'laya-music.pages.dev';
const VISIT_KEY = 'visits';
const SESSION_FLAG = 'laya_visit_counted_2027';
const CACHE_KEY = 'laya_visit_last_count';

let countedInMemory = false;

/**
 * Compact bottom-corner Smoked Optical Glass live visitor counter backed by Abacus hit/get API.
 */
export default function VisitorCounterCorner() {
  const [count, setCount] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = Number(cached);
        if (Number.isFinite(parsed) && parsed > 0) return parsed;
      }
    } catch {
      // Ignore storage access restriction
    }
    return null;
  });

  useEffect(() => {
    let active = true;
    const isLocalPreview =
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === 'localhost';

    let alreadyCounted = countedInMemory;
    try {
      if (sessionStorage.getItem(SESSION_FLAG) === '1') {
        alreadyCounted = true;
      }
    } catch {
      // Ignore storage error
    }

    const shouldHit = !isLocalPreview && !alreadyCounted;
    if (shouldHit) {
      countedInMemory = true;
      try {
        sessionStorage.setItem(SESSION_FLAG, '1');
      } catch {
        // Ignore storage error
      }
    }

    const endpoint = shouldHit
      ? `https://abacus.jasoncameron.dev/hit/${VISIT_NAMESPACE}/${VISIT_KEY}`
      : `https://abacus.jasoncameron.dev/get/${VISIT_NAMESPACE}/${VISIT_KEY}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    fetch(endpoint, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || typeof data.value !== 'number') return;
        setCount(data.value);
        try {
          localStorage.setItem(CACHE_KEY, String(data.value));
        } catch {
          // Ignore storage error
        }
      })
      .catch(() => {
        // Retain cached value silently when offline
      })
      .finally(() => {
        clearTimeout(timeout);
      });

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const label =
    count !== null
      ? `${count.toLocaleString('en-US')} ${count === 1 ? 'visit' : 'visits'}`
      : 'Live visits';

  return (
    <aside
      className="og-visitor-corner"
      aria-label={`Website visitor counter: ${label}`}
      aria-live="polite"
      title={`Laya 2027 · ${label}`}
    >
      <span className="og-visitor-dot" aria-hidden="true" />
      <Eye size={12} aria-hidden="true" />
      <span className="og-visitor-count">{label}</span>
    </aside>
  );
}
