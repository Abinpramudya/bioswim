// Live Animated Technical Canvas Illustrations for Continuous Lesson Sections (11 figures @ 800x290)
import {
  BCF_MODES,
  lighthillWave,
  evaluateSpringCycle,
  glyphGenevaState,
  setupHiDPICanvas,
  getCanvasPalette,
  drawLineChart
} from '../physics/fishMath.js';
import { FIN_MIXER_HEIGHT, renderFinMixerControls, mountFinMixer } from './finMixer.js';

export const CANVAS_FIGURES = {
  'u1-p0-hydro': {
    height: FIN_MIXER_HEIGHT,
    title: 'Fin Mixer: Side, Top & Rear Views with Live Water Flow and 6-DOF Read-out',
    caption: 'Pick a preset or set each fin yourself. Blue streaks are water moving past the fish (in the fish’s own frame); coloured dots are the wash each fin throws off (green = tail jet, blue = pectoral down/upwash, red = flare eddies, orange = rowing puffs). The bars add up every fin’s force and moment into the 6-DOF wrench τ.',
    controlsHtml: renderFinMixerControls()
  },
  'u1-p2-wave': {
    title: 'Animated Lighthill Travelling Wave & Amplitude Envelope',
    caption: 'Switch between BCF swimming modes to compare active body fraction, quadratic amplitude growth ±(c₁x + c₂x²), and normalized lateral deflection y/L along the spine x/L.',
    controlsHtml: `
      <div class="figure-controls" data-fig-ctrl="u1-p2-wave">
        <button type="button" class="btn tiny-btn primary" data-val="carangiform">Carangiform</button>
        <button type="button" class="btn tiny-btn" data-val="thunniform">Thunniform (Tuna)</button>
        <button type="button" class="btn tiny-btn" data-val="anguilliform">Anguilliform (Eel)</button>
        <button type="button" class="btn tiny-btn" data-val="subcarangiform">Sub-Carangiform</button>
        <button type="button" class="btn tiny-btn" data-val="ostraciiform">Ostraciiform (Rigid Hinge)</button>
      </div>
    `
  },
  'u1-p3-wake': {
    title: 'Animated Vortex Wake Comparison: Bluff-Body Drag vs. Reverse von Kármán Jet',
    caption: 'Compare a stationary cylinder shedding drag-producing vortices against an oscillating caudal fin inducing a rearward thrust jet, highlighting sweep A and stride U/f.',
    controlsHtml: `
      <div class="figure-controls" data-fig-ctrl="u1-p3-wake">
        <button type="button" class="btn tiny-btn primary" data-val="thrust">Oscillating Fin (Reverse von Kármán Thrust)</button>
        <button type="button" class="btn tiny-btn" data-val="drag">Bluff Cylinder (Regular von Kármán Drag)</button>
      </div>
    `
  },
  'u2-p2-addedmass': {
    title: 'Fluid Added-Mass Coupling Around an Accelerating Caudal Fin',
    caption: 'Swirling water parcels accelerate alongside the fin blade: water rotational inertia Iam (0.0601 kg·m²) is 16.7× larger than the dry aluminum fin Ifin (0.0036 kg·m²).',
    controlsHtml: ''
  },
  'u3-p1-work': {
    title: 'Direct-Drive Servo Power Cycle: Driving Work (L⁺) vs. Braking Loss (L⁻)',
    caption: 'The fin sweeps in sync with instantaneous shaft power Pm(t): during stroke deceleration, water added mass pushes backward against the motor (red L⁻ regions).',
    controlsHtml: ''
  },
  'u3-p2-cam': {
    title: 'Kinematic Comparison: Scotch-Yoke Slider vs. Inclined Spatial Cam',
    caption: 'Both mechanisms convert continuous motor rotation φ = 2πft into sinusoidal tail sweep θ(t), but the spatial cam saves 25 mm of hull length and reaches 79.2% efficiency.',
    controlsHtml: ''
  },
  'u3-p3-spring': {
    title: 'Elastic Resonance: Inertial Added-Mass Torque vs. Torsion Spring Restoring Torque',
    caption: 'Toggle elastic assistance on/off to see spring torque +kθ cancel inertial torque Ieq·θ̈ at resonance f* = 1.67 Hz, eliminating negative braking work.',
    controlsHtml: `
      <div class="figure-controls" data-fig-ctrl="u3-p3-spring">
        <button type="button" class="btn tiny-btn primary" data-val="resonant">Spring Matched (k = 6.98 Nm/rad)</button>
        <button type="button" class="btn tiny-btn" data-val="none">No Spring (k = 0)</button>
      </div>
    `
  },
  'u4-p2-frames': {
    title: 'Rotating Chord/Normal Axes (c, n) Projecting to Ground Flume Axes (x, y)',
    caption: 'As the shaft rotates through θ(t), local strain-gage signals rotate through R(θ): recovered thrust pulses at 2f while lateral sway oscillates at f.',
    controlsHtml: ''
  },
  'u5-p1-recoil': {
    title: 'Free-Swimming Yaw Recoil: Compact Mass vs. Split-Ballast Flywheel',
    caption: 'Toggle ballast separation to observe how increasing yaw inertia Iz = 2mb·d² cuts head recoil oscillation by ~1/3 at constant total robot mass.',
    controlsHtml: `
      <div class="figure-controls" data-fig-ctrl="u5-p1-recoil">
        <button type="button" class="btn tiny-btn primary" data-val="split">Split Ballast (Low Recoil · -1/3)</button>
        <button type="button" class="btn tiny-btn" data-val="compact">Compact Center Mass (High Wobble)</button>
      </div>
    `
  },
  'u6-p1-foil': {
    title: 'Heaving + Pitching Foil: Relative Flow Vector Triangle & Effective AoA αi(t)',
    caption: 'Heave velocity −ṡ(t) tilts the incoming stream U into Vrel, while leading pitch ψ = 105° keeps |αi| safely below the 25° stall limit.',
    controlsHtml: ''
  },
  'u6-p4-labriform': {
    title: 'Labriform 3:1 Quick-Return Glyph + Geneva Feathering Pectoral Cycle',
    caption: 'One unidirectional motor drives a fast 90° broadside power stroke (25% of cycle = 3:1 speed) and a slow 0° edge-on recovery stroke (0.53 BL turnabout radius).',
    controlsHtml: ''
  },
  'u7-p4-hekf': {
    title: 'Harmonic EKF Signal Separation: Mean Surge ū(t) vs. 2f Tail Ripple',
    caption: 'The Heun-integrated 12-state Harmonic EKF isolates clean cycle-averaged speed ū from periodic 2f thrust ripples and sensor noise so NMPC commands stay chatter-free.',
    controlsHtml: ''
  }
};

export function mountCanvasFigure(canvas, figId, rootEl) {
  if (figId === 'u1-p0-hydro') return mountFinMixer(canvas, rootEl);
  let modeState = figId === 'u1-p2-wave' ? 'carangiform'
    : figId === 'u1-p3-wake' ? 'thrust'
    : figId === 'u3-p3-spring' ? 'resonant'
    : figId === 'u5-p1-recoil' ? 'split' : 'default';

  const ctrlBar = rootEl.querySelector(`[data-fig-ctrl="${figId}"]`);
  if (ctrlBar) {
    ctrlBar.querySelectorAll('button[data-val]').forEach(btn => {
      btn.addEventListener('click', () => {
        modeState = btn.dataset.val;
        ctrlBar.querySelectorAll('button[data-val]').forEach(b => b.classList.toggle('primary', b === btn));
        drawFrame(performance.now());
      });
    });
  }

  let rafId = null;
  let isVisible = true;
  let destroyed = false;
  const tStart = performance.now();

  const drawArrow = (ctx, x1, y1, x2, y2, color, lw = 2.2) => {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 3) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 8 * Math.cos(ang - 0.42), y2 - 8 * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - 8 * Math.cos(ang + 0.42), y2 - 8 * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const drawDoubleArrow = (ctx, x1, y1, x2, y2, color, lw = 1.6) => {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const head = (tx, ty, a) => {
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - 7 * Math.cos(a - 0.42), ty - 7 * Math.sin(a - 0.42));
      ctx.lineTo(tx - 7 * Math.cos(a + 0.42), ty - 7 * Math.sin(a + 0.42));
      ctx.closePath();
      ctx.fill();
    };
    head(x2, y2, ang);
    head(x1, y1, ang + Math.PI);
    ctx.restore();
  };

  const drawFrame = now => {
    const t = (now - tStart) / 1000;
    const W = 800;
    const H = (CANVAS_FIGURES[figId] && CANVAS_FIGURES[figId].height) || 290;
    const ctx = setupHiDPICanvas(canvas, W, H);
    const pal = getCanvasPalette();

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = pal.water;
    ctx.fillRect(0, 0, W, H);

    if (figId === 'u1-p2-wave') {
      const m = BCF_MODES[modeState] || BCF_MODES.carangiform;
      const x0 = 96, x1 = 740, midY = 148;
      const span = x1 - x0;
      const yScale = 300;
      const yTop = 58, yBot = 238;
      const startFrac = { anguilliform: 0.0, subcarangiform: 0.35, carangiform: 0.52, thunniform: 0.68, ostraciiform: 0.78 }[modeState] ?? 0.52;

      // Gridlines & normalized axes x/L and y/L
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = 0; i <= 5; i++) {
        const gx = x0 + (i / 5) * span;
        ctx.beginPath(); ctx.moveTo(gx, yTop); ctx.lineTo(gx, yBot); ctx.stroke();
      }
      for (const yl of [-0.2, -0.1, 0, 0.1, 0.2]) {
        const gy = midY - yl * yScale;
        ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(x1, gy); ctx.stroke();
      }

      // Envelope +/- curves
      const evalEnv = xn => {
        if (modeState === 'ostraciiform') return xn > 0.78 ? ((xn - 0.78) / 0.22) * 0.24 : 0;
        if (xn < startFrac) return 0;
        const s = (xn - startFrac) / (1 - startFrac);
        return m.c1 * s + m.c2 * s * s;
      };

      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const xn = i / 48;
        const py = midY - evalEnv(xn) * yScale;
        if (i === 0) ctx.moveTo(x0 + xn * span, py); else ctx.lineTo(x0 + xn * span, py);
      }
      for (let i = 48; i >= 0; i--) {
        const xn = i / 48;
        ctx.lineTo(x0 + xn * span, midY + evalEnv(xn) * yScale);
      }
      ctx.closePath();
      ctx.fillStyle = pal.accentSoft;
      ctx.fill();

      // Axis frame
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x0, yTop); ctx.lineTo(x0, yBot); ctx.lineTo(x1, yBot);
      ctx.stroke();

      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(x0, midY); ctx.lineTo(x1, midY); ctx.stroke();
      ctx.setLineDash([]);

      // Active spine wave
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const xn = i / 72;
        const yOff = lighthillWave(xn, t, { c1: m.c1, c2: m.c2, k: m.k, f: 1.4, mode: modeState });
        const px = x0 + xn * span, py = midY + yOff * yScale;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = pal.c2;
      ctx.lineWidth = 3.2;
      ctx.stroke();

      // Y-axis ticks & label
      ctx.fillStyle = pal.muted;
      ctx.font = '10.5px JetBrains Mono, monospace';
      ctx.textAlign = 'right';
      for (const yl of [0.2, 0.1, 0.0, -0.1, -0.2]) {
        const py = midY - yl * yScale;
        ctx.fillText((yl > 0 ? '+' : '') + yl.toFixed(1), x0 - 8, py + 3);
      }
      ctx.save();
      ctx.translate(22, midY);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center';
      ctx.font = '11px Inter, sans-serif';
      ctx.fillText('Lateral Deflection y / L', 0, 0);
      ctx.restore();

      // X-axis ticks & label
      ctx.font = '10.5px JetBrains Mono, monospace';
      for (let i = 0; i <= 5; i++) {
        const xv = i * 0.2;
        const px = x0 + xv * span;
        ctx.textAlign = i === 0 ? 'left' : i === 5 ? 'right' : 'center';
        ctx.fillText(xv.toFixed(1), px, yBot + 15);
      }
      ctx.textAlign = 'center';
      ctx.font = '11px Inter, sans-serif';
      ctx.fillText('Normalized Spine Position x / L', x0 + span / 2, H - 10);

      // Zone divider & header
      const hingeX = x0 + startFrac * span;
      ctx.strokeStyle = pal.c1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(hingeX, yTop); ctx.lineTo(hingeX, yBot); ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'left';
      ctx.fillStyle = pal.text;
      ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText(`Mode: ${m.name} (${m.example}) · Peak η ≈ ${Math.round(m.etaMax * 100)}%`, 18, 22);

      const badgeWave = 'TOP-DOWN VIEW (Spine Centerline)';
      ctx.font = '600 10.5px JetBrains Mono, monospace';
      const bww = ctx.measureText(badgeWave).width + 16;
      ctx.fillStyle = pal.panel2 || pal.bg;
      ctx.strokeStyle = pal.border; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(W - bww - 14, 8, bww, 20, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.accent; ctx.textAlign = 'right';
      ctx.fillText(badgeWave, W - 22, 21.5);

      ctx.textAlign = 'left';
      ctx.fillStyle = pal.muted;
      ctx.font = '11px JetBrains Mono, monospace';
      if (startFrac > 0.1) ctx.fillText('Rigid forebody', x0 + 8, 46);
      ctx.fillText('Active wave → V = fλ · Envelope ±(c₁x + c₂x²)', Math.min(400, hingeX + 8), 46);
      ctx.fillText('← Nose (x/L = 0)', x0, H - 10);
      ctx.textAlign = 'right';
      ctx.fillText('Tail Tip (x/L = 1) →', x0 + span, H - 10);

    } else if (figId === 'u1-p3-wake') {
      const isThrust = modeState === 'thrust';
      const midY = 148;
      const bodyX = 185;

      const drift = (t * 95) % 52;
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let gx = drift; gx < W; gx += 52) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }

      if (isThrust) {
        const ang = 0.42 * Math.sin(2 * Math.PI * 1.4 * t);
        const sweepHalfPx = 42;
        const tailTipX = bodyX + 64;

        ctx.save();
        ctx.translate(bodyX, midY);
        // Bilateral pectoral fins (top-down cue)
        [-1, 1].forEach(side => {
          ctx.beginPath();
          ctx.moveTo(-74, side * 20);
          ctx.quadraticCurveTo(-50, side * 38, -54, side * 32);
          ctx.lineTo(-54, side * 19);
          ctx.closePath();
          ctx.fillStyle = pal.accentSoft; ctx.fill();
          ctx.strokeStyle = pal.accent; ctx.lineWidth = 1.4; ctx.stroke();
        });
        // Streamlined top-down forebody hull + peduncle
        ctx.beginPath();
        ctx.moveTo(-124, 0);
        ctx.quadraticCurveTo(-92, -25, -48, -21);
        ctx.quadraticCurveTo(-12, -13, 0, -4);
        ctx.lineTo(0, 4);
        ctx.quadraticCurveTo(-12, 13, -48, 21);
        ctx.quadraticCurveTo(-92, 25, -124, 0);
        ctx.closePath();
        ctx.fillStyle = pal.panel || pal.bg; ctx.fill(); ctx.strokeStyle = pal.accent; ctx.lineWidth = 2; ctx.stroke();
        // Symmetric dorsal eyes
        [-1, 1].forEach(side => {
          ctx.beginPath(); ctx.arc(-96, side * 9, 3, 0, Math.PI * 2);
          ctx.fillStyle = pal.text; ctx.fill();
        });
        // Thin edge-on oscillating caudal fin blade (top-down view)
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.moveTo(0, -4); ctx.lineTo(62, -2.5); ctx.lineTo(62, 2.5); ctx.lineTo(0, 4); ctx.closePath();
        ctx.fillStyle = pal.okSoft; ctx.fill(); ctx.strokeStyle = pal.ok; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.restore();

        // Swim direction arrow ← U near nose
        drawArrow(ctx, bodyX - 130, midY, bodyX - 166, midY, pal.ok, 2);
        ctx.fillStyle = pal.ok; ctx.font = '600 10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Swim U', bodyX - 148, midY - 9);

        // Anatomy callouts below hull (clear of green thrust text at x >= 305)
        ctx.fillStyle = pal.muted; ctx.font = '10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Forebody & Pectorals', bodyX - 66, midY + 50);
        ctx.fillStyle = pal.ok;
        ctx.fillText('Caudal Blade', bodyX + 34, midY + 66);

        // Sweep A excursion lines + vertical dimension bracket
        ctx.strokeStyle = pal.c2;
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(tailTipX - 18, midY - sweepHalfPx); ctx.lineTo(tailTipX + 20, midY - sweepHalfPx);
        ctx.moveTo(tailTipX - 18, midY + sweepHalfPx); ctx.lineTo(tailTipX + 20, midY + sweepHalfPx);
        ctx.stroke();
        ctx.setLineDash([]);
        drawDoubleArrow(ctx, tailTipX + 10, midY - sweepHalfPx, tailTipX + 10, midY + sweepHalfPx, pal.c2, 1.8);
        ctx.fillStyle = pal.c2;
        ctx.font = '700 11px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Sweep A', tailTipX + 10, midY - sweepHalfPx - 9);

        // Rearward thrust jet arrow
        drawArrow(ctx, 305, midY, 725, midY, pal.ok, 2.6);

        // Vortices & Stride U/f bracket between consecutive CW vortices
        const spacing = 74; // half-cycle spacing -> full stride U/f = 2 * spacing = 148 px
        const cwPositions = [];
        for (let i = 0; i < 6; i++) {
          const vx = 310 + ((t * 105 + i * spacing) % (6 * spacing));
          const sign = i % 2 === 0 ? -1 : 1;
          const vy = midY + sign * 32;
          if (sign < 0) cwPositions.push(vx);
          ctx.beginPath(); ctx.arc(vx, vy, 13, 0, Math.PI * 2);
          ctx.strokeStyle = sign < 0 ? pal.c1 : pal.c2; ctx.lineWidth = 1.9; ctx.stroke();
          ctx.fillStyle = sign < 0 ? pal.c1 : pal.c2;
          ctx.font = '9.5px JetBrains Mono, monospace'; ctx.textAlign = 'center';
          ctx.fillText(sign < 0 ? 'CW' : 'CCW', vx, vy + 3);
        }

        cwPositions.sort((a, b) => a - b);
        let pairLeft = null;
        for (let i = 0; i < cwPositions.length - 1; i++) {
          if (cwPositions[i + 1] - cwPositions[i] > 120 && cwPositions[i + 1] - cwPositions[i] < 185) {
            pairLeft = cwPositions[i];
            break;
          }
        }
        if (pairLeft !== null) {
          const pairRight = pairLeft + spacing * 2;
          const bY = midY - 66;
          ctx.strokeStyle = pal.c1;
          ctx.lineWidth = 1.2;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(pairLeft, midY - 46); ctx.lineTo(pairLeft, bY - 6);
          ctx.moveTo(pairRight, midY - 46); ctx.lineTo(pairRight, bY - 6);
          ctx.stroke();
          ctx.setLineDash([]);
          drawDoubleArrow(ctx, pairLeft, bY, pairRight, bY, pal.c1, 1.8);
          ctx.fillStyle = pal.c1;
          ctx.font = '700 11px JetBrains Mono, monospace';
          ctx.textAlign = 'center';
          ctx.fillText('Stride U / f', (pairLeft + pairRight) / 2, bY - 9);
        }

        ctx.fillStyle = pal.ok;
        ctx.font = '600 11.5px JetBrains Mono, monospace';
        ctx.textAlign = 'left';
        ctx.fillText('Induced rearward jet → Forward thrust on fish!', 305, midY + 78);

        ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
        ctx.fillText('Reverse von Kármán Vortex Street (CW on top, CCW on bottom → Thrust Jet)', 18, 22);
      } else {
        ctx.beginPath(); ctx.arc(bodyX - 10, midY, 27, 0, Math.PI * 2);
        ctx.fillStyle = pal.badSoft; ctx.fill(); ctx.strokeStyle = pal.bad; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.fillStyle = pal.bad; ctx.font = '600 10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Bluff Cylinder', bodyX - 10, midY + 46);
        drawArrow(ctx, 680, midY, 275, midY, pal.bad, 2.6);
        ctx.fillStyle = pal.bad; ctx.font = '600 11.5px JetBrains Mono, monospace';
        ctx.textAlign = 'left';
        ctx.fillText('Velocity deficit wake ← Net drag slows body!', 295, midY + 78);

        for (let i = 0; i < 6; i++) {
          const vx = 265 + ((t * 95 + i * 76) % 456);
          const sign = i % 2 === 0 ? -1 : 1;
          const vy = midY + sign * 32;
          ctx.beginPath(); ctx.arc(vx, vy, 13, 0, Math.PI * 2);
          ctx.strokeStyle = sign < 0 ? pal.c2 : pal.c1; ctx.lineWidth = 1.9; ctx.stroke();
          ctx.fillStyle = sign < 0 ? pal.c2 : pal.c1;
          ctx.font = '9.5px JetBrains Mono, monospace'; ctx.textAlign = 'center';
          ctx.fillText(sign < 0 ? 'CCW' : 'CW', vx, vy + 3);
        }
        ctx.textAlign = 'left';
        ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
        ctx.fillText('Regular von Kármán Vortex Street (CCW on top, CW on bottom → Momentum Deficit)', 18, 22);
      }
      const badgeWake = 'TOP-DOWN VIEW (Horizontal Plane)';
      ctx.font = '600 10.5px JetBrains Mono, monospace';
      const bwk = ctx.measureText(badgeWake).width + 16;
      ctx.fillStyle = pal.panel2 || pal.bg;
      ctx.strokeStyle = pal.border; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(W - bwk - 14, 8, bwk, 20, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.accent; ctx.textAlign = 'right';
      ctx.fillText(badgeWake, W - 22, 21.5);

    } else if (figId === 'u2-p2-addedmass') {
      const cx = 205, cy = 152;
      const theta = 0.42 * Math.sin(2 * Math.PI * 1.3 * t);
      const omegaInst = 0.42 * 2 * Math.PI * 1.3 * Math.cos(2 * Math.PI * 1.3 * t);

      ctx.strokeStyle = pal.border;
      ctx.strokeRect(10, 10, 390, H - 20);

      ctx.save();
      ctx.translate(cx - 56, cy);
      ctx.rotate(theta);
      ctx.beginPath();
      ctx.ellipse(64, 0, 68, 34, 0, 0, Math.PI * 2);
      ctx.fillStyle = pal.accentSoft;
      ctx.fill();
      ctx.strokeStyle = pal.accent;
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = pal.c2;
      ctx.fillRect(0, -4, 122, 8);
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fillStyle = pal.text; ctx.fill();

      drawArrow(ctx, 88, 0, 88, -omegaInst * 14, pal.c1, 2.4);
      ctx.restore();

      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText('Water Parcel Entrained Around Fin', 22, 32);
      ctx.fillStyle = pal.muted; ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText('Dashed cloud = accelerated water mass Iam', 22, H - 22);

      ctx.fillStyle = pal.bg;
      ctx.fillRect(412, 10, 378, H - 20);
      ctx.strokeStyle = pal.border;
      ctx.strokeRect(412, 10, 378, H - 20);
      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText('Rotational Inertia Split (DORI Fin)', 428, 32);

      ctx.fillStyle = pal.accent;
      ctx.fillRect(430, 82, 320, 42);
      ctx.fillStyle = pal.text; ctx.font = '600 11px JetBrains Mono, monospace';
      ctx.fillText('Water Added Mass Iam: 0.0601 kg·m² (94.3%)', 430, 70);

      ctx.fillStyle = pal.c2;
      ctx.fillRect(430, 174, 20, 42);
      ctx.fillStyle = pal.text;
      ctx.fillText('Dry Aluminum Fin Ifin: 0.0036 kg·m² (5.7%)', 430, 162);
      ctx.fillStyle = pal.ok;
      ctx.fillText('Iam is 16.7× larger than dry fin!', 430, 250);

    } else if (figId === 'u3-p1-work') {
      const cyc = evaluateSpringCycle(1.67, 0);
      const phi = (t * 2 * Math.PI * 0.55) % (2 * Math.PI);
      const idx = Math.min(cyc.phiArr.length - 1, Math.floor((phi / (2 * Math.PI)) * cyc.phiArr.length));
      const theta = 0.35 * Math.cos(phi);

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = pal.border;
      ctx.strokeRect(10, 10, 230, H - 20);
      ctx.save();
      ctx.translate(78, H / 2);
      ctx.rotate(theta);
      ctx.fillStyle = cyc.Pm_arr[idx] < 0 ? pal.bad : pal.ok;
      ctx.fillRect(0, -4.5, 118, 9);
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fillStyle = pal.text; ctx.fill();
      ctx.restore();

      ctx.fillStyle = pal.text; ctx.font = '600 12px Inter, sans-serif';
      ctx.fillText('Direct-Drive Fin', 22, 30);
      ctx.fillStyle = cyc.Pm_arr[idx] < 0 ? pal.bad : pal.ok;
      ctx.font = '600 11px JetBrains Mono, monospace';
      ctx.fillText(cyc.Pm_arr[idx] < 0 ? 'Braking Loss (Pm < 0)' : 'Driving Flow (Pm ≥ 0)', 22, H - 24);

      const pmRaw = cyc.phiArr.map((p, i) => ({ x: (p * 180) / Math.PI, y: cyc.Pm_arr[i] }));
      drawLineChart(ctx, { x: 250, y: 10, w: 540, h: H - 20 }, [
        { label: 'Motor Power Pm(φ) [W] (No Spring)', data: pmRaw, color: pal.accent, width: 2.2, fillNegative: pal.badSoft }
      ], { title: 'Red Regions = Negative Energy Wasted Decelerating Added Mass', xMin: 0, xMax: 360, xTicks: 6, xLabel: 'Phase φ (deg)', yDecimals: 1 });

    } else if (figId === 'u3-p2-cam') {
      const phi = (t * 2.4) % (2 * Math.PI);
      const thetaOut = 0.34 * Math.cos(phi);
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = pal.border; ctx.strokeRect(10, 10, 384, H - 20);
      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText('Scotch-Yoke Slider (ηm = 70.6%, +25 mm)', 24, 32);
      const sx = 115, sy = 152, rCrank = 42;
      const px = sx + rCrank * Math.cos(phi), py = sy + rCrank * Math.sin(phi);
      ctx.strokeStyle = pal.muted; ctx.beginPath(); ctx.arc(sx, sy, rCrank, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = pal.c2; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.c1; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(px, py - 46); ctx.lineTo(px, py + 46); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px, sy); ctx.lineTo(315, sy); ctx.stroke();
      ctx.fillStyle = pal.muted; ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText('Sliding slot friction & axial length', 24, H - 24);

      ctx.strokeStyle = pal.border; ctx.strokeRect(406, 10, 384, H - 20);
      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText('Spatial-Cam Swash Disk (ηm = 79.2%, Compact)', 420, 32);
      ctx.strokeStyle = pal.c1; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(445, sy); ctx.lineTo(545, sy); ctx.stroke();
      ctx.save();
      ctx.translate(545, sy);
      ctx.rotate(-0.32 * Math.cos(phi));
      ctx.fillStyle = pal.accentSoft; ctx.strokeStyle = pal.accent; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.ellipse(0, 0, 14, 54, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.translate(640, sy);
      ctx.rotate(thetaOut);
      ctx.fillStyle = pal.ok; ctx.fillRect(0, -4.5, 114, 9);
      ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fillStyle = pal.text; ctx.fill();
      ctx.restore();
      ctx.fillStyle = pal.ok; ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText('tan θ = (h/L)cos φ · direct rolling cam', 420, H - 24);

    } else if (figId === 'u3-p3-spring') {
      const k = modeState === 'resonant' ? 6.98 : 0;
      const cyc = evaluateSpringCycle(1.67, k);
      const pmPts = cyc.phiArr.map((p, i) => ({ x: (p * 180) / Math.PI, y: cyc.Pm_arr[i] }));
      const raw = evaluateSpringCycle(1.67, 0);
      const rawPts = raw.phiArr.map((p, i) => ({ x: (p * 180) / Math.PI, y: raw.Pm_arr[i] }));
      drawLineChart(ctx, { x: 0, y: 0, w: W, h: H }, [
        { label: 'Unassisted (k=0)', data: rawPts, color: pal.muted, dash: [4, 4], width: 1.8 },
        { label: modeState === 'resonant' ? 'Tuned Spring k*=6.98 (Pm ≥ 0)' : 'Current k=0', data: pmPts, color: pal.ok, width: 2.5, fillNegative: pal.badSoft }
      ], {
        title: `Motor Power Cycle at f* = 1.67 Hz · Negative Braking Fraction = ${modeState === 'resonant' ? '0.0%' : '8.9%'}`,
        xMin: 0, xMax: 360, xTicks: 6, xLabel: 'Shaft Angle φ (deg)', yDecimals: 1
      });

    } else if (figId === 'u4-p2-frames') {
      const phi = t * 2 * Math.PI * 0.9;
      const theta = 0.40 * Math.cos(phi);
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = pal.border; ctx.strokeRect(10, 10, 290, H - 20);

      const cx = 112, cy = 152;
      ctx.strokeStyle = pal.muted; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(cx - 60, cy); ctx.lineTo(285, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 44); ctx.lineTo(cx, 250); ctx.stroke();
      ctx.setLineDash([]);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(theta);
      ctx.beginPath(); ctx.ellipse(54, 0, 58, 13, 0, 0, Math.PI * 2);
      ctx.fillStyle = pal.accentSoft; ctx.fill(); ctx.strokeStyle = pal.accent; ctx.lineWidth = 2.2; ctx.stroke();
      drawArrow(ctx, 0, 0, 114, 0, pal.c1, 2.2);
      drawArrow(ctx, 0, 0, 0, -82, pal.c2, 2.2);
      ctx.restore();

      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText('Rotating Foil (c, n) → Ground (x, y)', 22, 30);

      const tPts = [], lPts = [];
      for (let i = 0; i <= 120; i++) {
        const d = i * 3;
        const r = (d * Math.PI) / 180;
        tPts.push({ x: d, y: 0.9 + 0.7 * Math.cos(2 * r) });
        lPts.push({ x: d, y: 2.2 * Math.sin(r) });
      }
      drawLineChart(ctx, { x: 312, y: 10, w: 478, h: H - 20 }, [
        { label: 'Recovered Thrust Fx (2f)', data: tPts, color: pal.ok, width: 2.4 },
        { label: 'Lateral Sway Fy (f)', data: lPts, color: pal.c2, dash: [4, 3], width: 1.9 }
      ], { title: 'Harmonic Separation After Rotation R(θ)', xMin: 0, xMax: 360, xTicks: 6, xLabel: 'Beat Phase (deg)', yDecimals: 1 });

    } else if (figId === 'u5-p1-recoil') {
      const ampDeg = modeState === 'split' ? 2.4 : 8.5;
      const tailAng = 0.34 * Math.sin(2 * Math.PI * 1.6 * t);
      const yawRad = ((ampDeg * Math.PI) / 180) * Math.sin(2 * Math.PI * 1.6 * t + 0.45);
      const midY = 154;

      ctx.strokeStyle = pal.axis; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(55, midY); ctx.lineTo(745, midY); ctx.stroke();
      ctx.setLineDash([]);

      ctx.save();
      ctx.translate(365, midY);
      ctx.rotate(yawRad);
      ctx.beginPath(); ctx.ellipse(-55, 0, 148, 36, 0, 0, Math.PI * 2);
      ctx.fillStyle = pal.accentSoft; ctx.fill(); ctx.strokeStyle = pal.accent; ctx.lineWidth = 2.2; ctx.stroke();

      const bOff = modeState === 'split' ? 108 : 22;
      ctx.fillStyle = pal.c1;
      ctx.fillRect(-55 - bOff - 12, -12, 24, 24);
      ctx.fillRect(-55 + bOff - 12, -12, 24, 24);

      ctx.save();
      ctx.translate(93, 0);
      ctx.rotate(tailAng);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(78, -24); ctx.lineTo(66, 0); ctx.lineTo(78, 24); ctx.closePath();
      ctx.fillStyle = pal.c2; ctx.fill();
      ctx.restore();
      ctx.restore();

      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText(modeState === 'split'
        ? `Split Ballast (±d = 0.28 m) → High Iz cuts head wobble to ±2.4°`
        : `Compact Center Ballast → Low Iz causes heavy head yaw wobble ±8.5°`, 18, 26);
      ctx.fillStyle = pal.muted; ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText('Blue squares = equal-mass neutral ballast blocks', 18, H - 20);

    } else if (figId === 'u6-p1-foil') {
      const wt = t * 2 * Math.PI * 0.9;
      const heaveY = 50 * Math.sin(wt);
      const sDotNorm = 0.65 * Math.cos(wt);
      const pitchRad = 0.30 * Math.sin(wt + (105 * Math.PI) / 180);
      const cx = 395, cy = 148 + heaveY;

      ctx.strokeStyle = pal.grid; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(cx, 32); ctx.lineTo(cx, 258); ctx.stroke();
      ctx.setLineDash([]);

      drawArrow(ctx, cx - 150, cy, cx - 14, cy, pal.muted, 2.2);
      drawArrow(ctx, cx - 150, cy - sDotNorm * 78, cx - 150, cy, pal.c1, 2.2);
      drawArrow(ctx, cx - 150, cy - sDotNorm * 78, cx - 14, cy, pal.c2, 2.6);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-pitchRad);
      ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(14, -17, 78, 0); ctx.quadraticCurveTo(14, 17, -34, 0); ctx.closePath();
      ctx.fillStyle = pal.okSoft; ctx.fill(); ctx.strokeStyle = pal.ok; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.restore();

      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText('Inflow U (gray) + Vertical −ṡ (blue) = Relative Velocity Vrel (orange)', 18, 24);
      ctx.fillStyle = pal.ok; ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText('Effective AoA αi = α(t) − atan(ṡ/U) kept < 25° (no stall)', 18, H - 18);

    } else if (figId === 'u6-p4-labriform') {
      const phi = (t * 2.1) % (2 * Math.PI);
      const st = glyphGenevaState(phi);
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = pal.border; ctx.strokeRect(10, 10, 320, H - 20);

      const px = 132, py = 148;
      ctx.fillStyle = pal.panel2 || pal.water;
      ctx.fillRect(32, 76, 100, 144);
      ctx.strokeStyle = pal.accent; ctx.strokeRect(32, 76, 100, 144);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate((st.gammaDeg - 90) * (Math.PI / 180));
      const bladeThickness = st.pitchDeg > 45 ? 18 : 6;
      ctx.fillStyle = st.pitchDeg > 45 ? pal.okSoft : pal.accentSoft;
      ctx.strokeStyle = st.pitchDeg > 45 ? pal.ok : pal.accent;
      ctx.lineWidth = 2.2;
      ctx.fillRect(0, -bladeThickness / 2, 138, bladeThickness);
      ctx.strokeRect(0, -bladeThickness / 2, 138, bladeThickness);
      ctx.restore();

      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText('Animated Pectoral Feathering Blade', 22, 30);
      ctx.fillStyle = st.pitchDeg > 45 ? pal.ok : pal.c1;
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText(st.phaseLabel, 22, H - 22);

      const gammaPts = [], pitchPts = [];
      for (let i = 0; i <= 120; i++) {
        const d = i * 3;
        const g = glyphGenevaState((d * Math.PI) / 180);
        gammaPts.push({ x: d, y: g.gammaDeg });
        pitchPts.push({ x: d, y: g.pitchDeg });
      }
      drawLineChart(ctx, { x: 342, y: 10, w: 448, h: H - 20 }, [
        { label: 'Glyph Sweep γ(deg)', data: gammaPts, color: pal.accent, width: 2.3 },
        { label: 'Geneva Feather (deg)', data: pitchPts, color: pal.c2, width: 2.1 }
      ], { title: '3:1 Quick-Return vs. 90°/0° Feathering', xMin: 0, xMax: 360, xTicks: 6, xLabel: 'Motor Angle (deg)', yDecimals: 0 });

    } else if (figId === 'u7-p4-hekf') {
      const rawPts = [], meanPts = [];
      const phaseShift = t * 1.4;
      for (let i = 0; i <= 120; i++) {
        const x = (i / 120) * 4.0;
        const uMean = 0.28 + 0.72 * (1 - Math.exp(-0.9 * x));
        const ripple = 0.08 * Math.sin(4 * Math.PI * 1.6 * (x + phaseShift * 0.25));
        const noise = 0.025 * Math.sin(37 * x);
        meanPts.push({ x, y: uMean });
        rawPts.push({ x, y: uMean + ripple + noise });
      }
      drawLineChart(ctx, { x: 0, y: 0, w: W, h: H }, [
        { label: 'Raw Measured u(t) (with 2f tail ripple)', data: rawPts, color: pal.muted, width: 1.6 },
        { label: 'Harmonic EKF Mean ū(t) (Clean NMPC Input)', data: meanPts, color: pal.ok, width: 2.8 }
      ], { title: 'Harmonic EKF Filtering Out 2f Oscillations (heun.m)', xMin: 0, xMax: 4, xTicks: 4, yMin: 0, yMax: 1.25, xLabel: 'Time (s)', yDecimals: 2 });
    }
  };

  const loop = now => {
    if (destroyed || !isVisible) {
      rafId = null;
      return;
    }
    drawFrame(now);
    rafId = requestAnimationFrame(loop);
  };

  let io = null;
  if (typeof IntersectionObserver === 'function') {
    io = new IntersectionObserver(entries => {
      const entry = entries[0];
      isVisible = Boolean(entry?.isIntersecting);
      if (isVisible && !rafId && !destroyed) {
        rafId = requestAnimationFrame(loop);
      }
    }, { threshold: 0.01 });
    io.observe(canvas);
  }

  drawFrame(performance.now());
  rafId = requestAnimationFrame(loop);

  return () => {
    destroyed = true;
    if (rafId) cancelAnimationFrame(rafId);
    io?.disconnect();
  };
}
