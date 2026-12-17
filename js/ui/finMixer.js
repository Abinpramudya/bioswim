// Fin Combination Mixer & Per-DOF Split Simulators (§01.1 / §01.3)
// Shared physics, particle wash, and 3-plane rendering (Side x–z, Top x–y, Rear y–z)
// grounded in Fossen (2011) body-frame wrench τ = [X, Y, Z, K, M, N].
import { setupHiDPICanvas, getCanvasPalette } from '../physics/fishMath.js';

export const FIN_MIXER_HEIGHT = 490;
const W = 800;
const H = FIN_MIXER_HEIGHT;
const SPEED_PX = 110; // px/s of relative water speed per unit of forward speed

const P_SIDE = { x: 8, y: 32, w: 388, h: 208 };
const P_TOP = { x: 404, y: 32, w: 388, h: 208 };
const P_REAR = { x: 8, y: 248, w: 262, h: 202 };
const P_DOF = { x: 278, y: 248, w: 514, h: 202 };
const P_STRIP = { x: 8, y: 456, w: 784, h: 28 };

const PEC_OPTS = [
  ['tuck', 'Tucked'],
  ['up', 'Tilt up'],
  ['down', 'Tilt down'],
  ['flare', 'Flare (brake)'],
  ['row', 'Row (paddle)']
];

export const FIN_GROUPS = [
  { key: 'caudal', label: 'Caudal (tail)', opts: [['off', 'Off'], ['beat', 'Beat'], ['fast', 'Fast beat'], ['biasL', 'Bias → turn left'], ['biasR', 'Bias → turn right']] },
  { key: 'pecL', label: 'Left pectoral', opts: PEC_OPTS },
  { key: 'pecR', label: 'Right pectoral', opts: PEC_OPTS },
  { key: 'keels', label: 'Dorsal + anal', opts: [['raised', 'Raised'], ['folded', 'Folded']] },
  { key: 'bladder', label: 'Swim bladder', opts: [['neutral', 'Neutral (B = W)'], ['inflate', 'Inflate (B > W)'], ['deflate', 'Deflate (B < W)']] }
];

export const FIN_PRESETS = [
  { key: 'cruise', label: 'Cruise', state: { caudal: 'beat', pecL: 'tuck', pecR: 'tuck', keels: 'raised', bladder: 'neutral' } },
  { key: 'climb', label: 'Climb', state: { caudal: 'beat', pecL: 'up', pecR: 'up', keels: 'raised', bladder: 'neutral' } },
  { key: 'dive', label: 'Dive', state: { caudal: 'beat', pecL: 'down', pecR: 'down', keels: 'raised', bladder: 'neutral' } },
  { key: 'turnL', label: 'Turn left', state: { caudal: 'biasL', pecL: 'flare', pecR: 'tuck', keels: 'raised', bladder: 'neutral' } },
  { key: 'turnR', label: 'Turn right', state: { caudal: 'biasR', pecL: 'tuck', pecR: 'flare', keels: 'raised', bladder: 'neutral' } },
  { key: 'bankR', label: 'Bank right (roll)', state: { caudal: 'beat', pecL: 'up', pecR: 'down', keels: 'raised', bladder: 'neutral' } },
  { key: 'brake', label: 'Brake', state: { caudal: 'off', pecL: 'flare', pecR: 'flare', keels: 'raised', bladder: 'neutral' } },
  { key: 'hover', label: 'Hover / creep', state: { caudal: 'off', pecL: 'row', pecR: 'row', keels: 'raised', bladder: 'neutral' } },
  { key: 'rise', label: 'Rise (bladder)', state: { caudal: 'off', pecL: 'tuck', pecR: 'tuck', keels: 'raised', bladder: 'inflate' } },
  { key: 'sprint', label: 'Sprint (keels folded)', state: { caudal: 'fast', pecL: 'tuck', pecR: 'tuck', keels: 'folded', bladder: 'neutral' } }
];

export const DOF_SCENARIOS = {
  surge: {
    views: ['side', 'top'],
    opts: [
      { key: 'cruise', label: 'Cruise (+x)', state: { caudal: 'beat', pecL: 'tuck', pecR: 'tuck', keels: 'raised', bladder: 'neutral' } },
      { key: 'sprint', label: 'Sprint (+x fast)', state: { caudal: 'fast', pecL: 'tuck', pecR: 'tuck', keels: 'folded', bladder: 'neutral' } },
      { key: 'brake', label: 'Brake (−x)', state: { caudal: 'off', pecL: 'flare', pecR: 'flare', keels: 'raised', bladder: 'neutral' } }
    ]
  },
  heave: {
    views: ['side', 'rear'],
    opts: [
      { key: 'climb', label: 'Climb (Pecs ↑)', state: { caudal: 'beat', pecL: 'up', pecR: 'up', keels: 'raised', bladder: 'neutral' } },
      { key: 'dive', label: 'Dive (Pecs ↓)', state: { caudal: 'beat', pecL: 'down', pecR: 'down', keels: 'raised', bladder: 'neutral' } },
      { key: 'rise', label: 'Bladder Rise (U = 0)', state: { caudal: 'off', pecL: 'tuck', pecR: 'tuck', keels: 'raised', bladder: 'inflate' } }
    ]
  },
  yaw: {
    views: ['top', 'rear'],
    opts: [
      { key: 'turnL', label: 'Turn Left (−ψ)', state: { caudal: 'biasL', pecL: 'flare', pecR: 'tuck', keels: 'raised', bladder: 'neutral' } },
      { key: 'turnR', label: 'Turn Right (+ψ)', state: { caudal: 'biasR', pecL: 'tuck', pecR: 'flare', keels: 'raised', bladder: 'neutral' } },
      { key: 'wobble', label: 'Keels Folded (Recoil)', state: { caudal: 'fast', pecL: 'tuck', pecR: 'tuck', keels: 'folded', bladder: 'neutral' } }
    ]
  },
  roll: {
    views: ['rear', 'side'],
    opts: [
      { key: 'bankR', label: 'Bank Right (+φ)', state: { caudal: 'beat', pecL: 'up', pecR: 'down', keels: 'raised', bladder: 'neutral' } },
      { key: 'bankL', label: 'Bank Left (−φ)', state: { caudal: 'beat', pecL: 'down', pecR: 'up', keels: 'raised', bladder: 'neutral' } },
      { key: 'upright', label: 'Passive Upright (0°)', state: { caudal: 'beat', pecL: 'tuck', pecR: 'tuck', keels: 'raised', bladder: 'neutral' } }
    ]
  },
  hover: {
    views: ['top', 'side'],
    opts: [
      { key: 'hover', label: 'MPF Hover / Creep', state: { caudal: 'off', pecL: 'row', pecR: 'row', keels: 'raised', bladder: 'neutral' } },
      { key: 'pivotL', label: 'MPF Pivot Left', state: { caudal: 'off', pecL: 'tuck', pecR: 'row', keels: 'raised', bladder: 'neutral' } },
      { key: 'cruise', label: 'Contrast: BCF Cruise', state: { caudal: 'beat', pecL: 'tuck', pecR: 'tuck', keels: 'raised', bladder: 'neutral' } }
    ]
  }
};

const SHORT = { caudal: 'Tail', pecL: 'L pec', pecR: 'R pec', keels: 'Keels', bladder: 'Bladder' };
const DOFS = ['X', 'Y', 'Z', 'K', 'M', 'N'];
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const fmt = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}`;

export function computeFinWrench(s) {
  const parts = {};
  DOFS.forEach(d => { parts[d] = []; });
  const add = (d, src, v) => { if (Math.abs(v) > 1e-3) parts[d].push([src, v]); };

  const tail = { off: 0, beat: 1.0, fast: 1.5, biasL: 0.75, biasR: 0.75 }[s.caudal] ?? 0;
  add('X', 'caudal', tail);
  if (s.caudal === 'biasL') { add('N', 'caudal', -0.85); add('Y', 'caudal', 0.22); }
  if (s.caudal === 'biasR') { add('N', 'caudal', 0.85); add('Y', 'caudal', -0.22); }

  const flow = Math.min(1.2, 0.15 + 0.85 * tail);
  for (const side of ['pecL', 'pecR']) {
    const st = s[side];
    const y = side === 'pecL' ? -1 : 1;
    if (st === 'up' || st === 'down') {
      const L = (st === 'up' ? 1 : -1) * 0.55 * flow;
      add('Z', side, L);
      add('M', side, 0.5 * L);
      add('K', side, -y * 0.7 * L);
      add('X', side, -0.07 * flow);
    } else if (st === 'flare') {
      const D = 0.25 + 0.45 * flow;
      add('X', side, -D);
      add('N', side, y * 0.7 * D);
    } else if (st === 'row') {
      add('X', side, 0.3);
      add('N', side, -y * 0.35);
    }
  }
  if (s.keels === 'folded') add('X', 'keels', 0.08);
  if (s.bladder === 'inflate') add('Z', 'bladder', 0.6);
  if (s.bladder === 'deflate') add('Z', 'bladder', -0.6);

  const tau = {};
  DOFS.forEach(d => { tau[d] = parts[d].reduce((acc, [, v]) => acc + v, 0); });
  return { tau, parts, flow, tail, stab: s.keels === 'raised' ? 1 : 0.4 };
}

export function renderFinMixerControls() {
  const def = FIN_PRESETS[0].state;
  const btn = (attrs, label, on) => `<button type="button" class="btn tiny-btn${on ? ' primary' : ''}" ${attrs}>${label}</button>`;
  return `
    <div class="figure-ctrl-stack fin-mixer-ctrl" data-fig-ctrl="u1-p0-hydro">
      <div class="figure-ctrl-row">
        <span class="figure-ctrl-label">Presets</span>
        ${FIN_PRESETS.map((p, i) => btn(`data-preset="${p.key}"`, p.label, i === 0)).join('')}
      </div>
      ${FIN_GROUPS.map(g => `
        <div class="figure-ctrl-row">
          <span class="figure-ctrl-label">${g.label}</span>
          ${g.opts.map(([v, l]) => btn(`data-fin="${g.key}" data-val="${v}"`, l.replace('<', '&lt;').replace('>', '&gt;'), def[g.key] === v)).join('')}
        </div>
      `).join('')}
    </div>
  `;
}

export function renderDofScenarioControls(scenarioKey) {
  const sc = DOF_SCENARIOS[scenarioKey];
  if (!sc) return '';
  return `
    <div class="figure-controls" data-dof-ctrl="${scenarioKey}">
      ${sc.opts.map((o, i) => `<button type="button" class="btn tiny-btn${i === 0 ? ' primary' : ''}" data-opt="${o.key}">${o.label}</button>`).join('')}
    </div>
  `;
}

function arrow(ctx, x1, y1, x2, y2, color, lw = 2) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 5) return;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - 5 * Math.cos(ang), y2 - 5 * Math.sin(ang));
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 8 * Math.cos(ang - 0.45), y2 - 8 * Math.sin(ang - 0.45));
  ctx.lineTo(x2 - 8 * Math.cos(ang + 0.45), y2 - 8 * Math.sin(ang + 0.45));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function fitText(ctx, str, maxW) {
  if (ctx.measureText(str).width <= maxW) return str;
  let s = str;
  while (s.length > 1 && ctx.measureText(`${s}…`).width > maxW) s = s.slice(0, -1);
  return `${s}…`;
}

function label(ctx, color, text, x, y, align = 'left', font = '600 10px JetBrains Mono, monospace') {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
}

function rotGlyph(ctx, pal, x, y, val, text) {
  const on = Math.abs(val) > 0.05;
  const col = on ? pal.accent : pal.muted;
  ctx.save();
  ctx.globalAlpha = on ? 1 : 0.5;
  ctx.strokeStyle = col;
  ctx.fillStyle = col;
  ctx.lineWidth = 2;
  const r = 11;
  const a0 = -Math.PI * 0.85;
  const a1 = a0 + Math.PI * 1.5;
  ctx.beginPath();
  ctx.arc(x, y, r, a0, a1);
  ctx.stroke();
  const cw = val >= 0;
  const ae = cw ? a1 : a0;
  const ex = x + r * Math.cos(ae);
  const ey = y + r * Math.sin(ae);
  const tx = cw ? -Math.sin(ae) : Math.sin(ae);
  const ty = cw ? Math.cos(ae) : -Math.cos(ae);
  ctx.beginPath();
  ctx.moveTo(ex + tx * 6, ey + ty * 6);
  ctx.lineTo(ex - ty * 4.5, ey + tx * 4.5);
  ctx.lineTo(ex + ty * 4.5, ey - tx * 4.5);
  ctx.closePath();
  ctx.fill();
  label(ctx, col, text, x - r - 7, y + 4, 'right');
  ctx.restore();
}

function triad(ctx, pal, ox, oy, axes) {
  axes.forEach(([dx, dy, txt, lx, ly, align]) => {
    arrow(ctx, ox, oy, ox + dx, oy + dy, pal.muted, 1.3);
    label(ctx, pal.muted, txt, ox + lx, oy + ly, align, '9.5px JetBrains Mono, monospace');
  });
}

function panelFrame(ctx, pal, p) {
  ctx.fillStyle = pal.water;
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 8);
  ctx.fill();
  ctx.stroke();
}

function panelTitle(ctx, pal, p, title, shows, camera) {
  label(ctx, pal.accent, title, p.x + 10, p.y + 17, 'left', '700 10.5px JetBrains Mono, monospace');
  if (shows) label(ctx, pal.muted, shows, p.x + p.w - 10, p.y + 17, 'right', '9.5px JetBrains Mono, monospace');
  if (camera) label(ctx, pal.muted, camera, p.x + 10, p.y + 30, 'left', '9px JetBrains Mono, monospace');
}

function clipPanel(ctx, p) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(p.x + 1, p.y + 1, p.w - 2, p.h - 2, 7);
  ctx.clip();
}

function deflect(fx, fy, A, B, m) {
  if (Math.abs(fx) >= A) return [fx, fy];
  const yb = B * Math.sqrt(1 - (fx / A) ** 2);
  const ay = Math.abs(fy);
  if (ay >= yb + m) return [fx, fy];
  const sgn = fy >= 0 ? 1 : -1;
  return [fx, sgn * (yb + (ay / (yb + m)) * m)];
}

function finStroke(pal, st) {
  return st === 'flare' ? pal.bad : st === 'row' ? pal.c2 : st === 'tuck' ? pal.muted : pal.c1;
}

function seed(p, n) {
  const arr = [];
  for (let i = 0; i < n; i++) arr.push({ x: p.x + Math.random() * p.w, y: p.y + Math.random() * p.h, vx: 0, vy: 0 });
  return arr;
}

function stepWash(arr, dt, ax, ay) {
  for (let i = arr.length - 1; i >= 0; i--) {
    const q = arr[i];
    q.life -= dt;
    if (q.life <= 0) { arr.splice(i, 1); continue; }
    if (!q.ring) {
      const k = Math.min(1, 1.2 * dt);
      q.vx += (ax - q.vx) * k;
      q.vy += (ay - q.vy) * k;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
    }
  }
}

function drawWash(ctx, pal, arr) {
  for (const q of arr) {
    const a = clamp(q.life / q.max, 0, 1);
    ctx.globalAlpha = 0.85 * a;
    if (q.ring) {
      ctx.strokeStyle = pal[q.c];
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(q.x, q.y, 3 + (1 - a) * 24, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = pal[q.c];
      ctx.beginPath();
      ctx.arc(q.x, q.y, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function drawStreaks(ctx, pal, pts, mapFn) {
  ctx.strokeStyle = pal.c1;
  ctx.fillStyle = pal.c1;
  ctx.lineWidth = 1.3;
  ctx.globalAlpha = 0.5;
  for (const q of pts) {
    const [px, py] = mapFn ? mapFn(q.x, q.y) : [q.x, q.y];
    const sp = Math.hypot(q.vx, q.vy);
    if (sp < 6) {
      ctx.beginPath();
      ctx.arc(px, py, 1.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - q.vx * 0.07, py - q.vy * 0.07);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

function wrap(q, p) {
  if (q.x < p.x - 6) q.x += p.w + 12;
  else if (q.x > p.x + p.w + 6) q.x -= p.w + 12;
  if (q.y < p.y - 6) q.y += p.h + 12;
  else if (q.y > p.y + p.h + 6) q.y -= p.h + 12;
}

function countRate(rate, dt) {
  return Math.floor(rate * dt + Math.random());
}

function pushParticle(arr, q) {
  arr.push(q);
  if (arr.length > 260) arr.splice(0, arr.length - 260);
}

function createSim(initState, sideRect, topRect, rearRect) {
  const rearP = [];
  if (rearRect) {
    for (let i = 0; i < 46; i++) {
      rearP.push({
        x: (Math.random() - 0.5) * (rearRect.w * 0.94),
        y: (Math.random() - 0.5) * (rearRect.h * 0.92),
        vx: 0,
        vy: 0
      });
    }
  }
  return {
    state: { ...initState },
    mot: { u: 1, v: 0, wUp: 0, theta: 0, phi: 0, r: 0 },
    sideP: sideRect ? seed(sideRect, 60) : [],
    topP: topRect ? seed(topRect, 60) : [],
    rearP,
    wash: { side: [], top: [], rear: [] },
    tailPhase: 0,
    rowPhase: 0,
    lastHalf: 0,
    phiDraw: 0,
    yawWob: 0,
    bias: 0
  };
}

function stepSim(sim, wr, dt) {
  const { tau, tail, stab } = wr;
  const tg = {
    u: Math.sqrt(Math.max(0, tau.X)),
    v: tau.Y * 0.8,
    wUp: tau.Z * 0.7,
    theta: clamp(tau.M * 0.45, -0.22, 0.22),
    phi: clamp(tau.K * 0.6, -0.55, 0.55),
    r: clamp(tau.N, -1.3, 1.3)
  };
  const kS = 1 - Math.exp(-dt * 2.2);
  Object.keys(tg).forEach(k => { sim.mot[k] += (tg[k] - sim.mot[k]) * kS; });

  const omegaTail = { off: 0, beat: 2 * Math.PI * 1.6, fast: 2 * Math.PI * 2.5, biasL: 2 * Math.PI * 1.4, biasR: 2 * Math.PI * 1.4 }[sim.state.caudal] ?? 0;
  sim.tailPhase += omegaTail * dt;
  sim.rowPhase += 2 * Math.PI * 1.1 * dt;
  const wobble = (0.03 + (1 - stab) * 0.3) * tail;
  sim.phiDraw = sim.mot.phi + wobble * 0.7 * Math.sin(sim.tailPhase);
  sim.yawWob = wobble * 0.45 * Math.sin(sim.tailPhase + 0.6);
  sim.bias = sim.state.caudal === 'biasL' ? 1 : sim.state.caudal === 'biasR' ? -1 : 0;
}

function renderSidePanel(ctx, pal, p, sim, wr, dt) {
  const { state, mot, sideP, wash, tailPhase, rowPhase } = sim;
  const { parts, flow, tail } = wr;
  const C = { x: p.x + p.w * 0.515, y: p.y + p.h * 0.577 };
  const a = 92, b = 22;
  const th = mot.theta;
  const cs = Math.cos(th), sn = Math.sin(th);
  const toW = (x, y) => ({ x: C.x + x * cs - y * sn, y: C.y + x * sn + y * cs });
  const ax = mot.u * cs * SPEED_PX;
  const ay = (mot.u * sn + mot.wUp) * SPEED_PX;

  panelFrame(ctx, pal, p);
  clipPanel(ctx, p);
  for (const q of sideP) {
    q.vx = ax; q.vy = ay;
    q.x += ax * dt; q.y += ay * dt;
    wrap(q, p);
  }
  drawStreaks(ctx, pal, sideP, (x, y) => {
    const dx = x - C.x, dy = y - C.y;
    const fx = dx * cs + dy * sn;
    const fy = -dx * sn + dy * cs;
    const [gx, gy] = deflect(fx, fy, a + 10, b + 5, 22);
    return [C.x + gx * cs - gy * sn, C.y + gx * sn + gy * cs];
  });

  const finAng = st => (st === 'up' ? 0.45 : st === 'down' ? -0.45 : st === 'flare' ? 1.45
    : st === 'row' ? 0.2 + 0.55 * (1 - Math.cos(rowPhase)) : 0.12);
  const finLen = st => (st === 'tuck' ? 20 : st === 'flare' ? 28 : 32);
  const pivot = { x: -0.55 * a, y: 0.5 * b };
  const finTip = (st, off) => {
    const an = finAng(st), ln = finLen(st);
    return { x: pivot.x + off.x + ln * Math.cos(an), y: pivot.y + off.y + ln * Math.sin(an) };
  };
  const drawFin = (st, off, far) => {
    const an = finAng(st), ln = finLen(st);
    const wid = st === 'flare' ? 2 : 1;
    ctx.save();
    ctx.translate(pivot.x + off.x, pivot.y + off.y);
    ctx.rotate(an);
    ctx.beginPath();
    ctx.moveTo(0, -4 * wid);
    ctx.quadraticCurveTo(ln * 0.6, -5 * wid, ln, 0);
    ctx.quadraticCurveTo(ln * 0.5, 7 * wid, 0, 5 * wid);
    ctx.closePath();
    const col = finStroke(pal, st);
    ctx.globalAlpha = far ? 0.45 : 1;
    ctx.fillStyle = st === 'flare' ? pal.badSoft : pal.panel2 || pal.bg;
    ctx.fill();
    if (far) ctx.setLineDash([3, 2]);
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();
  };

  ctx.save();
  ctx.translate(C.x, C.y);
  ctx.rotate(th);
  drawFin(state.pecR, { x: 6, y: -3 }, true);

  const raised = state.keels === 'raised';
  ctx.fillStyle = pal.accentSoft;
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-0.15 * a, -b * 1.05);
  ctx.lineTo(raised ? 0.15 * a : 0.3 * a, raised ? -b * 2.5 : -b * 1.4);
  ctx.lineTo(0.4 * a, -b * 0.8);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0.35 * a, b * 0.85);
  ctx.lineTo(raised ? 0.52 * a : 0.6 * a, raised ? b * 1.9 : b * 1.15);
  ctx.lineTo(0.68 * a, b * 0.55);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  const fore = tail > 0 ? 0.72 + 0.28 * Math.abs(Math.cos(tailPhase)) : 1;
  ctx.beginPath();
  ctx.moveTo(0.95 * a, -b * 0.22);
  ctx.lineTo(a + 40 * fore, -34);
  ctx.lineTo(a + 24 * fore, 0);
  ctx.lineTo(a + 40 * fore, 34);
  ctx.lineTo(0.95 * a, b * 0.22);
  ctx.closePath();
  ctx.fillStyle = pal.okSoft; ctx.fill();
  ctx.strokeStyle = pal.ok; ctx.lineWidth = 1.8; ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-a, 0);
  ctx.bezierCurveTo(-a * 0.8, -b * 1.6, a * 0.1, -b * 1.5, a * 0.62, -b * 0.5);
  ctx.quadraticCurveTo(a * 0.85, -b * 0.28, a * 0.95, -b * 0.22);
  ctx.lineTo(a * 0.95, b * 0.22);
  ctx.quadraticCurveTo(a * 0.85, b * 0.28, a * 0.62, b * 0.5);
  ctx.bezierCurveTo(a * 0.1, b * 1.5, -a * 0.8, b * 1.6, -a, 0);
  ctx.closePath();
  ctx.fillStyle = pal.panel2 || pal.bg; ctx.fill();
  ctx.strokeStyle = pal.accent; ctx.lineWidth = 2.1; ctx.stroke();

  const bk = state.bladder === 'inflate' ? 1.35 : state.bladder === 'deflate' ? 0.6 : 1;
  ctx.beginPath();
  ctx.ellipse(-0.08 * a, -b * 0.3, 24 * bk, 7 * bk, 0, 0, Math.PI * 2);
  ctx.fillStyle = pal.c1; ctx.globalAlpha = 0.16; ctx.fill(); ctx.globalAlpha = 1;
  ctx.setLineDash([3, 2]); ctx.strokeStyle = pal.c1; ctx.lineWidth = 1.1; ctx.stroke(); ctx.setLineDash([]);

  ctx.beginPath(); ctx.arc(-0.74 * a, -b * 0.3, 3.6, 0, Math.PI * 2); ctx.fillStyle = pal.text; ctx.fill();
  ctx.beginPath(); ctx.arc(-0.52 * a, 0, 15, -0.8, 0.8); ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.2; ctx.stroke();
  drawFin(state.pecL, { x: 0, y: 0 }, false);
  ctx.restore();

  const pecSum = parts.Z.filter(([src]) => src !== 'bladder').reduce((acc, [, v]) => acc + v, 0);
  const nearTipF = finTip(state.pecL, { x: 0, y: 0 });
  const tipW = toW(nearTipF.x, nearTipF.y);
  ['pecL', 'pecR'].forEach(side => {
    const st = state[side];
    const ft = finTip(st, side === 'pecL' ? { x: 0, y: 0 } : { x: 6, y: -3 });
    const tp = toW(ft.x, ft.y);
    if (st === 'up' || st === 'down') {
      const n = countRate(18 * flow, dt);
      for (let i = 0; i < n; i++) pushParticle(wash.side, { x: tp.x, y: tp.y, vx: cs * 40 * flow, vy: (st === 'up' ? 70 : -70) * flow, life: 0.9, max: 0.9, c: 'c1' });
    } else if (st === 'flare') {
      const n = countRate(16, dt);
      for (let i = 0; i < n; i++) pushParticle(wash.side, { x: tp.x, y: tp.y, vx: ax * 0.3 + (Math.random() - 0.5) * 50, vy: (Math.random() - 0.5) * 50, life: 0.8, max: 0.8, c: 'bad' });
    } else if (st === 'row' && Math.sin(rowPhase) > 0) {
      const n = countRate(20, dt);
      for (let i = 0; i < n; i++) pushParticle(wash.side, { x: tp.x, y: tp.y, vx: 80 * cs, vy: 80 * sn, life: 0.7, max: 0.7, c: 'c2' });
    }
  });
  if (tail > 0) {
    const tt = toW(a + 30, 0);
    const lateral = Math.cos(tailPhase) * 20;
    const n = countRate(34 * tail, dt);
    for (let i = 0; i < n; i++) pushParticle(wash.side, { x: tt.x, y: tt.y, vx: cs * SPEED_PX * (0.9 + 0.5 * tail) - sn * lateral, vy: sn * SPEED_PX * (0.9 + 0.5 * tail) + cs * lateral, life: 1.0, max: 1.0, c: 'ok' });
  }
  stepWash(wash.side, dt, ax, ay);
  drawWash(ctx, pal, wash.side);

  if (Math.abs(pecSum) > 0.03) {
    const L = 10 + 40 * Math.min(1.2, Math.abs(pecSum));
    if (pecSum > 0) arrow(ctx, tipW.x + 4, tipW.y + 6 + L, tipW.x + 4, tipW.y + 6, pal.c1, 2.3);
    else arrow(ctx, tipW.x + 4, tipW.y + 6, tipW.x + 4, tipW.y + 6 + L, pal.c1, 2.3);
    label(ctx, pal.c1, pecSum > 0 ? 'lift ↑' : 'lift ↓', tipW.x + 12, tipW.y + 10 + L * 0.6);
  }
  if (state.pecL === 'flare' || state.pecR === 'flare') {
    const D = 0.25 + 0.45 * flow;
    arrow(ctx, tipW.x + 2, tipW.y, tipW.x + 2 + (12 + 30 * D) * cs, tipW.y + (12 + 30 * D) * sn, pal.bad, 2.3);
    label(ctx, pal.bad, 'fin drag', tipW.x + 8, tipW.y + 16);
  }
  ctx.restore();

  const thrust = parts.X.filter(([, v]) => v > 0).reduce((acc, [, v]) => acc + v, 0);
  const negX = parts.X.filter(([, v]) => v < 0).reduce((acc, [, v]) => acc - v, 0);
  const drag = mot.u * mot.u + negX;
  const by = p.y + p.h - 14, bcx = p.x + 132;
  const lenF = f => Math.min(62, 10 + 30 * f);
  arrow(ctx, bcx - 3, by, bcx - 3 - lenF(thrust), by, pal.ok, 2.6);
  arrow(ctx, bcx + 3, by, bcx + 3 + lenF(drag), by, pal.bad, 2.6);
  label(ctx, pal.ok, 'thrust', bcx - 8, by - 7, 'right', '600 9.5px JetBrains Mono, monospace');
  label(ctx, pal.bad, 'drag', bcx + 8, by - 7, 'left', '600 9.5px JetBrains Mono, monospace');

  panelTitle(ctx, pal, p, 'SIDE VIEW  x–z', 'surge · heave · pitch', "camera: fish's left (port) side");
  triad(ctx, pal, p.x + 44, p.y + 50, [[-24, 0, 'x', -28, 3, 'right'], [0, 18, 'z', 6, 20, 'left']]);
  const th0 = mot.theta;
  rotGlyph(ctx, pal, p.x + p.w - 22, p.y + 46, th0, `pitch θ ${Math.abs(th0) < 0.02 ? '0°' : `${th0 > 0 ? 'nose ↑' : 'nose ↓'} ${Math.abs(th0 * 57.3).toFixed(0)}°`}`);
}

function renderTopPanel(ctx, pal, p, sim, wr, dt) {
  const { state, mot, topP, wash, tailPhase, rowPhase, yawWob, bias } = sim;
  const { flow, tail } = wr;
  const C = { x: p.x + p.w * 0.528, y: p.y + p.h * 0.577 };
  const a = 92;
  const ax = mot.u * SPEED_PX;
  const ay = mot.v * SPEED_PX;
  const omegaW = -mot.r * 0.9;

  panelFrame(ctx, pal, p);
  clipPanel(ctx, p);
  for (const q of topP) {
    const dx = q.x - C.x, dy = q.y - C.y;
    q.vx = ax + omegaW * -dy;
    q.vy = ay + omegaW * dx;
    q.x += q.vx * dt; q.y += q.vy * dt;
    wrap(q, p);
  }
  drawStreaks(ctx, pal, topP, (x, y) => {
    const [gx, gy] = deflect(x - C.x, y - C.y, a + 10, 22, 20);
    return [C.x + gx, C.y + gy];
  });

  if (mot.u > 0.08 || Math.abs(mot.r) > 0.05) {
    const endY = -clamp(mot.r, -1.3, 1.3) * 50;
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(C.x - a - 4, C.y);
    ctx.quadraticCurveTo(C.x - a - 50, C.y, C.x - a - 88, C.y + endY);
    ctx.stroke();
    ctx.setLineDash([]);
    label(ctx, pal.accent, 'path', C.x - a - 60, C.y + endY * 0.5 + (endY > 0 ? -8 : 14), 'center', '9.5px JetBrains Mono, monospace');
  }

  const N = 30;
  const amp = { off: 0, beat: 18, fast: 24, biasL: 15, biasR: 15 }[state.caudal] ?? 0;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const xn = i / N;
    const lat = amp * (0.05 + 0.95 * xn * xn) * Math.sin(2 * Math.PI * 0.85 * xn - tailPhase) + bias * 26 * xn ** 2.2;
    pts.push({ x: -a + 2 * a * xn, y: lat });
  }
  const halfW = xn => (xn < 0.2 ? 20 * Math.sin((xn / 0.2) * (Math.PI / 2)) : xn < 0.85 ? 20 - 16 * ((xn - 0.2) / 0.65) : 4 - 1.5 * ((xn - 0.85) / 0.15));
  const cw = Math.cos(yawWob), sw = Math.sin(yawWob);
  const toW = (x, y) => ({ x: C.x + x * cw - y * sw, y: C.y + x * sw + y * cw });

  const pecBase = pts[Math.round(0.25 * N)];
  const pecGeom = (st, out) => {
    const ang = st === 'tuck' ? 0.25 : st === 'flare' ? 1.5 : st === 'row' ? 0.3 + 0.5 * (1 - Math.cos(rowPhase)) : 0.7;
    const ln = st === 'tuck' ? 22 : st === 'flare' ? 36 : 34;
    const bx = pecBase.x, byy = pecBase.y + out * halfW(0.25);
    return { bx, by: byy, tx: bx + ln * Math.cos(ang), ty: byy + out * ln * Math.sin(ang) };
  };
  const sides = [['pecL', 1], ['pecR', -1]];

  ctx.save();
  ctx.translate(C.x, C.y);
  ctx.rotate(yawWob);
  sides.forEach(([side, out]) => {
    const st = state[side];
    const g = pecGeom(st, out);
    ctx.beginPath();
    ctx.moveTo(g.bx - 5, g.by);
    ctx.lineTo(g.tx, g.ty);
    ctx.lineTo(g.bx + 11, g.by);
    ctx.closePath();
    ctx.fillStyle = st === 'flare' ? pal.badSoft : pal.panel2 || pal.bg;
    ctx.fill();
    ctx.strokeStyle = finStroke(pal, st);
    ctx.lineWidth = 1.8;
    ctx.stroke();
  });
  ctx.beginPath();
  pts.forEach((pt, i) => { const hw = halfW(i / N); if (i === 0) ctx.moveTo(pt.x, pt.y - hw); else ctx.lineTo(pt.x, pt.y - hw); });
  for (let i = N; i >= 0; i--) ctx.lineTo(pts[i].x, pts[i].y + halfW(i / N));
  ctx.closePath();
  ctx.fillStyle = pal.panel2 || pal.bg; ctx.fill();
  ctx.strokeStyle = pal.accent; ctx.lineWidth = 2; ctx.stroke();

  ctx.beginPath();
  for (let i = Math.round(0.33 * N); i <= Math.round(0.58 * N); i++) {
    if (i === Math.round(0.33 * N)) ctx.moveTo(pts[i].x, pts[i].y); else ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = state.keels === 'raised' ? 3 : 1.2;
  if (state.keels !== 'raised') ctx.setLineDash([3, 3]);
  ctx.stroke();
  ctx.setLineDash([]);

  const e = pts[N], e2 = pts[N - 2];
  const dl = Math.hypot(e.x - e2.x, e.y - e2.y) || 1;
  const tip = { x: e.x + ((e.x - e2.x) / dl) * 22, y: e.y + ((e.y - e2.y) / dl) * 22 };
  ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(tip.x, tip.y);
  ctx.strokeStyle = pal.ok; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
  [-1, 1].forEach(sd => { ctx.beginPath(); ctx.arc(pts[2].x + 2, pts[2].y + sd * 8, 2.8, 0, Math.PI * 2); ctx.fillStyle = pal.text; ctx.fill(); });
  ctx.restore();

  const tipW = toW(tip.x, tip.y);
  if (tail > 0) {
    const lateral = bias * 45 - Math.cos(tailPhase) * 32;
    const n = countRate(34 * tail, dt);
    for (let i = 0; i < n; i++) pushParticle(wash.top, { x: tipW.x, y: tipW.y, vx: SPEED_PX * (0.9 + 0.5 * tail), vy: lateral, life: 1.0, max: 1.0, c: 'ok' });
  }
  if (bias !== 0) {
    arrow(ctx, tipW.x - 6, tipW.y, tipW.x - 6, tipW.y - bias * 34, pal.c2, 2.3);
    label(ctx, pal.c2, 'tail side force', tipW.x - 12, tipW.y - bias * 40 + (bias > 0 ? 0 : 8), 'right', '600 9.5px JetBrains Mono, monospace');
  }
  sides.forEach(([side, out]) => {
    const st = state[side];
    const g = pecGeom(st, out);
    const tw = toW(g.tx, g.ty);
    if (st === 'flare') {
      const D = 0.25 + 0.45 * flow;
      arrow(ctx, tw.x + 3, tw.y, tw.x + 3 + 12 + 30 * D, tw.y, pal.bad, 2.2);
      label(ctx, pal.bad, 'drag', tw.x + 8, tw.y + out * 13, 'left', '600 9.5px JetBrains Mono, monospace');
      const n = countRate(16, dt);
      for (let i = 0; i < n; i++) pushParticle(wash.top, { x: tw.x, y: tw.y, vx: ax * 0.25 + (Math.random() - 0.5) * 40, vy: (Math.random() - 0.5) * 50, life: 0.8, max: 0.8, c: 'bad' });
    } else if (st === 'row') {
      arrow(ctx, tw.x, tw.y, tw.x - 24, tw.y, pal.c2, 2.2);
      if (Math.sin(rowPhase) > 0) {
        const n = countRate(20, dt);
        for (let i = 0; i < n; i++) pushParticle(wash.top, { x: tw.x, y: tw.y, vx: 85, vy: out * 20, life: 0.7, max: 0.7, c: 'c2' });
      }
    } else if (st === 'up' || st === 'down') {
      label(ctx, pal.c1, st === 'up' ? '↑ lift' : '↓ lift', tw.x + 4, tw.y + out * 12, 'left', '600 9.5px JetBrains Mono, monospace');
    }
  });
  stepWash(wash.top, dt, ax, ay);
  drawWash(ctx, pal, wash.top);
  ctx.restore();

  panelTitle(ctx, pal, p, 'TOP VIEW  x–y', 'surge · sway · yaw', 'camera: above, looking down');
  triad(ctx, pal, p.x + 44, p.y + 52, [[-24, 0, 'x', -28, 3, 'right'], [0, -16, 'y stbd', 6, -10, 'left']]);
  rotGlyph(ctx, pal, p.x + p.w - 22, p.y + 46, mot.r, `yaw ψ ${Math.abs(mot.r) < 0.05 ? 'steady' : mot.r > 0 ? 'turning right' : 'turning left'}`);
}

function renderRearPanel(ctx, pal, p, sim, wr, dt) {
  const { state, mot, rearP, wash, tailPhase, rowPhase, phiDraw, bias } = sim;
  const { flow, tail, stab } = wr;
  const C = { x: p.x + p.w * 0.5, y: p.y + p.h * 0.574 };
  const dxW = -mot.v * SPEED_PX * 0.8;
  const dyW = mot.wUp * SPEED_PX * 0.8;
  const maxX = p.w * 0.51, maxY = p.h * 0.51;

  panelFrame(ctx, pal, p);
  clipPanel(ctx, p);
  for (const q of rearP) {
    const d = Math.hypot(q.x, q.y) || 1;
    const radial = (10 + d * 1.4) * mot.u;
    q.vx = (q.x / d) * radial + dxW;
    q.vy = (q.y / d) * radial + dyW;
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    if (Math.abs(q.x) > maxX || Math.abs(q.y) > maxY) {
      if (mot.u > 0.08) {
        const an = Math.random() * Math.PI * 2, rr = 6 + Math.random() * 30;
        q.x = Math.cos(an) * rr; q.y = Math.sin(an) * rr;
      } else {
        q.x = (Math.random() - 0.5) * (p.w * 0.94); q.y = (Math.random() - 0.5) * (p.h * 0.92);
      }
    }
  }
  drawStreaks(ctx, pal, rearP, (x, y) => [C.x + x, C.y + y]);

  const cr = Math.cos(phiDraw), sr = Math.sin(phiDraw);
  const toW = (x, y) => ({ x: C.x + x * cr - y * sr, y: C.y + x * sr + y * cr });
  const raised = state.keels === 'raised';
  const amp = { off: 0, beat: 11, fast: 15, biasL: 9, biasR: 9 }[state.caudal] ?? 0;
  const tailX = amp * Math.sin(tailPhase) - bias * 10;

  ctx.save();
  ctx.translate(C.x, C.y);
  ctx.rotate(phiDraw);
  ctx.fillStyle = pal.accentSoft;
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-3, -30); ctx.lineTo(0, raised ? -66 : -44); ctx.lineTo(3, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-2.5, 30); ctx.lineTo(0, raised ? 54 : 40); ctx.lineTo(2.5, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  [['pecL', -1], ['pecR', 1]].forEach(([side, sg]) => {
    const st = state[side];
    ctx.beginPath();
    if (st === 'tuck') {
      ctx.moveTo(sg * 18, 6); ctx.lineTo(sg * 30, 9); ctx.lineTo(sg * 30, 12); ctx.lineTo(sg * 18, 12);
    } else if (st === 'flare') {
      ctx.moveTo(sg * 18, -2); ctx.lineTo(sg * 58, -6); ctx.lineTo(sg * 58, 26); ctx.lineTo(sg * 18, 22);
    } else {
      const hh = st === 'row' ? 3 + 10 * Math.abs(Math.sin(rowPhase)) : 4;
      ctx.moveTo(sg * 18, 6); ctx.lineTo(sg * 64, 7); ctx.lineTo(sg * 64, 7 + hh); ctx.lineTo(sg * 18, 10 + hh);
    }
    ctx.closePath();
    ctx.fillStyle = st === 'flare' ? pal.badSoft : pal.panel2 || pal.bg;
    ctx.fill();
    ctx.strokeStyle = finStroke(pal, st);
    ctx.lineWidth = 1.8;
    ctx.stroke();
  });
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 31, 0, 0, Math.PI * 2);
  ctx.fillStyle = pal.panel2 || pal.bg; ctx.fill();
  ctx.strokeStyle = pal.accent; ctx.lineWidth = 2; ctx.stroke();
  const bk = state.bladder === 'inflate' ? 1.35 : state.bladder === 'deflate' ? 0.6 : 1;
  ctx.beginPath(); ctx.ellipse(0, -10, 9 * bk, 6 * bk, 0, 0, Math.PI * 2);
  ctx.fillStyle = pal.c1; ctx.globalAlpha = 0.18; ctx.fill(); ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.arc(0, -8, 3.2, 0, Math.PI * 2); ctx.fillStyle = pal.c1; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 6, 3.2, 0, Math.PI * 2); ctx.fillStyle = pal.c2; ctx.fill();
  label(ctx, pal.c1, 'CB', 6, -5, 'left', '600 8.5px JetBrains Mono, monospace');
  label(ctx, pal.c2, 'CG', 6, 11, 'left', '600 8.5px JetBrains Mono, monospace');
  ctx.beginPath(); ctx.moveTo(tailX, -36); ctx.quadraticCurveTo(tailX * 1.4, 0, tailX, 36);
  ctx.strokeStyle = pal.ok; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
  ctx.restore();

  const half = Math.floor(tailPhase / Math.PI);
  if (tail > 0 && half !== sim.lastHalf) {
    const tw = toW(tailX, 0);
    pushParticle(wash.rear, { x: tw.x, y: tw.y, vx: 0, vy: 0, life: 0.9, max: 0.9, c: 'ok', ring: true });
  }
  sim.lastHalf = half;
  [['pecL', -1], ['pecR', 1]].forEach(([side, sg]) => {
    const st = state[side];
    if (st === 'tuck') return;
    const tw = toW(sg * (30 + Math.random() * 30), 10);
    if (st === 'up' || st === 'down') {
      const n = countRate(18 * flow, dt);
      for (let i = 0; i < n; i++) pushParticle(wash.rear, { x: tw.x, y: tw.y, vx: 0, vy: (st === 'up' ? 75 : -75) * flow, life: 0.8, max: 0.8, c: 'c1' });
    } else if (st === 'flare') {
      const n = countRate(14, dt);
      for (let i = 0; i < n; i++) pushParticle(wash.rear, { x: tw.x, y: tw.y, vx: sg * (25 + Math.random() * 30), vy: (Math.random() - 0.5) * 50, life: 0.8, max: 0.8, c: 'bad' });
    } else if (st === 'row' && Math.sin(rowPhase) > 0) {
      const n = countRate(14, dt);
      for (let i = 0; i < n; i++) pushParticle(wash.rear, { x: tw.x, y: tw.y, vx: sg * 45, vy: 0, life: 0.6, max: 0.6, c: 'c2' });
    }
  });
  stepWash(wash.rear, dt, dxW, dyW);
  drawWash(ctx, pal, wash.rear);

  const cb = toW(0, -8), cg = toW(0, 6);
  const bLen = 34 + 22 * (state.bladder === 'inflate' ? 0.6 : state.bladder === 'deflate' ? -0.6 : 0);
  arrow(ctx, cb.x, cb.y - 4, cb.x, cb.y - 4 - bLen, pal.c1, 2.3);
  label(ctx, pal.c1, 'B', cb.x + 6, cb.y - bLen + 2, 'left', '700 10px JetBrains Mono, monospace');
  arrow(ctx, cg.x, cg.y + 4, cg.x, cg.y + 38, pal.c2, 2.3);
  label(ctx, pal.c2, 'W', cg.x + 6, cg.y + 38, 'left', '700 10px JetBrains Mono, monospace');
  [['pecL', -1], ['pecR', 1]].forEach(([side, sg]) => {
    const st = state[side];
    if (st !== 'up' && st !== 'down') return;
    const tp = toW(sg * 58, 10);
    const L = 10 + 34 * Math.min(1.2, 0.55 * flow);
    if (st === 'up') arrow(ctx, tp.x, tp.y + 8 + L, tp.x, tp.y + 8, pal.c1, 2.2);
    else arrow(ctx, tp.x, tp.y + 8, tp.x, tp.y + 8 + L, pal.c1, 2.2);
  });
  ctx.restore();

  panelTitle(ctx, pal, p, 'REAR VIEW  y–z', 'sway·heave·roll', 'camera: behind, looking forward');
  triad(ctx, pal, p.x + 20, p.y + 52, [[22, 0, 'y stbd', 26, 3, 'left'], [0, 18, 'z', 6, 20, 'left']]);
  const ph0 = mot.phi;
  rotGlyph(ctx, pal, p.x + p.w - 22, p.y + 46, ph0, `roll φ ${Math.abs(ph0) < 0.02 ? '0°' : `${Math.abs(ph0 * 57.3).toFixed(0)}° ${ph0 > 0 ? 'stbd ↓' : 'port ↓'}`}`);
  if (Math.abs(ph0) > 0.05) {
    label(ctx, pal.muted, 'B and W offset → righting couple', p.x + 10, p.y + p.h - 9, 'left', '9px JetBrains Mono, monospace');
  } else if (stab < 1 && tail > 0) {
    label(ctx, pal.bad, 'keels folded → roll wobbles each beat', p.x + 10, p.y + p.h - 9, 'left', '9px JetBrains Mono, monospace');
  }
}

function renderResultStrip(ctx, pal, p, sim, wr) {
  const { state, mot } = sim;
  const { tau, tail, stab } = wr;
  ctx.fillStyle = pal.panel2 || pal.bg;
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 6); ctx.fill(); ctx.stroke();
  const words = [];
  if (mot.u > 0.12) words.push(mot.u > 1.15 ? 'sprints forward' : 'swims forward');
  else if (tau.X < -0.05) words.push('brakes to a stop');
  else words.push('holds station');
  if (tau.Z > 0.12) words.push('rises'); else if (tau.Z < -0.12) words.push('sinks');
  if (tau.M > 0.08) words.push('nose up'); else if (tau.M < -0.08) words.push('nose down');
  if (tau.N > 0.1) words.push('turns right'); else if (tau.N < -0.1) words.push('turns left');
  if (tau.K > 0.1) words.push('banks right'); else if (tau.K < -0.1) words.push('banks left');
  if (stab < 1 && tail > 0) words.push('wobbles (keels folded)');
  let math;
  if (stab < 1 && tail > 0) math = 'yaw/roll recoil → Fossen 6-DOF (Unit 05)';
  else if (Math.abs(tau.K) > 0.1) math = 'roll righting g(η), CB above CG (Unit 05)';
  else if (Math.abs(tau.N) > 0.1) math = 'yaw moment M = x·F, inertia Iz (Unit 05)';
  else if (state.bladder !== 'neutral') math = 'hydrostatics B − W (Unit 05)';
  else if (Math.abs(tau.Z) > 0.1 || Math.abs(tau.M) > 0.08) math = 'fin lift & angle of attack α (Unit 06)';
  else if (tau.X < 0) math = 'drag FD = ½ρ·CD·S·u² (Unit 02)';
  else if (tail === 0 && tau.X > 0) math = 'MPF rowing / labriform fins (Unit 06)';
  else math = 'thrust = drag, St = fA/U (§01.5–§01.6, Unit 02)';
  ctx.font = '600 10.5px JetBrains Mono, monospace';
  const mathTxt = `Math → ${math}`;
  const mw = ctx.measureText(mathTxt).width;
  label(ctx, pal.c2, mathTxt, p.x + p.w - 10, p.y + 17, 'right', '600 10.5px JetBrains Mono, monospace');
  const res = fitText(ctx, `Result: ${words.join(' · ')}`, p.w - mw - 34);
  label(ctx, pal.accent, res, p.x + 10, p.y + 17, 'left', '600 10.5px JetBrains Mono, monospace');
}

const DOF_ROWS = [
  { d: 'X', name: 'Surge  x', sub: 'u · side + top', neg: 'back', pos: 'forward' },
  { d: 'Y', name: 'Sway   y', sub: 'v · top + rear', neg: 'to port', pos: 'to stbd' },
  { d: 'Z', name: 'Heave  z', sub: 'w · side + rear', neg: 'down', pos: 'up' },
  { d: 'K', name: 'Roll   φ', sub: 'p · rear view', neg: 'port side down', pos: 'stbd side down' },
  { d: 'M', name: 'Pitch  θ', sub: 'q · side view', neg: 'nose down', pos: 'nose up' },
  { d: 'N', name: 'Yaw    ψ', sub: 'r · top view', neg: 'turn left', pos: 'turn right' }
];

export function mountFinMixer(canvas, rootEl) {
  const sim = createSim(FIN_PRESETS[0].state, P_SIDE, P_TOP, P_REAR);
  let presetKey = FIN_PRESETS[0].key;

  const ctrl = rootEl.querySelector('[data-fig-ctrl="u1-p0-hydro"]');
  const syncButtons = () => {
    if (!ctrl) return;
    ctrl.querySelectorAll('button[data-fin]').forEach(b => b.classList.toggle('primary', sim.state[b.dataset.fin] === b.dataset.val));
    ctrl.querySelectorAll('button[data-preset]').forEach(b => b.classList.toggle('primary', b.dataset.preset === presetKey));
  };
  const onClick = e => {
    const b = e.target.closest('button');
    if (!b || !ctrl.contains(b)) return;
    if (b.dataset.preset) {
      const p = FIN_PRESETS.find(x => x.key === b.dataset.preset);
      if (!p) return;
      sim.state = { ...p.state };
      presetKey = p.key;
    } else if (b.dataset.fin) {
      sim.state = { ...sim.state, [b.dataset.fin]: b.dataset.val };
      const m = FIN_PRESETS.find(p => FIN_GROUPS.every(g => p.state[g.key] === sim.state[g.key]));
      presetKey = m ? m.key : null;
    } else {
      return;
    }
    syncButtons();
  };
  ctrl?.addEventListener('click', onClick);

  let last = performance.now();
  const drawFrame = now => {
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    const ctx = setupHiDPICanvas(canvas, W, H);
    const pal = getCanvasPalette();
    const wr = computeFinWrench(sim.state);
    stepSim(sim, wr, dt);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);
    label(ctx, pal.text, 'Full 6-DOF Sandbox: Mix fin actions → watch the water → read the 6-DOF result', 10, 20, 'left', '600 13px Inter, sans-serif');
    const pName = presetKey ? FIN_PRESETS.find(p => p.key === presetKey).label : 'Custom mix';
    ctx.font = '600 10.5px JetBrains Mono, monospace';
    const bw = ctx.measureText(pName).width + 18;
    ctx.fillStyle = pal.panel2 || pal.bg;
    ctx.strokeStyle = pal.border;
    ctx.beginPath(); ctx.roundRect(W - bw - 8, 6, bw, 20, 5); ctx.fill(); ctx.stroke();
    label(ctx, pal.accent, pName, W - 17, 20, 'right', '600 10.5px JetBrains Mono, monospace');

    renderSidePanel(ctx, pal, P_SIDE, sim, wr, dt);
    renderTopPanel(ctx, pal, P_TOP, sim, wr, dt);
    renderRearPanel(ctx, pal, P_REAR, sim, wr, dt);

    {
      const p = P_DOF;
      const { tau, parts } = wr;
      panelFrame(ctx, pal, p);
      label(ctx, pal.accent, 'FIN WRENCH  τ = Σ (fin force, lever arm × force)', p.x + 10, p.y + 17, 'left', '700 10.5px JetBrains Mono, monospace');
      label(ctx, pal.muted, 'biggest contributors', p.x + p.w - 10, p.y + 17, 'right', '9.5px JetBrains Mono, monospace');
      label(ctx, pal.muted, '3 slides (translations) above the line · 3 spins (rotations) below', p.x + 10, p.y + 30, 'left', '9px JetBrains Mono, monospace');
      const bx = p.x + 112, bwid = 150, cxb = bx + bwid / 2;
      DOF_ROWS.forEach((row, i) => {
        const y = p.y + 50 + i * 25 + (i >= 3 ? 6 : 0);
        const v = tau[row.d];
        const on = Math.abs(v) > 0.06;
        if (on) {
          ctx.fillStyle = pal.accentSoft;
          ctx.beginPath(); ctx.roundRect(p.x + 4, y - 13, p.w - 8, 24, 4); ctx.fill();
        }
        label(ctx, on ? pal.text : pal.muted, row.name, p.x + 10, y + 1, 'left', '700 11px JetBrains Mono, monospace');
        label(ctx, pal.muted, row.sub, p.x + 10, y + 10, 'left', '8.5px JetBrains Mono, monospace');
        label(ctx, pal.muted, row.neg, bx, y - 6, 'left', '8.5px JetBrains Mono, monospace');
        label(ctx, pal.muted, row.pos, bx + bwid, y - 6, 'right', '8.5px JetBrains Mono, monospace');
        ctx.fillStyle = pal.grid;
        ctx.fillRect(bx, y - 3, bwid, 8);
        const frac = clamp(v / 1.6, -1, 1);
        ctx.fillStyle = v >= 0 ? pal.accent : pal.c2;
        ctx.fillRect(cxb, y - 3, frac * (bwid / 2), 8);
        ctx.strokeStyle = pal.axis;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cxb, y - 6); ctx.lineTo(cxb, y + 8); ctx.stroke();
        label(ctx, on ? pal.text : pal.muted, Math.abs(v) < 0.005 ? ' 0.00' : fmt(v), bx + bwid + 8, y + 4, 'left', '600 10px JetBrains Mono, monospace');
        const top = [...parts[row.d]].sort((m, n) => Math.abs(n[1]) - Math.abs(m[1])).slice(0, 2);
        ctx.font = '9.5px JetBrains Mono, monospace';
        const x0 = bx + bwid + 54;
        const txt = top.length ? top.map(([src, val]) => `${SHORT[src]} ${fmt(val)}`).join(' · ') : '—';
        label(ctx, on ? pal.text : pal.muted, fitText(ctx, txt, p.x + p.w - 8 - x0), x0, y + 4, 'left', '9.5px JetBrains Mono, monospace');
      });
      const sepY = p.y + 50 + 2 * 25 + 15;
      ctx.strokeStyle = pal.border;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(p.x + 8, sepY); ctx.lineTo(p.x + p.w - 8, sepY); ctx.stroke();
      ctx.setLineDash([]);
    }

    renderResultStrip(ctx, pal, P_STRIP, sim, wr);
  };

  let rafId = null, isVisible = true, destroyed = false;
  const loop = now => {
    if (destroyed || !isVisible) { rafId = null; return; }
    try { drawFrame(now); } catch { /* keep loop alive */ }
    rafId = requestAnimationFrame(loop);
  };
  let io = null;
  if (typeof IntersectionObserver === 'function') {
    io = new IntersectionObserver(entries => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      if (isVisible && !rafId && !destroyed) { last = performance.now(); rafId = requestAnimationFrame(loop); }
    }, { rootMargin: '240px 0px', threshold: 0 });
    io.observe(canvas);
  }
  drawFrame(performance.now());
  rafId = requestAnimationFrame(loop);

  return () => {
    destroyed = true;
    if (rafId) cancelAnimationFrame(rafId);
    io?.disconnect();
    ctrl?.removeEventListener('click', onClick);
  };
}

export function mountDofMiniSim(canvas, scenarioKey, rootEl) {
  const sc = DOF_SCENARIOS[scenarioKey];
  if (!sc) return () => {};
  const MW = 800, MH = 262;
  const L_RECT = { x: 8, y: 8, w: 388, h: 214 };
  const R_RECT = { x: 404, y: 8, w: 388, h: 214 };
  const STRIP_RECT = { x: 8, y: 228, w: 784, h: 26 };

  const rectOf = view => (sc.views[0] === view ? L_RECT : sc.views[1] === view ? R_RECT : null);
  const sim = createSim(sc.opts[0].state, rectOf('side'), rectOf('top'), rectOf('rear'));

  const ctrl = rootEl.querySelector(`[data-dof-ctrl="${scenarioKey}"]`);
  const onClick = e => {
    const b = e.target.closest('button[data-opt]');
    if (!b || !ctrl.contains(b)) return;
    const found = sc.opts.find(o => o.key === b.dataset.opt);
    if (!found) return;
    sim.state = { ...found.state };
    ctrl.querySelectorAll('button[data-opt]').forEach(x => x.classList.toggle('primary', x === b));
  };
  ctrl?.addEventListener('click', onClick);

  const renderByView = (ctx, pal, view, rect, wr, dt) => {
    if (view === 'side') renderSidePanel(ctx, pal, rect, sim, wr, dt);
    else if (view === 'top') renderTopPanel(ctx, pal, rect, sim, wr, dt);
    else if (view === 'rear') renderRearPanel(ctx, pal, rect, sim, wr, dt);
  };

  let last = performance.now();
  const drawFrame = now => {
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    const ctx = setupHiDPICanvas(canvas, MW, MH);
    const pal = getCanvasPalette();
    const wr = computeFinWrench(sim.state);
    stepSim(sim, wr, dt);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, MW, MH);
    renderByView(ctx, pal, sc.views[0], L_RECT, wr, dt);
    renderByView(ctx, pal, sc.views[1], R_RECT, wr, dt);
    renderResultStrip(ctx, pal, STRIP_RECT, sim, wr);
  };

  let rafId = null, isVisible = true, destroyed = false;
  const loop = now => {
    if (destroyed || !isVisible) { rafId = null; return; }
    try { drawFrame(now); } catch { /* keep loop alive */ }
    rafId = requestAnimationFrame(loop);
  };
  let io = null;
  if (typeof IntersectionObserver === 'function') {
    io = new IntersectionObserver(entries => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      if (isVisible && !rafId && !destroyed) { last = performance.now(); rafId = requestAnimationFrame(loop); }
    }, { rootMargin: '240px 0px', threshold: 0 });
    io.observe(canvas);
  }
  drawFrame(performance.now());
  rafId = requestAnimationFrame(loop);

  return () => {
    destroyed = true;
    if (rafId) cancelAnimationFrame(rafId);
    io?.disconnect();
    ctrl?.removeEventListener('click', onClick);
  };
}
