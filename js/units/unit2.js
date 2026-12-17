// Unit 2: Hydrodynamic Forces & Sizing a Robotic Fish
import { renderInlineCite } from '../data/citations.js';
import {
  renderFormulaBlock,
  renderInteractiveSchematic,
  renderTryIt,
  renderSpecChips
} from '../ui/components.js';
import {
  WATER_RHO,
  ostraciiformEfficiency,
  strouhalNumber,
  setupHiDPICanvas,
  getCanvasPalette,
  drawLineChart
} from '../physics/fishMath.js';
import { recordCaseSolved } from '../data/progress.js';

export const unit2 = {
  id: 'u2',
  num: '02',
  phase: 'Phase 1 · Swimming Foundations',
  phaseTitle: 'Phase 1 · Swimming Foundations',
  title: 'Hydrodynamic Forces & Sizing a Robotic Fish',
  short: 'Thrust–drag cruise balance (U ∝ f), water added mass vs dry fin inertia, Froude efficiency, and Costa’s Req = λ·Hav sizing law.',
  why: 'Knowing fish kinematics is only half the story. To size a real AUV like BRAVe or DORI, you must balance forward thrust against quadratic body drag and account for the hidden mass of accelerated water.',
  citations: [
    'TESI_COSTA',
    'COSTA_DEFENSE',
    'COSTA_2016_MESA',
    'SCARADOZZI_2017_OE',
    'SCARADOZZI_2017_BRAVE',
    'COSTA_2018_JIRS',
    'MURPHY_NEMO_2011',
    'KATZSCHMANN_2018_SOFI',
    'ZHU_2019_TUNABOT'
  ],
  keelPrimary: ['ode1', 'vectors', 'algebra', 'fossen'],

  parts: [
    {
      id: 'p1',
      title: 'Steady Cruise Balance (Thrust vs. Quadratic Drag)',
      summary: 'At constant cruise speed U, mean quadratic tail thrust (∝ f²) balances quadratic hull drag (∝ U²), yielding a linear speed-frequency law U ∝ f.',
      bodyHtml: `
        <h3>Physical Intuition: Why Doubling Beat Frequency Doubles Cruise Speed</h3>
        <p>
          Start a robotic fish from rest at a fixed tail beat frequency $f$. During the first few strokes, average caudal thrust $\\langle F_T \\rangle$ exceeds body resistance, so forward speed $u(t)$ climbs. As speed rises, however, fluid drag on the hull grows with the <em>square</em> of velocity ($F_D \\propto U^2$), squeezing acceleration down until $\\langle F_T \\rangle = F_D$ at equilibrium cruise velocity $U$ ${renderInlineCite('TESI_COSTA', 'Ch. 2.2, Ch. 5', 'Derives longitudinal force equilibrium between mean caudal thrust and quadratic hull drag.')}.
        </p>
        <p>
          Explore each longitudinal and lateral force acting on the hull below—paying close attention to the difference between steady-average $2f$ forward thrust and zero-mean $f$ side recoil!
        </p>
        ${renderInteractiveSchematic({
          id: 'u2-forces',
          title: 'Longitudinal & Lateral Force Vectors on a Swimming Robot',
          caption: 'Hover or click each vector to see how steady cruise speed settles where Thrust = Drag.',
          svgHtml: `
            <svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrT2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0 1 L8 5 L0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="arrD2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0 1 L8 5 L0 9 z" fill="var(--bad)" />
                </marker>
                <marker id="arrL2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0 1 L8 5 L0 9 z" fill="var(--c2)" />
                </marker>
              </defs>
              <!-- Flow background -->
              <rect x="14" y="14" width="612" height="202" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
              <!-- Hull + Tail -->
              <path d="M148 122 C184 72, 340 72, 422 110 L495 72 L474 122 L495 172 L422 134 C340 172, 184 172, 148 122 Z" fill="var(--panel)" stroke="var(--fg)" stroke-width="2" />
              <circle cx="195" cy="108" r="5" fill="var(--fg)" />
              <!-- Thrust FT -->
              <line class="part-hotspot is-active" data-part="thrust" x1="175" y1="122" x2="54" y2="122" stroke="var(--ok)" stroke-width="3.6" marker-end="url(#arrT2)" />
              <text x="115" y="106" font-size="12" font-weight="700" fill="var(--ok)" text-anchor="middle">Mean Thrust ⟨FT⟩ (2f)</text>
              <!-- Drag FD -->
              <line class="part-hotspot" data-part="drag" x1="382" y1="122" x2="554" y2="122" stroke="var(--bad)" stroke-width="3.6" marker-end="url(#arrD2)" />
              <text x="536" y="146" font-size="12" font-weight="700" fill="var(--bad)" text-anchor="middle">Hull Drag FD ∝ U²</text>
              <!-- Lateral Recoil FL -->
              <line class="part-hotspot" data-part="recoil" x1="464" y1="122" x2="464" y2="40" stroke="var(--c2)" stroke-width="3" marker-end="url(#arrL2)" />
              <text x="464" y="31" font-size="12" font-weight="700" fill="var(--c2)" text-anchor="middle">Side Recoil FL(t) (freq f)</text>
              <text x="310" y="198" font-size="11" font-family="JetBrains Mono, monospace" fill="var(--muted)" text-anchor="middle">Cruise Equilibrium: ⟨FT⟩ = ½ρ·CD·S·U²</text>
            </svg>
          `,
          legendItems: [
            {
              key: 'thrust',
              label: 'Mean Forward Thrust',
              sym: '⟨FT⟩ ∝ f²',
              role: 'Propulsive axial acceleration force opposing hull drag',
              formula: '\\langle F_T \\rangle = \\tfrac{1}{2}\\rho U^2 S\\, C_T(St) \\propto f^2',
              hardware: 'DORI NACA0015 thruster & 3R Carangiform mackerel (0.58·f² averaged)',
              desc: 'Generated by shedding momentum rearward every half-stroke. Because both left and right strokes push backward, thrust pulses twice per tail beat (harmonic 2f) with positive average ⟨FT⟩.'
            },
            {
              key: 'drag',
              label: 'Quadratic Hull Drag',
              sym: 'FD = ½ρCDSU²',
              role: 'Streamlined body skin-friction and pressure resistance',
              formula: 'F_D = \\tfrac{1}{2}\\rho C_D S U^2 \\implies U \\propto f',
              hardware: 'Costa Eq. (5.1) cylinder/ellipsoid drag (−1.96 kg/m in 3R mackerel)',
              desc: 'Fluid resistance from pushing the forebody through water. Balancing k_T f² = ½ρ C_D S U² explains why steady speed scales linearly with beat frequency: U ∝ f!'
            },
            {
              key: 'recoil',
              label: 'Lateral Force & Yaw Recoil',
              sym: 'FL(t) (freq f)',
              role: 'Zero-mean cyclic side load triggering forebody yaw wobble',
              formula: 'M_z(t) = x_t F_L(t) \\sin(2\\pi f t + \\phi_z)',
              hardware: 'DORI split-ballast forebody (−1/3 yaw recoil at constant mass)',
              desc: 'Side reaction force oscillating at fundamental beat frequency f. Over one full beat its mean is zero, yet its aft moment arm x_t·F_L causes head yaw recoil unless forebody yaw inertia Iz is large.'
            }
          ]
        })}

        <h3>Mathematical Surge Balance</h3>
        ${renderFormulaBlock({
          title: 'Longitudinal Cruise Equilibrium & Linear Speed Law',
          latex: 'm_u \\dot{u} = \\langle F_T \\rangle - \\frac{1}{2}\\rho C_D S\\, u|u| \\;\\Longrightarrow\\; k_T f^2 = k_D U^2 \\;\\Longrightarrow\\; U = \\sqrt{\\frac{k_T}{k_D}}\\, f',
          steps: [
            '1. At high inertial Reynolds numbers, both propulsive tail thrust ($\\propto (fA)^2$) and streamlined hull drag ($\\propto U^2$) are quadratic.',
            '2. Consequently $U$ scales linearly with beat frequency $f$—which keeps steady Strouhal number $St = fA/U$ nearly constant across speeds!'
          ],
          symbols: [
            { sym: '$m_u = m - X_{\\dot{u}}$', meaning: 'Effective surge mass (rigid mass + longitudinal added mass)', unit: 'kg', typical: '9.6 kg (DORI)' },
            { sym: '$\\rho$', meaning: 'Water mass density', unit: 'kg/m³', typical: '1000 kg/m³' },
            { sym: '$C_D, S$', meaning: 'Dimensionless hull drag coefficient and wetted/frontal area', unit: '–, m²', typical: 'CD≈0.025, S≈0.28 m²' },
            { sym: '$f, U$', meaning: 'Tail beat frequency and steady cruise speed', unit: 'Hz, m/s', typical: 'f=1.67 Hz, U=0.36 m/s' }
          ],
          keelId: 'ode1',
          keelWhy: 'Practice solving first-order surge ODEs and steady-state speed equilibria.'
        })}
        ${renderTryIt({
          question: 'A robotic fish cruises at $U = 0.45\\text{ m/s}$ when beating its tail at $f = 1.5\\text{ Hz}$. Assuming fixed geometry ($A$ constant) in the quadratic inertial regime, what steady speed do you expect if you increase frequency to $f = 2.5\\text{ Hz}$?',
          hint: 'Since $U \\propto f$, use $U_2 = U_1 (f_2 / f_1)$.',
          solution: '$U_2 = 0.45 \\times (2.5 / 1.5) = 0.45 \\times 1.667 = 0.75\\text{ m/s}$. Note also that mechanical power scales as $F_D U \\propto U^3 \\propto f^3$, so that 1.67× speed boost costs $(1.67)^3 \\approx 4.6\\times$ mechanical power!',
          answer: '$U_2 = 0.75\\text{ m/s}$ (at roughly $4.6\\times$ hydrodynamic power!).'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u5',
          partId: 'p3',
          relation: 'Verified in Full 3-DOF Simulation',
          note: 'See how Costa’s IFToMM MSC Adams simulation confirms U ∝ f and constant St ≈ 0.41.',
          summary: 'When CFD tail forces drive a free Fossen hull across 1.0–2.5 Hz, steady U tracks f linearly while St locks at ~0.41.',
          formula: 'U \\propto f \\;\\Longrightarrow\\; St \\approx \\text{const}'
        }
      ],
      sources: [
        { id: 'TESI_COSTA', section: 'Ch. 2.2 & Ch. 5', claim: 'Steady thrust–drag force equilibrium predicting U ∝ f and St invariance.' },
        { id: 'COSTA_2016_MESA', section: 'Sec. 2', claim: 'Hydrodynamic drag scaling and preliminary ostraciiform thrust estimation.' }
      ]
    },

    {
      id: 'p2',
      title: 'Added Mass vs. Lift — Why Water Feels Heavy',
      summary: 'Accelerating water around a flapping fin acts like attached mass: in DORI, fluid added-mass inertia Iam is 16.7× larger than the dry aluminum fin Ifin.',
      figureId: 'u2-p2-addedmass',
      bodyHtml: `
        <h3>Physical Intuition: Pushing Water Out of the Way</h3>
        <p>
          Wave a lightweight aluminum plate briskly back and forth in air: it feels effortless because air weighs only ≈ 1.2 kg/m³. Submerge the exact same plate in water (1000 kg/m³) and try reversing its swing at 2 Hz: suddenly the fin feels heavy as if bolted to a brick!
        </p>
        <p>
          Why? Fluid cannot teleport through a solid plate. Every angular acceleration $\\ddot{\\theta}$ of the tail forces an entrained envelope of surrounding water to accelerate right along with it ${renderInlineCite('FOSSEN_2011', 'Ch. 3', 'Derives added-mass inertia tensors MA from fluid kinetic energy around accelerating submerged bodies.')}${renderInlineCite('TESI_COSTA', 'Ch. 3.7', 'Quantified rotational fluid added mass on DORI’s aluminum caudal fin for compliant spring sizing.')}.
          In DORI’s caudal actuator, Palmieri &amp; Costa measured dry fin inertia $I_{fin} = 0.0036\\text{ kg}\\cdot\\text{m}^2$, while water added-mass inertia is $I_{am} = 0.0601\\text{ kg}\\cdot\\text{m}^2$—<strong>water is 16.7× heavier to accelerate than the metal fin itself</strong>!
        </p>

        <h3>Added Mass Torque vs. Hydrodynamic Damping</h3>
        ${renderFormulaBlock({
          title: 'Oscillating Caudal Fin Rotational Torque Balance',
          latex: 'T_{total}(t) = \\underbrace{(I_{am} + I_{fin})}_{I_{eq}} \\ddot{\\theta}(t) + \\underbrace{\\beta\\,\\dot{\\theta}(t)|\\dot{\\theta}(t)|}_{\\text{thrust/drag damping}}',
          steps: [
            '1. Because harmonic oscillation gives $\\ddot{\\theta}(t) = -\\theta_0 (2\\pi f)^2 \\cos(2\\pi f t)$, inertial torque $I_{eq}\\ddot{\\theta}$ explodes with $f^2$ as frequency climbs.',
            '2. Crucially, inertial torque does <em>zero net useful work</em> over a cycle: the motor pays to speed the water up, and then gets slammed in reverse when stopping it!'
          ],
          symbols: [
            { sym: '$I_{am}$', meaning: 'Fluid rotational added-mass inertia around tail pivot', unit: 'kg·m²', typical: '0.0601 kg·m² (DORI)' },
            { sym: '$I_{fin}$', meaning: 'Structural dry aluminum fin inertia', unit: 'kg·m²', typical: '0.0036 kg·m² (DORI)' },
            { sym: '$\\beta$', meaning: 'Quadratic rotational hydrodynamic damping coefficient', unit: 'N·m·s²', typical: '0.272 N·m·s²' },
            { sym: '$\\dot{\\theta}, \\ddot{\\theta}$', meaning: 'Angular velocity and acceleration of oscillating tail', unit: 'rad/s, rad/s²', typical: '±2.7 rad/s, ±29 rad/s²' }
          ],
          keelId: 'fossen',
          keelWhy: 'See how Fossen puts rigid inertia M_RB and added mass M_A into one equation.'
        })}
        ${renderTryIt({
          question: 'For DORI ($I_{am} = 0.0601$, $I_{fin} = 0.0036\\text{ kg}\\cdot\\text{m}^2$), what percentage of total oscillating inertia $I_{eq}$ comes from water rather than hardware?',
          hint: 'Compute $I_{am} / (I_{am} + I_{fin})$.',
          solution: '$I_{eq} = 0.0601 + 0.0036 = 0.0637\\text{ kg}\\cdot\\text{m}^2$. Fraction from water: $0.0601 / 0.0637 = 0.9435$.',
          answer: '94.3% of the inertial torque is purely water added mass ($16.7\\times I_{fin}$)—the exact motivation for adding a parallel torsion spring in Unit 3!'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u3',
          partId: 'p3',
          relation: 'Direct Engineering Cure',
          note: 'See how a torsion spring k* = (2πf*)²(Iam + Ifin) cancels this 94.3% inertial load.',
          summary: 'Palmieri et al. (2019) tuned k* = 6.98 Nm/rad so elastic spring torque exactly cancels Ieq·θ̈ at 1.67 Hz.',
          formula: 'k^* = (2\\pi f^*)^2 (I_{am} + I_{fin}) = 6.98\\text{ Nm/rad}'
        }
      ],
      sources: [
        { id: 'TESI_COSTA', section: 'Ch. 3.7, pp. 58–66', claim: 'Measurements Iam = 0.0601 vs. Ifin = 0.0036 kg·m² (16.7×) on DORI.' },
        { id: 'PALMIERI_2019_IDETC', section: 'Eq. (1)–(6)', claim: 'Added-mass rotational torque model T_total = (Iam + Ifin)θ̈ + βθ̇|θ̇|.' },
        { id: 'FOSSEN_2011', section: 'Ch. 3', claim: 'General submerged rigid-body + fluid added-mass matrix decomposition.' }
      ]
    },

    {
      id: 'p3',
      title: 'Froude Efficiency & Preliminary Robot Sizing (Req = λ·Hav)',
      summary: 'Froude efficiency η = ⟨FT⟩U / ⟨Pin⟩ measures useful swimming power, while Costa’s sizing law Req = λ·Hav trades off hull volume against drag across BRAVe, DORI, SoFi, and Tunabot.',
      figureId: 'u2-p3-sizing',
      bodyHtml: `
        <h3>Physical Intuition: Sizing a Hull Around Real Electronics</h3>
        <p>
          In biological fish, muscles wrap tightly along a thin streamlined skeleton. In a robotic prototype, engineers must pack LiPo batteries, a pressure vessel, motor controllers, cameras, and waterproofing O-rings inside a rigid hull. Make the hull too fat and wetted-surface drag spikes; make it too skinny and batteries run out in 5 minutes.
        </p>
        <p>
          To solve this systematically, Costa ${renderInlineCite('COSTA_2016_MESA', 'Eq. (1)–(3)', 'Introduced the dimensionless hull-to-fin sizing ratio Req = λ·Hav linking forebody volume to caudal geometry.')}${renderInlineCite('TESI_COSTA', 'Ch. 3', 'Used Req = λ·Hav alongside MIGALE CFD to size both Perspex prototypes and the aluminum DORI hull.')} defined an equivalent hull radius $R_{eq}$ proportional to average tail fin height $H_{av}$, paired with <strong>Froude propulsive efficiency</strong> $\\eta$:
        </p>

        ${renderFormulaBlock({
          title: 'Froude Propulsive Efficiency & Parametric Sizing Ratio',
          latex: '\\eta = \\frac{\\langle F_T \\rangle \\cdot U}{\\langle P_{in} \\rangle}, \\qquad R_{eq} = \\lambda \\cdot H_{av}',
          steps: [
            '1. Useful mechanical thrust power is mean forward thrust $\\langle F_T \\rangle$ times steady speed $U$; dividing by shaft input power $\\langle P_{in} \\rangle$ gives $\\eta$.',
            '2. Real platform benchmarks show how $\\lambda$ shifts with mission needs: UNIVPM BRAVe ' + renderInlineCite('SCARADOZZI_2017_BRAVE', 'pp. 404–414', 'Documented the 1.5 m, 15 kg, 110 m-rated hybrid AUV BRAVe and its Gulf of Baratti archaeological 3D SfM survey.') + ' prioritizes 110 m payload compartments (15 kg), DORI ' + renderInlineCite('COSTA_2018_JIRS', 'pp. 181–192', 'Synthesized DORI at 860 mm / 9.2 kg, achieving 0.36 m/s (0.42 BL/s) in pool trials.') + ' balances electronics payload with ostraciiform cam propulsion (0.42 BL/s), MIT SoFi ' + renderInlineCite('KATZSCHMANN_2018_SOFI', 'eaar3449', 'Demonstrated an acoustically controlled soft silicone reef fish down to 18 m depth.') + ' trims bulk for coral-reef stealth, and Tunabot ' + renderInlineCite('ZHU_2019_TUNABOT', 'eaax4615', 'Explored high-frequency tendon actuation exceeding 4 BL/s.') + ' maximizes frequency.'
          ],
          symbols: [
            { sym: '$\\eta$', meaning: 'Froude hydrodynamic propulsive efficiency', unit: '–', typical: '0.45 – 0.85' },
            { sym: '$R_{eq}$', meaning: 'Equivalent cross-sectional hull radius', unit: 'm', typical: '0.075 – 0.11 m' },
            { sym: '$H_{av}$', meaning: 'Average caudal fin height', unit: 'm', typical: '0.12 – 0.16 m' },
            { sym: '$\\lambda$', meaning: 'Costa hull-to-fin sizing ratio', unit: '–', typical: '0.55 – 0.85' }
          ],
          keelId: 'algebra',
          keelWhy: 'Reinforce volumetric scaling ($V \\propto R_{eq}^2 L$) and dimensionless ratios.'
        })}

        <table>
          <thead>
            <tr><th>Platform</th><th>Mode &amp; Mission</th><th>Length $L$</th><th>Speed</th><th>Design Trade-off</th></tr>
          </thead>
          <tbody>
            <tr><td>UNIVPM BRAVe (2017)</td><td>Hybrid Prop + Ostraciiform</td><td>1.50 m</td><td>0.80 m/s</td><td>110 m depth payload + dual-laser stereo SfM</td></tr>
            <tr><td>UNIVPM DORI (2018)</td><td>Ostraciiform Spatial Cam</td><td>0.86 m</td><td>0.36 m/s (0.42 BL/s)</td><td>Spatial cam + LABView 5-thread NGC baseline</td></tr>
            <tr><td>MIT SoFi (2018)</td><td>Soft Carangiform</td><td>0.47 m</td><td>~0.25 m/s</td><td>Acoustic modem, low-noise silicone body</td></tr>
            <tr><td>UVA/Harvard Tunabot (2019)</td><td>Thunniform Tendon</td><td>0.26 m</td><td>&gt;1.0 m/s (&gt;4 BL/s)</td><td>High beat frequency ($&gt;6\\text{ Hz}$), steep COT growth</td></tr>
          </tbody>
        </table>
      `,
      crossRefs: [
        {
          unitId: 'u3',
          partId: 'p2',
          relation: 'Inside DORI’s Drivetrain',
          note: 'Step inside Unit 3 to inspect the exact Scotch-Yoke vs. Spatial-Cam mechanism powering DORI.',
          summary: 'DORI’s spatial cam converts unidirectional motor spin into ±15° tail sweep at 79.2% efficiency while saving 25 mm.',
          formula: '\\tan\\theta(t) = \\frac{h}{L}\\cos\\varphi(t)'
        }
      ],
      sources: [
        { id: 'COSTA_2016_MESA', section: 'pp. 1–6', claim: 'Parametric sizing law Req = λ·Hav and initial DORI hull proportions.' },
        { id: 'COSTA_2018_JIRS', section: 'pp. 181–192', claim: 'DORI prototype specs (0.86 m, 9.2 kg, 0.36 m/s) and pool validation.' },
        { id: 'SCARADOZZI_2017_BRAVE', section: 'pp. 404–414', claim: 'BRAVe 1.5 m / 110 m depth hybrid AUV specifications and trials.' },
        { id: 'KATZSCHMANN_2018_SOFI', section: 'Sci. Robot. 2018', claim: 'MIT SoFi soft robotic fish reef exploration benchmark.' },
        { id: 'ZHU_2019_TUNABOT', section: 'Sci. Robot. 2019', claim: 'Tunabot high-frequency speed & COT scaling benchmark.' }
      ]
    }
  ],

  quiz: [
    {
      q: 'Why does mean steady swimming speed $U$ scale roughly linearly with tail beat frequency $f$ in adult robotic fish?',
      options: [
        'Viscosity decreases linearly with frequency',
        'Both average tail thrust ($\\propto f^2$) and quadratic hull drag ($\\propto U^2$) are quadratic',
        'Motor voltage automatically doubles speed',
        'Water added mass vanishes at steady cruise'
      ],
      correct: 1,
      why: 'Balancing $\\langle F_T \\rangle \\propto f^2$ against $F_D = \\frac{1}{2}\\rho C_D S U^2$ gives $f^2 \\propto U^2$, hence $U \\propto f$ and a nearly frequency-invariant cruise Strouhal number.'
    },
    {
      q: 'In Palmieri & Costa’s measurements of DORI’s aluminum caudal fin, how does water added-mass inertia $I_{am}$ compare to the dry fin inertia $I_{fin}$?',
      options: [
        'Water added mass is negligible (< 5% of $I_{fin}$)',
        '$I_{am}$ is roughly equal to $I_{fin}$',
        '$I_{am}$ is $16.7\\times$ larger than $I_{fin}$ ($94.3\\%$ of total rotational inertia)',
        '$I_{am}$ only affects straight-line drag, not rotation'
      ],
      correct: 2,
      why: '$I_{am} = 0.0601\\text{ kg}\\cdot\\text{m}^2$ vs $I_{fin} = 0.0036\\text{ kg}\\cdot\\text{m}^2$ ($16.7\\times$). Most motor torque in direct-drive flapping fish is spent accelerating water back and forth!'
    },
    {
      q: 'If mean thrust is $\\langle F_T \\rangle = 1.8\\text{ N}$ at cruise speed $U = 0.50\\text{ m/s}$ while shaft input power is $\\langle P_{in} \\rangle = 3.0\\text{ W}$, what is the Froude efficiency $\\eta$?',
      options: [
        '15%',
        '30%',
        '60%',
        '90%'
      ],
      correct: 1,
      why: 'Useful power is $\\langle F_T \\rangle U = 1.8 \\times 0.50 = 0.90\\text{ W}$. Dividing by $\\langle P_{in} \\rangle = 3.0\\text{ W}$ gives $\\eta = 0.90 / 3.0 = 0.30$ (30%).'
    },
    {
      q: 'How often does forward thrust $F_T(t)$ peak during one full tail beat period $T = 1/f$?',
      options: [
        'Once per period (frequency $f$)',
        'Twice per period (frequency $2f$)',
        'Four times per period (frequency $4f$)',
        'Thrust is strictly constant in time'
      ],
      correct: 1,
      why: 'Both the left-to-right and right-to-left half-strokes accelerate water backward, so thrust pulses at $2f$ while asymmetric lateral force $F_L(t)$ oscillates at $f$.'
    }
  ],

  cheatSheet: [
    'Cruise thrust–drag equilibrium: $\\langle F_T \\rangle = \\frac{1}{2}\\rho C_D S U^2 \\implies U \\propto f$.',
    'Total oscillating fin rotational inertia: $I_{eq} = I_{am} + I_{fin}$ (typically $I_{am} \\gg I_{fin}$, $16.7\\times$ in DORI).',
    'Froude propulsive efficiency: $\\eta = \\langle F_T \\rangle U / \\langle P_{in} \\rangle$.',
    'Costa hull sizing law: $R_{eq} = \\lambda H_{av}$ balances payload volume against wetted-area drag.'
  ],

  mountLiveCase(container) {
    container.innerHTML = `
      <div class="live-case-header">
        <div class="card-k">Applied Live Case · Unit 2</div>
        <h2 style="margin:0;">Size a DORI-Class Ostraciiform Hull for a 0.40 m/s Cruise Mission</h2>
        <p class="muted small" style="margin:4px 0 0;">
          Choose hull length $L$, hull-to-fin sizing ratio $\\lambda = R_{eq}/H_{av}$, and caudal beat frequency $f$.
          Find a configuration that carries at least 6.0 L of electronics volume, cruises at $U \\ge 0.40\\text{ m/s}$, and stays within an 18 W electrical power budget!
        </p>
        <div id="u2-specs"></div>
      </div>

      <div class="lab-flow">
        <div class="live-controls">
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u2-len">Forebody Hull Length $L_h$</label>
              <span class="ctrl-val" id="u2-len-val">0.65 m</span>
            </div>
            <input id="u2-len" type="range" min="0.45" max="1.05" step="0.02" value="0.65" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u2-lam">Sizing Ratio $\\lambda = R_{eq}/H_{av}$</label>
              <span class="ctrl-val" id="u2-lam-val">0.62</span>
            </div>
            <input id="u2-lam" type="range" min="0.45" max="0.95" step="0.01" value="0.62" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u2-f">Beat Frequency $f$</label>
              <span class="ctrl-val" id="u2-f-val">1.65 Hz</span>
            </div>
            <input id="u2-f" type="range" min="0.80" max="2.80" step="0.05" value="1.65" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u2-amp">Fin Oscillation Amplitude $\\theta_0$</label>
              <span class="ctrl-val" id="u2-amp-val">15°</span>
            </div>
            <input id="u2-amp" type="range" min="8" max="24" step="1" value="15" />
          </div>
          <div class="live-controls-foot">
            <span class="muted tiny">Balance $\\lambda = R_{eq}/H_{av}$ and $L_h$ for internal payload ≥ 6.0 L without spiking wetted drag.</span>
            <details class="lab-hint">
              <summary>Need a hint or reference preset?</summary>
              <div class="lab-hint-body">
                <span>DORI baseline proportions work near $L_h \\approx 0.73\\text{ m}$, $\\lambda \\approx 0.68$, $f \\approx 1.90\\text{ Hz}$.</span>
                <button type="button" class="btn tiny-btn" id="u2-preset-dori">Apply Tuned DORI Baseline</button>
              </div>
            </details>
          </div>
        </div>

        <div class="live-stage">
          <div class="canvas-box">
            <canvas id="u2-geom" width="820" height="175"></canvas>
          </div>
          <div class="canvas-box">
            <canvas id="u2-plot" width="820" height="240"></canvas>
          </div>
          <div class="telemetry-strip" id="u2-telemetry"></div>
        </div>
      </div>
    `;

    const lenEl = container.querySelector('#u2-len');
    const lamEl = container.querySelector('#u2-lam');
    const fEl = container.querySelector('#u2-f');
    const ampEl = container.querySelector('#u2-amp');
    const specsEl = container.querySelector('#u2-specs');
    const telEl = container.querySelector('#u2-telemetry');
    const geomCanvas = container.querySelector('#u2-geom');
    const plotCanvas = container.querySelector('#u2-plot');

    let solvedRecorded = false;
    let userInteracted = false;
    const Hav = 0.14;
    const finChord = 0.20;

    const evaluate = () => {
      const Lh = parseFloat(lenEl.value);
      const lam = parseFloat(lamEl.value);
      const f = parseFloat(fEl.value);
      const theta0 = parseFloat(ampEl.value);

      const Req = lam * Hav;
      const volL = 1000 * (Math.PI * Req * Req * Lh * 0.62);
      const S_wet = 2.6 * Math.PI * Req * Lh;
      const fineness = Lh / (2 * Req);
      const Cd = 0.045 + 0.018 * Math.pow(3.6 / Math.max(1.8, fineness), 2);
      const A = 2 * finChord * Math.sin((theta0 * Math.PI) / 180);

      let U = 0.35;
      for (let k = 0; k < 24; k++) {
        const St = strouhalNumber(f, A, U);
        const meanCt = Math.max(0.02, -0.163 - 0.026 * St + 3.604 * St * St);
        const FT = 0.5 * WATER_RHO * U * U * 0.036 * meanCt;
        const U_next = Math.sqrt(Math.max(1e-4, FT / (0.5 * WATER_RHO * Cd * S_wet)));
        U = 0.55 * U + 0.45 * U_next;
      }

      const St = strouhalNumber(f, A, U);
      const eta = Math.max(0.04, ostraciiformEfficiency(St, theta0));
      const FD = 0.5 * WATER_RHO * Cd * S_wet * U * U;
      const P_hydro = FD * U;
      const P_elec = (P_hydro / Math.max(0.06, eta)) / 0.72 + 1.4;

      const passU = U >= 0.40;
      const passVol = volL >= 6.0;
      const passPwr = P_elec <= 18.0;
      return { Lh, lam, f, theta0, Req, volL, Cd, A, U, St, eta, FD, P_elec, passU, passVol, passPwr, allPass: passU && passVol && passPwr };
    };

    const draw = () => {
      const m = evaluate();
      container.querySelector('#u2-len-val').textContent = `${m.Lh.toFixed(2)} m`;
      container.querySelector('#u2-lam-val').textContent = m.lam.toFixed(2);
      container.querySelector('#u2-f-val').textContent = `${m.f.toFixed(2)} Hz`;
      container.querySelector('#u2-amp-val').textContent = `${m.theta0.toFixed(0)}°`;

      specsEl.innerHTML = renderSpecChips([
        { label: 'Cruise U ≥ 0.40 m/s', value: `${m.U.toFixed(2)} m/s`, pass: m.passU },
        { label: 'Payload ≥ 6.0 L', value: `${m.volL.toFixed(1)} L`, pass: m.passVol },
        { label: 'Elec. Power ≤ 18 W', value: `${m.P_elec.toFixed(1)} W`, pass: m.passPwr }
      ]);

      telEl.innerHTML = `
        <span class="telemetry-item">Req = <strong>${(m.Req * 1000).toFixed(0)} mm</strong></span>
        <span class="telemetry-item">Hull Drag <strong>FD = ${m.FD.toFixed(2)} N</strong></span>
        <span class="telemetry-item">Strouhal <strong>St = ${m.St.toFixed(2)}</strong></span>
        <span class="telemetry-item">Hydro η <strong>${(m.eta * 100).toFixed(1)}%</strong></span>
      `;

      if (userInteracted && m.allPass && !solvedRecorded) {
        solvedRecorded = true;
        recordCaseSolved('u2', `Lh=${m.Lh.toFixed(2)}m, U=${m.U.toFixed(2)}m/s, P=${m.P_elec.toFixed(1)}W`);
      }

      const pal = getCanvasPalette();

      // Top full-width scaled hull geometry
      const gW = 820, gH = 175;
      const gCtx = setupHiDPICanvas(geomCanvas, gW, gH);
      gCtx.fillStyle = pal.water; gCtx.fillRect(0, 0, gW, gH);
      gCtx.strokeStyle = pal.border; gCtx.strokeRect(0, 0, gW, gH);
      gCtx.fillStyle = pal.text; gCtx.font = '600 12.5px Inter, sans-serif'; gCtx.textAlign = 'left';
      gCtx.fillText(`Scaled Hull Geometry (Lh = ${m.Lh.toFixed(2)} m · Req = ${(m.Req * 1000).toFixed(0)} mm · Internal Vol = ${m.volL.toFixed(1)} L)`, 18, 24);

      const cx = gW * 0.48, cy = gH * 0.54;
      const rx = Math.min(200, m.Lh * 175);
      const ry = Math.min(54, m.Req * 380);
      gCtx.beginPath();
      gCtx.ellipse(cx - 24, cy, rx, ry, 0, 0, Math.PI * 2);
      gCtx.fillStyle = pal.accentSoft; gCtx.fill();
      gCtx.strokeStyle = pal.accent; gCtx.lineWidth = 2.2; gCtx.stroke();

      // Side-view eye + lateral pectoral outline
      gCtx.beginPath();
      gCtx.arc(cx - 24 - rx * 0.72, cy - ry * 0.25, 4, 0, Math.PI * 2);
      gCtx.fillStyle = pal.text; gCtx.fill();
      gCtx.beginPath();
      gCtx.moveTo(cx - 24 - rx * 0.56, cy + ry * 0.30);
      gCtx.lineTo(cx - 24 - rx * 0.32, cy + ry * 0.72);
      gCtx.lineTo(cx - 24 - rx * 0.46, cy + ry * 0.78);
      gCtx.closePath();
      gCtx.fillStyle = pal.accentSoft; gCtx.fill();
      gCtx.strokeStyle = pal.accent; gCtx.lineWidth = 1.4; gCtx.stroke();

      gCtx.beginPath();
      gCtx.moveTo(cx - 24 + rx, cy);
      gCtx.lineTo(cx - 24 + rx + 54, cy - 30);
      gCtx.lineTo(cx - 24 + rx + 44, cy);
      gCtx.lineTo(cx - 24 + rx + 54, cy + 30);
      gCtx.closePath();
      gCtx.fillStyle = pal.okSoft; gCtx.fill();
      gCtx.strokeStyle = pal.ok; gCtx.lineWidth = 1.8; gCtx.stroke();

      // Swim arrow ← U
      const nosePos = cx - 24 - rx;
      gCtx.strokeStyle = pal.ok; gCtx.fillStyle = pal.ok; gCtx.lineWidth = 2;
      gCtx.beginPath(); gCtx.moveTo(nosePos - 14, cy); gCtx.lineTo(nosePos - 52, cy); gCtx.stroke();
      gCtx.beginPath();
      gCtx.moveTo(nosePos - 52, cy); gCtx.lineTo(nosePos - 44, cy - 4.5); gCtx.lineTo(nosePos - 44, cy + 4.5);
      gCtx.closePath(); gCtx.fill();
      gCtx.font = '600 10px JetBrains Mono, monospace'; gCtx.textAlign = 'center';
      gCtx.fillText('Swim U', nosePos - 33, cy - 9);

      gCtx.fillStyle = pal.text; gCtx.font = '11.5px JetBrains Mono, monospace'; gCtx.textAlign = 'center';
      gCtx.fillText(`Forebody Hull · Vol = ${m.volL.toFixed(1)} L`, cx - 4, cy - 2);
      gCtx.fillStyle = pal.ok; gCtx.textAlign = 'left';
      gCtx.fillText('Caudal Fin (Hav)', cx - 24 + rx + 62, cy + 4);
      gCtx.fillStyle = pal.muted; gCtx.textAlign = 'center';
      gCtx.fillText(`λ = ${m.lam.toFixed(2)} · Fineness Lh/(2Req) = ${(m.Lh / (2 * m.Req)).toFixed(2)}`, cx - 24, gH - 12);

      const sideBadge = 'SIDE VIEW (Hull Profile)';
      gCtx.font = '600 10.5px JetBrains Mono, monospace';
      const sbw = gCtx.measureText(sideBadge).width + 16;
      gCtx.fillStyle = pal.panel2;
      gCtx.strokeStyle = pal.border; gCtx.lineWidth = 1;
      gCtx.beginPath(); gCtx.roundRect(gW - sbw - 14, 8, sbw, 20, 5); gCtx.fill(); gCtx.stroke();
      gCtx.fillStyle = pal.accent; gCtx.textAlign = 'right';
      gCtx.fillText(sideBadge, gW - 22, 21.5);

      // Bottom full-width thrust vs drag chart
      const pW = 820, pH = 240;
      const pCtx = setupHiDPICanvas(plotCanvas, pW, pH);
      const dragPts = [], thrustPts = [];
      const S_wet = 2.6 * Math.PI * m.Req * m.Lh;
      for (let u = 0.08; u <= 0.72; u += 0.015) {
        const St = strouhalNumber(m.f, m.A, u);
        const ct = Math.max(0, -0.163 - 0.026 * St + 3.604 * St * St);
        thrustPts.push({ x: u, y: 0.5 * WATER_RHO * u * u * 0.036 * ct });
        dragPts.push({ x: u, y: 0.5 * WATER_RHO * m.Cd * S_wet * u * u });
      }
      drawLineChart(pCtx, { x: 0, y: 0, w: pW, h: pH }, [
        { label: 'Mean Thrust ⟨FT⟩ (N)', data: thrustPts, color: pal.ok, width: 2.4 },
        { label: 'Hull Drag FD (N)', data: dragPts, color: pal.bad, width: 2.4 }
      ], { title: `Thrust vs. Drag Equilibrium (Intersection = ${m.U.toFixed(2)} m/s)`, xMin: 0.08, xMax: 0.72, xTicks: 8, yMin: 0, yMax: 4.5, xLabel: 'Speed U (m/s)', yDecimals: 1 });
    };

    container.querySelector('#u2-preset-dori')?.addEventListener('click', () => {
      userInteracted = true;
      lenEl.value = '0.73';
      lamEl.value = '0.68';
      fEl.value = '1.90';
      ampEl.value = '15';
      draw();
    });

    [lenEl, lamEl, fEl, ampEl].forEach(el => {
      el.addEventListener('input', () => {
        userInteracted = true;
        draw();
      });
    });
    window.addEventListener('bioswim-theme-change', draw);
    draw();

    return () => { window.removeEventListener('bioswim-theme-change', draw); };
  }
};
