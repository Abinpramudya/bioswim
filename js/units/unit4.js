// Unit 4: Water-Flume Testing & Experimental Validation
import { renderInlineCite } from '../data/citations.js';
import {
  renderFormulaBlock,
  renderInteractiveSchematic,
  renderTryIt,
  renderSpecChips
} from '../ui/components.js';
import {
  ostraciiformForces,
  setupHiDPICanvas,
  getCanvasPalette,
  drawLineChart
} from '../physics/fishMath.js';
import { recordCaseSolved } from '../data/progress.js';

export const unit4 = {
  id: 'u4',
  num: '04',
  phase: 'Phase 2 · Hardware, Experiments & Rigid-Body Physics',
  phaseTitle: 'Phase 2 · Hardware, Experiments & Rigid-Body Physics',
  title: 'Water-Flume Testing & Experimental Validation',
  short: 'Buckingham Π similitude, Wheatstone full-bridge strain gages, rotating (c,n) → (x,y) force frames, and the forebody thrust boost.',
  why: 'CFD simulations can mislead if turbulence closures or boundary conditions drift. Costa’s UNIVPM water-flume rig proves how to measure true micro-Newtons on a rotating shaft—and reveals a +2.6–9.8% forebody interaction boost.',
  citations: [
    'TESI_COSTA',
    'COSTA_2017_ROBIO',
    'COSTA_2018_MESA',
    'COSTA_2021_ASME',
    'TRIANTAFYLLOU_1995'
  ],
  keelPrimary: ['equations', 'matrices', 'gauss', 'signals'],

  parts: [
    {
      id: 'p1',
      title: 'Scale Models & Buckingham Π Similitude',
      summary: 'Buckingham Π similitude preserves Strouhal number (fm = fp·λU/λc) and inertial Reynolds similarity inside a scaled 10 m laboratory water flume.',
      figureId: 'u4-p1-flume',
      bodyHtml: `
        <h3>Physical Intuition: Why You Can Test a 20 mm Foil Instead of a Full Tuna</h3>
        <p>
          Full-size AUV hulls often exceed the cross-section or flow-speed ceiling of a university water channel. Inside UNIVPM’s 10 m recirculating flume ${renderInlineCite('COSTA_2018_MESA', 'pp. 1–6', 'Detailed the 10 m flume setup, 240 fps Kinovea optical angle tracking, and dye vortex visualization.')}, Costa tested a compact 60 mm span × 20 mm chord ($AR = 3$) NACA0015 hydrofoil rather than an entire 1 m ship.
        </p>
        <p>
          How can a miniature foil behave identically to a full-scale robot tail? By applying <strong>Buckingham $\\Pi$ dimensional similitude</strong> ${renderInlineCite('COSTA_2021_ASME', 'Sec. 2', 'Established geometric, kinematic, and Strouhal scaling rules validating 6th-order DG-CFD against flume trials.')}: if you preserve geometric shape ($A/c$) and match dimensionless <strong>Strouhal number $St$</strong> (while staying in the inertial $Re &gt; 10^4$ regime), the vortex wake geometry and dimensionless thrust coefficient $C_T$ transfer directly back to full scale!
        </p>

        <h3>Kinematic Scaling Law</h3>
        ${renderFormulaBlock({
          title: 'Buckingham Π Dynamic Similitude Laws',
          latex: 'St_{model} = St_{full} \\;\\Longrightarrow\\; \\frac{f_m A_m}{U_m} = \\frac{f_p A_p}{U_p}, \\qquad \\lambda_c = \\frac{c_m}{c_p}, \\quad \\lambda_U = \\frac{U_m}{U_p} \\;\\Longrightarrow\\; f_m = f_p \\frac{\\lambda_U}{\\lambda_c}',
          steps: [
            '1. Choose model chord scale $\\lambda_c$ (so $A_m = \\lambda_c A_p$ preserves sweep-to-chord geometry) and flume tunnel velocity ratio $\\lambda_U$.',
            '2. Operating the test rig at frequency $f_m = f_p(\\lambda_U/\\lambda_c)$ locks $St_m = St_p$ so reverse von Kármán jets match seamlessly.'
          ],
          symbols: [
            { sym: '$\\lambda_c, \\lambda_U$', meaning: 'Model-to-prototype chord and flow-velocity scale ratios', unit: '–', typical: 'λc = 0.25–1.0, λU ≈ 0.5' },
            { sym: '$f_m, A_m, U_m$', meaning: 'Water-flume beat frequency, sweep, and tunnel flow speed', unit: 'Hz, m, m/s', typical: '1.0–3.5 Hz, 0.08 m, 0.40 m/s' },
            { sym: '$St_m, St_p$', meaning: 'Model vs. full-scale prototype Strouhal numbers', unit: '–', typical: '0.25 – 0.41' }
          ],
          keelId: 'equations',
          keelWhy: 'Practice rearranging dimensionless scale products without fraction errors.'
        })}
        ${renderTryIt({
          question: 'A full-scale tail ($c_p = 0.20\\text{ m}$) beats at $f_p = 1.5\\text{ Hz}$ at cruise $U_p = 0.60\\text{ m/s}$. You machine a miniature $c_m = 0.04\\text{ m}$ ($\\lambda_c = 0.20$) model and run the flume at $U_m = 0.30\\text{ m/s}$ ($\\lambda_U = 0.50$). What beat frequency $f_m$ preserves $St$?',
          hint: 'Substitute $\\lambda_U = 0.50$ and $\\lambda_c = 0.20$ into $f_m = f_p(\\lambda_U/\\lambda_c)$.',
          solution: '$f_m = 1.5 \\times (0.50 / 0.20) = 1.5 \\times 2.5 = 3.75\\text{ Hz}$. Scaling models down always speeds up test beat frequencies unless tunnel speed drops by the same factor!',
          answer: '$f_m = 3.75\\text{ Hz}$.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u1',
          partId: 'p4',
          relation: 'Reynolds Regime Check',
          note: 'Ensure the downscaled model stays safely in the inertial Re > 10⁴ zone.',
          summary: 'Similitude fails if downscaling drops Re below ~10⁴ where viscous drag overwhelms added-mass thrust.',
          formula: 'Re_m = \\frac{c_m U_m}{\\nu} \\gtrsim 10^4'
        }
      ],
      sources: [
        { id: 'COSTA_2018_MESA', section: 'pp. 1–6', claim: 'UNIVPM 10 m water-flume apparatus, 240 fps optical tracking, and NACA0015 scaling.' },
        { id: 'COSTA_2021_ASME', section: 'Sec. 2–3', claim: 'Dimensional similarity rules validating high-order DG-CFD against experiments.' },
        { id: 'TESI_COSTA', section: 'Ch. 4 & App. A', claim: 'Full experimental sizing and test matrix.' }
      ]
    },

    {
      id: 'p2',
      title: 'Strain Gages, Wheatstone Bridges & Rotating Reference Frames',
      summary: 'A rotating Nylon 66 shaft instrumented with 3 Wheatstone full bridges (εi = 4εb) measures chord/normal forces (Fc, Fn) rotated by R(θ) to separate 2f thrust from f sway.',
      figureId: 'u4-p2-frames',
      bodyHtml: `
        <h3>Engineering Challenge: Measuring Tiny Thrust Beneath Huge Lateral Sway</h3>
        <p>
          An oscillating fin generates sideways lateral force $F_n(t)$ that is often 5–10× larger in peak amplitude than net forward thrust. Bolting a commercial 6-axis load cell above the water works, unless flexible shaft compliance or electrical noise obscures millinewton signals—and rotating shafts twist strain signals!
        </p>
        <p>
          Costa instrumented a compliant Nylon 66 drive shaft directly with <strong>three Wheatstone full-bridge strain-gage stations</strong> ${renderInlineCite('COSTA_2018_MESA', 'Sec. 3', 'Introduced the 3-full-bridge Nylon 66 shaft force sensor maximizing bending signal while rejecting thermal drift.')}${renderInlineCite('TESI_COSTA', 'Ch. 4', 'Detailed full-bridge factor 4εb and cross-talk calibration matrix.')}. Wiring four active gages per bridge (two in tension, two in compression) yields 4× bending sensitivity ($\\varepsilon_i = 4\\varepsilon_b$) while algebraically canceling axial thrust tension and water temperature drift.
        </p>

        ${renderInteractiveSchematic({
          id: 'u4-sensor',
          title: 'Rotating Chord/Normal Frame (c, n) vs. Fixed Flume Frame (x, y)',
          caption: 'Hover or click each component to see why optical θ(t) synchronization is vital for R(θ).',
          svgHtml: `
            <svg viewBox="0 0 640 215" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrU4s" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0 1 L8 5 L0 9 z" fill="var(--accent)" />
                </marker>
              </defs>
              <rect x="14" y="14" width="612" height="188" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
              <!-- Ground axes -->
              <line class="part-hotspot" data-part="ground" x1="120" y1="112" x2="565" y2="112" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="5 3" />
              <line class="part-hotspot" data-part="ground" x1="255" y1="28" x2="255" y2="192" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="5 3" />
              <text x="560" y="102" font-size="11" fill="var(--muted)" text-anchor="end">+x (Fixed Flume Flow)</text>
              <text x="264" y="42" font-size="11" fill="var(--muted)">+y (Fixed Sway Axis)</text>

              <!-- Rotating foil -->
              <g transform="translate(255,112) rotate(-22)">
                <path class="part-hotspot is-active" data-part="foil" d="M-14 0 Q40 -22 195 0 Q40 22 -14 0 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2.2" />
                <circle class="part-hotspot" data-part="shaft" cx="0" cy="0" r="10" fill="var(--warn-weak)" stroke="var(--warn)" stroke-width="2.2" />
                <line class="part-hotspot" data-part="bodyframe" x1="0" y1="0" x2="175" y2="0" stroke="var(--c1)" stroke-width="2.6" marker-end="url(#arrU4s)" />
                <line class="part-hotspot" data-part="bodyframe" x1="0" y1="0" x2="0" y2="-82" stroke="var(--c2)" stroke-width="2.6" marker-end="url(#arrU4s)" />
                <text x="178" y="16" font-size="11" font-weight="700" fill="var(--c1)">c (rotating chord)</text>
                <text x="10" y="-74" font-size="11" font-weight="700" fill="var(--c2)">n (rotating normal)</text>
              </g>
              <text x="380" y="96" font-size="11.5" font-weight="700" fill="var(--c5)">θ(t) tracked at 240 fps</text>
            </svg>
          `,
          legendItems: [
            {
              key: 'foil',
              label: 'NACA0015 Hydrofoil Blade',
              sym: 'AR = 3',
              role: 'Generates scaled unsteady hydrodynamic lift, thrust, and added-mass loads',
              formula: 'St_m = St_p \\implies f_m = f_p (\\lambda_U / \\lambda_c)',
              hardware: '3D-Printed 60×20 mm Test Foil in 10 m UNIVPM Water Flume',
              desc: 'Mounted onto the vertical shaft; transmits lift, drag, and added-mass bending moments directly into the shaft wall.'
            },
            {
              key: 'shaft',
              label: 'Nylon 66 Full-Bridge Sensor',
              sym: 'εi = 4 εb',
              role: 'Amplifies millinewton bending strain while rejecting thermal drift',
              formula: '\\varepsilon_i = 4\\varepsilon_b, \\quad b = \\frac{E J \\varepsilon}{P}',
              hardware: '3× Wheatstone Full-Bridge Stations on Compliant Polymer Spindle',
              desc: 'Low-stiffness polymer amplifies micro-strain under tiny water forces; 3 separate stations resolve moment arms along the shaft.'
            },
            {
              key: 'bodyframe',
              label: 'Rotating Chord/Normal Axes',
              sym: '(Fc, Fn)',
              role: 'Body-fixed rotating coordinates measured directly by shaft strain',
              formula: 'F_{c,n} = C_{cal}^{-1} V_{bridge}',
              hardware: 'Inverted 2×2 Static Dead-Weight Cross-Talk Calibration Matrix',
              desc: 'Because strain gages spin WITH the shaft, raw voltages measure (Fc, Fn) in body coordinates—never fixed lab coordinates!'
            },
            {
              key: 'ground',
              label: 'Fixed Flume Frame',
              sym: '(Fx, Fy)',
              role: 'Inertial tunnel axes extracting mean 2f thrust from f lateral sway',
              formula: 'F_x = F_c\\cos\\theta - F_n\\sin\\theta',
              hardware: '240 fps Kinovea Optical Encoder Synchronization',
              desc: 'Multiplying by rotation matrix R(θ(t)) converts (Fc, Fn) into ground thrust Fx (2f) and lateral sway Fy (f).'
            }
          ]
        })}

        ${renderFormulaBlock({
          title: 'Moving-to-Ground Frame Projection & Calibration Matrix',
          latex: '\\begin{bmatrix} F_x \\\\ F_y \\end{bmatrix} = \\begin{bmatrix} \\cos\\theta(t) & -\\sin\\theta(t) \\\\ \\sin\\theta(t) & \\cos\\theta(t) \\end{bmatrix} \\begin{bmatrix} F_c \\\\ F_n \\end{bmatrix}, \\qquad \\begin{bmatrix} F_c \\\\ F_n \\end{bmatrix} = C_{cal}^{-1} \\begin{bmatrix} V_1 \\\\ V_2 \\end{bmatrix}',
          steps: [
            '1. Static dead-weight calibration pulls known masses along $c$ and $n$ to invert the $2\\times 2$ cross-talk matrix $C_{cal}$ (removing gage alignment skew).',
            '2. If optical $\\theta(t)$ lags strain voltage by even $5^\\circ$, huge normal force $F_n\\sin(5^\\circ)$ leaks straight onto $F_x$—corrupting thrust averages!'
          ],
          symbols: [
            { sym: '$F_c, F_n$', meaning: 'Rotating blade chordwise and normal hydrodynamic forces', unit: 'N', typical: '±0.8 N chord, ±4.5 N normal' },
            { sym: '$F_x, F_y$', meaning: 'Lab-frame streamwise thrust and lateral sway forces', unit: 'N', typical: '⟨Fx⟩ ≈ +0.4 N, Fy ≈ ±4 N' },
            { sym: '$\\theta(t)$', meaning: 'Instantaneous fin angle synchronized via 240 fps optical tracking', unit: 'rad', typical: '±0.26 rad (±15°)' },
            { sym: '$C_{cal}$', meaning: '2×2 static dead-weight strain-bridge calibration matrix', unit: 'V/N', typical: 'Measured 3-bridge Nylon 66' }
          ],
          keelId: 'matrices',
          keelWhy: 'Practice 2D rotation matrices and 2×2 matrix inverses for sensor calibration.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u4',
          partId: 'p1',
          relation: 'Experimental Context',
          note: 'Review the 10 m flume rig where this Nylon sensor was deployed.',
          summary: 'Buckingham Π keeps scaled NACA0015 tests dynamically equivalent to full hulls.',
          formula: 'St_m = St_p'
        }
      ],
      sources: [
        { id: 'COSTA_2018_MESA', section: 'pp. 1–6', claim: '3-full-bridge Nylon 66 strain-gage shaft sensor and calibration rig.' },
        { id: 'TESI_COSTA', section: 'Ch. 4, pp. 71–92', claim: 'Cross-talk matrix inversion, R(θ) frame projection, and 2f/f frequency signatures.' },
        { id: 'COSTA_2021_ASME', section: 'Sec. 3–4', claim: 'Validated flume thrust & sway traces against 6th-order DG-CFD.' }
      ]
    },

    {
      id: 'p3',
      title: 'Pivot Position & The Forebody Thrust Boost (+2.6–9.8%)',
      summary: 'Placing the streamlined forebody hull ahead of the oscillating fin increases net fin thrust by +2.6% to +9.8% compared to an isolated fin in uniform flow.',
      figureId: 'u4-p3-forebody',
      bodyHtml: `
        <h3>Experimental Discovery: Why Whole-Body Testing Beats Isolated Fin Charts</h3>
        <p>
          Standard textbooks often model a fish tail using isolated hydrofoil wind-tunnel curves in smooth, uniform inflow. When Costa et al. ${renderInlineCite('COSTA_2021_ASME', 'Sec. 5', 'Measured 5% vs. 25% chord pivots and discovered +2.6–9.8% thrust increase when an upstream fish forebody is present.')} validated high-order MIGALE DG-CFD against flume runs with and without a streamlined body upstream of the NACA0015 fin, two critical design lessons emerged:
        </p>
        <ol>
          <li><strong>Pivot chord location (5% vs. 25% chord):</strong> Shifting the spindle backward from 5% to 25% chord alters trailing-edge sweep geometry and shifts the center of pressure relative to the shaft axis, lowering peak bearing torque while tweaking leading-edge vortex roll-up timing.</li>
          <li><strong>The Forebody Interaction Boost (+2.6% to +9.8%):</strong> Rather than "blocking" water and starving the tail of flow, the rigid forebody sheds thin boundary-layer vorticity that feeds into the oscillating fin’s leading edge—<strong>increasing mean net fin thrust by +2.6% to +9.8%</strong> over an isolated foil!</li>
        </ol>
        <p>
          For AUV engineers, this proves why coupled whole-body CFD or flume validation with the forebody attached is indispensable when predicting cruising speed (Unit 5).
        </p>

        ${renderTryIt({
          question: 'Suppose isolated NACA0015 CFD predicts $\\langle T_{iso} \\rangle = 1.20\\text{ N}$ mean thrust at $U = 0.40\\text{ m/s}$, and adding a streamlined forebody gives the measured $+6.2\\%$ interaction boost. What actual thrust reaches the tail shaft?',
          hint: 'Multiply by $1.062$.',
          solution: '$\\langle T_{coupled} \\rangle = 1.20 \\times 1.062 = 1.274\\text{ N}$ (+$0.074\\text{ N}$ constructive boundary-layer gain).',
          answer: '$1.274\\text{ N}$ (+6.2% gain).'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u5',
          partId: 'p1',
          relation: 'Free-Swimming Next Step',
          note: 'Unbolt the fin from the flume rig and see what happens when the forebody floats freely!',
          summary: 'In free flight, lateral fin forces pivot the forebody sideways (yaw recoil), coupling fluid wakes back into hull drag.',
          formula: 'M_z(t) = x_t F_L(t)'
        }
      ],
      sources: [
        { id: 'COSTA_2021_ASME', section: 'Sec. 4–5', claim: 'Measured +2.6% to +9.8% forebody thrust boost and 5% vs. 25% chord pivot sensitivity.' },
        { id: 'TESI_COSTA', section: 'Ch. 4.4', claim: 'Detailed flume vs. 6th-order DG-CFD validation tables.' }
      ]
    }
  ],

  quiz: [
    {
      q: 'Why does Costa’s shaft sensor use a Wheatstone full bridge (4 active strain gages) per bending axis instead of a single quarter-bridge gage?',
      options: [
        'It eliminates the need to rotate into the ground frame',
        'It gives 4× bending output ($\\varepsilon_i = 4\\varepsilon_b$) while canceling temperature drift and axial tension',
        'It measures 240 fps video directly',
        'It changes water viscosity inside the flume'
      ],
      correct: 1,
      why: 'Wiring opposite sides in tension and compression doubles positive/negative bridge arms to $4\\varepsilon_b$ while common-mode thermal expansion and axial loads cancel algebraically.'
    },
    {
      q: 'If a rotating shaft sensor measures $(F_c, F_n)$ accurately, why does a $5^\\circ$ timing/angle error in $\\theta(t)$ corrupt thrust $F_x$ so severely?',
      options: [
        'Lateral force $F_n$ is much larger than $F_c$, so even a small $\\sin(5^\\circ)$ projection leaks large false drag/thrust into $F_x$',
        'Rotation matrices are singular near $\\theta = 0$',
        '$\\cos(5^\\circ)$ equals zero',
        'Flume speed drops to zero'
      ],
      correct: 0,
      why: 'In oscillating propulsion, side force peaks ($f$) are often 5–10× higher than mean thrust; a small misalignment angle leaks $\\Delta\\theta \\cdot F_n$ straight onto the thrust axis.'
    },
    {
      q: 'What surprising effect was measured when placing the rigid fish forebody directly ahead of the oscillating fin in ASME JDSMC (2021)?',
      options: [
        'Thrust dropped by 50% due to shadowing',
        'Mean fin thrust increased by +2.6% to +9.8% due to beneficial wake/boundary-layer interaction',
        'Thrust stopped oscillating at $2f$',
        'The fin buckled mechanically'
      ],
      correct: 1,
      why: 'Forebody boundary-layer vorticity constructively interacts with the leading edge of the oscillating caudal fin, raising mean thrust by +2.6%–9.8%.'
    },
    {
      q: 'When scaling down a foil by $\\lambda_c = 0.4$ in a water tunnel running at $\\lambda_U = 0.8$, what frequency ratio $f_m / f_p$ keeps Strouhal number unchanged?',
      options: [
        '$0.5\\times$',
        '$1.0\\times$',
        '$2.0\\times$',
        '$4.0\\times$'
      ],
      correct: 2,
      why: '$f_m / f_p = \\lambda_U / \\lambda_c = 0.8 / 0.4 = 2.0\\times$.'
    }
  ],

  cheatSheet: [
    'Similitude: $St_m = St_p \\implies f_m = f_p (\\lambda_U / \\lambda_c)$.',
    'Full-bridge output strain: $\\varepsilon_i = 4\\varepsilon_b$; cross-talk matrix inversion $F_{c,n} = C_{cal}^{-1} V$.',
    'Ground thrust/sway transform: $F_x = F_c\\cos\\theta - F_n\\sin\\theta$, $F_y = F_c\\sin\\theta + F_n\\cos\\theta$.',
    'Experimental insight: Forebody mounted ahead of fin increases fin thrust by $+2.6\\text{–}9.8\\%$.'
  ],

  mountLiveCase(container) {
    container.innerHTML = `
      <div class="live-case-header">
        <div class="card-k">Applied Live Case · Unit 4</div>
        <h2 style="margin:0;">Flume Strain-Gage Calibration: Extract Pure $2f$ Thrust from Rotating $(c,n)$ Data</h2>
        <p class="muted small" style="margin:4px 0 0;">
          Raw strain gages spin with the fin shaft at $\\theta(t)$. Align the phase compensation $\\Delta\\theta_{cal}$ to cancel lateral $f$-frequency cross-talk below 5%, enable the upstream forebody to inspect the +2.6–9.8% thrust boost, and tune beat frequency so mean thrust $\\langle T\\rangle \\ge 0.80\\text{ N}$.
        </p>
        <div id="u4-specs"></div>
      </div>

      <div class="lab-flow">
        <div class="live-controls">
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u4-phase">Angle Sync Offset $\\Delta\\theta_{cal}$</label>
              <span class="ctrl-val" id="u4-phase-val">+8.0°</span>
            </div>
            <input id="u4-phase" type="range" min="-12" max="12" step="0.5" value="8" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u4-f">Flume Oscillation $f$</label>
              <span class="ctrl-val" id="u4-f-val">1.60 Hz</span>
            </div>
            <input id="u4-f" type="range" min="0.80" max="2.50" step="0.05" value="1.60" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u4-body">Forebody Configuration</label>
            </div>
            <select id="u4-body" class="ctrl-select">
              <option value="isolated">Isolated Fin Only (free stream)</option>
              <option value="forebody">With Upstream Forebody (+6.2% interaction)</option>
            </select>
          </div>
          <div class="live-controls-foot">
            <span class="muted tiny">Misalignment $\\Delta\\theta_{cal}$ leaks large $f$-frequency sway into $2f$ thrust measurements.</span>
            <details class="lab-hint">
              <summary>Need a hint or reference preset?</summary>
              <div class="lab-hint-body">
                <span>Synchronize $\\Delta\\theta_{cal} = 0^\\circ$ via optical video tracking and compare upstream forebody vs. isolated fin.</span>
                <button type="button" class="btn tiny-btn" id="u4-zero-err">Zero Misalignment (Δθ = 0°)</button>
              </div>
            </details>
          </div>
        </div>

        <div class="live-stage">
          <div class="canvas-box">
            <canvas id="u4-canvas" width="820" height="310"></canvas>
          </div>
          <div class="telemetry-strip" id="u4-telemetry"></div>
        </div>
      </div>
    `;

    const phaseEl = container.querySelector('#u4-phase');
    const fEl = container.querySelector('#u4-f');
    const bodyEl = container.querySelector('#u4-body');
    const specsEl = container.querySelector('#u4-specs');
    const telEl = container.querySelector('#u4-telemetry');
    const canvas = container.querySelector('#u4-canvas');

    let solvedRecorded = false;
    let userInteracted = false;

    const render = () => {
      const errDeg = parseFloat(phaseEl.value);
      const errRad = (errDeg * Math.PI) / 180;
      const f = parseFloat(fEl.value);
      const hasForebody = bodyEl.value === 'forebody';
      const boost = hasForebody ? 1.062 : 1.0;
      const U = 0.40;

      container.querySelector('#u4-phase-val').textContent = `${errDeg >= 0 ? '+' : ''}${errDeg.toFixed(1)}°`;
      container.querySelector('#u4-f-val').textContent = `${f.toFixed(2)} Hz`;

      const txTruePts = [], txMeasPts = [], fyPts = [];
      let sumTrue = 0, sumAbsErr = 0, sumAbsTrue = 0;
      const N = 120;
      for (let i = 0; i <= N; i++) {
        const t = (i / N) / f;
        const out = ostraciiformForces(t, f, U);
        const ftTrue = out.FT * boost;
        const flTrue = out.FL;
        const ftMeas = ftTrue * Math.cos(errRad) + flTrue * Math.sin(errRad);
        txTruePts.push({ x: (i / N) * 360, y: ftTrue });
        txMeasPts.push({ x: (i / N) * 360, y: ftMeas });
        fyPts.push({ x: (i / N) * 360, y: flTrue });
        if (i < N) {
          sumTrue += ftTrue;
          sumAbsErr += Math.abs(ftMeas - ftTrue);
          sumAbsTrue += Math.abs(ftTrue);
        }
      }
      const meanT = sumTrue / N;
      const crossLeakPct = (sumAbsErr / Math.max(1e-5, sumAbsTrue)) * 100;

      const passLeak = crossLeakPct < 5.0;
      const passBoost = hasForebody;
      const passThrust = meanT >= 0.80;
      const allPass = passLeak && passBoost && passThrust;

      specsEl.innerHTML = renderSpecChips([
        { label: 'Cross-Talk Error < 5%', value: `${crossLeakPct.toFixed(1)}%`, pass: passLeak },
        { label: 'Forebody Boost Active', value: hasForebody ? '+6.2%' : 'None', pass: passBoost },
        { label: 'Mean Thrust ⟨T⟩ ≥ 0.80 N', value: `${meanT.toFixed(2)} N`, pass: passThrust }
      ]);

      telEl.innerHTML = `
        <span class="telemetry-item">Mean ⟨T⟩ = <strong>${meanT.toFixed(2)} N</strong></span>
        <span class="telemetry-item">Harmonic check: <strong>Thrust = 2f, Sway = f</strong></span>
        <span class="telemetry-item">Sway peak = <strong>${Math.max(...fyPts.map(p => Math.abs(p.y))).toFixed(2)} N</strong></span>
      `;

      if (userInteracted && allPass && !solvedRecorded) {
        solvedRecorded = true;
        recordCaseSolved('u4', `⟨T⟩=${meanT.toFixed(2)}N, leak=${crossLeakPct.toFixed(1)}%, forebody=+6.2%`);
      }

      const W = 820, H = 310;
      const ctx = setupHiDPICanvas(canvas, W, H);
      const pal = getCanvasPalette();

      drawLineChart(ctx, { x: 0, y: 0, w: W, h: H }, [
        { label: 'Lateral Force Fy (f) [N]', data: fyPts, color: pal.muted, dash: [4, 4], width: 1.5 },
        { label: 'True Thrust Tx (2f) [N]', data: txTruePts, color: pal.ok, width: 2.3 },
        { label: 'Measured Tx (with Δθ)', data: txMeasPts, color: errDeg === 0 ? pal.accent : pal.bad, width: 2.1 }
      ], {
        title: `Flume Force Recovery · Thrust at 2f vs. Sway at f (U = ${U.toFixed(2)} m/s)`,
        xMin: 0, xMax: 360, xTicks: 6, xLabel: 'Tail Beat Phase (deg)', yDecimals: 1
      });
    };

    container.querySelector('#u4-zero-err')?.addEventListener('click', () => {
      userInteracted = true;
      phaseEl.value = '0';
      render();
    });
    [phaseEl, fEl, bodyEl].forEach(el => {
      el.addEventListener('input', () => {
        userInteracted = true;
        render();
      });
    });
    window.addEventListener('bioswim-theme-change', render);
    render();

    return () => { window.removeEventListener('bioswim-theme-change', render); };
  }
};
