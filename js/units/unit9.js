// Unit 9: Cyber-Resilient Control & STEM Field Robotics
import { renderInlineCite } from '../data/citations.js';
import {
  renderFormulaBlock,
  renderInteractiveSchematic,
  renderTryIt,
  renderSpecChips
} from '../ui/components.js';
import {
  setupHiDPICanvas,
  getCanvasPalette,
  drawLineChart
} from '../physics/fishMath.js';
import { recordCaseSolved } from '../data/progress.js';

export const unit9 = {
  id: 'u9',
  num: '09',
  phase: 'Phase 4 · Autonomy, Multi-Agent Systems & Security',
  phaseTitle: 'Phase 4 · Autonomy, Multi-Agent Systems & Security',
  title: 'Cyber-Resilient Control & STEM Field Robotics',
  short: 'SO(3) Lie-group control, Paillier encrypted BlueROV1 + SanityCheck latency trade-offs, Guizzo Xp €142 BOM & trim, and Loreto STEM outcomes.',
  why: 'Field AUVs face two opposite engineering challenges: hardening networked feedback loops against cyber tampering without destabilizing real-time latency, and simplifying fish hardware enough that students can safely build and learn marine stewardship.',
  citations: [
    'CAFARO_2023_THESIS',
    'CAFARO_2025_IFAC',
    'COSTA_2022_ISEMMS',
    'COSTA_2023_BIOMIMETICS',
    'PUSKAR_2023_OCEANS',
    'FOSSEN_2011'
  ],
  keelPrimary: ['rot3d', 'robust', 'feedback', 'guidance', 'numbers'],

  parts: [
    {
      id: 'p1',
      title: 'Geometric Attitude Control on Lie Group SO(3)',
      summary: 'Formulating 3D underwater attitude directly on the rotation matrix Lie group SO(3) eliminates Euler gimbal-lock singularities at ±90° pitch and anchors secure backstepping.',
      figureId: 'u9-p1-so3',
      bodyHtml: `
        <h3>Mathematical Intuition: Why Euler Angles Break Vertical Dives</h3>
        <p>
          Standard Roll–Pitch–Yaw ($\\phi, \\theta, \\psi$) Euler coordinates are intuitive until an agile underwater robot pitches vertically downward ($\\theta \\to \\pm 90^\\circ$): at that posture, Roll and Yaw gimbals align collinearly, the kinematic Jacobian divides by $\\cos(\\theta) = 0$, and attitude control hits <strong>gimbal lock</strong>.
        </p>
        <p>
          In Adolfo Cafaro’s M.Sc. thesis ${renderInlineCite('CAFARO_2023_THESIS', 'Ch. 2–4', 'Formulated 6-DOF underwater dynamics on SO(3) with backstepping control and compared Semi-HE, BFV FHE, and Algebraic-Encrypted NMPC.')}, underwater attitude lives globally on the smooth matrix Lie group $SO(3) = \\{R \\in \\mathbb{R}^{3\\times 3} \\mid R^T R = I, \\det R = +1\\}$ paired with <strong>backstepping trajectory control</strong>. Cafaro then evaluates three encrypted realizations—Semi-Homomorphic (Paillier), BFV Fully Homomorphic, and Algebraic-Encrypted NMPC—without geometric singularities!
        </p>

        ${renderFormulaBlock({
          title: 'Kinematic Evolution on Lie Group SO(3)',
          latex: '\\dot{R} = R\\,\\hat{\\omega}, \\qquad \\hat{\\omega} = \\begin{bmatrix} 0 & -\\omega_z & \\omega_y \\\\ \\omega_z & 0 & -\\omega_x \\\\ -\\omega_y & \\omega_x & 0 \\end{bmatrix}',
          steps: [
            '1. Matrix $R$ evolves cleanly across any steep climb, roll, or vertical dive without dividing by $\\cos\\theta$.',
            '2. Hat operator $\\hat{\\omega}$ turns body angular rates $\\omega \\in \\mathbb{R}^3$ into a $3\\times 3$ skew-symmetric cross-product generator.'
          ],
          symbols: [
            { sym: '$R \\in SO(3)$', meaning: '3×3 orthogonal rotation matrix mapping body frame to world', unit: '–', typical: 'RᵀR = I, det(R) = +1' },
            { sym: '$\\dot{R}$', meaning: 'Time rate of change of orientation matrix (gimbal-lock free)', unit: 's⁻¹', typical: 'Smooth across ±90° pitch' },
            { sym: '$\\omega = [\\omega_x, \\omega_y, \\omega_z]^T$', meaning: 'Body-frame roll, pitch, and yaw angular velocities', unit: 'rad/s', typical: '0–1.5 rad/s (BlueROV1)' },
            { sym: '$\\hat{\\omega}$', meaning: '3×3 skew-symmetric matrix such that $\\hat{\\omega} v = \\omega \\times v$', unit: 'rad/s', typical: 'Traceless skew operator' }
          ],
          keelId: 'rot3d',
          keelWhy: 'Review rotation matrices R = Rz·Ry·Rx, skew matrices, and SO(3) in Keel.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u9',
          partId: 'p2',
          relation: 'Experimental Encrypted Implementation',
          note: 'See what happens when encrypted control moves from theory onto real BlueROV1 hardware.',
          summary: '128-bit Paillier adds +130% cycle time (stable), whereas 256-bit Paillier explodes latency +2500% and induces lag oscillation.',
          formula: 'E(m_1)\\cdot E(m_2) \\bmod N^2 = E(m_1 + m_2)'
        }
      ],
      sources: [
        { id: 'CAFARO_2023_THESIS', section: 'Ch. 2–5', claim: '6-DOF SO(3) Lie-group backstepping model and comparison of Semi-HE, BFV FHE, and Algebraic-Encrypted NMPC.' },
        { id: 'FOSSEN_2011', section: 'Ch. 2', claim: '3D marine vehicle kinematics and Euler vs. rotation-matrix attitude.' }
      ]
    },

    {
      id: 'p2',
      title: 'Paillier Homomorphic PID & The Real-Time Latency Penalty',
      summary: 'Paillier encrypted PID + onboard SanityCheck blocks Man-in-the-Middle injection on BlueROV1, but 256-bit key sizes explode cycle latency by +2500% vs +130% for 128-bit.',
      figureId: 'u9-p2-paillier',
      bodyHtml: `
        <h3>Engineering Intuition: Computing Control Without Reading Secrets</h3>
        <p>
          Suppose a field ROV offloads its path-following PID controller across an untrusted acoustic or LAN network. A passive eavesdropper learns survey waypoints, while an active Man-in-the-Middle (MitM) attacker injects bogus full-throttle drive packets.
          With <strong>Paillier additive homomorphic encryption</strong> ${renderInlineCite('CAFARO_2025_IFAC', 'pp. 100–105', 'Verified Paillier encrypted PID + SanityCheck blocking MitM injection on BlueROV1 at DTU ASTA while measuring +130%/+2500% jitter.')}, multiplying ciphertexts adds the underlying plaintexts:
        </p>

        ${renderFormulaBlock({
          title: 'Paillier Homomorphic Property & Real-Time Hardware Trade-Off',
          latex: 'E(m_1) \\cdot E(m_2) \\bmod N^2 = E(m_1 + m_2)',
          steps: [
            '1. The shore computer evaluates scaled PID gains directly on encrypted measurements—never seeing plaintext state or heading.',
            '2. <strong>SanityCheck Defense:</strong> Injecting arbitrary plaintext words violates quantized fixed-point ciphertext intervals; the onboard decoder rejects spoofed packets cleanly.',
            '3. <strong>Experimental Latency Bound (DTU ASTA BlueROV1):</strong> Switching to 128-bit Paillier adds +130% control cycle duration (20 ms → 46 ms, still rock-solid!), while jumping to 256-bit explodes latency by <strong>+2500%</strong> (520 ms), destroying closed-loop phase margin!'
          ],
          symbols: [
            { sym: '$m_1, m_2$', meaning: 'Quantized fixed-point sensor/control integers before encryption', unit: 'int', typical: 'Heading & rate states' },
            { sym: '$E(\\cdot)$', meaning: 'Paillier randomized homomorphic ciphertext encryption function', unit: 'cipher', typical: '128-bit safe / 256-bit slow' },
            { sym: '$N$', meaning: 'RSA-like public modulus ($N = p\\cdot q$, arithmetic mod $N^2$)', unit: 'bits', typical: '128-bit (+130%) vs 256-bit (+2500%)' },
            { sym: '$T_s$', meaning: 'Effective closed-loop sampling period under crypto overhead', unit: 'ms', typical: '20 ms → 46 ms (stable) / 520 ms (unstable)' }
          ],
          keelId: 'feedback',
          keelWhy: 'Understand why sampling delay Ts erodes PID phase margin and triggers oscillation.'
        })}

        ${renderTryIt({
          question: 'BlueROV1’s nominal control period is $T_s = 20\\text{ ms}$. Under 128-bit Paillier (+130% overhead) vs. 256-bit Paillier (+2500% overhead), compute the effective closed-loop periods and sample rates.',
          hint: 'Multiply $20\\text{ ms}$ by $(1 + 1.30)$ and $(1 + 25.00)$.',
          solution: '128-bit: $20 \\times 2.30 = 46\\text{ ms}$ ($21.7\\text{ Hz}$, plenty fast for slow AUV dynamics). 256-bit: $20 \\times 26.0 = 520\\text{ ms}$ ($1.92\\text{ Hz}$, excessive transport lag causing severe phase overshoot!).',
          answer: '$46\\text{ ms}$ (128-bit, safe) vs. $520\\text{ ms}$ (256-bit, destabilizing lag).'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u9',
          partId: 'p1',
          relation: 'Underlying Attitude Model',
          note: 'Review the Lie-group SO(3) dynamics encrypted in Cafaro’s thesis.',
          summary: 'Formulating orientation on SO(3) gives clean singularity-free kinematics for BlueROV1 control.',
          formula: '\\dot{R} = R\\hat{\\omega}'
        }
      ],
      sources: [
        { id: 'CAFARO_2025_IFAC', section: 'pp. 100–105', claim: 'DTU ASTA BlueROV1 Paillier PID + SanityCheck MitM rejection and +130% / +2500% cycle-time jitter.' }
      ]
    },

    {
      id: 'p3',
      title: 'Low-Cost Field & Educational Robotics (Guizzo Xp & RoboAquaria)',
      summary: 'Guizzo Xp packs Qi wireless charging, ±30° sliding-battery trim, and M5StickC Blockly into a €142 CE-safe toolkit—lifting student STEM self-efficacy 40%→68%.',
      bodyHtml: `
        <h3>Making Bio-Inspired Robotics Safe, Cheap (€142), and Classroom-Ready</h3>
        <p>
          Machined Double-Cardan aluminum tails excel in research tanks, yet schools need safe, low-cost, zero-maintenance swimmers.
          In Costa et al. ${renderInlineCite('COSTA_2022_ISEMMS', 'ISEMMS 2022', 'Introduced Guizzo Xp (350 mm, 550 g, ±30° moving-battery trim, ~1 BL/s) and the 2-level FISH Curriculum.')}${renderInlineCite('COSTA_2023_BIOMIMETICS', 'pp. 1–21', 'Published €142 BOM, Traxxas 2065A saturation past 1.3 Hz, and Loreto STEM camp evaluation (40%→68% self-efficacy).')}, UNIVPM &amp; ANcybernetics engineered <strong>Guizzo Xp</strong> (350 mm, 550 g, €142 BOM):
        </p>

        ${renderInteractiveSchematic({
          id: 'u9-guizzo',
          title: 'Guizzo Xp Hardware Cutaway — Which Part Does What?',
          caption: 'Hover or click each subsystem to see how a €142 fish stays leakproof, trims ±30° pitch, and teaches added-mass limits.',
          svgHtml: `
            <svg viewBox="0 0 640 215" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="612" height="188" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
              <path d="M84 110 C130 56, 300 56, 405 98 L418 110 L405 122 C300 164, 130 164, 84 110 Z" fill="var(--panel)" stroke="var(--accent)" stroke-width="2.4" />
              <!-- Moving battery -->
              <rect class="part-hotspot is-active" data-part="battery" x="172" y="92" width="84" height="34" rx="5" fill="var(--c1)" fill-opacity="0.25" stroke="var(--c1)" stroke-width="2" />
              <text x="214" y="146" font-size="11" font-weight="700" fill="var(--c1)" text-anchor="middle">Sliding LiPo Trim (±30°)</text>
              <!-- Wireless Qi & Reed -->
              <rect class="part-hotspot" data-part="seal" x="275" y="80" width="66" height="24" rx="4" fill="var(--ok-weak)" stroke="var(--ok)" stroke-width="1.8" />
              <text x="308" y="70" font-size="11" font-weight="700" fill="var(--ok)" text-anchor="middle">Qi Coil + Reed Switch</text>
              <!-- Servo & Flex Fin -->
              <rect class="part-hotspot" data-part="servo" x="352" y="95" width="44" height="30" rx="4" fill="var(--warn-weak)" stroke="var(--warn)" stroke-width="2" />
              <path class="part-hotspot" data-part="servo" d="M418 110 L548 68 L528 110 L548 152 Z" fill="var(--c2)" fill-opacity="0.24" stroke="var(--c2)" stroke-width="2.2" />
              <text x="488" y="172" font-size="11" font-weight="700" fill="var(--c2)" text-anchor="middle">Traxxas 2065A (Saturates &gt; 1.3 Hz)</text>
            </svg>
          `,
          legendItems: [
            {
              key: 'battery',
              label: 'Moving-Battery Pitch Trim',
              sym: 'x_G vs x_B (±30°)',
              role: 'Static pitch moment shifting CG relative to Center of Buoyancy',
              formula: 'M_{trim}(\\Delta x_G) = m_{batt}\\, g\\, \\Delta x_G\\cos\\theta \\implies \\pm 30^\\circ',
              hardware: 'Guizzo Xp (350 mm, 550 g, €142 BOM) Sliding LiPo Rail',
              desc: 'Micro-servo slides the battery forward or aft relative to fixed center of buoyancy x_B, diving or surfacing without pumps.'
            },
            {
              key: 'seal',
              label: 'Zero-Hole Wireless Shell',
              sym: 'IP68 + Qi (€142 BOM)',
              role: 'Eliminates dynamic hull penetrations for CE classroom pool safety',
              formula: '0\\text{ exposed charging pins (Qi inductive + magnetic reed)}',
              hardware: 'Loreto STEM Camp (n=25): self-efficacy 40% → 68%, conservation 60%',
              desc: 'Magnetic reed switches turn power on/off externally and Qi coils recharge through solid plastic—zero penetrable USB ports to leak!'
            },
            {
              key: 'servo',
              label: 'Hobby Servo Added-Mass Saturation',
              sym: 'f_sat ≈ 1.3 Hz (~1 BL/s)',
              role: 'Demonstrates quadratic water inertia limits hands-on in school pools',
              formula: 'T_{am}(f) = I_{am}\\ddot{\\theta} \\propto f^2 > T_{stall}',
              hardware: 'Traxxas 2065A Servo + Flexible Polycarbonate Tail Blade',
              desc: 'Students observe directly in the pool why beat amplitude drops above 1.3 Hz: water added mass torque (∝ f²) exceeds stall torque!'
            }
          ]
        })}

        <p>
          Empirically validated at the 5-day <strong>Loreto STEM camp</strong> ($n=25$, 52% female) and scaled across five European countries via Erasmus+ <strong>RoboAquaria</strong> ${renderInlineCite('PUSKAR_2023_OCEANS', 'pp. 1–6', 'United IoT sensorized aquariums, 3D-printed fish robots, and SMART KPIs across 5 countries.')}, this accessible platform raised youth STEM self-efficacy from <strong>40% to 68%</strong> and lifted marine conservation intent to <strong>60%</strong>!
        </p>
      `,
      crossRefs: [
        {
          unitId: 'u2',
          partId: 'p2',
          relation: 'Underlying Hydrodynamic Limit',
          note: 'Recall why added mass scales with f² and causes Guizzo Xp’s 1.3 Hz servo saturation.',
          summary: 'Inertial fluid added mass dominates direct-drive tail torque unless compensated by spatial-cam springs.',
          formula: 'T_{am} = I_{am}\\ddot{\\theta} \\propto f^2'
        }
      ],
      sources: [
        { id: 'COSTA_2022_ISEMMS', section: 'ISEMMS 2022', claim: 'Guizzo Xp mechanical layout, Blockly coding, and ±30° moving-battery buoyancy trim.' },
        { id: 'COSTA_2023_BIOMIMETICS', section: 'pp. 1–21', claim: '€142 BOM, Traxxas 2065A saturation >1.3 Hz, and Loreto camp outcomes (40%→68%, 60%).' },
        { id: 'PUSKAR_2023_OCEANS', section: 'pp. 1–6', claim: '5-country Erasmus+ RoboAquaria IoT robotic aquarium and SMART KPIs.' }
      ]
    }
  ],

  quiz: [
    {
      q: 'Why did Cafaro’s MSc thesis model ROV attitude on the matrix Lie group SO(3) instead of Euler angles?',
      options: [
        'SO(3) avoids trigonometric gimbal-lock singularities during vertical dives/steep pitch',
        'SO(3) requires fewer than 3 numbers',
        'Euler angles cannot represent yaw headings',
        'SO(3) eliminates hydrodynamic drag'
      ],
      correct: 0,
      why: 'Euler representations hit gimbal lock at $\\pm 90^\\circ$ pitch; rotation matrices on $SO(3)$ provide a smooth global singularity-free attitude description.'
    },
    {
      q: 'In Cafaro et al. (2025 IFAC) on BlueROV1, why is 128-bit Paillier preferred over 256-bit Paillier despite weaker key size?',
      options: [
        '256-bit disables SanityCheck',
        '128-bit raises latency by +130% (still stable), whereas 256-bit explodes compute jitter by +2500% and destabilizes the feedback loop',
        '128-bit runs without power',
        '256-bit only works on fish fins'
      ],
      correct: 1,
      why: 'Real-time control stability depends on bounded sampling latency; +2500% delay under 256-bit homomorphic encryption adds excessive phase lag.'
    },
    {
      q: 'How does Guizzo Xp dive and surface without ballast pumps or diving planes?',
      options: [
        'By flooding the electronics hull',
        'By sliding its internal LiPo battery forward/backward relative to buoyancy center x_B to tilt pitch ±30°',
        'By shedding its tail fin',
        'By running at 10 Hz'
      ],
      correct: 1,
      why: 'Shifting center of gravity $x_G$ relative to fixed center of buoyancy $x_B$ generates a clean static pitch moment of up to $\\pm 30^\\circ$.'
    },
    {
      q: 'Why does Guizzo Xp’s direct-drive Traxxas 2065A servo lose amplitude above ~1.3 Hz underwater?',
      options: [
        'Wireless Qi charging turns off',
        'Inertial water added-mass torque ($\\propto f^2$) exceeds the hobby servo’s rated stall torque',
        'Battery voltage triples',
        'The polycarbonate shell melts'
      ],
      correct: 1,
      why: 'Just as Unit 2 showed, water added-mass load scales with $f^2$, saturating a compact hobby servo past $1.3\\text{ Hz}$.'
    }
  ],

  cheatSheet: [
    'SO(3) attitude kinematics: $\\dot{R} = R\\hat{\\omega}$ avoids Euler gimbal lock.',
    'Paillier homomorphic PID: $E(m_1)E(m_2) \\bmod N^2 = E(m_1 + m_2)$; pair with <code>SanityCheck</code> to drop MitM spoofs.',
    'Encryption latency rule (BlueROV1): 128-bit (+130% cycle time, stable) vs 256-bit (+2500% lag, unstable).',
    'Guizzo Xp (€142 BOM): ±30° moving-battery trim, Qi + reed seal, Traxxas 2065A saturation >1.3 Hz, 40%→68% STEM gain.'
  ],

  mountLiveCase(container) {
    container.innerHTML = `
      <div class="live-case-header">
        <div class="card-k">Applied Live Case · Unit 9</div>
        <h2 style="margin:0;">Harden an Encrypted BlueROV1 Heading Loop Under MitM Attack</h2>
        <p class="muted small" style="margin:4px 0 0;">
          At $t = 4\\text{ s}$, an adversary injects a +45° false command packet onto the network! Choose your Paillier key mode and toggle the <code>SanityCheck</code> validator so MitM attack impact stays $\\le 2.5^\\circ$, closed-loop period stays $T_s \\le 80\\text{ ms}$, and heading settles within ±2°.
        </p>
        <div id="u9-specs"></div>
      </div>

      <div class="lab-flow">
        <div class="live-controls">
          <div class="ctrl-row">
            <div class="ctrl-head"><label for="u9-enc">Encryption Key Mode</label></div>
            <select id="u9-enc" class="ctrl-select">
              <option value="none" selected>Plaintext (Unencrypted — 20 ms)</option>
              <option value="128">Paillier 128-bit (+130% → 46 ms)</option>
              <option value="256">Paillier 256-bit (+2500% → 520 ms)</option>
            </select>
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head"><label for="u9-sanity">Onboard SanityCheck Filter</label></div>
            <select id="u9-sanity" class="ctrl-select">
              <option value="off" selected>Disabled (Trust all packets)</option>
              <option value="on">Enabled (Reject anomalous plaintext jumps)</option>
            </select>
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head"><label for="u9-kp">Heading PID Proportional Gain $K_p$</label><span class="ctrl-val" id="u9-kp-val">1.60</span></div>
            <input id="u9-kp" type="range" min="0.5" max="3.5" step="0.1" value="1.60" />
          </div>
          <div class="live-controls-foot">
            <span class="muted tiny">
              Observe the plaintext +45° MitM hijack at t = 4 s, test 256-bit latency jitter, then harden encryption + <code>SanityCheck</code> together.
            </span>
          </div>
        </div>

        <div class="live-stage">
          <div class="canvas-box"><canvas id="u9-canvas" width="820" height="310"></canvas></div>
          <div class="telemetry-strip" id="u9-telemetry"></div>
        </div>
      </div>
    `;

    const encEl = container.querySelector('#u9-enc');
    const sanEl = container.querySelector('#u9-sanity');
    const kpEl = container.querySelector('#u9-kp');
    const specsEl = container.querySelector('#u9-specs');
    const telEl = container.querySelector('#u9-telemetry');
    const canvas = container.querySelector('#u9-canvas');

    let solvedRecorded = false;
    let userInteracted = false;

    const run = () => {
      const enc = encEl.value, sanityOn = sanEl.value === 'on', kp = parseFloat(kpEl.value);
      container.querySelector('#u9-kp-val').textContent = kp.toFixed(2);

      const Ts = enc === 'none' ? 0.02 : enc === '128' ? 0.046 : 0.520;
      const dtSim = 0.01, T = 10.0, N = Math.round(T / dtSim);
      const delaySteps = Math.max(1, Math.round(Ts / dtSim));

      let psi = 0, r = 0, cmdHeld = 0;
      const uBuf = new Array(delaySteps).fill(0);
      const target = 25, psiPts = [], refPts = [];
      let maxPostAttackErr = 0;

      for (let k = 0; k <= N; k++) {
        const t = k * dtSim;
        if (k % delaySteps === 0) {
          let uCtrl = kp * (target - psi) - 0.55 * r;
          if (t >= 4.0 && t <= 6.0) {
            if (enc === 'none') uCtrl += 45;
            else if (!sanityOn) uCtrl += 28;
          }
          cmdHeld = Math.max(-50, Math.min(50, uCtrl));
        }
        uBuf.push(cmdHeld);
        const uApplied = uBuf.shift();
        r += ((uApplied - 1.15 * r) * 1.4) * dtSim;
        psi += r * dtSim;

        if (k % 2 === 0) { psiPts.push({ x: t, y: psi }); refPts.push({ x: t, y: target }); }
        if (t >= 4.0 && t <= 7.0) {
          const d = Math.abs(psi - target);
          if (d > maxPostAttackErr) maxPostAttackErr = d;
        }
      }

      const finalErr = Math.abs(psi - target);
      const passMitm = enc !== 'none' && sanityOn && maxPostAttackErr <= 2.5;
      const passLatency = Ts * 1000 <= 80;
      const passTrack = finalErr <= 2.0;
      const allPass = passMitm && passLatency && passTrack;

      specsEl.innerHTML = renderSpecChips([
        { label: 'MitM Blocked (Err ≤ 2.5°)', value: `${maxPostAttackErr.toFixed(1)}°`, pass: passMitm },
        { label: 'Latency Ts ≤ 80 ms', value: `${Math.round(Ts * 1000)} ms`, pass: passLatency },
        { label: 'Settled Error ≤ 2.0°', value: `${finalErr.toFixed(1)}°`, pass: passTrack }
      ]);

      telEl.innerHTML = `
        <span class="telemetry-item">Control Period <strong>Ts = ${Math.round(Ts * 1000)} ms</strong></span>
        <span class="telemetry-item">Encrypted Link: <strong>${enc === 'none' ? 'Plaintext (Exposed)' : enc + '-bit Paillier'}</strong></span>
        <span class="telemetry-item">Final Heading: <strong>${psi.toFixed(1)}°</strong> / 25.0°</span>
      `;

      if (userInteracted && allPass && !solvedRecorded) {
        solvedRecorded = true;
        recordCaseSolved('u9', `${enc}-bit + SanityCheck: Ts=${Math.round(Ts * 1000)}ms, attackErr=${maxPostAttackErr.toFixed(1)}°`);
      }

      const W = 820, H = 310;
      const ctx = setupHiDPICanvas(canvas, W, H);
      const pal = getCanvasPalette();

      drawLineChart(ctx, { x: 0, y: 0, w: W, h: H }, [
        { label: 'Target Heading (25°)', data: refPts, color: pal.muted, dash: [5, 4], width: 1.5 },
        { label: 'BlueROV1 Heading ψ(t) [deg]', data: psiPts, color: allPass ? pal.ok : pal.c2, width: 2.4 }
      ], { title: 'Encrypted Heading Loop Response (MitM Spoof Window: t = 4..6 s)', xMin: 0, xMax: 10, xTicks: 5, yMin: -5, yMax: 55, xLabel: 'Mission Time t (s)', yDecimals: 0 });
    };

    [encEl, sanEl, kpEl].forEach(el => {
      el.addEventListener('input', () => { userInteracted = true; run(); });
    });
    window.addEventListener('bioswim-theme-change', run);
    run();

    return () => { window.removeEventListener('bioswim-theme-change', run); };
  }
};
