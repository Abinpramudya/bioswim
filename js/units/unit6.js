// Unit 6: Carangiform 3R, Thunniform Flapping & Labriform Steering
import { renderInlineCite } from '../data/citations.js';
import {
  renderFormulaBlock,
  renderInteractiveSchematic,
  renderTryIt,
  renderSpecChips
} from '../ui/components.js';
import {
  evalFlappingCFD,
  synthesize2RCam,
  glyphGenevaState,
  setupHiDPICanvas,
  getCanvasPalette,
  drawLineChart
} from '../physics/fishMath.js';
import { recordCaseSolved } from '../data/progress.js';

export const unit6 = {
  id: 'u6',
  num: '06',
  phase: 'Phase 3 · High-Efficiency Propulsion & Control',
  phaseTitle: 'Phase 3 · High-Efficiency Propulsion & Control',
  title: 'Carangiform 3R, Thunniform Flapping & Labriform Steering',
  short: 'Heave + pitch flapping foils (up to 85.9% efficiency), Alberti’s St≈0.25 regime inversion, 3R mackerel Lighthill fit, and Glyph+Geneva steering.',
  why: 'An ostraciiform hinge caps around 17% efficiency. Combining lateral heave with controlled pitch—or coupling 3 joints in phase via spatial cams—unlocks tuna-class 80–86% efficiency.',
  citations: [
    'TESI_COSTA',
    'SCHOUVEILER_2005',
    'COSTA_2019_MEDER',
    'COSTA_2020_RAAD',
    'COSTA_2020_BIOMIMETICS',
    'COSTA_2022_MESA',
    'COSTA_2022_ROBOTICS',
    'ALBERTI_2023_BIOMIMETICS',
    'TRIANTAFYLLOU_1995',
    'ZHU_2019_TUNABOT'
  ],
  keelPrimary: ['trig', 'vectors', 'integrals', 'multivar', 'fishswim'],

  parts: [
    {
      id: 'p1',
      title: 'Heave + Pitch Flapping Foils & Effective Angle of Attack',
      summary: 'Combining lateral heave s(t) with phase-shifted pitch α(t) tilts lift forward into thrust while capping effective angle of attack |αi| below stall.',
      figureId: 'u6-p1-foil',
      bodyHtml: `
        <h3>Physical Intuition: Feathering a Foil So Lift Points Forward</h3>
        <p>
          Pure ostraciiform rotation pushes water backward inefficiently because its trailing edge slaps broadside. High-speed tunas and dolphins instead articulate two degrees of freedom at the peduncle ${renderInlineCite('SCHOUVEILER_2005', 'pp. 949–959', 'Established experimental pitch–heave flapping foil efficiency baselines around St ≈ 0.25.')}${renderInlineCite('TESI_COSTA', 'Ch. 6', 'Extended flapper kinematics to 2R and 3R mechanical spatial cams.')}: the entire caudal hydrofoil moves laterally (<strong>heave</strong> $s(t) = s_0\\sin\\omega t$) while simultaneously twisting around its pivot axis (<strong>pitch</strong> $\\alpha(t) = \\theta_0\\sin(\\omega t + \\psi)$).
        </p>
        <p>
          As the live animation above shows, because heave moves sideways at speed $\\dot{s}(t)$, the foil sees incoming water tilted upward/downward along relative flow velocity $V_{rel}$. Pitching the nose into that relative stream generates steady attached wing lift—and because the wing is tilted sideways, its lift vector tilts strongly <em>forward</em> as thrust!
        </p>

        ${renderInteractiveSchematic({
          id: 'u6-flap',
          title: 'Flapping Hydrofoil Kinematics — Which Motion Creates αi?',
          caption: 'Hover or click each component to see how heave speed ṡ and geometric pitch θ₀ combine.',
          svgHtml: `
            <svg viewBox="0 0 640 215" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrU6s" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0 1 L8 5 L0 9 z" fill="var(--c2)" />
                </marker>
              </defs>
              <rect x="14" y="14" width="612" height="188" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
              <line class="part-hotspot" data-part="heave" x1="285" y1="28" x2="285" y2="188" stroke="var(--c1)" stroke-width="2.2" stroke-dasharray="5 3" />
              <text x="296" y="42" font-size="11" font-weight="700" fill="var(--c1)">Heave Track s(t) = s₀ sin(ωt)</text>

              <g transform="translate(285,108) rotate(-18)">
                <path class="part-hotspot is-active" data-part="foil" d="M-36 0 Q45 -22 180 0 Q45 22 -36 0 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2.2" />
                <circle cx="8" cy="0" r="5" fill="var(--accent)" />
              </g>

              <line class="part-hotspot" data-part="aoa" x1="78" y1="108" x2="255" y2="108" stroke="var(--muted)" stroke-width="1.8" />
              <line class="part-hotspot" data-part="aoa" x1="94" y1="168" x2="258" y2="112" stroke="var(--c2)" stroke-width="2.8" marker-end="url(#arrU6s)" />
              <text x="150" y="168" font-size="11" font-weight="700" fill="var(--c2)">Relative Inflow V<tspan dy="2.5" font-size="78%">rel</tspan><tspan dy="-2.5">&#8203;</tspan></text>

              <line class="part-hotspot" data-part="lift" x1="285" y1="108" x2="285" y2="178" stroke="var(--ok)" stroke-width="2.6" />
              <text x="296" y="176" font-size="11" font-weight="700" fill="var(--ok)">Heave Velocity ṡ(t)</text>
              <text x="485" y="72" font-size="11" font-weight="700" fill="var(--accent)">Pitch α(t)</text>
            </svg>
          `,
          legendItems: [
            {
              key: 'heave',
              label: 'Heave Amplitude s₀ (or h₀/c)',
              sym: 's(t) = s₀ sin(ωt)',
              role: 'Primary transverse foil sweep driving induced flow angle',
              formula: 'A = 2 s_0, \\quad \\frac{\\dot{s}_{max}}{U} = \\pi\\, St',
              hardware: 'Alberti et al. (2023) Optimal Band: h₀/c = 3.0 below St = 0.25',
              desc: 'Side-to-side excursion perpendicular to cruise velocity U. Double heave 2s₀ equals total sweep A.'
            },
            {
              key: 'foil',
              label: 'Pitching NACA0015 Hydrofoil',
              sym: 'α(t) = θ₀ sin(ωt + ψ)',
              role: 'Feathers leading edge into tilted inflow so lift points forward',
              formula: 's_0 \\le 1.5c \\text{ (curvature distortion bound)}',
              hardware: 'Costa et al. (2020/2022) 3R Double-Cardan Flapper (83.2% hydro)',
              desc: 'Costa et al. (2022) proved kinematic heave distortion bound s₀ ≤ 1.5c prevents distorted angle profiles on rotary spatial-cam flappers.'
            },
            {
              key: 'aoa',
              label: 'Effective Angle of Attack αi',
              sym: 'α − atan(ṡ/U)',
              role: 'Governs boundary-layer attachment vs. leading-edge stall',
              formula: '\\alpha_i(t) = \\theta_0\\sin(\\omega t + \\psi) - \\arctan(\\pi\\, St\\cos\\omega t)',
              hardware: 'Alberti Optimal Phase Lead ψ = 105°–120° (77.7% vs 75.2%)',
              desc: 'Instantaneous flow attack angle seen by the blade. Keeping peak |αi| < 25° preserves smooth attached lift instead of massive stall drag.'
            },
            {
              key: 'lift',
              label: 'Heave Velocity ṡ(t)',
              sym: 'ṡ = ω s₀ cos(ωt)',
              role: 'Max transverse speed shifting flow 90° out of phase with s(t)',
              formula: '\\dot{s}(t) = \\omega s_0 \\cos(\\omega t)',
              hardware: '2R Series Spatial-Cam Swash Mechanism (δ = −111°)',
              desc: 'Reaches max speed as the foil passes the centerline (s=0), shifting flow angle by arctan(π·St).'
            }
          ]
        })}

        ${renderFormulaBlock({
          title: 'Effective Angle of Attack Equation',
          latex: '\\alpha_i(t) = \\theta_0\\sin(\\omega t + \\psi) - \\arctan\\!\\left(\\frac{\\dot{s}(t)}{U}\\right), \\qquad \\frac{\\dot{s}(t)}{U} = \\pi\\,St\\cos(\\omega t)',
          steps: [
            '1. Because $\\dot{s}$ goes as $\\cos(\\omega t)$ while heave position $s$ goes as $\\sin(\\omega t)$, the flow term shifts $90^\\circ$ ahead of heave.',
            '2. Setting $\\psi \\approx 90^\\circ\\text{–}120^\\circ$ aligns pitch angle cleanly with incoming relative flow so $|\\alpha_i|$ never spikes above stall.'
          ],
          symbols: [
            { sym: '$h_0/c$', meaning: 'Heave amplitude normalized by hydrofoil chord c', unit: '–', typical: '0.5 – 3.0 (Alberti optimal 3.0)' },
            { sym: '$\\theta_0$', meaning: 'Maximum pitch amplitude relative to forward axis', unit: 'deg', typical: '15° – 45°' },
            { sym: '$\\psi$', meaning: 'Phase lead between heave s(t) and pitch θ(t)', unit: 'deg', typical: '90° – 120° (105°–120° best)' },
            { sym: '$\\alpha_i(t)$', meaning: 'Instantaneous effective angle of attack seen by foil', unit: 'deg', typical: '|αmax| < 20° (avoids stall)' }
          ],
          keelId: 'trig',
          keelWhy: 'Practice phase shifts, $\\arctan$ velocity triangles, and compound angles.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u6',
          partId: 'p2',
          relation: '56-Case CFD Optimization',
          note: 'Discover what happens across (St, h₀/c, ψ) in Alberti’s 2023 DG-URANS study.',
          summary: 'Alberti et al. reach 85.9% efficiency at h0/c=3, St=0.20, reveal an inversion at St ≈ 0.25, and prove ψ = 105°–120° beats 90°.',
          formula: '\\eta_{p,max} = 85.9\\% \\quad (\\psi^* = 105^\\circ\\text{–}120^\\circ)'
        }
      ],
      sources: [
        { id: 'SCHOUVEILER_2005', section: 'pp. 949–959', claim: 'Experimental baseline kinematics and effective angle-of-attack formulation for flapping foils.' },
        { id: 'TESI_COSTA', section: 'Ch. 6', claim: '2R and 3R flapping-foil thruster synthesis.' },
        { id: 'COSTA_2022_MESA', section: 'Sec. 3', claim: 'Unified nR synthesis proving s₀ ≤ 1.5c curvature bound.' }
      ]
    },

    {
      id: 'p2',
      title: 'From 17% to 85.9%: Dynamic Stall & Alberti’s St ≈ 0.25 Inversion',
      summary: '56 high-order DG-URANS cases reach ηp = 85.9% at h0/c = 3.0, St = 0.20, uncover a regime inversion past St ≈ 0.25, and show ψ = 105°–120° outperforms 90°.',
      figureId: 'u6-p2-alberti',
      bodyHtml: `
        <h3>CFD Discovery: Where Textbooks Got Phase &amp; Heave Slightly Wrong</h3>
        <p>
          In 2023, Alberti, Carnevali, Costa &amp; Crivellini ${renderInlineCite('ALBERTI_2023_BIOMIMETICS', 'Table 1, Sec. 3–4', 'Ran 56 6th-order DG-URANS simulations at Re=3e5 revealing ηp = 85.9%, the St ≈ 0.25 inversion, and optimal ψ = 105°–120°.')} mapped the entire NACA0015 flapping-foil operating envelope ($Re = 3\\times 10^5$) using 6th-order Discontinuous Galerkin URANS CFD. Two pivotal rules emerged for prototype builders:
        </p>
        <ol>
          <li><strong>The $St \\approx 0.25$ Regime Inversion:</strong> At low cruise Strouhal ($St = 0.20$), huge heave amplitude ($h_0/c = 3.0$) dominates—soaring to <strong>85.9%</strong> propulsive efficiency ($C_T = 0.450$). Push above $St \\approx 0.25$, however, and performance <em>flips</em>: at $St = 0.50$, compact heave ($h_0/c = 0.75$) holds 44.0% ($C_T = 2.236$) while large heave ($h_0/c = 3.0$) collapses to 23.0% due to massive dynamic-stall shedding!</li>
          <li><strong>Optimal Phase Is $\\psi = 105^\\circ\\text{–}120^\\circ$, Not $90^\\circ$:</strong> Advancing pitch slightly ahead of heave to 105°–120° increases efficiency (77.7% vs. 75.2% baseline) by smoothing peak leading-edge suction.</li>
        </ol>

        ${renderTryIt({
          question: 'When $St = 0.20$ and $\\psi = 90^\\circ$ with pitch amplitude $\\theta_0 = 15^\\circ$, compute peak flow inclination $\\arctan(\\pi\\,St)$ and check whether peak $|\\alpha_{i,max}|$ avoids dynamic stall ($\\lt 25^\\circ$).',
          hint: 'Evaluate $\\arctan(\\pi \\times 0.20)$ in degrees.',
          solution: '$\\pi \\times 0.20 = 0.6283 \\implies \\arctan(0.6283) \\approx 32.1^\\circ$. Subtracting pitch amplitude $15^\\circ$ reduces effective $|\\alpha_{i,max}| \\approx 17.1^\\circ \\lt 25^\\circ$, keeping a clean attached 2S vortex jet with zero dynamic stall!',
          answer: '$|\\alpha_{i,max}| \\approx 17.1^\\circ$ (attached 2S jet, safely stall-free).'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u6',
          partId: 'p1',
          relation: 'Underlying Kinematics',
          note: 'Jump back to Part 1 to test how θ₀ and ψ shape the effective AoA triangle.',
          summary: 'Effective AoA balances geometric pitch against heave-induced inflow angle.',
          formula: '\\alpha_i(t) = \\theta_0\\sin(\\omega t + \\psi) - \\arctan(\\pi\\,St\\cos\\omega t)'
        }
      ],
      sources: [
        { id: 'ALBERTI_2023_BIOMIMETICS', section: 'pp. 1–22', claim: '56 DG-URANS CFD cases proving 85.9% peak, St ≈ 0.25 inversion, and ψ = 105°–120° phase optimum.' },
        { id: 'ZHU_2019_TUNABOT', section: 'Sci. Robot. 2019', claim: 'Biological tuna frequency vs. efficiency performance context.' }
      ]
    },

    {
      id: 'p3',
      title: 'Multi-Joint Tails (2R/3R Double-Cardan & 3R Carangiform Mackerel)',
      summary: 'Coaxial hollow shafts + Double Cardan joints drive 2R/3R tails from one motor; 3R Mackerel fits Lighthill’s wave via added-mass error integrals at invariant St ≈ 0.236.',
      figureId: 'u6-p3-cardan',
      bodyHtml: `
        <h3>Mechanical Ingenuity: Driving 3 Agile Joints With One Waterproof Motor</h3>
        <p>
          Stuffing three individual servo motors inside a slender fish tail makes the peduncle thick, heavy, and fragile to sea pressure.
          Costa ${renderInlineCite('COSTA_2019_MEDER', 'pp. 302–309', 'Derived the 2R spatial-cam vector triangle giving cam offset δ = −111° for Δ = 90° flapping phase.')}${renderInlineCite('COSTA_2020_RAAD', 'RAAD 2020', 'Replaced flexible couplings with Double Cardans (±19°/joint) in a 3R thunniform tail achieving 2 BL/s at 83.2% hydro efficiency.')} solved this by nesting three concentric hollow stainless-steel shafts inside one central motor housing: each concentric shaft carries a precisely phased spatial cam that actuates one posterior vertebra via homokinetic <strong>Double Cardan joints</strong> (±19°/joint)—achieving 1.0 m/s (2 BL/s) at 83.2% hydrodynamic / 67% whole-robot efficiency!
        </p>

        <h3>2R Vector Synthesis &amp; 3R Lighthill Added-Mass Curve Fitting</h3>
        ${renderFormulaBlock({
          title: '2R Phasor Vector Triangle & 3R Added-Mass Integral Objective',
          latex: '\\vec{\\alpha}_0(\\Delta) = \\vec{\\lambda}_1(0) + \\vec{\\lambda}_2(\\delta), \\qquad e_i = \\int_{x_{i-1}}^{x_i} \\rho \\pi R(x)^2 \\bigl|h_T(x) - g_i(x)\\bigr|\\,dx',
          steps: [
            '1. Because Link 2 rides atop Link 1, the tip foil pitch angle $\\alpha_0\\angle\\Delta$ is a 2D vector sum of Joint 1 throw $\\lambda_1$ and offset cam throw $\\lambda_2\\angle\\delta$ (requiring machined cam phase offset $\\delta \\approx -111^\\circ$ for $\\Delta = 90^\\circ$).',
            '2. For the 800 mm, 6.147 kg 3R carangiform mackerel ' + renderInlineCite('COSTA_2020_BIOMIMETICS', 'pp. 1–18', 'Minimized added-mass weighted error against Lighthill’s wave (invariant St ≈ 0.236, η ≈ 70%).') + ', link phases $\\phi_i = [0, -0.57, -2.35]\\text{ rad}$ minimize the fluid added-mass error integral $e_i$ against Lighthill’s wave—becoming the exact plant simulated in Unit 7!'
          ],
          symbols: [
            { sym: '$\\lambda_1, \\lambda_2$', meaning: 'Cam joint angular amplitudes along nested coaxial drive', unit: 'rad', typical: 'λ1 ≈ 0.25, λ2 ≈ 0.35 rad' },
            { sym: '$\\delta$', meaning: 'Machined cam phase offset yielding Δ=90° tip motion', unit: 'deg', typical: '−111° (2R Meder)' },
            { sym: '$R(x)$', meaning: 'Cross-sectional semi-height weighting local added mass ρπR²', unit: 'm', typical: '0.015 – 0.065 m' },
            { sym: '$e_i$', meaning: 'Added-mass-weighted kinematic fit error along link i', unit: 'kg', typical: 'Minimized at φ=[0, −0.57, −2.35]' }
          ],
          keelId: 'integrals',
          keelWhy: 'Review integrating spatial error weights along curved multi-link boundaries.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u7',
          partId: 'p1',
          relation: 'Dynamic Control Plant',
          note: 'Step into Unit 7 where this exact 6.147 kg 3R Mackerel is controlled via MATLAB NMPC & Reference Governor!',
          summary: 'Unit 7 runs the full 3-link Fossen + Lighthill backward recursion (New_Model.m) built on these exact mackerel parameters.',
          formula: 'm = 6.147\\text{ kg}, \\; L = 0.80\\text{ m}, \\; Y_0 = 0.057\\text{ m}'
        }
      ],
      sources: [
        { id: 'COSTA_2019_MEDER', section: 'pp. 302–309', claim: '2R flapper vector triangle synthesis (δ = −111°).' },
        { id: 'COSTA_2020_RAAD', section: 'RAAD 2020', claim: 'Double Cardan 3R thunniform tail achieving 2 BL/s and 83.2% hydro efficiency.' },
        { id: 'COSTA_2020_BIOMIMETICS', section: 'pp. 1–18', claim: '800 mm / 6.147 kg 3R Carangiform Mackerel Lighthill added-mass fit (St ≈ 0.236).' }
      ]
    },

    {
      id: 'p4',
      title: 'Labriform Pectoral Steering (Oscillating Glyph + Geneva Wheel)',
      summary: 'A 3:1 quick-return oscillating glyph paired with an intermittent 2-pin/4-spoke Geneva feathering wheel drives broadside power and feathered recovery for 0.53 BL turns.',
      figureId: 'u6-p4-labriform',
      bodyHtml: `
        <h3>Mechanical Genius for Tight Harbor Maneuvering</h3>
        <p>
          Fast thunniform tails need wide turning circles (~0.65 BL or larger). To turn in place inside tight harbors without exposing propellers, wrasses and reef fish row side pectoral fins forward edge-on (feathered to zero drag) and then sweep backward flat-on (broadside drag/lift power).
        </p>
        <p>
          In ${renderInlineCite('COSTA_2022_ROBOTICS', 'pp. 1–16', 'Coupled a 3:1 quick-return oscillating glyph with a 2-pin/4-spoke Geneva wheel on one motor for a 0.53 BL turnabout radius.')} and ${renderInlineCite('COSTA_2022_MESA', 'pp. 1–6', 'Integrated nR hybrid thunniform + labriform thrusters onto a 1 m AUV.')}, Costa synthesized this complex rowing-and-feathering motion using <strong>one unidirectional motor</strong> and zero servo reversals:
        </p>
        <ul>
          <li><strong>3:1 Quick-Return Oscillating Glyph:</strong> Sweeps the pectoral fin arm through a fast rearward power stroke in only 25% of the motor revolution (90°), then returns slowly over the remaining 75% (270°)—naturally amplifying thrust by the square of stroke velocity!</li>
          <li><strong>2-Pin / 4-Spoke Geneva Wheel:</strong> Snaps the blade 90° broadside cleanly just before the power stroke, holds it locked, then indexes 90° edge-on during recovery—delivering a compact <strong>0.53 BL</strong> turnabout radius!</li>
        </ul>
      `,
      crossRefs: [
        {
          unitId: 'u1',
          partId: 'p1',
          relation: 'Biological Origin',
          note: 'Review the BCF vs. MPF classification introduced in Unit 1 Part 1.',
          summary: 'MPF pectoral swimmers trade high open-ocean top speed for pinpoint low-speed station-keeping and tight harbor turns.',
          formula: 'R_{turn} = 0.53\\text{ BL}'
        }
      ],
      sources: [
        { id: 'COSTA_2022_ROBOTICS', section: 'pp. 1–16', claim: 'Oscillating glyph (3:1) + 2-pin/4-spoke Geneva pectoral thruster achieving 0.53 BL turns.' },
        { id: 'COSTA_2022_MESA', section: '2022 MESA', claim: 'Hybrid thunniform + labriform 1 m AUV design.' }
      ]
    }
  ],

  quiz: [
    {
      q: 'What surprising regime inversion did Alberti et al. (2023) uncover across 56 DG-URANS flapping-foil CFD cases?',
      options: [
        'Efficiency is always highest at St = 0.50 and h0/c = 3.0',
        'Large heave (h0/c = 3) hits 85.9% below St ≈ 0.25, but drops below small heave (23% vs 44%) at high St = 0.50',
        'Pitch angle should always be 0°',
        'Reynolds number has no effect on thrust'
      ],
      correct: 1,
      why: 'Large heave produces peak 85.9% efficiency at $St = 0.20$, yet beyond the $St \\approx 0.25$ boundary excessive heave induces massive shedding losses while compact heave retains higher efficiency.'
    },
    {
      q: 'Why does phase shift $\\psi = 105^\\circ\\text{–}120^\\circ$ outperform textbook $\\psi = 90^\\circ$ in Alberti’s CFD sweeps?',
      options: [
        'It reverses swimming direction',
        'Leading pitch slightly ahead of 90° smooths instantaneous angle-of-attack peaks and improves efficiency (~77.7% vs 75.2%)',
        'It doubles Strouhal number automatically',
        'It eliminates the caudal fin area'
      ],
      correct: 1,
      why: 'Adding a modest phase advance ($105^\\circ\\text{–}120^\\circ$) aligns foil suction peaks constructively with heave motion, gaining ~2.5 percentage points in efficiency.'
    },
    {
      q: 'In Costa’s 3R Carangiform mackerel (6.147 kg, 800 mm), how were the three tail cam phases and lengths chosen?',
      options: [
        'Equal lengths and identical 0° phases',
        'Minimizing the added-mass-weighted error integral $\\int \\rho\\pi R(x)^2 |h_T(x) - g_i(x)|\\,dx$ against Lighthill’s wave',
        'Random genetic mutations without hydrodynamic weighting',
        'Matching only dry inertia'
      ],
      correct: 1,
      why: 'Costa weighted Lighthill’s target wave by local water added mass $\\rho\\pi R(x)^2$ so segments with larger hydrodynamic coupling match Lighthill’s curve most faithfully.'
    },
    {
      q: 'How do the oscillating glyph and Geneva wheel cooperate in Costa’s Labriform pectoral steering actuator?',
      options: [
        'The glyph provides 3:1 fast backward power vs slow recovery, while the Geneva wheel holds the fin 90° broadside during power and 0° feathered during recovery',
        'They spin the motor backward every second',
        'They lock the fin permanently at 45°',
        'They only operate at speeds above 5 BL/s'
      ],
      correct: 0,
      why: 'Combining a 3:1 quick-return sweep with intermittent 90° feathering maximizes net thrust on the power stroke and nearly zeroes drag during recovery, enabling a 0.53 BL turn radius.'
    }
  ],

  cheatSheet: [
    'Flapping foil effective AoA: $\\alpha_i(t) = \\theta_0\\sin(\\omega t + \\psi) - \\arctan(\\pi\\, St\\cos\\omega t)$.',
    'Alberti CFD optima: $\\eta_p = 85.9\\%$ at $h_0/c = 3.0, St = 0.20$; regime inversion at $St \\approx 0.25$; optimal phase $\\psi = 105^\\circ\\text{–}120^\\circ$.',
    'Dynamic stall avoidance: keep peak $|\\alpha_{i,max}| \\lt 25^\\circ$ and $s_0 \\le 1.5c$.',
    '3R Mackerel invariant cruise: $St \\approx 0.236$; Labriform Glyph+Geneva 3:1 turning: $0.53\\text{ BL}$ radius.'
  ],

  mountLiveCase(container) {
    container.innerHTML = `
      <div class="live-case-header">
        <div class="card-k">Applied Live Case · Unit 6</div>
        <h2 style="margin:0;">Optimize a Thunniform Flapping Foil Above 80% Efficiency Without Stall</h2>
        <p class="muted small" style="margin:4px 0 0;">
          Use Alberti et al.’s (2023) 56-case DG-URANS surrogate + Costa’s 2R cam synthesis. Adjust normalized heave $h_0/c$, pitch amplitude $\\theta_0$, Strouhal number $St$, and phase lead $\\psi$ to achieve $\\eta_p \\ge 80\\%$, $C_T \\ge 0.30$, and attached flow ($|\\alpha_{i,max}| &lt; 25^\\circ$).
        </p>
        <div id="u6-specs"></div>
      </div>

      <div class="lab-flow">
        <div class="live-controls">
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u6-st">Strouhal Number $St$</label>
              <span class="ctrl-val" id="u6-st-val">0.35</span>
            </div>
            <input id="u6-st" type="range" min="0.12" max="0.55" step="0.01" value="0.35" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u6-h">Normalized Heave $h_0/c$</label>
              <span class="ctrl-val" id="u6-h-val">1.00</span>
            </div>
            <input id="u6-h" type="range" min="0.75" max="3.00" step="0.05" value="1.00" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u6-th">Pitch Amplitude $\\theta_0$</label>
              <span class="ctrl-val" id="u6-th-val">15°</span>
            </div>
            <input id="u6-th" type="range" min="5" max="35" step="1" value="15" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u6-psi">Heave–Pitch Phase $\\psi$</label>
              <span class="ctrl-val" id="u6-psi-val">90°</span>
            </div>
            <input id="u6-psi" type="range" min="60" max="150" step="5" value="90" />
          </div>
          <div class="live-controls-foot">
            <span class="muted tiny">Notice the Alberti regime inversion across $St \\approx 0.25$ and leading phase optimum $\\psi \\approx 105^\\circ\\text{–}120^\\circ$.</span>
            <details class="lab-hint">
              <summary>Need a hint or reference preset?</summary>
              <div class="lab-hint-body">
                <span>Try large heave ($h_0/c \\approx 2.8$) below $St = 0.25$ with $\\psi = 105^\\circ$ to avoid stall.</span>
                <button type="button" class="btn tiny-btn" id="u6-preset-opt">Apply Alberti Peak (St=0.20, h0/c=2.8)</button>
              </div>
            </details>
          </div>
        </div>

        <div class="live-stage">
          <div class="canvas-box">
            <canvas id="u6-geom" width="820" height="175"></canvas>
          </div>
          <div class="canvas-box">
            <canvas id="u6-plot" width="820" height="240"></canvas>
          </div>
          <div class="telemetry-strip" id="u6-telemetry"></div>
        </div>
      </div>
    `;

    const stEl = container.querySelector('#u6-st');
    const hEl = container.querySelector('#u6-h');
    const thEl = container.querySelector('#u6-th');
    const psiEl = container.querySelector('#u6-psi');
    const specsEl = container.querySelector('#u6-specs');
    const telEl = container.querySelector('#u6-telemetry');
    const geomCanvas = container.querySelector('#u6-geom');
    const plotCanvas = container.querySelector('#u6-plot');

    let rafId = null;
    let isVisible = true;
    let destroyed = false;
    const t0 = performance.now();
    let solvedRecorded = false;
    let userInteracted = false;

    const syncEval = () => {
      const St = parseFloat(stEl.value);
      const h0c = parseFloat(hEl.value);
      const theta0 = parseFloat(thEl.value);
      const psi = parseFloat(psiEl.value);
      const res = evalFlappingCFD(St, h0c, theta0, psi);
      const cam = synthesize2RCam(theta0, psi);
      const gg = glyphGenevaState((performance.now() * 0.002) % (2 * Math.PI));

      container.querySelector('#u6-st-val').textContent = St.toFixed(2);
      container.querySelector('#u6-h-val').textContent = h0c.toFixed(2);
      container.querySelector('#u6-th-val').textContent = `${theta0.toFixed(0)}°`;
      container.querySelector('#u6-psi-val').textContent = `${psi.toFixed(0)}°`;

      const passEta = res.eta >= 0.80;
      const passCt = res.CT >= 0.30;
      const passAoA = res.alphaMax < 25;
      const allPass = passEta && passCt && passAoA;

      specsEl.innerHTML = renderSpecChips([
        { label: 'Efficiency ηp ≥ 80%', value: `${(res.eta * 100).toFixed(1)}%`, pass: passEta },
        { label: 'Thrust CT ≥ 0.30', value: res.CT.toFixed(3), pass: passCt },
        { label: 'No Stall |αi| < 25°', value: `${res.alphaMax.toFixed(1)}°`, pass: passAoA }
      ]);

      telEl.innerHTML = `
        <span class="telemetry-item">Wake: <strong>${res.regime}</strong></span>
        <span class="telemetry-item">2R Cam offset: <strong>δ = ${cam.diskDeltaDeg.toFixed(0)}°</strong></span>
        <span class="telemetry-item">Geneva mode preview: <strong>${gg.phaseLabel.split(':')[0]}</strong></span>
      `;

      if (userInteracted && allPass && !solvedRecorded) {
        solvedRecorded = true;
        recordCaseSolved('u6', `η=${(res.eta * 100).toFixed(1)}%, CT=${res.CT.toFixed(3)}, αmax=${res.alphaMax.toFixed(1)}°`);
      }
      return { St, h0c, theta0, psi, res };
    };

    const drawCurve = () => {
      const m = syncEval();
      const pal = getCanvasPalette();
      const pW = 820, pH = 240;
      const pCtx = setupHiDPICanvas(plotCanvas, pW, pH);

      const curveSmall = [], curveLarge = [], curveCur = [];
      for (let st = 0.10; st <= 0.56; st += 0.015) {
        curveSmall.push({ x: st, y: evalFlappingCFD(st, 0.75, m.theta0, m.psi).eta * 100 });
        curveLarge.push({ x: st, y: evalFlappingCFD(st, 3.00, m.theta0, m.psi).eta * 100 });
        curveCur.push({ x: st, y: evalFlappingCFD(st, m.h0c, m.theta0, m.psi).eta * 100 });
      }
      drawLineChart(pCtx, { x: 0, y: 0, w: pW, h: pH }, [
        { label: 'h0/c = 0.75', data: curveSmall, color: pal.muted, dash: [4, 3], width: 1.8 },
        { label: 'h0/c = 3.00', data: curveLarge, color: pal.c1, dash: [6, 3], width: 1.8 },
        { label: `Yours (h0/c = ${m.h0c.toFixed(2)})`, data: curveCur, color: pal.accent, width: 2.6 }
      ], { title: 'Propulsive Efficiency ηp (%) vs. St (Inversion Past St ≈ 0.25)', xMin: 0.10, xMax: 0.56, xTicks: 6, yMin: 0, yMax: 95, xLabel: 'Strouhal Number St', yDecimals: 0 });

      const padL = 52, padR = 18, padT = 46, padB = 38;
      const xDot = padL + ((m.St - 0.10) / (0.56 - 0.10)) * (pW - padL - padR);
      const yDot = padT + (pH - padT - padB) - ((m.res.eta * 100) / 95) * (pH - padT - padB);
      pCtx.beginPath(); pCtx.arc(xDot, yDot, 6, 0, Math.PI * 2); pCtx.fillStyle = pal.c2; pCtx.fill();
      pCtx.strokeStyle = pal.bg; pCtx.lineWidth = 1.5; pCtx.stroke();
    };

    const drawFoil = now => {
      const m = syncEval();
      const t = (now - t0) / 1000;
      const gW = 820, gH = 175;
      const ctx = setupHiDPICanvas(geomCanvas, gW, gH);
      const pal = getCanvasPalette();

      ctx.fillStyle = pal.water; ctx.fillRect(0, 0, gW, gH);
      ctx.strokeStyle = pal.border; ctx.strokeRect(0, 0, gW, gH);

      const omega = 2 * Math.PI * 1.1;
      const wt = omega * t;
      const heavePx = Math.min(48, m.h0c * 16) * Math.sin(wt);
      const pitchRad = ((m.theta0 * Math.PI) / 180) * Math.sin(wt + (m.psi * Math.PI) / 180);
      const cx = gW * 0.45, cy = gH * 0.52 + heavePx;

      ctx.strokeStyle = pal.grid; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(cx, 28); ctx.lineTo(cx, gH - 20); ctx.stroke();
      ctx.setLineDash([]);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-pitchRad);
      ctx.beginPath();
      ctx.moveTo(-36, 0); ctx.quadraticCurveTo(10, -17, 68, 0); ctx.quadraticCurveTo(10, 17, -36, 0); ctx.closePath();
      ctx.fillStyle = m.res.alphaMax >= 25 ? pal.badSoft : pal.okSoft; ctx.fill();
      ctx.strokeStyle = m.res.alphaMax >= 25 ? pal.bad : pal.ok; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.restore();

      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText(`Live Foil Heave + Pitch · h0/c = ${m.h0c.toFixed(2)} · ψ = ${m.psi}° · |αi,max| = ${m.res.alphaMax.toFixed(1)}°`, 18, 24);
      ctx.fillStyle = m.res.alphaMax >= 25 ? pal.bad : pal.ok;
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText(m.res.alphaMax >= 25 ? 'Dynamic Stall Risk (|αi| ≥ 25°)' : 'Attached Flow (|αi| < 25°)', 18, gH - 12);
    };

    const drawFrame = now => {
      if (destroyed || !isVisible) {
        rafId = null;
        return;
      }
      drawFoil(now);
      rafId = requestAnimationFrame(drawFrame);
    };

    container.querySelector('#u6-preset-opt')?.addEventListener('click', () => {
      userInteracted = true;
      stEl.value = '0.20'; hEl.value = '2.80'; thEl.value = '17'; psiEl.value = '105';
      drawCurve();
      drawFoil(performance.now());
    });

    [stEl, hEl, thEl, psiEl].forEach(el => {
      el.addEventListener('input', () => {
        userInteracted = true;
        drawCurve();
        drawFoil(performance.now());
      });
    });

    let io = null;
    if (typeof IntersectionObserver === 'function') {
      io = new IntersectionObserver(entries => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !rafId && !destroyed) rafId = requestAnimationFrame(drawFrame);
      }, { threshold: 0.01 });
      io.observe(geomCanvas);
    }

    window.addEventListener('bioswim-theme-change', drawCurve);
    drawCurve();
    drawFoil(performance.now());
    rafId = requestAnimationFrame(drawFrame);
    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener('bioswim-theme-change', drawCurve);
    };
  }
};
