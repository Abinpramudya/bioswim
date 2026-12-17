// Unit 3: Mechanical Transmissions & Elastic Resonance
import { renderInlineCite } from '../data/citations.js';
import {
  renderFormulaBlock,
  renderInteractiveSchematic,
  renderTryIt,
  renderSpecChips
} from '../ui/components.js';
import {
  SPRING_THRUSTER,
  evaluateSpringCycle,
  setupHiDPICanvas,
  getCanvasPalette,
  drawLineChart
} from '../physics/fishMath.js';
import { recordCaseSolved } from '../data/progress.js';

export const unit3 = {
  id: 'u3',
  num: '03',
  phase: 'Phase 2 · Hardware, Experiments & Rigid-Body Physics',
  phaseTitle: 'Phase 2 · Hardware, Experiments & Rigid-Body Physics',
  title: 'Mechanical Transmissions & Elastic Resonance',
  short: 'Why direct-drive servos waste power, Scotch-Yoke vs. Spatial-Cam linkages, and torsion-spring energy recovery.',
  why: 'In DORI and similar ostraciiform robots, over 94% of fin rotational inertia is water added mass. Without smart kinematics and elastic storage, the motor constantly fights itself reversing the tail.',
  citations: [
    'TESI_COSTA',
    'COSTA_DEFENSE',
    'COSTA_2016_MESA',
    'SCARADOZZI_2017_OE',
    'COSTA_2017_ROBIO',
    'COSTA_2018_JIRS',
    'PALMIERI_2019_IDETC'
  ],
  keelPrimary: ['trig', 'derivatives', 'integrals', 'ode2'],

  parts: [
    {
      id: 'p1',
      title: 'Why Direct-Drive Servos Waste Energy in Water',
      summary: 'Reversing a high-added-mass fin directly with an actuator creates negative braking power L⁻ whenever water decelerates against the motor.',
      figureId: 'u3-p1-work',
      bodyHtml: `
        <h3>Physical Intuition: The Hidden Cost of Stopping and Reversing Water</h3>
        <p>
          Suppose you mount a hobby servo directly to a hinged caudal fin oscillating harmonically as $\\theta(t) = \\theta_0 \\cos(\\omega t)$.
          At the center crossing ($\\theta = 0$), fin speed $\\dot{\\theta}$ peaks; as the fin slows down toward each stroke extreme ($\\theta = \\pm \\theta_0$), the entrained water added mass $I_{am}$ refuses to stop on its own—it pushes forward on the fin while the motor pulls back to decelerate it ${renderInlineCite('PALMIERI_2019_IDETC', 'Sec. 2', 'Separated instantaneous cycle power Pm(t) into positive driving work L⁺ and negative braking loss L⁻.')}.
        </p>
        <p>
          When torque and angular velocity point in opposite signs, instantaneous shaft power $P_m(t) = C(t)\\dot{\\varphi}(t)$ turns <strong>negative</strong> (the shaded red valleys in the live figure above). Compact brushless/DC drivetrains cannot efficiently regenerate those low-speed pulses back into the battery, so $L^-$ burns away as resistive motor heat and gear friction!
        </p>

        <h3>Quantifying Positive Driving Work ($L^+$) vs. Negative Braking Work ($L^-$)</h3>
        ${renderFormulaBlock({
          title: 'Cycle Energy Split Over One Beat Period T = 1/f',
          latex: 'L^+ = \\int_0^T \\max\\bigl(0, P_m(t)\\bigr)\\,dt, \\qquad L^- = \\int_0^T \\max\\bigl(0, -P_m(t)\\bigr)\\,dt',
          steps: [
            '1. Integrating only the positive half-lobes gives total battery energy drawn by the drive per stroke ($L^+$).',
            '2. Eliminating $L^-$ does two things at once: it cuts energy per cycle AND drops peak motor torque (which governs motor mass and copper $I^2 R$ heating!).'
          ],
          symbols: [
            { sym: '$P_m(t)$', meaning: 'Instantaneous motor mechanical power C(t)ω', unit: 'W', typical: '−3.5 to +14 W' },
            { sym: '$T = 1/f$', meaning: 'One complete tail-beat period', unit: 's', typical: '0.60 s (at 1.67 Hz)' },
            { sym: '$L^+$', meaning: 'Positive driving work per beat cycle', unit: 'J', typical: '~1.90 J/cycle' },
            { sym: '$L^-$', meaning: 'Negative inertial braking dissipation per beat cycle', unit: 'J', typical: '~0.22 J (0 with spring)' }
          ],
          keelId: 'integrals',
          keelWhy: 'Review integrating positive vs. negative energy areas under a power waveform.'
        })}
        ${renderTryIt({
          question: 'Suppose a direct-drive thruster spends $L^+ = 1.90\\text{ J}$ per beat and suffers $L^- = 0.22\\text{ J}$ of inertial braking dissipation per beat. What is the braking loss fraction $L^-/(L^+ + L^-)$, and how much net hydrodynamic drag work did the water actually absorb?',
          hint: 'Net cycle work is $L^+ - L^-$.',
          solution: 'Total magnitude $|L| = 1.90 + 0.22 = 2.12\\text{ J}$, so braking fraction is $0.22 / 2.12 \\approx 10.4\\%$. True hydrodynamic drag work done on the water is $1.90 - 0.22 = 1.68\\text{ J}$—meaning a resonant spring could trim battery demand toward $1.68\\text{ J}$!',
          answer: '10.4% negative braking fraction; net fluid work $= 1.68\\text{ J}$ per cycle.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u2',
          partId: 'p2',
          relation: 'Prerequisite Physics',
          note: 'Recall why added mass Iam is 16.7× larger than Ifin and drives this inertial reversal.',
          summary: 'Because Iam = 0.0601 kg·m² dwarfs Ifin = 0.0036 kg·m², reversing the fin reverses a heavy cylinder of water.',
          formula: 'T_{total} = (I_{am} + I_{fin})\\ddot{\\theta} + \\beta\\dot{\\theta}|\\dot{\\theta}|'
        }
      ],
      sources: [
        { id: 'PALMIERI_2019_IDETC', section: 'Sec. 2–3, Eq. (24)', claim: 'Positive vs. negative motor cycle work integrals L⁺ and L⁻.' },
        { id: 'TESI_COSTA', section: 'Ch. 3.7', claim: 'Braking losses in high-inertia underwater tail actuators.' }
      ]
    },

    {
      id: 'p2',
      title: 'Scotch-Yoke vs. Spatial-Cam Linkages',
      summary: 'A unidirectional brushless motor driving a tilted spatial-cam swash disk yields 79.2% efficiency and saves 25 mm hull length compared to a Scotch-Yoke.',
      figureId: 'u3-p2-cam',
      bodyHtml: `
        <h3>Mechanical Intuition: Spin Continuously, Oscillate Smoothly</h3>
        <p>
          Even before adding springs, stopping and reversing an electric motor rotor twice every second wastes massive rotor inertia ($J_m \\ddot{\\varphi}$) and stalls commutator brushes.
          Costa’s key mechanical architecture in DORI ${renderInlineCite('COSTA_2018_JIRS', 'pp. 183–187', 'Experimentally compared Scotch-Yoke vs. inclined spatial-cam transmissions on DORI, finding 79.2% vs. 70.6% efficiency.')}${renderInlineCite('TESI_COSTA', 'Ch. 3', 'Synthesized the inclined cam swash-disk transmission to save 25 mm of hull length.')} runs a brushless motor <strong>continuously in one direction</strong> at steady speed $\\dot{\\varphi} = 2\\pi f$.
        </p>
        <p>
          Comparing two conversion linkages experimentally proved a clear winner: a classical <strong>Scotch-Yoke</strong> sliding pin achieves <strong>70.6%</strong> mechanical efficiency (+17% torque ripple, +25 mm longer hull), whereas an inclined <strong>Spatial-Cam swash disk</strong> rolls cleanly against a forked follower at <strong>79.2%</strong> efficiency (+9% torque ripple) inside a compact housing!
        </p>

        ${renderInteractiveSchematic({
          id: 'u3-cam',
          title: 'Spatial-Cam Kinematics — Which Part Converts φ to θ(t)?',
          caption: 'Hover or click each component to trace torque from the motor shaft to the tail.',
          svgHtml: `
            <svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg">
              <rect x="14" y="14" width="612" height="182" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
              <rect class="part-hotspot" data-part="shaft" x="42" y="76" width="94" height="58" rx="7" fill="var(--panel)" stroke="var(--c1)" stroke-width="2" />
              <line x1="136" y1="105" x2="265" y2="105" stroke="var(--c1)" stroke-width="6" />
              <text x="89" y="102" font-size="11" font-weight="700" fill="var(--c1)" text-anchor="middle">Motor</text>
              <text x="89" y="118" font-size="10" font-family="JetBrains Mono, monospace" fill="var(--muted)" text-anchor="middle">φ(t) = 2πft</text>

              <ellipse class="part-hotspot is-active" data-part="disk" cx="275" cy="105" rx="18" ry="52" transform="rotate(-18 275 105)" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2.4" />
              <line x1="275" y1="105" x2="291" y2="56" stroke="var(--c2)" stroke-width="2.4" />
              <text x="278" y="42" font-size="11" font-weight="700" fill="var(--c2)" text-anchor="middle">Cam Throw h = 8 mm</text>

              <line class="part-hotspot" data-part="arm" x1="291" y1="56" x2="425" y2="105" stroke="var(--c5)" stroke-width="3.6" />
              <circle cx="425" cy="105" r="7" fill="var(--c5)" />
              <text x="368" y="68" font-size="11" font-weight="700" fill="var(--c5)" text-anchor="middle">Arm L = 30 mm</text>

              <path class="part-hotspot" data-part="fin" d="M425 105 L568 62 L548 105 L568 148 Z" fill="var(--ok-weak)" stroke="var(--ok)" stroke-width="2.2" />
              <text x="530" y="172" font-size="11" font-weight="700" fill="var(--ok)" text-anchor="middle">Caudal Fin Sweep θ(t)</text>

              <path class="part-hotspot" data-part="spring" d="M408 124 Q425 138 442 124 Q425 152 408 138 Q425 162 442 146" fill="none" stroke="var(--warn)" stroke-width="2.4" />
              <text x="425" y="178" font-size="11" font-weight="700" fill="var(--warn)" text-anchor="middle">Parallel Spring k</text>
            </svg>
          `,
          legendItems: [
            {
              key: 'disk',
              label: 'Inclined Cam / Swash Disk',
              sym: 'h = 8 mm',
              role: 'Converts continuous rotary input into sinusoidal follower motion',
              formula: '\\tan\\theta_0 = \\frac{h}{L} \\approx 0.267\\text{ rad } (15.3^\\circ)',
              hardware: 'DORI Spatial-Cam Transmission (79.2% eff., −25 mm length vs Scotch-Yoke)',
              desc: 'Mounted obliquely on the rotating shaft. As shaft spins 360°, the disk rim nudges the follower up and down ±h with rolling contact.'
            },
            {
              key: 'arm',
              label: 'Follower Lever Arm',
              sym: 'L = 30 mm',
              role: 'Sets geometric amplitude ratio and mechanical torque reflection',
              formula: '\\eta_m C\\,\\omega = T_{total}\\,\\dot{\\theta}',
              hardware: 'DORI Stainless Follower Yoke (30 mm pitch radius)',
              desc: 'Lever radius linking the cam rim to the vertical tail spindle. Ratio h/L directly sets fin oscillation amplitude θ₀ = atan(h/L).'
            },
            {
              key: 'shaft',
              label: 'Unidirectional Motor Shaft',
              sym: 'ω = 2πf',
              role: 'Eliminates motor rotor reversal losses via continuous spin',
              formula: '\\varphi(t) = 2\\pi f t, \\quad P_m(t) = C(t)\\omega',
              hardware: 'Maxon EC Brushless Drive inside DORI Forebody',
              desc: 'Spins steadily in a single direction—completely eliminating rotor braking/reversal inertia losses.'
            },
            {
              key: 'fin',
              label: 'Caudal Fin Blade',
              sym: 'tan θ = (h/L)cos φ',
              role: 'Transfers cyclic shaft power into underwater reverse Kármán thrust',
              formula: 'T_{total} = (I_{am} + I_{fin})\\ddot{\\theta} + \\beta\\dot{\\theta}|\\dot{\\theta}| + k\\theta',
              hardware: 'DORI Aluminum Fin (Iam = 0.0601, Ifin = 0.0036 kg·m²)',
              desc: 'Sweeps back and forth smoothly with near-cosine velocity; connected via power conservation ηm·C·ω = T_total·θ̇.'
            },
            {
              key: 'spring',
              label: 'Coaxial Torsion Spring',
              sym: 'k (Nm/rad)',
              role: 'Stores stroke-reversal kinetic energy to eliminate negative braking work',
              formula: 'k^* = (2\\pi f^*)^2 (I_{am} + I_{fin}) = 6.98\\text{ Nm/rad}',
              hardware: 'Palmieri et al. (2019) ASME IDETC Resonant Thruster (−10% energy)',
              desc: 'Attached around the vertical tail spindle (Unit 3 Part 3) so motor torque sees only pure fluid damping at f* = 1.67 Hz.'
            }
          ]
        })}

        ${renderFormulaBlock({
          title: 'Spatial-Cam Kinematics & Torque Reflection',
          latex: '\\tan\\theta(t) = \\frac{h}{L}\\cos\\varphi(t) \\;\\approx\\; \\theta_0\\cos(2\\pi f t), \\qquad \\eta_m C\\,\\omega = T_{total}\\,\\dot{\\theta}',
          steps: [
            '1. Differentiating $\\theta(t) \\approx \\theta_0 \\cos(\\omega t)$ gives $\\dot{\\theta} = -\\theta_0\\omega\\sin(\\omega t)$ and $\\ddot{\\theta} = -\\theta_0\\omega^2\\cos(\\omega t)$.',
            '2. Notice the gear-reduction safety bonus: when $\\varphi = 0$ or $\\pi$ (stroke turnaround), $\\sin(\\varphi) = 0$, giving infinite mechanical advantage right where spring/inertial forces peak!'
          ],
          symbols: [
            { sym: '$h, L$', meaning: 'Spatial-cam axial throw and follower lever arm', unit: 'm', typical: 'h=8 mm, L=30 mm' },
            { sym: '$\\theta_0$', meaning: 'Peak tail half-sweep angle arctan(h/L)', unit: 'rad or °', typical: '15.0° (0.262 rad)' },
            { sym: '$\\varphi(t)$', meaning: 'Continuous unidirectional motor cam shaft angle', unit: 'rad', typical: 'ωt = 2πft' },
            { sym: '$\\eta_m$', meaning: 'Mechanical transmission efficiency', unit: '–', typical: '0.792 (cam) vs 0.706 (SY)' }
          ],
          keelId: 'derivatives',
          keelWhy: 'Practice differentiating cos(ωt) twice for angular velocity and acceleration.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u6',
          partId: 'p3',
          relation: 'Multi-Joint Extension',
          note: 'See how Costa stacks 2 or 3 spatial cams coaxially on one motor for Mackerel tails.',
          summary: 'By nesting hollow concentric shafts with Double Cardan joints, one motor drives 3 phased links.',
          formula: '\\vec{\\alpha}_0(\\Delta) = \\vec{\\lambda}_1(0) + \\vec{\\lambda}_2(\\delta)'
        }
      ],
      sources: [
        { id: 'COSTA_2018_JIRS', section: 'Sec. 2–3, pp. 181–192', claim: 'Spatial-cam (79.2%, -25 mm length) vs. Scotch-Yoke (70.6%) benchmark on DORI.' },
        { id: 'COSTA_2016_MESA', section: 'pp. 1–6', claim: 'Initial spatial-cam swash-disk kinematic equation tan θ = (h/L)cos φ.' },
        { id: 'COSTA_2017_ROBIO', section: 'pp. 135–140', claim: 'CFD + Sedov analytical torque coupling for DORI.' },
        { id: 'TESI_COSTA', section: 'Ch. 3, pp. 39–57', claim: 'Full CAD synthesis, sealing, and mechanical efficiency derivation.' }
      ]
    },

    {
      id: 'p3',
      title: 'Torsion Spring Resonance (Canceling Added-Mass Inertia)',
      summary: 'Matching torsion spring stiffness k* = (2πf*)²(Iam + Ifin) = 6.98 Nm/rad tunes natural frequency to cruise beat frequency, canceling inertial torque and cutting energy ~10%.',
      figureId: 'u3-p3-spring',
      bodyHtml: `
        <h3>Physical Intuition: Bouncing Water Energy Back Like a Watch Balance Wheel</h3>
        <p>
          Look at the two torque curves in an oscillating underwater fin: inertial acceleration torque $(I_{am} + I_{fin})\\ddot{\\theta}$ is $180^\\circ$ out of phase with deflection $\\theta(t)$! Whenever the tail reaches its outer corner ($\\theta = +\\theta_0$), fluid inertia wants to keep swinging while a <strong>torsion spring</strong> ($+k\\theta$) wants to pull it back toward center.
        </p>
        <p>
          Instead of letting the electric motor burn battery current to stop the tail and accelerate it backward, a coaxial spring around the tail shaft smoothly absorbs water kinetic energy as elastic strain energy ($\\frac{1}{2}k\\theta^2$) at turnaround, then slingshots the fin smoothly into the return stroke ${renderInlineCite('PALMIERI_2019_IDETC', 'Sec. 3–4', 'Derived k* = (2πf*)²(Iam + Ifin) = 6.98 Nm/rad at f* = 1.67 Hz, eliminating negative braking work and saving 10% cycle energy.')}${renderInlineCite('COSTA_DEFENSE', 'Slides 14–16', 'Confirmed -10% cycle energy savings on DORI’s compliant thruster at resonance.')}!
        </p>

        <h3>Resonance Matching Law</h3>
        ${renderFormulaBlock({
          title: 'Underwater Natural Frequency & Optimal Stiffness k*',
          latex: 'T_{total}(t) = \\bigl(\\underbrace{k - I_{eq}\\omega^2}_{\\text{cancels at } \\omega = \\omega_n}\\bigr)\\theta_0\\cos(\\omega t) + \\beta\\,\\dot{\\theta}|\\dot{\\theta}| \\quad\\Longrightarrow\\quad k^* = (2\\pi f^*)^2 (I_{am} + I_{fin})',
          steps: [
            '1. Set $k = k^*$: the bracket $(k - I_{eq}\\omega^2)$ vanishes identically at target cruise frequency $f^*$.',
            '2. Now $T_{total}(t) = \\beta\\dot{\\theta}|\\dot{\\theta}|$ has the <em>exact same sign</em> as $\\dot{\\theta}$ everywhere, so motor power $P_m(t) \\ge 0$ all cycle ($L^- = 0$)!',
            '3. Note the real-world design rule: never tune $k^*$ using dry fin inertia $I_{fin}$ alone! Because underwater $I_{eq} = 0.0601 + 0.0036 = 0.0637\\text{ kg}\\cdot\\text{m}^2$, $k^* = (2\\pi \\cdot 1.67)^2(0.0637) = 6.98\\text{ Nm/rad}$—nearly 17× stiffer than a spring tuned in air.'
          ],
          symbols: [
            { sym: '$k^*$', meaning: 'Optimal resonant torsion spring stiffness', unit: 'Nm/rad', typical: '6.98 Nm/rad (DORI)' },
            { sym: '$f^*$', meaning: 'Target cruise beat frequency for zero braking work', unit: 'Hz', typical: '1.67 Hz (DORI)' },
            { sym: '$I_{eq}$', meaning: 'Total underwater fin inertia (Iam + Ifin)', unit: 'kg·m²', typical: '0.0637 kg·m²' },
            { sym: '$\\omega_n = \\sqrt{k/I_{eq}}$', meaning: 'Wet natural angular frequency', unit: 'rad/s', typical: '10.47 rad/s' }
          ],
          keelId: 'ode2',
          keelWhy: 'Review 2nd-order mass-spring-damper resonance ωn = √(k/m) in Keel.'
        })}

        ${renderTryIt({
          question: 'Suppose you build a larger fish fin whose loaded underwater inertia is $I_{eq} = 0.080\\text{ kg}\\cdot\\text{m}^2$, and it cruises most of the mission at $f^* = 2.0\\text{ Hz}$. What torsion spring stiffness $k^*$ cancels negative braking work?',
          hint: 'Evaluate $k^* = (2\\pi f^*)^2 I_{eq}$.',
          solution: '$\\omega^* = 2\\pi(2.0) = 12.566\\text{ rad/s} \\implies (\\omega^*)^2 = 157.91\\text{ s}^{-2}$. Multiplying by $0.080\\text{ kg}\\cdot\\text{m}^2$ gives $k^* = 12.63\\text{ Nm/rad}$. Notice that swimming far below $2.0\\text{ Hz}$ (say $0.9\\text{ Hz}$) would over-stiffen the tail, whereas swimming near $2.0\\text{ Hz}$ eliminates braking waste.',
          answer: '$k^* \\approx 12.6\\text{ Nm/rad}$.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u2',
          partId: 'p2',
          relation: 'Inertia Source',
          note: 'Revisit why 94.3% of Ieq comes from water rather than metal.',
          summary: 'Added mass Iam = 0.0601 vs. dry fin Ifin = 0.0036 kg·m² requires tuning springs underwater rather than in dry air.',
          formula: 'I_{eq} = I_{am} + I_{fin} = 0.0637\\text{ kg}\\cdot\\text{m}^2'
        }
      ],
      sources: [
        { id: 'PALMIERI_2019_IDETC', section: 'Eq. (20)–(25)', claim: 'Optimal torsion spring tuning k* = 6.98 Nm/rad saving ~10% energy at 1.67 Hz.' },
        { id: 'TESI_COSTA', section: 'Ch. 3.7, pp. 60–67', claim: 'Elastic energy-recovery integration on DORI spatial cam.' },
        { id: 'COSTA_DEFENSE', section: 'Final Exam Slides', claim: '-10% total cycle energy verified at cruise.' }
      ]
    }
  ],

  quiz: [
    {
      q: 'Why does a spatial-cam transmission outperform a Scotch-Yoke mechanism in DORI?',
      options: [
        'Scotch-Yoke cannot generate sine waves',
        'Spatial cam is 25 mm shorter and reaches 79.2% efficiency vs. 70.6% for Scotch-Yoke',
        'Spatial cam doubles the added-mass inertia',
        'Scotch-Yoke requires underwater hydraulics'
      ],
      correct: 1,
      why: 'Costa et al. (2018) measured 79.2% mechanical efficiency (+9% torque ripple) for the compact spatial cam versus 70.6% (+17% torque, +25 mm hull length) for the Scotch-Yoke slider.'
    },
    {
      q: 'If a torsion spring is matched at $k^* = (2\\pi f^*)^2(I_{am} + I_{fin})$, what happens to the motor power $P_m(t)$ at frequency $f^*$?',
      options: [
        'Negative braking work $L^-$ vanishes ($L^- = 0$), and the motor only pays hydrodynamic drag work',
        'Motor frequency doubles automatically',
        'Peak torque increases by 16.7×',
        'Water added mass drops to zero'
      ],
      correct: 0,
      why: 'The spring stores deceleration kinetic energy at the stroke reversal and returns it cleanly, canceling $(I_{am} + I_{fin})\\ddot{\\theta}$ so motor power never turns negative.'
    },
    {
      q: 'What happens if you install a very stiff spring ($k = 14\\text{ Nm/rad}$) tuned for $2.3\\text{ Hz}$, but cruise slowly at $f = 1.0\\text{ Hz}$?',
      options: [
        'You always save even more energy',
        'The spring torque exceeds fluid inertia, forcing the motor to fight the spring and creating large negative work $L^-$',
        'Thrust becomes strictly constant',
        'The spatial cam reverses spin direction'
      ],
      correct: 1,
      why: 'Elastic resonance helps near $f^* = \\frac{1}{2\\pi}\\sqrt{k/I_{eq}}$; far below $f^*$, an overly stiff spring adds extra mechanical resistance the motor must compress!'
    },
    {
      q: 'Why must $k^*$ be calculated using $(I_{am} + I_{fin})$ instead of dry $I_{fin}$ alone?',
      options: [
        'Dry fin inertia is larger than water inertia',
        'Using dry $I_{fin}$ alone under-sizes $k^*$ by ~17× because 94% of the oscillating inertia comes from water added mass',
        'Spring steel corrodes proportionally to $I_{am}$',
        'Because $\\beta$ depends on $I_{am}$'
      ],
      correct: 1,
      why: 'Testing a spring tuned in air ($I_{fin}$ only) completely misses resonance underwater where $I_{am}$ dominates ($16.7\\times I_{fin}$).'
    }
  ],

  cheatSheet: [
    'Spatial cam kinematics: $\\tan\\theta = (h/L)\\cos\\varphi$ ($\\eta_m \\approx 0.79$ vs $0.71$ Scotch-Yoke).',
    'Dynamic torque equation: $T_{total} = (I_{am} + I_{fin})\\ddot{\\theta} + \\beta\\dot{\\theta}|\\dot{\\theta}| + k\\theta$.',
    'Resonant spring stiffness: $k^* = (2\\pi f^*)^2 (I_{am} + I_{fin})$ ($6.98\\text{ Nm/rad}$ at $f^*=1.67\\text{ Hz}$).',
    'Optimal resonance eliminates negative motor braking work ($L^- \\to 0$, saving ~10% cycle energy).'
  ],

  mountLiveCase(container) {
    container.innerHTML = `
      <div class="live-case-header">
        <div class="card-k">Applied Live Case · Unit 3</div>
        <h2 style="margin:0;">Tune DORI’s Torsion Spring &amp; Frequency to Eliminate Negative Braking Work</h2>
        <p class="muted small" style="margin:4px 0 0;">
          Using the exact parameters from Palmieri et al. (2019) ($I_{am}=0.0601$, $I_{fin}=0.0036\\text{ kg}\\cdot\\text{m}^2$, $\\beta=0.272$), tune spring stiffness $k$ and operating frequency $f$ so negative braking work $L^-/(L^++L^-) \\lt 2\\%$, peak power stays $\\le 6.0\\text{ W}$, and beat frequency $f \\ge 1.50\\text{ Hz}$.
        </p>
        <div id="u3-specs"></div>
      </div>

      <div class="lab-flow">
        <div class="live-controls">
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u3-f">Beat Frequency $f$</label>
              <span class="ctrl-val" id="u3-f-val">1.67 Hz</span>
            </div>
            <input id="u3-f" type="range" min="0.80" max="2.50" step="0.01" value="1.67" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u3-k">Torsion Spring Stiffness $k$</label>
              <span class="ctrl-val" id="u3-k-val">0.00 Nm/rad</span>
            </div>
            <input id="u3-k" type="range" min="0" max="14" step="0.05" value="0" />
          </div>
          <div class="live-controls-foot">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <button type="button" class="btn tiny-btn" id="u3-btn-nospring">Compare Direct (k = 0)</button>
              <span class="muted tiny">
                Watch the shaded red braking region ($P_m &lt; 0$) shrink as $f_n = \\frac{1}{2\\pi}\\sqrt{k/I_{eq}}$ approaches $f$.
              </span>
            </div>
            <details class="lab-hint">
              <summary>Need a hint or reference preset?</summary>
              <div class="lab-hint-body">
                <span>Match wet resonance $k^* = (2\\pi f)^2 (I_{am} + I_{fin})$ with $I_{eq} = 0.0637\\text{ kg}\\cdot\\text{m}^2$.</span>
                <button type="button" class="btn tiny-btn" id="u3-btn-res">Snap to Analytical k*</button>
              </div>
            </details>
          </div>
        </div>

        <div class="live-stage">
          <div class="canvas-box">
            <canvas id="u3-canvas" width="820" height="310"></canvas>
          </div>
          <div class="telemetry-strip" id="u3-telemetry"></div>
        </div>
      </div>
    `;

    const fEl = container.querySelector('#u3-f');
    const kEl = container.querySelector('#u3-k');
    const specsEl = container.querySelector('#u3-specs');
    const telEl = container.querySelector('#u3-telemetry');
    const canvas = container.querySelector('#u3-canvas');

    let solvedRecorded = false;
    let userInteracted = false;

    const render = () => {
      const f = parseFloat(fEl.value);
      const k = parseFloat(kEl.value);
      const cyc = evaluateSpringCycle(f, k);
      const totWork = cyc.posWork + cyc.negWork;
      const negPct = totWork > 1e-6 ? (cyc.negWork / totWork) * 100 : 0;
      const noSpring = evaluateSpringCycle(f, 0);
      const fn = Math.sqrt(k / (SPRING_THRUSTER.Iam + SPRING_THRUSTER.Ifin)) / (2 * Math.PI);

      container.querySelector('#u3-f-val').textContent = `${f.toFixed(2)} Hz`;
      container.querySelector('#u3-k-val').textContent = `${k.toFixed(2)} Nm/rad`;

      const passNeg = negPct < 2.0;
      const passPeak = cyc.peakPower <= 6.0;
      const passFreq = f >= 1.50;
      const allPass = passNeg && passPeak && passFreq;

      specsEl.innerHTML = renderSpecChips([
        { label: 'Braking Loss < 2%', value: `${negPct.toFixed(1)}%`, pass: passNeg },
        { label: 'Peak Power ≤ 6.0 W', value: `${cyc.peakPower.toFixed(2)} W`, pass: passPeak },
        { label: 'Speed f ≥ 1.50 Hz', value: `${f.toFixed(2)} Hz`, pass: passFreq }
      ]);

      telEl.innerHTML = `
        <span class="telemetry-item">Wet natural freq <strong>fn = ${fn.toFixed(2)} Hz</strong></span>
        <span class="telemetry-item">Work saved vs k=0: <strong>${(noSpring.posWork - cyc.posWork).toFixed(2)} J/cycle</strong></span>
        <span class="telemetry-item">Negative work <strong>L⁻ = ${cyc.negWork.toFixed(2)} J</strong></span>
      `;

      if (userInteracted && allPass && !solvedRecorded) {
        solvedRecorded = true;
        recordCaseSolved('u3', `f=${f.toFixed(2)}Hz, k=${k.toFixed(2)} Nm/rad, braking=${negPct.toFixed(1)}%`);
      }

      const W = 820, H = 310;
      const ctx = setupHiDPICanvas(canvas, W, H);
      const pal = getCanvasPalette();

      const pmSpring = cyc.phiArr.map((phi, i) => ({ x: (phi * 180) / Math.PI, y: cyc.Pm_arr[i] }));
      const pmRaw = noSpring.phiArr.map((phi, i) => ({ x: (phi * 180) / Math.PI, y: noSpring.Pm_arr[i] }));

      drawLineChart(ctx, { x: 0, y: 0, w: W, h: H }, [
        { label: 'Unassisted (k=0)', data: pmRaw, color: pal.muted, dash: [5, 4], width: 1.8 },
        { label: `With Spring (k=${k.toFixed(2)})`, data: pmSpring, color: pal.accent, width: 2.5, fillNegative: pal.badSoft }
      ], {
        title: `Instantaneous Motor Power Pm(φ) over One Beat · Ieq = ${(SPRING_THRUSTER.Iam + SPRING_THRUSTER.Ifin).toFixed(4)} kg·m²`,
        xMin: 0, xMax: 360, xTicks: 6, xLabel: 'Motor Shaft Phase φ (deg)', yDecimals: 1
      });
    };

    container.querySelector('#u3-btn-nospring')?.addEventListener('click', () => {
      userInteracted = true;
      kEl.value = '0';
      render();
    });
    container.querySelector('#u3-btn-res')?.addEventListener('click', () => {
      userInteracted = true;
      const f = parseFloat(fEl.value);
      const opt = evaluateSpringCycle(f, 0).kOptimal;
      kEl.value = String(Math.min(14, opt).toFixed(2));
      render();
    });

    fEl.addEventListener('input', () => { userInteracted = true; render(); });
    kEl.addEventListener('input', () => { userInteracted = true; render(); });
    window.addEventListener('bioswim-theme-change', render);
    render();

    return () => { window.removeEventListener('bioswim-theme-change', render); };
  }
};
