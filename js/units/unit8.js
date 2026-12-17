// Unit 8: Underwater Perception, Deep RL & Multi-Agent Shoals
import { renderInlineCite } from '../data/citations.js';
import {
  renderFormulaBlock,
  renderInteractiveSchematic,
  renderTryIt,
  renderSpecChips
} from '../ui/components.js';
import {
  setupHiDPICanvas,
  getCanvasPalette
} from '../physics/fishMath.js';
import { recordCaseSolved } from '../data/progress.js';

export const unit8 = {
  id: 'u8',
  num: '08',
  phase: 'Phase 4 · Autonomy, Multi-Agent Systems & Security',
  phaseTitle: 'Phase 4 · Autonomy, Multi-Agent Systems & Security',
  title: 'Underwater Perception, Deep RL & Multi-Agent Shoals',
  short: 'Embedded vision (SciURo K210, dual-UnitV2 YOLOv8n bivalves), end-to-end 50 Hz SAC swimming without CPGs, and Max-Plus shoal scheduling.',
  why: 'Modern robotic fish don’t swim blind or alone. Edge vision classifies habitats in turbid water, reinforcement learning unlocks C-flips beyond CPG oscillators, and Max-Plus algebra coordinates robot shoals sharing one charging dock.',
  citations: [
    'GIOIELLO_2025_MED',
    'GIOIELLO_2026_VISION',
    'LIN_2025_RAL',
    'SCARADOZZI_2025_ACCESS',
    'LEE_2025_RSS'
  ],
  keelPrimary: ['mlmath', 'prob', 'maxplus', 'graphs'],

  parts: [
    {
      id: 'p1',
      title: 'Embedded Marine Vision & Bivalve Detection Metrics',
      summary: 'Edge NPU vision systems—SciURo’s K210 MobileNetV1 (>0.95 AUC) and dual-UnitV2 stereo YOLOv8n (86.9% mAP@0.5)—quantify turbid benthic sightings via IoU, Precision, and Recall.',
      figureId: 'u8-p1-vision',
      bodyHtml: `
        <h3>Engineering Context: Seeing Through Murky Water on Millwatt Budgets</h3>
        <p>
          Open-ocean AUVs struggle near shallow benthic farms where suspended sediment dims contrast and broken white shells mimic live clams and mussels. Rather than burning watts streaming HD video up a tether, UNIVPM runs neural detectors right inside waterproof pods:
        </p>
        <ul>
          <li><strong>SciURo (MED 2025):</strong> A 2-DoF Lighthill servo fish carrying a <strong>Kendryte K210 NPU running MobileNetV1</strong> (4-class marine classifier, &gt; 0.95 ROC-AUC) plus moving-battery pitch trim (1 BL C-turns) and Telegram delay-tolerant caching upon surfacing ${renderInlineCite('GIOIELLO_2025_MED', 'pp. 114–119', 'Demonstrated K210 MobileNetV1 onboard classification (>0.95 AUC) and delay-tolerant Telegram uploads on SciURo.')}.</li>
          <li><strong>Dual-UnitV2 Stereo Census Pod (MED 2026):</strong> A 40 m-rated pod with an 8 cm stereo baseline (30–40 cm stereo sweet spot) running quantized <strong>TFLite YOLOv8n</strong> over 1,587 noisy benthic images—achieving <strong>86.9% mAP@0.5</strong> overall (<strong>92.9% clams</strong>, <strong>80.9% mussels</strong>) ${renderInlineCite('GIOIELLO_2026_VISION', 'MED 2026', 'Evaluated 40 m-rated dual-UnitV2 stereo TFLite YOLOv8n scoring 86.9% mAP@0.5 on 1,587 benthic frames.')}.</li>
        </ul>

        <h3>Evaluating Underwater Detectors</h3>
        ${renderFormulaBlock({
          title: 'Intersection-over-Union (IoU), Precision & Recall',
          latex: '\\text{IoU} = \\frac{|B_{pred} \\cap B_{gt}|}{|B_{pred} \\cup B_{gt}|}, \\qquad P = \\frac{TP}{TP + FP}, \\qquad R = \\frac{TP}{TP + FN}',
          steps: [
            '1. At `mAP@0.5`, a predicted bounding box $B_{pred}$ counts as a True Positive ($TP$) only when $\\text{IoU} \\ge 0.50$ AND the species label matches.',
            '2. Broken clam shell debris triggers False Positives ($FP$), pulling Precision down—stereo disparity depth filtering trims out-of-range shell scatter!'
          ],
          symbols: [
            { sym: '$B_{pred}, B_{gt}$', meaning: 'Predicted YOLOv8n bounding box and ground-truth label box', unit: 'px²', typical: 'Clam/mussel bbox' },
            { sym: '$\\text{IoU}$', meaning: 'Intersection-over-Union overlap score', unit: '–', typical: '≥ 0.50 threshold for mAP@0.5' },
            { sym: '$TP, FP, FN$', meaning: 'True positive, false positive (shell debris), missed detection counts', unit: 'count', typical: '86.9% mAP@0.5 (1,587 frames)' },
            { sym: '$P, R$', meaning: 'Detection Precision and Recall', unit: '–', typical: 'Clam 92.9%, Mussel 80.9%' }
          ],
          keelId: 'mlmath',
          keelWhy: 'Practice IoU, Precision/Recall, F1, and ROC-AUC calculations interactively in Keel.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u8',
          partId: 'p3',
          relation: 'Fleet Coordination',
          note: 'See how benthic census missions scale up across 3 Poseidrones in MAXFISH.',
          summary: 'When multiple sensing robots dive sequentially, Max-Plus schedules battery recharge docks with zero overlap.',
          formula: 'x(k+1) = A \\otimes x(k) \\oplus B \\otimes u(k+1)'
        }
      ],
      sources: [
        { id: 'GIOIELLO_2025_MED', section: 'pp. 114–119', claim: 'SciURo K210 MobileNetV1 (>0.95 AUC), 1 BL C-turns, and delay-tolerant Telegram caching.' },
        { id: 'GIOIELLO_2026_VISION', section: 'MED 2026 Revised', claim: 'Dual-UnitV2 stereo pod (8 cm baseline) YOLOv8n 86.9% mAP@0.5 (92.9% clams, 80.9% mussels).' }
      ]
    },

    {
      id: 'p2',
      title: 'End-to-End Deep RL Swimming Without CPGs (Lin et al. 2025)',
      summary: 'Framing fish locomotion as an MDP solved by 50 Hz Soft Actor-Critic in GPU FishGym drops CPG sine constraints to unlock 1-second 180° C-flips and coast-and-glide.',
      figureId: 'u8-p2-rl',
      bodyHtml: `
        <h3>Breaking Free From Periodic Sine Oscillators</h3>
        <p>
          Classic CPG controllers enforce symmetric left-right sine waves along joints. While great for steady cruising, pure sine generators struggle with split-second predator evasion turns or intermittent bursts.
        </p>
        <p>
          Lin, Liu &amp; Wang ${renderInlineCite('LIN_2025_RAL', 'pp. 1992–1999', 'Trained 50 Hz SAC without CPGs in GPU LBM FishGym, learning 1 s 180° C-flips and transferring zero-shot on 145° Pentagram turns.')} trained a <strong>50 Hz Soft Actor-Critic (SAC)</strong> deep reinforcement learning agent inside a fast GPU Lattice-Boltzmann simulator (<strong>FishGym</strong>) with <strong>zero CPG priors</strong>.
          Because the policy maps body kinematics directly to joint torques, a single neural network spontaneously discovered three adaptive gaits—<strong>1-second 180° C-flips</strong>, steady high-speed sprints, and low-COT <strong>coast-and-glide</strong>—transferring zero-shot onto real hardware across sharp 145° Pentagram waypoints!
        </p>
      `,
      crossRefs: [
        {
          unitId: 'u5',
          partId: 'p4',
          relation: 'Gradient-Based Alternative',
          note: 'Contrast model-free RL (FishGym SAC) with differentiable coupled FSI (Aquarium.jl).',
          summary: 'Lee et al. (2025) backpropagate exact Navier–Stokes gradients through RExEel to synthesize 90° C-starts.',
          formula: '-75\\% \\text{ sim-to-real C-start error}'
        }
      ],
      sources: [
        { id: 'LIN_2025_RAL', section: 'pp. 1992–1999', claim: '50 Hz SAC without CPGs discovering C-flips, sprint, and coast-and-glide gaits.' }
      ]
    },

    {
      id: 'p3',
      title: 'Shoal Scheduling with Max-Plus Algebra (MAXFISH / Poseidrone)',
      summary: 'Rewriting discrete dive–wait–dock events inside the (max, +) semiring proves mutual-exclusion safety (R1 > R2 > R3) and exact cycle makespan (612.9 vs 622.1 min).',
      bodyHtml: `
        <h3>Physical Intuition: Coordinating Multiple AUVs Sharing One Charger</h3>
        <p>
          Deploying three 106 cm, 9.5 kg biomimetic <strong>Poseidrone</strong> agents ${renderInlineCite('SCARADOZZI_2025_ACCESS', 'pp. 175870–175883', 'United Poseidrone Digital Twin + Max-Plus coordinator (R1 > R2 > R3) matching 612.9 min analytical vs. 622.1 min HIL cycle times.')} towed by surface GNSS/LTE buoys lets a shoal map coastal reefs continuously—except when two robots run low on battery at the same time and fight for one surface/underwater dock!
        </p>
        <p>
          Instead of brittle ad-hoc delays, Scaradozzi et al. turn synchronization bottlenecks into exact <strong>$(\\max, +)$ linear algebra</strong>: a robot can enter the charger only at the <em>maximum</em> (latest) of two timestamps—when it returns from diving AND when the higher-priority robot exits the dock!
        </p>

        ${renderInteractiveSchematic({
          id: 'u8-maxplus',
          title: 'MAXFISH Mutual-Exclusion Dock Cycle (R1 > R2 > R3)',
          caption: 'Hover or click any phase to connect Max-Plus operators ⊕ (max) and ⊗ (+) to physical fleet timing.',
          svgHtml: `
            <svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="612" height="178" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
              <!-- R1 lane -->
              <rect class="part-hotspot is-active" data-part="dive" x="34" y="34" width="188" height="36" rx="6" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2" />
              <text x="128" y="57" font-size="11" font-weight="700" fill="var(--accent)" text-anchor="middle">R1 Dive Leg (Priority 1)</text>
              <rect class="part-hotspot" data-part="dock" x="226" y="34" width="84" height="36" rx="6" fill="var(--warn-weak)" stroke="var(--warn)" stroke-width="2" />
              <text x="268" y="57" font-size="10.5" font-weight="700" fill="var(--warn)" text-anchor="middle">Dock 1</text>

              <!-- R2 lane -->
              <rect class="part-hotspot" data-part="mutex" x="34" y="84" width="276" height="36" rx="6" fill="var(--panel)" stroke="var(--c1)" stroke-width="2" />
              <text x="172" y="107" font-size="11" font-weight="700" fill="var(--c1)" text-anchor="middle">R2 Dive + Hold until max(Dive2, Dock1) → Zero Collision</text>
              <rect class="part-hotspot" data-part="dock" x="314" y="84" width="84" height="36" rx="6" fill="var(--warn-weak)" stroke="var(--warn)" stroke-width="2" />
              <text x="356" y="107" font-size="10.5" font-weight="700" fill="var(--warn)" text-anchor="middle">Dock 2</text>

              <!-- R3 lane -->
              <rect class="part-hotspot" data-part="cycle" x="34" y="134" width="364" height="36" rx="6" fill="var(--panel)" stroke="var(--c5)" stroke-width="2" />
              <text x="216" y="157" font-size="11" font-weight="700" fill="var(--c5)" text-anchor="middle">R3 Dive + Hold → Eigenvalue λ = 612.9 min steady cycle</text>
              <rect class="part-hotspot" data-part="dock" x="402" y="134" width="84" height="36" rx="6" fill="var(--warn-weak)" stroke="var(--warn)" stroke-width="2" />
              <text x="444" y="157" font-size="10.5" font-weight="700" fill="var(--warn)" text-anchor="middle">Dock 3</text>
            </svg>
          `,
          legendItems: [
            {
              key: 'dive',
              label: 'Dive Mission Leg',
              sym: 'x_i(k) + D_i',
              role: 'Underwater survey endurance timed in the (max, +) semiring',
              formula: 't_{dive,end} = t_{start} \\otimes D_i = t_{start} + D_i',
              hardware: 'Poseidrone AUV (106 cm, 9.5 kg) + Towed GNSS/LTE Buoy',
              desc: 'Adding task duration D_i corresponds to Max-Plus "multiplication" x_i ⊗ D_i.'
            },
            {
              key: 'dock',
              label: 'Exclusive Charger Service',
              sym: 'C_dock',
              role: 'Single-occupancy dock turnaround step forcing queue exclusion',
              formula: 't_{exit} = t_{enter} \\otimes C_{dock}',
              hardware: 'MAXFISH Shared Surface/Underwater Recharge Station',
              desc: 'Strict mutual exclusion guarantees only one Poseidrone docks at a time.'
            },
            {
              key: 'mutex',
              label: 'Priority Bottleneck (R1 > R2 > R3)',
              sym: 'a ⊕ b = max(a, b)',
              role: 'Enforces collision-free sequential access via Max-Plus addition',
              formula: 't_{enter}^{(2)} = t_{dive}^{(2)} \\oplus t_{exit}^{(1)} = \\max(t_{dive}^{(2)},\\, t_{exit}^{(1)})',
              hardware: 'Scaradozzi et al. (2025) IEEE Access Mutual-Exclusion Coordinator',
              desc: 'Waiting for BOTH dive finish and prior robot exit corresponds to Max-Plus "addition" ⊕.'
            },
            {
              key: 'cycle',
              label: 'Steady Cycle Makespan',
              sym: '612.9 / 622.1 min',
              role: 'Fleet turnaround period determined by system Max-Plus eigenvalue λ',
              formula: '\\lambda_{cycle} = \\max_{\\text{circuits}} \\frac{\\text{weight}}{\\text{tokens}} \\approx 612.9\\text{ min}',
              hardware: 'Analytical Max-Plus (612.9 min) vs HIL Digital Twin (622.1 min)',
              desc: 'Analytical Max-Plus eigenvalue predicts 612.9 min (~10 h), closely matching 622.1 min HIL Digital Twin runs.'
            }
          ]
        })}

        ${renderFormulaBlock({
          title: 'Max-Plus Semiring Discrete-Event State Space',
          latex: 'x(k+1) = A \\otimes x(k) \\oplus B \\otimes u(k+1), \\qquad a \\oplus b = \\max(a,b), \\quad a \\otimes b = a + b',
          steps: [
            '1. "Addition" ($\\oplus$) synchronizes parallel branches by taking $\\max$; "multiplication" ($\\otimes$) sequences elapsed durations ($+$).',
            '2. Eigenvalue $\\lambda$ of system matrix $A$ immediately predicts fleet recharge turnaround time.'
          ],
          symbols: [
            { sym: '$x(k), u(k)$', meaning: 'Dater vectors storing completion timestamps for cycle $k$', unit: 'min', typical: 'Cycle makespan ≈ 612.9 min' },
            { sym: '$A, B$', meaning: 'Max-Plus transition matrices encoding mutual exclusion & dive legs', unit: 'min', typical: 'R1 > R2 > R3 priority' },
            { sym: '$a \\oplus b$', meaning: 'Max-Plus "addition" ($\\max(a,b)$): wait for slowest branch', unit: 'min', typical: 'max(Dive2, Dock1_exit)' },
            { sym: '$a \\otimes b$', meaning: 'Max-Plus "multiplication" ($a + b$): add elapsed duration', unit: 'min', typical: 'D ≈ 210 min, C_dock ≈ 60 min' }
          ],
          keelId: 'maxplus',
          keelWhy: 'Practice exact (max, +) matrix multiplication and Kleene star in Keel!'
        })}

        ${renderTryIt({
          question: 'Robot 1 finishes diving at $t = 120\\text{ min}$ and recharges for $45\\text{ min}$. Robot 2 finishes diving at $t = 140\\text{ min}$ and recharges for $45\\text{ min}$ ($R_1 \\gt R_2$). Using Max-Plus synchronization, when does Robot 2 vacate the dock?',
          hint: '$t_{R2,enter} = t_{R2,dive} \\oplus t_{R1,exit} = \\max(140,\\, 120 + 45)$.',
          solution: 'Robot 1 vacates at $120 + 45 = 165\\text{ min}$. Robot 2 enters at $\\max(140, 165) = 165\\text{ min}$ (waiting $25\\text{ min}$), and departs at $165 + 45 = 210\\text{ min}$.',
          answer: '$t = 210\\text{ min}$ (zero dock overlap!).'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u8',
          partId: 'p1',
          relation: 'Payload Inside the Fleet',
          note: 'Review the vision pods carried during those Poseidrone dives.',
          summary: 'SciURo and dual-UnitV2 YOLOv8n census pods run onboard edge vision and burst-upload sightings on surfacing.',
          formula: '86.9\\% \\text{ mAP@0.5}'
        }
      ],
      sources: [
        { id: 'SCARADOZZI_2025_ACCESS', section: 'pp. 175870–175883', claim: 'Poseidrone Max-Plus mutual-exclusion scheduler (612.9 vs. 622.1 min) and HIL Digital Twin.' }
      ]
    }
  ],

  quiz: [
    {
      q: 'What did the dual-UnitV2 TFLite YOLOv8n census pod achieve on 1,587 turbid underwater benthic images (Gioiello et al. 2026)?',
      options: [
        '42.0% mAP@0.5 overall',
        '86.9% mAP@0.5 overall (92.9% clams, 80.9% mussels)',
        '100% accuracy without training data',
        'Only classified surface ships above water'
      ],
      correct: 1,
      why: 'Running quantized YOLOv8n on dual UnitV2 cameras with an 8 cm stereo baseline (30–40 cm working distance) reached 86.9% mAP@0.5 across cluttered clam and mussel beds.'
    },
    {
      q: 'Why was Lin et al. (2025) SAC deep RL able to execute a 1-second 180° C-flip when classical CPG fish controllers cannot?',
      options: [
        'Because RL drops the CPG sine-wave assumption and directly outputs 50 Hz muscle/joint torques via GPU fluid dynamics (FishGym)',
        'Because RL increases battery voltage to 400 V',
        'Because it disables water drag',
        'Because it uses a 4-spoke Geneva wheel'
      ],
      correct: 0,
      why: 'Removing CPG periodic waveform constraints lets the policy discover explosive asymmetric body bends and coast-and-glide transitions in FishGym.'
    },
    {
      q: 'In the $(\\max, +)$ Max-Plus semiring used for MAXFISH dock scheduling, what do $\\oplus$ and $\\otimes$ represent?',
      options: [
        'Standard matrix addition and multiplication',
        'Convolution and Fourier transform',
        '$\\oplus$ means $\\max$ (synchronization bottleneck) and $\\otimes$ means $+$ (elapsed task duration)',
        'Boolean AND and XOR'
      ],
      correct: 2,
      why: 'In discrete-event timing, waiting for two events to complete is $\\max(a,b)$ ($\\oplus$) and sequencing a duration $d$ after start time $t$ is $t + d$ ($\\otimes$).'
    },
    {
      q: 'In SciURo (MED 2025), why was Telegram delay-tolerant caching included alongside the K210 classifier?',
      options: [
        'Water blocks RF radio signals underwater, so sightings are cached onboard and burst-uploaded once the fish surfaces',
        'Telegram runs neural network backpropagation underwater',
        'It stabilizes pitch trim electrically',
        'To synchronize 50 Hz servo PWM'
      ],
      correct: 0,
      why: 'RF communication vanishes underwater; SciURo stores K210 marine detection events locally and transmits telemetry packets upon surfacing.'
    }
  ],

  cheatSheet: [
    'YOLOv8n Stereo Pod (MED26): 8 cm baseline, 30–40 cm range, 86.9% mAP@0.5 (clams 92.9%, mussels 80.9%).',
    'End-to-End RL (FishGym, IEEE RA-L 2025): 50 Hz SAC without CPGs learns 180° C-flips + coast-and-glide + 145° turns.',
    'Max-Plus Algebra (MAXFISH): $x(k+1) = A\\otimes x(k) \\oplus B\\otimes u(k+1)$, where $a\\oplus b = \\max(a,b)$ and $a\\otimes b = a+b$.',
    'Poseidrone 3-robot cycle benchmark: 612.9 min (Max-Plus) vs 622.1 min (Digital Twin), priority $R_1 \\gt R_2 \\gt R_3$.'
  ],

  mountLiveCase(container) {
    container.innerHTML = `
      <div class="live-case-header">
        <div class="card-k">Applied Live Case · Unit 8</div>
        <h2 style="margin:0;">Schedule a 3-Robot MAXFISH Shoal Under Mutual-Exclusion Charging</h2>
        <p class="muted small" style="margin:4px 0 0;">
          Three Poseidrone AUVs ($R_1 \\gt R_2 \\gt R_3$) share one underwater/surface charging dock over a 2-cycle mission. Tune dive endurance $D$ and fast-charge dock time $C_{dock}$ so total 2-cycle completion stays $\\le 625\\text{ min}$ with zero dock collisions and $\\ge 65\\%$ fleet dive duty ratio!
        </p>
        <div id="u8-specs"></div>
      </div>

      <div class="lab-flow">
        <div class="live-controls">
          <div class="ctrl-row">
            <div class="ctrl-head"><label for="u8-dive">Dive Mission Endurance $D$ (per robot)</label><span class="ctrl-val" id="u8-dive-val">185 min</span></div>
            <input id="u8-dive" type="range" min="100" max="260" step="5" value="185" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head"><label for="u8-charge">Dock Recharge Time $C_{dock}$</label><span class="ctrl-val" id="u8-charge-val">95 min</span></div>
            <input id="u8-charge" type="range" min="45" max="135" step="5" value="95" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head"><label for="u8-stagger">Launch Stagger $\\Delta t_0$ (R1, R2, R3)</label><span class="ctrl-val" id="u8-stagger-val">40 min</span></div>
            <input id="u8-stagger" type="range" min="0" max="110" step="5" value="40" />
          </div>
          <div class="live-controls-foot">
            <span class="muted tiny">Adjust dive endurance $D$, recharge window $C_{dock}$, and stagger $\\Delta t_0$ to eliminate dock queue bottlenecks.</span>
            <details class="lab-hint">
              <summary>Need a hint or reference preset?</summary>
              <div class="lab-hint-body">
                <span>Stagger launches near $\\Delta t_0 \\approx C_{dock}$ (e.g., $D = 210\\text{ min}$, $C_{dock} = 60\\text{ min}$, $\\Delta t_0 = 65\\text{ min}$).</span>
                <button type="button" class="btn tiny-btn" id="u8-preset-opt">Apply MAXFISH 613-min Timing</button>
              </div>
            </details>
          </div>
        </div>

        <div class="live-stage">
          <div class="canvas-box"><canvas id="u8-canvas" width="820" height="310"></canvas></div>
          <div class="telemetry-strip" id="u8-telemetry"></div>
        </div>
      </div>
    `;

    const diveEl = container.querySelector('#u8-dive');
    const chgEl = container.querySelector('#u8-charge');
    const stagEl = container.querySelector('#u8-stagger');
    const specsEl = container.querySelector('#u8-specs');
    const telEl = container.querySelector('#u8-telemetry');
    const canvas = container.querySelector('#u8-canvas');

    let solvedRecorded = false;
    let userInteracted = false;

    const computeSchedule = () => {
      const D = parseFloat(diveEl.value), C = parseFloat(chgEl.value), stag = parseFloat(stagEl.value);
      container.querySelector('#u8-dive-val').textContent = `${D} min`;
      container.querySelector('#u8-charge-val').textContent = `${C} min`;
      container.querySelector('#u8-stagger-val').textContent = `${stag} min`;

      let dockFree = 0;
      const tasks = [];
      const exitPrev = [0, stag, 2 * stag];
      for (let cyc = 1; cyc <= 2; cyc++) {
        for (let r = 0; r < 3; r++) {
          const diveStart = exitPrev[r], diveEnd = diveStart + D;
          const dockStart = Math.max(diveEnd, dockFree), dockEnd = dockStart + C;
          dockFree = dockEnd; exitPrev[r] = dockEnd;
          tasks.push({ robot: r, cycle: cyc, diveStart, diveEnd, dockStart, dockEnd });
        }
      }
      const makespan = Math.max(...tasks.map(t => t.dockEnd));
      const totalWait = tasks.reduce((s, t) => s + (t.dockStart - t.diveEnd), 0);
      const dutyPct = ((6 * D) / (3 * makespan)) * 100;

      const passSpan = makespan <= 625, passDuty = dutyPct >= 65.0, passWait = totalWait <= 120;
      return { D, C, stag, tasks, makespan, totalWait, dutyPct, passSpan, passDuty, passWait, allPass: passSpan && passDuty && passWait };
    };

    const draw = () => {
      const m = computeSchedule();
      specsEl.innerHTML = renderSpecChips([
        { label: '2-Cycle Makespan ≤ 625 min', value: `${m.makespan} min`, pass: m.passSpan },
        { label: 'Fleet Dive Duty ≥ 65%', value: `${m.dutyPct.toFixed(1)}%`, pass: m.passDuty },
        { label: 'Total Queue Wait ≤ 120 min', value: `${m.totalWait} min`, pass: m.passWait }
      ]);
      telEl.innerHTML = `
        <span class="telemetry-item">Makespan: <strong>${m.makespan} min</strong> (MAXFISH target ~612.9)</span>
        <span class="telemetry-item">Dock collisions: <strong>0</strong> (enforced by ⊕ = max)</span>
        <span class="telemetry-item">Queue delay: <strong>${m.totalWait} min</strong></span>
      `;
      if (userInteracted && m.allPass && !solvedRecorded) {
        solvedRecorded = true;
        recordCaseSolved('u8', `Makespan=${m.makespan} min, duty=${m.dutyPct.toFixed(1)}%`);
      }

      const W = 820, H = 310;
      const ctx = setupHiDPICanvas(canvas, W, H);
      const pal = getCanvasPalette();
      ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = pal.border; ctx.strokeRect(0, 0, W, H);
      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText('Max-Plus 2-Cycle Shoal Gantt Timeline (R1 > R2 > R3)', 16, 22);

      const padL = 62, padR = 24, padT = 50, padB = 46;
      const pw = W - padL - padR, maxT = Math.max(660, m.makespan + 20);
      const mapX = t => padL + (t / maxT) * pw;
      const laneY = [68, 134, 200], barH = 36;

      ctx.font = '10.5px JetBrains Mono, monospace';
      for (let t = 0; t <= maxT; t += 100) {
        const gx = mapX(t);
        ctx.strokeStyle = pal.grid; ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, H - padB); ctx.stroke();
        ctx.fillStyle = pal.muted; ctx.textAlign = 'center'; ctx.fillText(`${t}`, gx, H - 24);
      }
      ctx.fillText('Mission Time (min)', padL + pw / 2, H - 8);

      for (let r = 0; r < 3; r++) {
        ctx.fillStyle = pal.text; ctx.font = '600 12px JetBrains Mono, monospace'; ctx.textAlign = 'right';
        ctx.fillText(`R${r + 1}`, padL - 12, laneY[r] + 22);
      }

      for (const tk of m.tasks) {
        const y = laneY[tk.robot];
        const x1 = mapX(tk.diveStart), w1 = Math.max(2, mapX(tk.diveEnd) - x1);
        ctx.fillStyle = pal.accentSoft; ctx.fillRect(x1, y, w1, barH);
        ctx.strokeStyle = pal.accent; ctx.strokeRect(x1, y, w1, barH);
        ctx.fillStyle = pal.text; ctx.font = '10.5px Inter, sans-serif'; ctx.textAlign = 'center';
        if (w1 > 38) ctx.fillText(`Dive ${tk.cycle}`, x1 + w1 / 2, y + 22);

        if (tk.dockStart > tk.diveEnd) {
          const xw = mapX(tk.diveEnd), ww = mapX(tk.dockStart) - xw;
          ctx.fillStyle = pal.badSoft; ctx.fillRect(xw, y + 6, ww, barH - 12);
          ctx.strokeStyle = pal.bad; ctx.strokeRect(xw, y + 6, ww, barH - 12);
        }

        const xd = mapX(tk.dockStart), wd = Math.max(2, mapX(tk.dockEnd) - xd);
        ctx.fillStyle = pal.okSoft; ctx.fillRect(xd, y, wd, barH);
        ctx.strokeStyle = pal.ok; ctx.strokeRect(xd, y, wd, barH);
        ctx.fillStyle = pal.ok;
        if (wd > 28) ctx.fillText('Dock', xd + wd / 2, y + 22);
      }

      ctx.font = '11px Inter, sans-serif'; ctx.textAlign = 'left';
      ctx.fillStyle = pal.accent; ctx.fillText('■ Dive', 16, 40);
      ctx.fillStyle = pal.ok; ctx.fillText('■ Dock Charge (Exclusive)', 80, 40);
      ctx.fillStyle = pal.bad; ctx.fillText('■ Queue Hold', 258, 40);
    };

    container.querySelector('#u8-preset-opt')?.addEventListener('click', () => {
      userInteracted = true;
      diveEl.value = '210'; chgEl.value = '60'; stagEl.value = '65'; draw();
    });
    [diveEl, chgEl, stagEl].forEach(el => {
      el.addEventListener('input', () => { userInteracted = true; draw(); });
    });
    window.addEventListener('bioswim-theme-change', draw);
    draw();

    return () => { window.removeEventListener('bioswim-theme-change', draw); };
  }
};
