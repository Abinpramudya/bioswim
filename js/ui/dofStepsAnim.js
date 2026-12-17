// Step-by-Step Animated Cause-and-Effect Diagrams for §01.3
// Top 1 / 2 / 3 step buttons + Canvas animation + Side Formula & Variable Card
import { setupHiDPICanvas, getCanvasPalette } from '../physics/fishMath.js';

const STEPS_META = {
  surge: {
    title: 'Step-by-Step: How Tail Beats Turn Into Steady Cruise Speed',
    caption: 'Click 1, 2, or 3 at the top (or let Auto cycle) to connect fin motion to Formula 1a & 1b.',
    steps: [
      {
        label: '1',
        title: '1. Fin Action',
        ref: 'Formula 1a',
        desc: 'Caudal tail sweeps side-to-side, capturing water and accelerating it rearward to jet speed.',
        latex: 'v_j \\gt U',
        vars: [
          { sym: '$v_j$', meaning: 'Wake jet speed behind tail', unit: 'm/s' },
          { sym: '$U$', meaning: 'Forward fish speed', unit: 'm/s' }
        ]
      },
      {
        label: '2',
        title: '2. Fluid Force',
        ref: 'Formulas 1a & 1b',
        desc: 'Rearward momentum jump creates forward thrust $F_T$, while hull drag $F_D$ resists motion.',
        latex: 'F_T \\approx \\dot{m}(v_j - U), \\quad F_D = \\tfrac{1}{2}\\rho C_D S u|u|',
        vars: [
          { sym: '$\\dot{m}$', meaning: 'Water mass flow pushed/s', unit: 'kg/s' },
          { sym: '$C_D, S$', meaning: 'Drag coeff. & hull area', unit: '–, m²' }
        ]
      },
      {
        label: '3',
        title: '3. Fish Reaction',
        ref: 'Formula 1b',
        desc: 'Hull accelerates forward ($+x$) until thrust equals drag; power grows as $U^3$.',
        latex: 'F_T = F_D \\;\\Longrightarrow\\; P = F_D U \\propto U^3',
        vars: [
          { sym: '$P$', meaning: 'Mechanical cruise power', unit: 'W' },
          { sym: '$u$', meaning: 'Steady surge velocity', unit: 'm/s' }
        ]
      }
    ]
  },
  heave: {
    title: 'Step-by-Step: How Tilted Pectorals Make the Fish Climb',
    caption: 'Click 1, 2, or 3 at the top to see how pectoral deflection becomes lift and nose pitch (Formula 2a).',
    steps: [
      {
        label: '1',
        title: '1. Fin Action',
        ref: 'Formula 2a',
        desc: 'Paired pectorals tilt leading-edge up at angle $\\alpha$ into oncoming flow $U$.',
        latex: '\\alpha \\gt 0 \\quad (U \\gt 0)',
        vars: [
          { sym: '$\\alpha$', meaning: 'Pectoral angle of attack', unit: 'deg / rad' },
          { sym: '$U$', meaning: 'Oncoming water speed', unit: 'm/s' }
        ]
      },
      {
        label: '2',
        title: '2. Fluid Force',
        ref: 'Formula 2a',
        desc: 'Downward flow deflection ($\\Delta v_z$) generates upward hydrofoil lift $F_L$ ahead of $CG$.',
        latex: 'F_L = \\tfrac{1}{2}\\rho C_L(\\alpha)\\, S_{\\text{pec}}\\, U^2',
        vars: [
          { sym: '$C_L(\\alpha)$', meaning: 'Hydrofoil lift coefficient', unit: '–' },
          { sym: '$S_{\\text{pec}}$', meaning: 'Pectoral planform area', unit: 'm²' }
        ]
      },
      {
        label: '3',
        title: '3. Fish Reaction',
        ref: 'Formula 2a',
        desc: 'Lift raises depth ($+\\text{heave}$) and pitches the nose up ($+\\theta$) via lever arm $r_x$.',
        latex: 'M = r_x\\, F_L, \\qquad B + F_L \\gt W',
        vars: [
          { sym: '$r_x$', meaning: 'Pectoral distance ahead of CG', unit: 'm' },
          { sym: '$M$', meaning: 'Nose-up pitch torque', unit: 'N·m' }
        ]
      }
    ]
  },
  yaw: {
    title: 'Step-by-Step: How Asymmetric Fins Carve a Turn',
    caption: 'Click 1, 2, or 3 at the top to see how tail side force and pectoral drag sum to yaw torque (Formula 3a).',
    steps: [
      {
        label: '1',
        title: '1. Fin Action',
        ref: 'Formula 3a',
        desc: 'Tail sweeps with a side bias while the inside pectoral flares broadside into flow.',
        latex: 'F_{\\text{tail}} \\neq 0, \\quad F_{\\text{pec}} \\uparrow',
        vars: [
          { sym: '$F_{\\text{tail}}$', meaning: 'Lateral tail push', unit: 'N' },
          { sym: '$F_{\\text{pec}}$', meaning: 'Flared pectoral drag', unit: 'N' }
        ]
      },
      {
        label: '2',
        title: '2. Fluid Force',
        ref: 'Formula 3a',
        desc: 'Rear arm $x_t$ and side arm $y_p$ twist the hull in the same direction to build yaw torque $N$.',
        latex: 'N = x_t\\, F_{\\text{tail}} + y_p\\, F_{\\text{pec}}',
        vars: [
          { sym: '$x_t$', meaning: 'Tail lever arm behind CG', unit: 'm' },
          { sym: '$y_p$', meaning: 'Pectoral lateral arm', unit: 'm' }
        ]
      },
      {
        label: '3',
        title: '3. Fish Reaction',
        ref: 'Formula 3a',
        desc: 'Nose swings into the turn ($\\psi$) while large broadside added mass ($-Y_{\\dot{v}}$) prevents skid.',
        latex: '(I_z - N_{\\dot{r}})\\dot{r} \\approx N, \\quad |Y_{\\dot{v}}| \\gg |X_{\\dot{u}}|',
        vars: [
          { sym: '$r = \\dot{\\psi}$', meaning: 'Yaw turn rate', unit: 'rad/s' },
          { sym: '$-Y_{\\dot{v}}$', meaning: 'Lateral water added mass', unit: 'kg' }
        ]
      }
    ]
  },
  roll: {
    title: 'Step-by-Step: How CB Above CG & Keels Right Roll',
    caption: 'Click 1, 2, or 3 at the top to inspect passive pendulum righting and active bank torque (Formula 4a).',
    steps: [
      {
        label: '1',
        title: '1. Tilt / Bank',
        ref: 'Formula 4a',
        desc: 'A side disturbance tilts the body by $\\phi$, or opposite pectorals bank intentionally.',
        latex: '\\phi \\neq 0 \\quad (z_{BG} \\gt 0)',
        vars: [
          { sym: '$\\phi$', meaning: 'Hull roll (bank) angle', unit: 'rad / °' },
          { sym: '$z_{BG}$', meaning: 'Vertical gap CB above CG', unit: 'm' }
        ]
      },
      {
        label: '2',
        title: '2. Fluid Force',
        ref: 'Formula 4a',
        desc: 'Buoyancy $B$ and weight $W$ separate horizontally, creating a gravity restoring couple.',
        latex: 'K_{\\text{rest}} = -W\\, z_{BG}\\sin\\phi',
        vars: [
          { sym: '$W$', meaning: 'Body weight ($mg$)', unit: 'N' },
          { sym: '$K_{\\text{rest}}$', meaning: 'Restoring roll torque', unit: 'N·m' }
        ]
      },
      {
        label: '3',
        title: '3. Fish Reaction',
        ref: 'Formula 4a',
        desc: 'Restoring couple rights the hull upright while dorsal/anal keels damp roll rate $p$.',
        latex: 'K_{\\text{bank}} = y_p(F_{L,L} - F_{L,R})',
        vars: [
          { sym: '$p = \\dot{\\phi}$', meaning: 'Roll angular rate', unit: 'rad/s' },
          { sym: '$K_{\\text{bank}}$', meaning: 'Active pectoral bank torque', unit: 'N·m' }
        ]
      }
    ]
  },
  hover: {
    title: 'Step-by-Step: How MPF Rowing Moves at Zero Speed',
    caption: 'Click 1, 2, or 3 at the top to compare 0° feathered recovery against 90° power sweep (Formula 5a).',
    steps: [
      {
        label: '1',
        title: '1. Edge Recovery',
        ref: 'Formula 5a',
        desc: 'Pectoral slices forward edge-on ($0^\\circ$) slowly—tiny frontal area means negligible drag.',
        latex: 'F_{\\text{rec}} = \\tfrac{1}{2}\\rho C_{D,\\text{edge}} S_{\\text{edge}} v_{\\text{rec}}^2 \\approx 0',
        vars: [
          { sym: '$S_{\\text{edge}}$', meaning: 'Thin edge-on fin area', unit: 'm²' },
          { sym: '$v_{\\text{rec}}$', meaning: 'Slow recovery sweep speed', unit: 'm/s' }
        ]
      },
      {
        label: '2',
        title: '2. Power Sweep',
        ref: 'Formula 5a',
        desc: 'Fin twists $90^\\circ$ flat-on and sweeps back $3\\times$ faster, driving a large pressure push.',
        latex: 'F_{\\text{pow}} = \\tfrac{1}{2}\\rho C_{D,\\text{flat}} S_{\\text{flat}} v_{\\text{pow}}^2',
        vars: [
          { sym: '$S_{\\text{flat}}$', meaning: 'Full broadside fin area', unit: 'm²' },
          { sym: '$v_{\\text{pow}}$', meaning: 'Fast 3:1 power sweep speed', unit: 'm/s' }
        ]
      },
      {
        label: '3',
        title: '3. Fish Reaction',
        ref: 'Formula 5a',
        desc: 'Net cycle impulse moves or pivots the robot cleanly inside harbors even when $U = 0$.',
        latex: '\\langle F_X \\rangle = \\frac{1}{T}\\int_0^T (F_{\\text{pow}} - F_{\\text{rec}})\\,dt \\gt 0',
        vars: [
          { sym: '$T$', meaning: 'One full rowing period', unit: 's' },
          { sym: '$\\langle F_X \\rangle$', meaning: 'Mean zero-speed thrust', unit: 'N' }
        ]
      }
    ]
  }
};

function renderSideHtml(st) {
  return `
    <div class="dof-step-badge">${st.title} · ${st.ref}</div>
    <p class="dof-step-desc">${st.desc}</p>
    <div class="dof-step-eq">$$${st.latex}$$</div>
    <table class="dof-step-vars">
      <thead><tr><th>Sym</th><th>Meaning</th><th>Unit</th></tr></thead>
      <tbody>
        ${st.vars.map(v => `<tr><td>${v.sym}</td><td>${v.meaning}</td><td class="mono">${v.unit}</td></tr>`).join('')}
      </tbody>
    </table>
  `;
}

export function renderDofStepsBox(scenarioKey) {
  const m = STEPS_META[scenarioKey];
  if (!m) return '';
  return `
    <figure class="editorial-figure">
      <div class="figure-stage">
        <div class="dof-steps-top" data-dof-steps-ctrl="${scenarioKey}">
          <span class="figure-ctrl-label" style="min-width:auto;margin-right:4px;">Step View</span>
          <button type="button" class="btn tiny-btn primary" data-step="auto">Auto (1→2→3)</button>
          ${m.steps.map((st, idx) => `<button type="button" class="btn tiny-btn" data-step="${idx}">${st.label}</button>`).join('')}
        </div>
        <div class="dof-steps-grid">
          <canvas data-dof-steps="${scenarioKey}" width="520" height="210"></canvas>
          <div class="dof-steps-side" data-dof-step-panel="${scenarioKey}">
            ${renderSideHtml(m.steps[0])}
          </div>
        </div>
      </div>
      <figcaption class="figure-caption"><strong>${m.title}.</strong> ${m.caption}</figcaption>
    </figure>
  `;
}

function arrow(ctx, x1, y1, x2, y2, color, lw = 2.4) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 4) return;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - 5 * Math.cos(ang), y2 - 5 * Math.sin(ang)); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 8 * Math.cos(ang - 0.45), y2 - 8 * Math.sin(ang - 0.45));
  ctx.lineTo(x2 - 8 * Math.cos(ang + 0.45), y2 - 8 * Math.sin(ang + 0.45));
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawFishSide(ctx, pal, x, y, ang, tailSwing = 0, pecAng = 0.15) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = pal.accentSoft; ctx.strokeStyle = pal.accent; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-14, -22); ctx.lineTo(14, -42); ctx.lineTo(28, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(64, -6); ctx.lineTo(94, -24 + tailSwing); ctx.lineTo(82, 0); ctx.lineTo(94, 24 + tailSwing); ctx.lineTo(64, 6); ctx.closePath();
  ctx.fillStyle = pal.okSoft; ctx.fill(); ctx.strokeStyle = pal.ok; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-88, 0); ctx.bezierCurveTo(-66, -28, 12, -28, 64, -6);
  ctx.lineTo(64, 6); ctx.bezierCurveTo(12, 28, -66, 28, -88, 0); ctx.closePath();
  ctx.fillStyle = pal.panel2 || pal.bg; ctx.fill(); ctx.strokeStyle = pal.accent; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.arc(-64, -8, 3, 0, Math.PI * 2); ctx.fillStyle = pal.text; ctx.fill();
  ctx.beginPath(); ctx.arc(-8, 2, 3.2, 0, Math.PI * 2); ctx.fillStyle = pal.c2; ctx.fill();
  ctx.save();
  ctx.translate(-38, 8); ctx.rotate(pecAng);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(26, 9); ctx.lineTo(8, 18); ctx.closePath();
  ctx.fillStyle = pal.c1; ctx.globalAlpha = 0.28; ctx.fill(); ctx.globalAlpha = 1;
  ctx.strokeStyle = pal.c1; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function drawFishTop(ctx, pal, x, y, ang, tailBias = 0, flareLeft = false, pecLeftAng = 0.3, pecRightAng = 0.3) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(ang);
  const drawPec = (side, pAng, flared) => {
    const ln = flared ? 28 : 22;
    ctx.beginPath();
    ctx.moveTo(-36, side * 14);
    ctx.lineTo(-36 + ln * Math.cos(pAng), side * (14 + ln * Math.sin(pAng)));
    ctx.lineTo(-22, side * 13);
    ctx.closePath();
    ctx.fillStyle = flared ? pal.badSoft : pal.accentSoft; ctx.fill();
    ctx.strokeStyle = flared ? pal.bad : pal.accent; ctx.lineWidth = 1.7; ctx.stroke();
  };
  drawPec(1, flareLeft ? 1.45 : pecLeftAng, flareLeft);
  drawPec(-1, pecRightAng, false);

  ctx.beginPath();
  ctx.moveTo(-84, 0);
  ctx.quadraticCurveTo(-56, -18, 0, -14);
  ctx.quadraticCurveTo(44, -8 + tailBias * 0.6, 66, tailBias);
  ctx.lineTo(66, tailBias + 4);
  ctx.quadraticCurveTo(44, 8 + tailBias * 0.6, 0, 14);
  ctx.quadraticCurveTo(-56, 18, -84, 0);
  ctx.closePath();
  ctx.fillStyle = pal.panel2 || pal.bg; ctx.fill(); ctx.strokeStyle = pal.accent; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(66, tailBias + 2); ctx.lineTo(86, tailBias * 1.25 + 2);
  ctx.strokeStyle = pal.ok; ctx.lineWidth = 3.8; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
  [-1, 1].forEach(s => { ctx.beginPath(); ctx.arc(-64, s * 6, 2.5, 0, Math.PI * 2); ctx.fillStyle = pal.text; ctx.fill(); });
  ctx.restore();
}

export function mountDofStepsAnim(canvas, scenarioKey, rootEl, renderMath) {
  const meta = STEPS_META[scenarioKey];
  if (!meta) return () => {};

  let mode = 'auto';
  let lastRenderedStep = 0;
  const ctrl = rootEl.querySelector(`[data-dof-steps-ctrl="${scenarioKey}"]`);
  const panelEl = rootEl.querySelector(`[data-dof-step-panel="${scenarioKey}"]`);
  if (panelEl && renderMath) renderMath(panelEl);

  const onClick = e => {
    const b = e.target.closest('button[data-step]');
    if (!b || !ctrl.contains(b)) return;
    mode = b.dataset.step === 'auto' ? 'auto' : Number(b.dataset.step);
    ctrl.querySelectorAll('button[data-step]').forEach(x => x.classList.toggle('primary', x === b));
  };
  ctrl?.addEventListener('click', onClick);

  const t0 = performance.now();
  const W = 520, H = 210;

  const drawFrame = now => {
    const t = (now - t0) / 1000;
    const activeStep = mode === 'auto' ? Math.floor((t / 3.0) % 3) : mode;
    const localT = mode === 'auto' ? (t % 3.0) / 3.0 : (t % 2.2) / 2.2;

    if (activeStep !== lastRenderedStep && panelEl) {
      lastRenderedStep = activeStep;
      panelEl.innerHTML = renderSideHtml(meta.steps[activeStep]);
      if (renderMath) renderMath(panelEl);
    }

    const ctx = setupHiDPICanvas(canvas, W, H);
    const pal = getCanvasPalette();

    ctx.fillStyle = pal.water;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = pal.border;
    ctx.strokeRect(0.5, 0.5, W - 1, H - 1);

    // Subtle step pill at top-left of canvas
    ctx.fillStyle = pal.accent;
    ctx.font = '700 10.5px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`STEP ${activeStep + 1} / 3 · ${meta.steps[activeStep].title.slice(3).toUpperCase()}`, 14, 20);

    const cy = 112;
    const pulse = 0.5 + 0.5 * Math.sin(2 * Math.PI * 1.4 * t);
    const beat = Math.sin(2 * Math.PI * 1.8 * t);

    if (scenarioKey === 'surge') {
      const fx = activeStep === 2 ? 260 - 44 * localT : 260;
      const swing = 12 * Math.sin(2 * Math.PI * 2.0 * t);
      for (const yOff of [-40, 40]) {
        ctx.strokeStyle = pal.c1; ctx.globalAlpha = 0.3; ctx.lineWidth = 1.2;
        ctx.setLineDash([7, 5]); ctx.lineDashOffset = -(t * (activeStep === 2 ? 120 : 50));
        ctx.beginPath(); ctx.moveTo(20, cy + yOff); ctx.lineTo(500, cy + yOff); ctx.stroke();
        ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      drawFishSide(ctx, pal, fx, cy, 0, swing, 0.12);
      if (activeStep === 0) {
        for (let i = 0; i < 4; i++) {
          const px = fx + 98 + ((t * 100 + i * 24) % 90);
          ctx.beginPath(); ctx.arc(px, cy + (i % 2 ? -9 : 9), 3.6, 0, Math.PI * 2);
          ctx.fillStyle = pal.ok; ctx.globalAlpha = 0.75; ctx.fill(); ctx.globalAlpha = 1;
        }
        arrow(ctx, fx + 96, cy, fx + 152 + 10 * pulse, cy, pal.c1, 2.5);
        ctx.fillStyle = pal.c1; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Jet vj > U', fx + 128, cy - 12);
      } else if (activeStep === 1) {
        arrow(ctx, fx - 92, cy, fx - 152 - 12 * pulse, cy, pal.ok, 2.8);
        ctx.fillStyle = pal.ok; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Thrust FT', fx - 126, cy - 12);
        arrow(ctx, fx + 96, cy, fx + 150 + 10 * pulse, cy, pal.bad, 2.5);
        ctx.fillStyle = pal.bad;
        ctx.fillText('Drag FD', fx + 126, cy - 12);
      } else {
        arrow(ctx, fx - 92, cy, fx - 156, cy, pal.ok, 2.8);
        ctx.fillStyle = pal.ok; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Cruise U (FT = FD)', fx - 115, cy - 12);
      }

    } else if (scenarioKey === 'heave') {
      const tilt = activeStep === 0 ? 0.2 + 0.4 * pulse : 0.55;
      const pitch = activeStep === 2 ? 0.17 * localT : 0.04 * pulse;
      const fy = activeStep === 2 ? cy + 14 - 28 * localT : cy + 8 - 4 * pulse;
      const fx = 260;
      ctx.strokeStyle = pal.c1; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.3;
      ctx.setLineDash([7, 5]); ctx.lineDashOffset = -(t * 95);
      ctx.beginPath(); ctx.moveTo(30, cy + 18); ctx.lineTo(205, cy + 18); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
      drawFishSide(ctx, pal, fx, fy, pitch, 6 * beat, tilt);
      if (activeStep === 0) {
        ctx.fillStyle = pal.c1; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'left';
        ctx.fillText('Pectoral tilts α > 0', fx - 60, fy + 44);
      } else if (activeStep === 1) {
        arrow(ctx, fx - 30, fy + 10, fx - 30, fy - 40 - 10 * pulse, pal.ok, 2.6);
        ctx.fillStyle = pal.ok; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'right';
        ctx.fillText('Lift FL (↑)', fx - 38, fy - 32);
        arrow(ctx, fx - 24, fy + 22, fx + 22 + 8 * pulse, fy + 48 + 4 * pulse, pal.c1, 2.2);
        ctx.fillStyle = pal.c1; ctx.textAlign = 'left';
        ctx.fillText('Downwash Δvz', fx + 34, fy + 46);
      } else {
        arrow(ctx, fx - 88, fy, fx - 148, fy - 26, pal.ok, 2.8);
        ctx.fillStyle = pal.ok; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'right';
        ctx.fillText('Climbs + Pitches Up', fx - 115, fy - 36);
      }

    } else if (scenarioKey === 'yaw') {
      const yawAng = activeStep === 2 ? -0.26 * localT : -0.05 * pulse;
      const fx = 260;
      const tailBias = 14 + 5 * beat;
      drawFishTop(ctx, pal, fx, cy, yawAng, tailBias, true, 0.3, 0.3);
      if (activeStep === 0) {
        ctx.fillStyle = pal.bad; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Flared pectoral + biased tail', fx, cy + 56);
      } else if (activeStep === 1) {
        arrow(ctx, fx + 72, cy + 16, fx + 72, cy - 26 - 10 * pulse, pal.c2, 2.5);
        ctx.fillStyle = pal.c2; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'left';
        ctx.fillText('Tail F (arm xt)', fx + 82, cy - 22);
        arrow(ctx, fx - 32, cy + 36, fx + 20 + 10 * pulse, cy + 36, pal.bad, 2.4);
        ctx.fillStyle = pal.bad;
        ctx.fillText('Pec drag (yp)', fx + 36, cy + 40);
      } else {
        ctx.strokeStyle = pal.accent; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(fx - 88, cy); ctx.quadraticCurveTo(fx - 135, cy, fx - 175, cy + 36); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = pal.accent; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Yaw ψ turns nose cleanly', fx - 140, cy + 54);
      }

    } else if (scenarioKey === 'roll') {
      const rollPhi = activeStep === 0 ? 0.38 * Math.sin(Math.min(1, localT * 1.4) * Math.PI * 0.5)
        : activeStep === 1 ? 0.35 + 0.06 * Math.sin(2 * Math.PI * 1.4 * t)
        : 0.38 * (1 - localT) * Math.cos(localT * 6);
      const rx = 240, ry = cy + 6;
      ctx.save();
      ctx.translate(rx, ry); ctx.rotate(rollPhi);
      ctx.fillStyle = pal.accentSoft; ctx.strokeStyle = pal.accent; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-3, -26); ctx.lineTo(0, -54); ctx.lineTo(3, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-2.5, 26); ctx.lineTo(0, 44); ctx.lineTo(2.5, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, 19, 27, 0, 0, Math.PI * 2);
      ctx.fillStyle = pal.panel2 || pal.bg; ctx.fill(); ctx.strokeStyle = pal.accent; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -9, 3.2, 0, Math.PI * 2); ctx.fillStyle = pal.c1; ctx.fill();
      ctx.beginPath(); ctx.arc(0, 9, 3.2, 0, Math.PI * 2); ctx.fillStyle = pal.c2; ctx.fill();
      ctx.restore();

      const cbX = rx + 9 * Math.sin(rollPhi), cbY = ry - 9 * Math.cos(rollPhi);
      const cgX = rx - 9 * Math.sin(rollPhi), cgY = ry + 9 * Math.cos(rollPhi);
      if (activeStep >= 1) {
        arrow(ctx, cbX, cbY - 4, cbX, cbY - 40 - 6 * pulse, pal.c1, 2.4);
        ctx.fillStyle = pal.c1; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'left';
        ctx.fillText('B (CB)', cbX + 8, cbY - 34);
        arrow(ctx, cgX, cgY + 4, cgX, cgY + 38 + 6 * pulse, pal.c2, 2.4);
        ctx.fillStyle = pal.c2; ctx.textAlign = 'right';
        ctx.fillText('W (CG)', cgX - 8, cgY + 38);
      }
      ctx.fillStyle = activeStep === 2 ? pal.ok : pal.muted;
      ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'left';
      ctx.fillText(
        activeStep === 0 ? 'Wave tilts hull φ'
          : activeStep === 1 ? 'Restoring couple −W·zBG·sin φ'
          : 'Keels damp back to 0°',
        310, ry + 4
      );

    } else if (scenarioKey === 'hover') {
      const fx = activeStep === 2 ? 260 - 36 * localT : 260;
      const pAng = activeStep === 0 ? 0.2 + 0.3 * localT : activeStep === 1 ? 0.5 + 0.9 * localT : 0.4 + 0.6 * pulse;
      drawFishTop(ctx, pal, fx, cy, 0, 0, false, pAng, pAng);
      if (activeStep === 0) {
        arrow(ctx, fx - 24, cy + 28, fx - 64, cy + 28, pal.c1, 2.2);
        ctx.fillStyle = pal.c1; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('0° edge recovery', fx - 44, cy + 44);
      } else if (activeStep === 1) {
        arrow(ctx, fx - 12, cy + 32, fx + 44, cy + 32, pal.c2, 2.6);
        ctx.fillStyle = pal.c2; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('90° power sweep', fx + 20, cy + 48);
      } else {
        arrow(ctx, fx - 88, cy, fx - 148, cy, pal.ok, 2.6);
        ctx.fillStyle = pal.ok; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Moves even at U = 0!', fx - 118, cy - 12);
      }
    }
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
      if (isVisible && !rafId && !destroyed) rafId = requestAnimationFrame(loop);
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
