// Shared math, easing curves, and damped spring helpers for Smoked Optical Glass controls

export function clamp(val, min = 0, max = 1) {
  return Math.max(min, Math.min(max, val));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function seg(t, a, b) {
  if (b === a) return t >= b ? 1 : 0;
  return clamp((t - a) / (b - a), 0, 1);
}

export function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

export const ease = {
  inCubic(t) {
    const x = clamp(t, 0, 1);
    return x * x * x;
  },
  inOutCubic(t) {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  },
  outBack(t) {
    const x = clamp(t, 0, 1);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  },
};

export class Spring1D {
  constructor(initial = 0, stiffness = 240, damping = 22) {
    this.value = initial;
    this.target = initial;
    this.velocity = 0;
    this.stiffness = stiffness;
    this.damping = damping;
  }

  setTarget(nextTarget) {
    this.target = nextTarget;
  }

  impulse(vel) {
    this.velocity += vel;
  }

  step(dt) {
    const safeDt = Math.min(Math.max(dt, 0.001), 0.032);
    const force = (this.target - this.value) * this.stiffness;
    const damp = -this.velocity * this.damping;
    this.velocity += (force + damp) * safeDt;
    this.value += this.velocity * safeDt;
    return this.value;
  }

  isSettled(eps = 0.002) {
    return Math.abs(this.target - this.value) < eps && Math.abs(this.velocity) < eps;
  }
}

export function trackPointerGlare(event) {
  const el = event.currentTarget;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const gx = ((event.clientX - rect.left) / rect.width) * 100;
  const gy = ((event.clientY - rect.top) / rect.height) * 100;
  el.style.setProperty('--gx', `${gx.toFixed(1)}%`);
  el.style.setProperty('--gy', `${gy.toFixed(1)}%`);
}

export async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
