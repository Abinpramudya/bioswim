// Pure Mathematical, Hydrodynamic & Plotting Utilities
// Grounded in Costa (2019), Scaradozzi et al. (2017), Palmieri et al. (2019),
// Costa et al. (2019, 2020, 2022), and Alberti et al. (2023).

export const WATER_RHO = 1000; // kg/m^3
export const WATER_NU = 1.004e-6; // m^2/s kinematic viscosity at 20C

export const BCF_MODES = {
  anguilliform: {
    name: 'Anguilliform',
    example: 'Eel / Lamprey',
    dominantForce: 'Added Mass (Acceleration Reaction)',
    activeBodyFrac: 1.0,
    c1: 0.08,
    c2: 0.14,
    k: 9.0,
    etaMax: 0.58,
    turnRadiusBL: 0.15,
    description: 'Whole body bends in ≥ 1 full wavelength; negligible recoil, can swim backward by reversing wave.'
  },
  subcarangiform: {
    name: 'Sub-Carangiform',
    example: 'Trout / Salmon / Saithe',
    dominantForce: 'Added Mass + Trailing-Edge Vortex',
    activeBodyFrac: 0.5,
    c1: 0.03,
    c2: 0.19,
    k: 7.8,
    etaMax: 0.66,
    turnRadiusBL: 0.25,
    description: 'Posterior ~50% of body undulates; balances rapid acceleration with efficient mid-speed cruising.'
  },
  carangiform: {
    name: 'Carangiform',
    example: 'Mackerel / Carp / DORI-3R',
    dominantForce: 'Added Mass + Caudal Lift',
    activeBodyFrac: 0.35,
    c1: 0.01,
    c2: 0.22,
    k: 7.5,
    etaMax: 0.72,
    turnRadiusBL: 0.35,
    description: 'Undulation confined to last third of body; stiff anterior hull with concentrated mass limits yaw recoil.'
  },
  thunniform: {
    name: 'Thunniform',
    example: 'Yellowfin Tuna / Shark / Dolphin',
    dominantForce: 'Lift & Vorticity (>90% Caudal Fin)',
    activeBodyFrac: 0.2,
    c1: 0.0,
    c2: 0.20,
    k: 4.8,
    etaMax: 0.86,
    turnRadiusBL: 0.65,
    description: 'Apex cruising efficiency: streamlined rigid forebody + pitching/heaving lunate hydrofoil tail.'
  },
  ostraciiform: {
    name: 'Ostraciiform',
    example: 'Boxfish / DORI / BRAVe / Guizzo',
    dominantForce: 'Oscillating Flat-Plate Added Mass',
    activeBodyFrac: 0.12,
    c1: 0.0,
    c2: 0.16,
    k: 0.0,
    etaMax: 0.17,
    turnRadiusBL: 0.45,
    description: 'Only BCF oscillatory mode: rigid armored hull with pendulum-like caudal fin oscillation (simple, deep-sealable).'
  }
};

export function lighthillWave(xNorm, t, { c1 = 0.05, c2 = 0.18, k = 7.5, f = 1.5, mode = 'carangiform' }) {
  const omega = 2 * Math.PI * f;
  if (mode === 'ostraciiform') {
    const hinge = 0.78;
    if (xNorm <= hinge) return 0;
    const theta0 = Math.min(0.45, c1 + c2 * 1.1);
    const local = (xNorm - hinge) / (1 - hinge);
    return local * theta0 * Math.cos(omega * t);
  }
  const start = mode === 'anguilliform' ? 0.0 : mode === 'subcarangiform' ? 0.35 : mode === 'carangiform' ? 0.52 : 0.68;
  if (xNorm < start) return 0;
  const s = (xNorm - start) / (1 - start);
  const env = c1 * s + c2 * s * s;
  return env * Math.sin(k * s - omega * t);
}

export function reynoldsNumber(L, U) {
  return (L * Math.max(U, 1e-5)) / WATER_NU;
}

export function strouhalNumber(f, A, U) {
  return (f * A) / Math.max(U, 1e-4);
}

export function costOfTransport(powerW, massKg, speedMs) {
  return powerW / (Math.max(massKg, 1e-4) * 9.81 * Math.max(speedMs, 1e-4));
}

// Costa PhD Thesis Eq. (5.1) & Table 5.1 — Ostraciiform CFD Surrogate
export const OSTRACIIFORM_CFD = {
  S: 0.036,
  c: 0.20,
  theta0Deg: 14,
  phiT: 0.59,
  phiL: 0.44,
  phiZ: 0.53,
  a0: -0.163,
  a1: -0.026,
  a2: 3.604,
  b0: -0.012,
  b1: -0.359,
  b2: 8.952,
  c2: 51.81,
  d2: 33.01
};

export function ostraciiformEfficiency(St, theta0Deg = 14) {
  // Matches Costa Fig. 3.1 & 3.2: peak ~17% at St=0.42, theta0=14 deg; negative below St=0.25
  const ampFactor = Math.max(0.05, 1 - 0.0038 * Math.pow(theta0Deg - 14.5, 2));
  let baseEta;
  if (St < 0.25) {
    baseEta = -0.08 + 0.08 * (St / 0.25);
  } else if (St <= 0.42) {
    const u = (St - 0.25) / (0.42 - 0.25);
    baseEta = 0.17 * Math.sin(u * Math.PI * 0.5);
  } else {
    baseEta = 0.17 * Math.exp(-1.15 * (St - 0.42));
  }
  return baseEta * ampFactor;
}

export function ostraciiformForces(t, f, U) {
  const p = OSTRACIIFORM_CFD;
  const theta0 = (p.theta0Deg * Math.PI) / 180;
  const A = 2 * p.c * Math.sin(theta0);
  const St = strouhalNumber(f, A, U);
  const qDyn = 0.5 * WATER_RHO * U * U * p.S;
  const meanCt = p.a0 + p.a1 * St + p.a2 * St * St;
  const ampCt = p.b0 + p.b1 * St + p.b2 * St * St;
  const FT = qDyn * (meanCt + ampCt * Math.sin(4 * Math.PI * f * t + p.phiT));
  const FL = qDyn * (p.c2 * St * St * Math.sin(2 * Math.PI * f * t + p.phiL));
  const MZ = qDyn * p.c * (p.d2 * St * St * Math.sin(2 * Math.PI * f * t + p.phiZ));
  return { FT, FL, MZ, St, meanCt };
}

// Palmieri et al. (2019) ASME IDETC / Costa Ch. 3.7 — Torsion Spring Resonant Thruster
export const SPRING_THRUSTER = {
  Iam: 6.01e-2, // kg*m^2 (water added mass)
  Ifin: 0.36e-2, // kg*m^2 (aluminum fin inertia)
  beta: 0.272, // N*m*s^2 hydrodynamic damping coeff
  h: 0.008, // m
  L: 0.030, // m
  etaM: 0.79, // spatial cam mechanical efficiency
  fStar: 1.67, // Hz
  kStar: 6.98 // Nm/rad
};

export function evaluateSpringCycle(f, k, steps = 180) {
  const p = SPRING_THRUSTER;
  const omega = 2 * Math.PI * f;
  const theta0 = p.h / p.L; // ~0.2667 rad (~15.3 deg)
  const Ieq = p.Iam + p.Ifin;
  const phiArr = [];
  const C_arr = [];
  const Pm_arr = [];

  let posWork = 0;
  let negWork = 0;
  let peakPower = 0;
  const dPhi = (2 * Math.PI) / steps;
  const dtStep = dPhi / Math.max(omega, 1e-6);

  for (let i = 0; i <= steps; i++) {
    const phi = i * dPhi;
    const theta = theta0 * Math.cos(phi);
    const thetaDot = -theta0 * omega * Math.sin(phi);
    const thetaDDot = -theta0 * omega * omega * Math.cos(phi);

    // Eq. (3.20): T_total = Ieq * thetaDDot + beta * thetaDot * |thetaDot| + k * theta
    const Ttotal = Ieq * thetaDDot + p.beta * thetaDot * Math.abs(thetaDot) + k * theta;
    // Eq. (3.24): eta_m * C * omega = Ttotal * thetaDot => C = (Ttotal * (-theta0 * sin(phi))) / eta_m
    const C = (Ttotal * (-theta0 * Math.sin(phi))) / p.etaM;
    const Pm = C * omega;

    phiArr.push(phi);
    C_arr.push(C);
    Pm_arr.push(Pm);
    if (Pm > peakPower) peakPower = Pm;

    if (i < steps) {
      if (Pm >= 0) posWork += Pm * dtStep;
      else negWork += Math.abs(Pm) * dtStep;
    }
  }

  return { phiArr, C_arr, Pm_arr, posWork, negWork, peakPower, kOptimal: omega * omega * Ieq };
}

// Alberti, Carnevali, Costa & Crivellini (2023) Biomimetics 8(2):135 — Flapping Foil CFD Surrogate
// Grounded in Table 1 benchmarks (Re = 3e5, NACA 0015)
export function evalFlappingCFD(St, h0c, theta0Deg, psiDeg) {
  const psiRad = (psiDeg * Math.PI) / 180;
  const theta0Rad = (theta0Deg * Math.PI) / 180;
  // Effective peak angle of attack approx at t*: alpha(t) = theta0*sin(wt) + atan(pi*St*cos(wt + psi))
  let alphaMax = 0;
  for (let i = 0; i < 64; i++) {
    const wt = (i / 64) * 2 * Math.PI;
    const a = theta0Rad * Math.sin(wt) + Math.atan(Math.PI * St * Math.cos(wt + psiRad));
    const absDeg = Math.abs((a * 180) / Math.PI);
    if (absDeg > alphaMax) alphaMax = absDeg;
  }

  // Calibrated surrogate matching Table 1 key anchors:
  // Baseline: St=0.2, h0c=1.0, theta0=15, psi=90 => eta=75.2%, CT=0.321
  // Large heave: St=0.2, h0c=3.0, theta0=15, psi=90 => eta=85.9%, CT=0.450
  // Regime inversion past St=0.25: at St=0.5, h0c=0.75 => eta=44.0%, CT=2.236 vs h0c=3 => eta=23.0%, CT=1.173
  // Phase optimum: psi=105..120 => +2.3% over 90 deg; psi=180 => eta~25.2%
  const stPeak = 0.195;
  const heaveGain = St <= 0.25
    ? 0.709 + 0.15 * (1 - Math.exp(-1.2 * (h0c - 0.75))) * (1 - (St - 0.1) / 0.22)
    : 0.44 - 0.095 * (h0c - 0.75);

  // Smooth Strouhal envelope calibrated across St in [0.1, 0.7]
  let stCurve;
  if (St < stPeak) {
    const u = (St - 0.08) / (stPeak - 0.08);
    stCurve = 0.25 + 0.502 * Math.sin(Math.max(0, Math.min(1, u)) * Math.PI * 0.5);
  } else {
    const decay = 1.65 + 0.48 * (h0c - 0.75);
    stCurve = 0.752 * Math.exp(-decay * (St - stPeak));
  }

  const hBonus = St < 0.25
    ? 1 + (0.142 * Math.tanh(0.85 * (h0c - 1.0))) * Math.max(0, 1 - Math.abs(St - 0.2) / 0.12)
    : 1 - 0.18 * Math.max(0, h0c - 0.75) * Math.min(1, (St - 0.25) / 0.25);

  const thetaFactor = Math.max(0.55, 1 - 0.0019 * Math.pow(theta0Deg - 17.5, 2));
  const phaseFactor = Math.max(0.28, 1 + 0.032 * Math.cos((psiDeg - 108) * Math.PI / 180) - 0.36 * Math.pow(Math.max(0, Math.abs(psiDeg - 108) - 25) / 72, 2));

  let eta = stCurve * hBonus * thetaFactor * phaseFactor;
  eta = Math.max(0.05, Math.min(0.875, eta));

  // Thrust coefficient CT: scales roughly quadratically with St, boosted at smaller theta0 and phase ~110-120
  const ctBase = (7.2 * St * St + 0.04) * (0.85 + 0.18 * Math.min(1.5, h0c) * (St < 0.35 ? 1 : 0.75));
  const ctPitch = Math.max(0.22, 1.38 - 0.025 * theta0Deg);
  const ctPhase = Math.max(0.45, 1 + 0.22 * Math.sin(((psiDeg - 75) / 90) * Math.PI * 0.6));
  const CT = Math.max(0.005, ctBase * ctPitch * ctPhase * (St <= 0.2 ? 0.92 : 1.0));

  const regime = alphaMax > 26 ? '2P / LEV Deep Stall' : alphaMax > 14 ? '2S Optimal Vortex Jet' : 'Low-AoA Attached';
  return { eta, CT, alphaMax, regime, heaveHint: heaveGain };
}

// Costa et al. (2019 MEDER / 2022 MESA) — 2R & 3R Spatial-Cam Flapper Synthesis
export function synthesize2RCam(alpha0Deg, deltaDeg, lambda1 = 0.1) {
  const a0 = (alpha0Deg * Math.PI) / 180;
  const D = (deltaDeg * Math.PI) / 180;
  const lambda2 = Math.sqrt(Math.max(1e-8, lambda1 * lambda1 + a0 * a0 - 2 * a0 * lambda1 * Math.cos(D)));
  const diskDeltaRad = Math.atan2(a0 * Math.sin(D), a0 * Math.cos(D) - lambda1);
  return {
    lambda1,
    lambda2,
    diskDeltaDeg: (diskDeltaRad * 180) / Math.PI,
    diskDeltaRad
  };
}

// Labriform Glyph + Geneva kinematics (Costa et al. 2022 Robotics)
export function glyphGenevaState(thetaMotor) {
  // Quick-return oscillating glyph: 3:1 recovery-to-power duration ratio
  // b = 1, h = sqrt(2) approximation for 90-deg sweep from phi=45 to 135 deg
  const b = 1.0;
  const h = 1.4142;
  const denom = b * Math.cos(thetaMotor);
  // Smooth continuous quick-return yaw angle gamma in [45 deg, 135 deg]
  // Using geometric phase mapping: power stroke spans 90 deg of motor rotation (3:1 ratio!)
  const phiMod = ((thetaMotor % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const u = phiMod / (2 * Math.PI); // 0..1
  let gammaDeg, pitchDeg, phaseLabel;
  if (u < 0.25) {
    // Phase 1: Power stroke (fast backward sweep 45 -> 135 deg in 25% of cycle = 3:1 speed!)
    const p = u / 0.25;
    gammaDeg = 45 + 90 * (0.5 - 0.5 * Math.cos(p * Math.PI));
    pitchDeg = 90;
    phaseLabel = 'Phase 1: Power Stroke (Broadside 90°)';
  } else if (u < 0.42) {
    // Phase 2: Feathering transition
    const p = (u - 0.25) / 0.17;
    gammaDeg = 135 - 26.5 * p;
    pitchDeg = 90 * (1 - p);
    phaseLabel = 'Phase 2: Geneva Feathering (90°→0°)';
  } else if (u < 0.83) {
    // Phase 3: Feathered main recovery
    const p = (u - 0.42) / 0.41;
    gammaDeg = 108.5 - 37.0 * p;
    pitchDeg = 0;
    phaseLabel = 'Phase 3: Feathered Recovery (0°)';
  } else {
    // Phase 4: Unfeathering
    const p = (u - 0.83) / 0.17;
    gammaDeg = 71.5 - 26.5 * p;
    pitchDeg = 90 * p;
    phaseLabel = 'Phase 4: Geneva Unfeathering (0°→90°)';
  }
  return {
    gammaDeg,
    gammaRad: (gammaDeg * Math.PI) / 180,
    pitchDeg,
    pitchRad: (pitchDeg * Math.PI) / 180,
    phaseLabel,
    glyphAux: Math.atan2(-(h + b * Math.sin(thetaMotor)), denom)
  };
}

// === Canvas Helpers (Theme-Aware for Light & Dark Mode) ===
export function getCanvasPalette() {
  const dark = document.documentElement.dataset.theme === 'dark';
  if (dark) {
    return {
      dark: true,
      bg: '#111821',
      panel2: '#162333',
      water: '#0c1622',
      grid: 'rgba(148, 163, 184, 0.14)',
      axis: 'rgba(226, 232, 238, 0.32)',
      border: '#27323e',
      text: '#e2e8ee',
      muted: '#93a2b1',
      accent: '#3bc9db',
      accentSoft: 'rgba(59, 201, 219, 0.16)',
      ok: '#51cf66',
      okSoft: 'rgba(81, 207, 102, 0.16)',
      bad: '#ff6b6b',
      badSoft: 'rgba(255, 107, 107, 0.18)',
      warn: '#ffb547',
      c1: '#4dabf7',
      c2: '#ff922b',
      c3: '#51cf66',
      c4: '#f06595',
      c5: '#9775fa'
    };
  }
  return {
    dark: false,
    bg: '#ffffff',
    panel2: '#ffffff',
    water: '#eef6f8',
    grid: 'rgba(19, 32, 43, 0.08)',
    axis: 'rgba(19, 32, 43, 0.28)',
    border: '#dbe2e9',
    text: '#13202b',
    muted: '#526373',
    accent: '#0b7285',
    accentSoft: 'rgba(11, 114, 133, 0.13)',
    ok: '#2b8a3e',
    okSoft: 'rgba(43, 138, 62, 0.12)',
    bad: '#c92a2a',
    badSoft: 'rgba(201, 42, 42, 0.14)',
    warn: '#b45309',
    c1: '#1c7ed6',
    c2: '#e8590c',
    c3: '#2f9e44',
    c4: '#c2255c',
    c5: '#7048e8'
  };
}

export function setupHiDPICanvas(canvas, logicalW, logicalH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(logicalW * dpr);
  canvas.height = Math.round(logicalH * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function drawLineChart(ctx, rect, seriesList, opts = {}) {
  const pal = getCanvasPalette();
  const { x, y, w, h } = rect;
  const padL = opts.padL ?? 52;
  const padR = opts.padR ?? 18;
  const hasLegend = seriesList.some(s => s.label);
  const padT = opts.padT ?? (opts.title && hasLegend ? 46 : (opts.title || hasLegend ? 28 : 16));
  const padB = opts.padB ?? (opts.xLabel ? 38 : 24);
  const pw = w - padL - padR;
  const ph = h - padT - padB;

  ctx.save();
  ctx.fillStyle = opts.bg || pal.bg;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, w, h);

  const xMin = opts.xMin ?? 0;
  const xMax = opts.xMax ?? 1;
  let yMin = opts.yMin;
  let yMax = opts.yMax;
  if (yMin === undefined || yMax === undefined) {
    let lo = Infinity, hi = -Infinity;
    for (const s of seriesList) {
      for (const pt of s.data) {
        if (pt.y < lo) lo = pt.y;
        if (pt.y > hi) hi = pt.y;
      }
    }
    if (!Number.isFinite(lo)) { lo = -1; hi = 1; }
    if (Math.abs(hi - lo) < 1e-6) { lo -= 1; hi += 1; }
    const margin = (hi - lo) * 0.12;
    if (yMin === undefined) yMin = lo - margin;
    if (yMax === undefined) yMax = hi + margin;
  }

  const xSpan = Math.max(1e-9, xMax - xMin);
  const mapX = vx => x + padL + ((vx - xMin) / xSpan) * pw;
  const mapY = vy => y + padT + ph - ((vy - yMin) / Math.max(1e-9, yMax - yMin)) * ph;

  if (opts.band) {
    const yTop = Math.max(y + padT, Math.min(y + padT + ph, mapY(opts.band.max)));
    const yBot = Math.max(y + padT, Math.min(y + padT + ph, mapY(opts.band.min)));
    ctx.fillStyle = opts.band.color || pal.okSoft;
    ctx.fillRect(x + padL, yTop, pw, yBot - yTop);
  }

  // Vertical gridlines & numerical X-axis ticks
  const xTicks = opts.xTicks ?? 5;
  const xDecimals = opts.xDecimals ?? (xSpan >= 10 ? 0 : xSpan >= 2 ? 1 : 2);
  ctx.strokeStyle = pal.grid;
  ctx.lineWidth = 1;
  ctx.font = '10.5px JetBrains Mono, monospace';
  ctx.fillStyle = pal.muted;
  for (let i = 0; i <= xTicks; i++) {
    const vx = xMin + (i / xTicks) * (xMax - xMin);
    const px = mapX(vx);
    ctx.beginPath();
    ctx.moveTo(px, y + padT);
    ctx.lineTo(px, y + padT + ph);
    ctx.stroke();
    ctx.textAlign = i === 0 ? 'left' : i === xTicks ? 'right' : 'center';
    ctx.fillText(vx.toFixed(xDecimals), px, y + padT + ph + 14);
  }

  // Horizontal gridlines & numerical Y-axis ticks
  const yTicks = 4;
  ctx.font = '11px JetBrains Mono, monospace';
  for (let i = 0; i <= yTicks; i++) {
    const val = yMin + (i / yTicks) * (yMax - yMin);
    const py = mapY(val);
    ctx.beginPath();
    ctx.moveTo(x + padL, py);
    ctx.lineTo(x + padL + pw, py);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(val.toFixed(opts.yDecimals ?? 2), x + padL - 6, py + 3);
  }

  if (yMin < 0 && yMax > 0) {
    const zy = mapY(0);
    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(x + padL, zy);
    ctx.lineTo(x + padL + pw, zy);
    ctx.stroke();
  }

  if (opts.title) {
    ctx.fillStyle = pal.text;
    ctx.font = '600 12px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(opts.title, x + padL, y + 16);
  }
  if (opts.xLabel) {
    ctx.fillStyle = pal.muted;
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(opts.xLabel, x + padL + pw / 2, y + h - 6);
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(x + padL, y + padT, pw, ph);
  ctx.clip();

  for (const s of seriesList) {
    if (!s.data || s.data.length === 0) continue;
    ctx.strokeStyle = s.color || pal.accent;
    ctx.lineWidth = s.width || 2;
    ctx.setLineDash(s.dash || []);
    ctx.beginPath();
    s.data.forEach((pt, idx) => {
      const px = mapX(pt.x);
      const py = mapY(pt.y);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    if (s.fillNegative && yMin < 0) {
      const zy = mapY(0);
      ctx.fillStyle = s.fillNegative;
      ctx.beginPath();
      let active = false;
      s.data.forEach((pt, idx) => {
        const px = mapX(pt.x);
        const py = Math.max(zy, mapY(Math.min(0, pt.y)));
        if (idx === 0) ctx.moveTo(px, zy);
        ctx.lineTo(px, py);
        active = true;
      });
      if (active) {
        const lastX = mapX(s.data[s.data.length - 1].x);
        ctx.lineTo(lastX, zy);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  ctx.restore();

  // Left-aligned legend row cleanly below title
  let lx = x + padL;
  ctx.font = '500 11px Inter, sans-serif';
  ctx.textAlign = 'left';
  const legendY = opts.title ? y + 33 : y + 16;
  for (const s of seriesList) {
    if (!s.label) continue;
    const txt = `■ ${s.label}`;
    const tw = ctx.measureText(txt).width;
    ctx.fillStyle = s.color || pal.accent;
    ctx.fillText(txt, lx, legendY);
    lx += tw + 16;
  }

  ctx.restore();
}
