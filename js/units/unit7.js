// Unit 7: Closed-Loop Control & State Estimation (MATLAB Simulators & Gioiello 2026)
import { renderInlineCite } from '../data/citations.js';
import {
  renderFormulaBlock,
  renderTryIt,
  renderSpecChips
} from '../ui/components.js';
import {
  FISH_PARAMS,
  stepPlantRK4,
  stepRefGov,
  stepNMPC,
  HarmonicObserver
} from '../physics/carangiformSim.js';
import {
  setupHiDPICanvas,
  getCanvasPalette,
  drawLineChart
} from '../physics/fishMath.js';
import { recordCaseSolved } from '../data/progress.js';

export const unit7 = {
  id: 'u7',
  num: '07',
  phase: 'Phase 3 · High-Efficiency Propulsion & Control',
  phaseTitle: 'Phase 3 · High-Efficiency Propulsion & Control',
  title: 'Closed-Loop Control & State Estimation',
  short: 'Averaged nonlinear surge model, Reference Governor bisection (RefGov.m), Nonlinear MPC + Startup PI, and Harmonic EKF (heun.m).',
  why: 'Commanding an abrupt tail-frequency step spikes Strouhal number up to 0.84 or drops it to 0.05—stalling vortices and wasting battery. UNIVPM’s Reference Governor and NMPC+EKF keep St locked inside [0.15, 0.30].',
  citations: [
    'GIOIELLO_2026_NMPC',
    'SIM_MPC_MATLAB',
    'SIM_RG_MATLAB',
    'COSTA_2020_BIOMIMETICS',
    'FOSSEN_2011'
  ],
  keelPrimary: ['fishctl', 'optim', 'optimal', 'kalman', 'numerics'],

  parts: [
    {
      id: 'p1',
      title: 'Why Abrupt Frequency Steps Break Efficient Swimming',
      summary: 'Instant jumps in tail frequency violate the safe Strouhal band [0.15, 0.30]; avg_nl_model.m reduces the 12-state fish plant into an averaged surge predictor.',
      figureId: 'u7-p1-arch',
      bodyHtml: `
        <h3>Physical Intuition: Inertial Lag Between Tail Beat and Boat Speed</h3>
        <p>
          A robotic mackerel’s electric motor changes shaft RPM in tens of milliseconds, whereas accelerating 6.76 kg of fish body + longitudinal added mass ($M_u$) forward through water takes several full seconds!
          If the fish is gliding slowly at $u = 0.25\\text{ m/s}$ and a naive cruise controller instantly commands $f = 2.5\\text{ Hz}$ ($Y_0 = 0.057\\text{ m}$), instantaneous Strouhal number rockets to $St = (2 Y_0 f)/u = (0.114 \\times 2.5)/0.25 = 1.14$—nearly <strong>4× higher</strong> than the efficient $0.15 \\le St \\le 0.30$ cruising envelope ${renderInlineCite('SIM_RG_MATLAB', 'main.m / NoRG.m', 'Benchmarked 30 step scenarios showing naive steps spike St to 0.84 or plunge to 0.05.')}!
        </p>
        <p>
          To design fast real-time speed controllers without evaluating full 3-link Lighthill backward recursions every millisecond, Gioiello et al. ${renderInlineCite('GIOIELLO_2026_NMPC', 'Sec. II', 'Derived the cycle-averaged nonlinear surge prediction model matching Costa’s 3R mackerel.')}${renderInlineCite('SIM_MPC_MATLAB', 'avg_nl_model.m', 'Reduced Fossen + 3R hydrodynamics to scalar averaged surge dynamics u̇ = (0.58f² + Xuu·u|u|)/Mu.')} averaged out the $2f$ tail ripples into a smooth scalar surge ODE:
        </p>

        ${renderFormulaBlock({
          title: 'Cycle-Averaged Nonlinear Surge Prediction Model (avg_nl_model.m)',
          latex: '\\dot{\\bar{u}} = \\frac{0.58\\, f^2 + X_{u|u|}\\,\\bar{u}|\\bar{u}|}{M_u}, \\qquad St = \\frac{2 Y_0 f}{\\bar{u}} \\in [0.15,\\, 0.30]',
          steps: [
            '1. Replacing oscillatory $2f$ blade forces with mean thrust $0.58 f^2$ lets a receding-horizon controller run at $T_s = 0.1\\text{ s}$ (10 Hz) on an embedded flight computer.',
            '2. Notice the startup singularity when $\\bar{u} \\approx 0$: dividing by zero blows up $St \\to \\infty$, motivating the rest-launch handoff in Part 3.'
          ],
          symbols: [
            { sym: '$M_u$', meaning: 'Effective surge mass (rigid + added mass in 3R mackerel)', unit: 'kg', typical: '6.7617 kg' },
            { sym: '$X_{u|u|}$', meaning: 'Quadratic longitudinal hull drag coefficient', unit: 'kg/m', typical: '−1.9635 kg/m' },
            { sym: '$Y_0$', meaning: 'Half tail-tip lateral excursion amplitude', unit: 'm', typical: '0.057 m (sweep A = 0.114 m)' },
            { sym: '$St$', meaning: 'Optimal Strouhal efficiency corridor', unit: '–', typical: '0.15 ≤ St ≤ 0.30 (steady 0.236)' }
          ],
          keelId: 'fishctl',
          keelWhy: 'Explore Keel’s dedicated lesson on averaged robotic fish speed & tail-bias models.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u6',
          partId: 'p3',
          relation: 'Mechanical Origin of This Plant',
          note: 'See the physical 6.147 kg 3R Mackerel hardware that New_Model.m simulates.',
          summary: 'Three coaxial cams and Double Cardan joints mimic Lighthill’s wave at invariant steady St ≈ 0.236.',
          formula: 'M_u = 6.7617\\text{ kg}, \\; Y_0 = 0.057\\text{ m}'
        },
        {
          unitId: 'u1',
          partId: 'p3',
          relation: 'Hydrodynamic Intuition',
          note: 'Review why St ∈ [0.15, 0.30] preserves reverse von Kármán thrust wakes.',
          summary: 'Outside optimal St windows, shedding turns into bluff churning or zero thrust.',
          formula: 'St = \\frac{fA}{U} = \\frac{2Y_0 f}{U}'
        }
      ],
      sources: [
        { id: 'COSTA_2020_BIOMIMETICS', section: 'Table 2', claim: 'Exact inertia, added mass, and 3-link geometry of the 800 mm 3R mackerel.' },
        { id: 'SIM_RG_MATLAB', section: 'New_Model.m / _README', claim: '30-scenario benchmark proving open steps hit St = 0.84 / 0.05.' },
        { id: 'GIOIELLO_2026_NMPC', section: 'Sec. II–III', claim: 'Cycle-averaged surge ODE avg_nl_model.m and Strouhal constraint corridor.' }
      ]
    },

    {
      id: 'p2',
      title: 'Reference Governor (RefGov.m): 20-Step Bisection Shaping',
      summary: 'A scalar Reference Governor sits cleanly ahead of an existing inner speed loop, using 20 bisection steps to clamp f(t) safely onto the St ∈ [0.15, 0.30] boundary.',
      figureId: 'u7-p2-rg',
      bodyHtml: `
        <h3>Control Intuition: Add-On Safety Filter Without Rewriting Inner Loops</h3>
        <p>
          Often you already have a tuned inner motor-speed controller running stably in the pool and do not want to rip it out. A <strong>scalar Reference Governor (RG)</strong> ${renderInlineCite('SIM_RG_MATLAB', 'RefGov.m / IsFeasible.m', 'Implemented 20-iteration bisection clamping frequency commands inside instantaneous St ∈ [0.15, 0.30].')} sits cleanly <em>upstream</em> of the existing loop: at every sample step, it inspects the pilot’s desired command $r_d$ and searches for the largest fraction $\\kappa \\in [0, 1]$ along the interpolated command $v = v_{old} + \\kappa(r_d - v_{old})$ that remains strictly feasible!
        </p>
        <p>
          Evaluating ` + '<code>IsFeasible(u, v)</code>' + ` requires only checking $0.15 \\le (2 Y_0 v)/U \\le 0.30$. Twenty bisection steps converge to $2^{-20} \\approx 10^{-6}$ precision in microseconds—causing tail frequency to ride the upper $St = 0.30$ ceiling smoothly as hull speed builds!
        </p>

        ${renderFormulaBlock({
          title: 'Reference Governor Interpolated Update Rule',
          latex: 'v(k) = v(k-1) + \\kappa^*\\bigl(r_d - v(k-1)\\bigr), \\qquad \\kappa^* = \\max\\bigl\\{\\kappa \\in [0,1] : 0.15 \\le \\tfrac{2 Y_0 v(k)}{U(k)} \\le 0.30\\bigr\\}',
          steps: [
            '1. When accelerating from slow cruise, $\\kappa^* \\lt 1$ holds $f(t)$ right below $(0.30\\, U)/(2 Y_0)$ until hull speed catches up.',
            '2. When decelerating sharply, $\\kappa^*$ prevents dropping $f$ instantaneously below $(0.15\\, U)/(2 Y_0)$, maintaining crisp rudder-wake stability.'
          ],
          symbols: [
            { sym: '$v(k)$', meaning: 'Governor-filtered tail frequency command sent to inner loop', unit: 'Hz', typical: '0.50–2.60 Hz' },
            { sym: '$r_d$', meaning: 'Pilot/outer-loop desired raw tail frequency step', unit: 'Hz', typical: '1.0–2.5 Hz' },
            { sym: '$\\kappa^* \\in [0,1]$', meaning: 'Largest safe step fraction found by 20-step bisection', unit: '–', typical: '0 → hold, 1 → step accepted' },
            { sym: '$Y_0, U(k)$', meaning: 'Half tail sweep ($A/2$) and instantaneous surge speed', unit: 'm, m/s', typical: 'Y₀ = 0.057 m, U = 0.25–1.2 m/s' }
          ],
          keelId: 'optim',
          keelWhy: 'Keel’s Optimization chapter includes a dedicated Strouhal Reference Governor exercise!'
        })}

        ${renderTryIt({
          question: 'Suppose the 3R mackerel ($Y_0 = 0.057\\text{ m}$) is swimming at $U = 0.38\\text{ m/s}$, and the operator commands $r_d = 2.50\\text{ Hz}$. What is the MAXIMUM tail frequency $v(k)$ permitted by the Reference Governor without exceeding $St = 0.30$?',
          hint: 'Solve $f_{max} = (0.30 \\cdot U) / (2 Y_0)$.',
          solution: '$2 Y_0 = 0.114\\text{ m}$. Hence $f_{max} = (0.30 \\times 0.38) / 0.114 = 0.114 / 0.114 = 1.00\\text{ Hz}$. Commanding $2.50\\text{ Hz}$ immediately would jump $St$ to $0.75$!',
          answer: '$f_{max} = 1.00\\text{ Hz}$ (gradually ramping upward as $U$ accelerates).'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u7',
          partId: 'p3',
          relation: 'Predictive Upgrade',
          note: 'Compare reactive single-step RefGov with horizon-looking Nonlinear MPC.',
          summary: 'NMPC predicts 10 steps (1.0 s) ahead on avg_nl_model.m instead of reacting purely to instantaneous speed U.',
          formula: '\\min_{f_0,f_1} \\sum_{k=1}^{10} Q(\\bar{u}_k - u_{ref})^2'
        }
      ],
      sources: [
        { id: 'SIM_RG_MATLAB', section: 'RefGov.m / IsFeasible.m', claim: '20-step bisection Reference Governor enforcing 0.15 ≤ St ≤ 0.30 across 30 scenarios.' }
      ]
    },

    {
      id: 'p3',
      title: 'Nonlinear MPC (Np=10, Nc=2) + Startup PI Handoff',
      summary: 'Receding-horizon NMPC paired with a rest-launch Startup PI (U < 0.12 m/s) achieves 98.9% nominal / 96.8% perturbed Strouhal compliance.',
      figureId: 'u7-p3-nmpc',
      bodyHtml: `
        <h3>Predictive Control: Looking Ahead Over a 1-Second Horizon</h3>
        <p>
          While a Reference Governor reacts strictly to current velocity $U(k)$, Gioiello et al. ${renderInlineCite('GIOIELLO_2026_NMPC', 'Sec. III–IV', 'Formulated NMPC (Np=10, Nc=2, Q=20) with Startup PI handoff reaching 98.9% nominal and 96.8% perturbed St compliance.')}${renderInlineCite('SIM_MPC_MATLAB', 'main_nlmpc_AVG.m', 'Implemented receding-horizon optimization using nlconstraints.m and avg_nl_model.m.')} use <strong>Nonlinear Model Predictive Control (NMPC)</strong> to look $N_p = 10$ samples (1.0 s) into the future using ` + '<code>avg_nl_model.m</code>' + `.
        </p>
        <ul>
          <li><strong>Control blocking ($N_c = 2$):</strong> Only two future frequency moves ($f_0, f_1$) are decision variables across the 10-step horizon, keeping solve time fast enough for embedded deployment.</li>
          <li><strong>Startup PI Singularity Handoff:</strong> Below $U = 0.12\\text{ m/s}$ (launching from rest), $St = 2Y_0 f / U \\to \\infty$, so <em>no</em> positive frequency satisfies $St \\le 0.30$. A lightweight <strong>Startup PI controller</strong> smoothly launches the fish above 0.12 m/s before handing authority cleanly to NMPC!</li>
        </ul>

        ${renderFormulaBlock({
          title: 'NMPC Optimal Control Problem',
          latex: '\\min_{f_0, f_1} \\sum_{k=1}^{N_p} Q\\bigl(\\bar{u}_k - u_{ref}\\bigr)^2 \\quad \\text{s.t.} \\quad 0.15 \\le \\frac{2 Y_0 f_k}{\\bar{u}_k} \\le 0.30',
          steps: [
            '1. With $Q = 20$ and $T_s = 0.1\\text{ s}$, NMPC aggressively closes speed error while refusing any frequency move whose predicted trajectory exits $[0.15, 0.30]$.',
            '2. Across disturbed/perturbed pool runs, compliance stays at <strong>98.9% (nominal)</strong> and <strong>96.8% (perturbed)</strong>.'
          ],
          symbols: [
            { sym: '$f_0, f_1$', meaning: 'Optimized future tail beat frequency moves ($N_c = 2$ control blocks)', unit: 'Hz', typical: '0.5–3.0 Hz' },
            { sym: '$N_p, Q$', meaning: 'Prediction horizon steps and speed tracking weight', unit: 'steps, –', typical: 'Np = 10 (1.0 s), Q = 20' },
            { sym: '$\\bar{u}_k, u_{ref}$', meaning: 'Predicted averaged surge speed and target cruise speed', unit: 'm/s', typical: '0.30–1.20 m/s' },
            { sym: '$Y_0$', meaning: '3R Mackerel half tail-tip excursion', unit: 'm', typical: '0.057 m' }
          ],
          keelId: 'optimal',
          keelWhy: 'Practice receding-horizon MPC weights, horizons, and inequality constraints in Keel.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u7',
          partId: 'p4',
          relation: 'Required State Observer',
          note: 'See how the Harmonic EKF removes 2f tail oscillations before feeding ū to NMPC.',
          summary: 'Without filtering the 2f velocity ripple, NMPC chatters at every tail half-stroke; Harmonic EKF extracts smooth ū.',
          formula: 'u(t) = \\bar{u}(t) + u_c\\cos(4\\pi f t) + u_s\\sin(4\\pi f t)'
        }
      ],
      sources: [
        { id: 'GIOIELLO_2026_NMPC', section: 'Sec. III–V', claim: 'NMPC (Np=10, Nc=2, Q=20) + Startup PI achieving 98.9%/96.8% compliance.' },
        { id: 'SIM_MPC_MATLAB', section: 'main_nlmpc_AVG.m', claim: 'MATLAB/Simulink NMPC plant-observer implementation.' }
      ]
    },

    {
      id: 'p4',
      title: 'Harmonic Extended Kalman Filter (heun.m)',
      summary: 'Integrating a 12-state Harmonic EKF with 2nd-order Heun steps (heun.m) isolates clean cycle-averaged speed ū(t) from 2f tail oscillations and sensor noise.',
      figureId: 'u7-p4-hekf',
      bodyHtml: `
        <h3>Physical Intuition: Why Raw DVL/IMU Speed Confuses Cruise Controllers</h3>
        <p>
          Even in steady swimming, every left-right sweep of the caudal fin injects a cyclic $2f$ speed ripple on top of forward progress $u(t) = \\bar{u}(t) + \\Delta u_{2f}\\cos(4\\pi f t + \\phi)$. If you feed raw instantaneous speed directly into NMPC, the optimizer thinks the fish is constantly speeding up and slowing down twice per second, causing actuator chatter!
        </p>
        <p>
          To solve this cleanly, ` + '<code>heun.m</code>' + ` ${renderInlineCite('SIM_MPC_MATLAB', 'heun.m', 'Implemented 2nd-order Heun predictor–corrector integration for the 12-state Harmonic EKF.')}${renderInlineCite('GIOIELLO_2026_NMPC', 'Sec. III-B', 'Separated mean surge ū from 2f harmonic states for ripple-free NMPC feedback.')} runs a <strong>Harmonic Extended Kalman Filter</strong> modeled as mean surge $\\bar{u}$ plus an oscillating $2f$ resonator integrated via 2nd-order <strong>Heun predictor–corrector</strong> steps—recovering rock-steady $\\bar{u}(t)$ in real time!
        </p>

        ${renderFormulaBlock({
          title: 'Harmonic State Decomposition & Heun Update',
          latex: 'u_{meas}(t) = \\bar{u}(t) + u_c(t) + \\nu_k, \\qquad \\begin{bmatrix} \\dot{u}_c \\\\ \\dot{u}_s \\end{bmatrix} = \\begin{bmatrix} 0 & -4\\pi f \\\\ 4\\pi f & 0 \\end{bmatrix} \\begin{bmatrix} u_c \\\\ u_s \\end{bmatrix}',
          steps: [
            '1. An undamped oscillator at frequency $\\omega_2 = 4\\pi f$ (exact $2f$ harmonic!) locks onto the periodic tail-beat ripple.',
            '2. Subtracting $u_c$ leaves the smooth cycle-averaged $\\bar{u}(t)$ shown by the green curve above.'
          ],
          symbols: [
            { sym: '$u_{meas}(t)$', meaning: 'Noisy instantaneous surge velocity from DVL/IMU', unit: 'm/s', typical: '0.2–1.3 m/s' },
            { sym: '$\\bar{u}(t)$', meaning: 'Clean cycle-averaged surge speed fed to NMPC', unit: 'm/s', typical: 'Smooth mean trend' },
            { sym: '$u_c, u_s$', meaning: 'In-phase & quadrature states of $2f$ thrust ripple oscillator', unit: 'm/s', typical: 'Amplitude ±0.04–0.09 m/s' },
            { sym: '$4\\pi f$', meaning: 'Double tail-beat angular frequency (2nd harmonic)', unit: 'rad/s', typical: '25.1 rad/s at f = 2 Hz' }
          ],
          keelId: 'kalman',
          keelWhy: 'Review Extended Kalman Filter predict–update steps & numerical Heun integration in Keel.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u4',
          partId: 'p2',
          relation: 'Harmonic Origin',
          note: 'Review why forward thrust always pulses at double frequency 2f while lateral sway pulses at f.',
          summary: 'Both left and right tail strokes push water backward, doubling thrust frequency relative to lateral sweep.',
          formula: 'F_T(t) \\sim \\cos(4\\pi f t), \\quad F_L(t) \\sim \\sin(2\\pi f t)'
        }
      ],
      sources: [
        { id: 'SIM_MPC_MATLAB', section: 'heun.m', claim: 'Heun predictor–corrector Harmonic EKF isolating mean surge speed.' },
        { id: 'GIOIELLO_2026_NMPC', section: 'Sec. III-B', claim: '12-state observer validation alongside NMPC.' }
      ]
    }
  ],

  quiz: [
    {
      q: 'What problem does the Reference Governor (RefGov.m) solve when a robotic fish receives an abrupt step increase in desired frequency?',
      options: [
        'It turns off the tail motor permanently',
        'It clamps and ramps the frequency command via bisection so instantaneous St stays inside [0.15, 0.30] as speed U rises',
        'It halves the hull drag coefficient',
        'It increases Strouhal number to 0.84 for maximum thrust'
      ],
      correct: 1,
      why: 'Without RG, an instant jump in $f$ while $U$ is still small pushes $St$ well past 0.80; RefGov scales $f$ upward smoothly as $U$ accelerates so $St$ tracks the 0.30 boundary.'
    },
    {
      q: 'Why does Gioiello et al. (2026) use a Startup PI controller below $U = 0.12\\text{ m/s}$ before switching to Nonlinear MPC?',
      options: [
        'Near $U = 0$, $St = 2Y_0 f / U \\to \\infty$, making the $St \\le 0.30$ constraint infeasible for any positive propulsion frequency',
        'NMPC only works at negative speeds',
        'PI controllers use less RAM only after 10 seconds',
        'Water density changes below 0.12 m/s'
      ],
      correct: 0,
      why: 'Dividing by $U \\approx 0$ causes an algebraic singularity in $St$; Startup PI safely accelerates the fish past $0.12\\text{ m/s}$ where NMPC feasibility holds.'
    },
    {
      q: 'Why does the Harmonic EKF track both $\\bar{u}$ and $2f$ cosine/sine harmonics ($4\\pi f t$)?',
      options: [
        'Because thrust oscillates at $2f$, creating a periodic $2f$ ripple in surge velocity that would chatter NMPC if treated as mean speed',
        'Because fish have two heads',
        'Because Heun integration requires three states by definition',
        'To intentionally double yaw recoil'
      ],
      correct: 0,
      why: 'Decomposing out the physical $2f$ surge ripple lets NMPC act cleanly on the smooth cycle-averaged speed $\\bar{u}$ without chasing every half-stroke.'
    },
    {
      q: 'What integration method does <code>New_Model.m</code> use for the 12-state continuous fish plant vs. <code>heun.m</code> for the observer?',
      options: [
        'Euler for plant, Newton-Raphson for observer',
        '4th-order Runge–Kutta (RK4) for the continuous plant; 2nd-order Heun predictor–corrector for the EKF',
        'Monte Carlo sampling for both',
        'Analytical closed-form Bessel integrals'
      ],
      correct: 1,
      why: 'Ported faithfully into <code>carangiformSim.js</code>: <code>New_Model.m</code> uses RK4 ($\\Delta t = 0.0025\\text{ s}$) for stiff coupled hydrodynamics, while <code>heun.m</code> integrates the EKF cleanly at low cost.'
    }
  ],

  cheatSheet: [
    'Averaged surge prediction: $\\dot{\\bar{u}} = (0.58 f^2 + X_{u|u|}\\bar{u}|\\bar{u}|)/M_u$ with $M_u=6.7617\\text{ kg}$, $X_{u|u|}=-1.9635\\text{ kg/m}$.',
    'Safe Strouhal corridor: $0.15 \\le St = (2 Y_0 f)/U \\le 0.30$ ($Y_0 = 0.057\\text{ m}$).',
    'RefGov: 20-step bisection ramping $f$ inside $[0.15, 0.30]$ without retuning inner loop.',
    'NMPC + Startup PI ($U \\lt 0.12\\text{ m/s}$) + Harmonic EKF (<code>heun.m</code>): ~98.9% nominal St compliance.'
  ],

  mountLiveCase(container) {
    container.innerHTML = `
      <div class="live-case-header">
        <div class="card-k">Applied Live Case · Unit 7 (Exact MATLAB Simulator Port)</div>
        <h2 style="margin:0;">Pilot the 3R Mackerel Through a Speed-Step Mission Inside $St \\in [0.15, 0.30]$</h2>
        <p class="muted small" style="margin:4px 0 0;">
          Run the exact browser port of UNIVPM’s <code>New_Model.m</code> + <code>RefGov.m</code> + <code>avg_nl_model.m</code> + <code>heun.m</code>! Compare <strong>Open Step (No Governor)</strong> against <strong>Reference Governor</strong> and <strong>NMPC + Startup PI + Harmonic EKF</strong> to hit target speed $u_{ref} = 1.05\\text{ m/s}$ with $\\ge 92\\%$ cruise-phase time inside $St \\in [0.15, 0.30]$!
        </p>
        <div id="u7-specs"></div>
      </div>

      <div class="lab-flow">
        <div class="live-controls">
          <div class="ctrl-row">
            <div class="ctrl-head"><label for="u7-ctrl">Controller Mode</label></div>
            <select id="u7-ctrl" class="ctrl-select">
              <option value="open" selected>Unconstrained Step (No Governor — Watch St Spike!)</option>
              <option value="rg">Reference Governor (RefGov.m 20-step Bisection)</option>
              <option value="nmpc">NMPC + Startup PI + Harmonic EKF</option>
            </select>
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head"><label for="u7-uref">Target Speed $u_{ref}$ (after t=2s step)</label><span class="ctrl-val" id="u7-uref-val">1.05 m/s</span></div>
            <input id="u7-uref" type="range" min="0.50" max="1.45" step="0.05" value="1.05" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head"><label for="u7-drag">Hull Fouling / Drag Multiplier</label><span class="ctrl-val" id="u7-drag-val">1.00×</span></div>
            <input id="u7-drag" type="range" min="0.80" max="1.35" step="0.05" value="1.00" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head"><label for="u7-bias">Tail Steering Bias $\\beta_{steer}$</label><span class="ctrl-val" id="u7-bias-val">0°</span></div>
            <input id="u7-bias" type="range" min="-15" max="15" step="1" value="0" />
          </div>
          <div class="live-controls-foot">
            <span class="muted tiny">Observe the Unconstrained Step spike $St$ past 0.35 first, then switch to <code>RefGov</code> or <code>NMPC + Harmonic EKF</code>.</span>
            <button type="button" class="btn primary tiny-btn" id="u7-rerun">Restart 14s Step Mission</button>
          </div>
        </div>

        <div class="live-stage">
          <div class="canvas-box"><canvas id="u7-tank" width="820" height="155"></canvas></div>
          <div class="canvas-box"><canvas id="u7-plot-u" width="820" height="220"></canvas></div>
          <div class="canvas-box"><canvas id="u7-plot-st" width="820" height="220"></canvas></div>
          <div class="telemetry-strip" id="u7-telemetry"></div>
        </div>
      </div>
    `;

    const ctrlEl = container.querySelector('#u7-ctrl');
    const urefEl = container.querySelector('#u7-uref');
    const dragEl = container.querySelector('#u7-drag');
    const biasEl = container.querySelector('#u7-bias');
    const specsEl = container.querySelector('#u7-specs');
    const telEl = container.querySelector('#u7-telemetry');
    const tankCanvas = container.querySelector('#u7-tank');
    const plotUCanvas = container.querySelector('#u7-plot-u');
    const plotStCanvas = container.querySelector('#u7-plot-st');

    let solvedRecorded = false;
    let userInteracted = false;
    let isVisible = true;
    let destroyed = false;
    let trail = [], animPhase = 0, rafId = null, simResult = null;

    const runMission = () => {
      const mode = ctrlEl.value, uRefStep = parseFloat(urefEl.value), dragMult = parseFloat(dragEl.value), biasDeg = parseFloat(biasEl.value);
      const steerRad = (biasDeg * Math.PI) / 180;
      container.querySelector('#u7-uref-val').textContent = `${uRefStep.toFixed(2)} m/s`;
      container.querySelector('#u7-drag-val').textContent = `${dragMult.toFixed(2)}×`;
      container.querySelector('#u7-bias-val').textContent = `${biasDeg}°`;

      let state = { x: 0, y: 0, psi: 0, u: 0.27, v: 0, r: 0 };
      const observer = new HarmonicObserver();
      observer.reset(state);

      const dtPlant = 0.01, Ttotal = 14.0, steps = Math.round(Ttotal / dtPlant);
      let fCmd = 0.50, startupI = 0;
      const uSeries = [], uEstSeries = [], uRefSeries = [], stSeries = [], fSeries = [];
      trail = [];
      let cruiseCount = 0, inBandCount = 0, maxSt = 0;

      for (let k = 0; k <= steps; k++) {
        const t = k * dtPlant;
        const uTarget = t < 2.0 ? 0.30 : uRefStep;
        const est = observer.update(state.u, state.v, state.r, fCmd, dtPlant);

        if (k % 10 === 0) {
          if (mode === 'open') fCmd = Math.min(3.0, Math.max(0.2, uTarget / 0.54));
          else if (mode === 'rg') fCmd = stepRefGov(state, fCmd, uTarget / 0.54);
          else {
            const out = stepNMPC(est.uMean, est.vMean, uTarget, startupI);
            fCmd = out.f; startupI = out.integral;
          }
        }
        state = stepPlantRK4(state, t, 0.005, fCmd, steerRad, dragMult);
        state = stepPlantRK4(state, t + 0.005, 0.005, fCmd, steerRad, dragMult);

        const U = Math.hypot(state.u, state.v);
        const St = (2 * FISH_PARAMS.Y0 * fCmd) / Math.max(U, 0.04);

        if (k % 4 === 0) {
          uSeries.push({ x: t, y: state.u });
          uEstSeries.push({ x: t, y: est.uMean });
          uRefSeries.push({ x: t, y: uTarget });
          stSeries.push({ x: t, y: Math.min(1.0, St) });
          fSeries.push({ x: t, y: fCmd });
          trail.push({ x: state.x, y: state.y, psi: state.psi });
        }
        if (t >= 2.0) {
          cruiseCount += 1;
          if (St >= 0.15 && St <= 0.30) inBandCount += 1;
          if (St > maxSt) maxSt = St;
        }
      }

      const finalU = observer.uMean;
      const bandPct = (inBandCount / Math.max(1, cruiseCount)) * 100;
      const errPct = (Math.abs(finalU - uRefStep) / uRefStep) * 100;

      const passBand = bandPct >= 92.0, passTrack = errPct <= 7.0, passMaxSt = maxSt <= 0.35;
      const allPass = passBand && passTrack && passMaxSt;

      specsEl.innerHTML = renderSpecChips([
        { label: 'St ∈ [0.15,0.30] ≥ 92%', value: `${bandPct.toFixed(1)}%`, pass: passBand },
        { label: 'Tracking Error ≤ 7%', value: `${errPct.toFixed(1)}%`, pass: passTrack },
        { label: 'No Spike (Max St ≤ 0.35)', value: maxSt.toFixed(2), pass: passMaxSt }
      ]);

      telEl.innerHTML = `
        <span class="telemetry-item">Final ū = <strong>${finalU.toFixed(2)} m/s</strong> (Target ${uRefStep.toFixed(2)})</span>
        <span class="telemetry-item">Final freq <strong>f = ${fCmd.toFixed(2)} Hz</strong></span>
        <span class="telemetry-item">Peak St = <strong>${maxSt.toFixed(2)}</strong></span>
      `;

      if (userInteracted && allPass && !solvedRecorded) {
        solvedRecorded = true;
        recordCaseSolved('u7', `${mode.toUpperCase()}: St band ${bandPct.toFixed(1)}%, err ${errPct.toFixed(1)}%`);
      }

      simResult = { uSeries, uEstSeries, uRefSeries, stSeries, fSeries, trail, uRefStep };
      drawPlots();
    };

    const drawPlots = () => {
      if (!simResult) return;
      const W = 820, H = 220;
      const pal = getCanvasPalette();

      const ctxU = setupHiDPICanvas(plotUCanvas, W, H);
      drawLineChart(ctxU, { x: 0, y: 0, w: W, h: H }, [
        { label: 'Target u_ref(t)', data: simResult.uRefSeries, color: pal.muted, dash: [5, 4], width: 1.5 },
        { label: 'Raw u(t) (with 2f ripple)', data: simResult.uSeries, color: pal.c1, width: 1.3 },
        { label: 'Mean ū (Harmonic EKF)', data: simResult.uEstSeries, color: pal.accent, width: 2.5 }
      ], { title: 'Surge Speed Tracking (m/s)', xMin: 0, xMax: 14, xTicks: 7, yMin: 0, yMax: 1.7, xLabel: 'Time (s)', yDecimals: 1 });

      const ctxSt = setupHiDPICanvas(plotStCanvas, W, H);
      drawLineChart(ctxSt, { x: 0, y: 0, w: W, h: H }, [
        { label: 'Strouhal St(t)', data: simResult.stSeries, color: pal.c2, width: 2.5 },
        { label: 'Commanded f(t) / 5', data: simResult.fSeries.map(p => ({ x: p.x, y: p.y / 5 })), color: pal.c1, width: 1.6, dash: [4, 3] }
      ], { title: 'Strouhal Safety Corridor [0.15, 0.30] (Green Band)', xMin: 0, xMax: 14, xTicks: 7, yMin: 0, yMax: 0.90, band: { min: 0.15, max: 0.30, color: pal.okSoft }, xLabel: 'Time (s)', yDecimals: 2 });
    };

    const drawTankFrame = () => {
      if (simResult && simResult.trail.length > 0) {
        animPhase = (animPhase + 1) % simResult.trail.length;
        const W = 820, H = 155;
        const ctx = setupHiDPICanvas(tankCanvas, W, H);
        const pal = getCanvasPalette();
        ctx.fillStyle = pal.water; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = pal.border; ctx.strokeRect(0, 0, W, H);

        let minX = 0, maxX = 8, minY = -2, maxY = 2;
        simResult.trail.forEach(p => { if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x; if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y; });
        const spanX = Math.max(4, maxX - minX + 1.5), spanY = Math.max(2.5, maxY - minY + 1.2);
        const scale = Math.min((W - 80) / spanX, (H - 40) / spanY);
        const mapX = x => 40 + (x - minX + 0.5) * scale;
        const mapY = y => H / 2 - (y - 0.5 * (minY + maxY)) * scale;

        ctx.beginPath();
        simResult.trail.forEach((p, idx) => { const px = mapX(p.x), py = mapY(p.y); if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
        ctx.strokeStyle = pal.accent; ctx.lineWidth = 2.2; ctx.stroke();

        const cur = simResult.trail[animPhase];
        ctx.save(); ctx.translate(mapX(cur.x), mapY(cur.y)); ctx.rotate(-cur.psi);
        ctx.beginPath(); ctx.ellipse(0, 0, 15, 5.5, 0, 0, Math.PI * 2); ctx.fillStyle = pal.c2; ctx.fill();
        ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(-24, -6.5); ctx.lineTo(-24, 6.5); ctx.closePath(); ctx.fillStyle = pal.c1; ctx.fill();
        ctx.restore();

        ctx.fillStyle = pal.text; ctx.font = '600 12px Inter, sans-serif';
        ctx.fillText(`Animated 14s Plan-View Trajectory Playback (t = ${((animPhase / simResult.trail.length) * 14).toFixed(1)} s)`, 16, 20);
      }
    };

    const loopTank = () => {
      if (destroyed || !isVisible) {
        rafId = null;
        return;
      }
      drawTankFrame();
      rafId = requestAnimationFrame(loopTank);
    };

    container.querySelector('#u7-rerun')?.addEventListener('click', () => {
      userInteracted = true;
      animPhase = 0;
      runMission();
    });
    [ctrlEl, urefEl, dragEl, biasEl].forEach(el => {
      el.addEventListener('input', () => {
        userInteracted = true;
        runMission();
      });
    });

    let io = null;
    if (typeof IntersectionObserver === 'function') {
      io = new IntersectionObserver(entries => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !rafId && !destroyed) rafId = requestAnimationFrame(loopTank);
      }, { threshold: 0.01 });
      io.observe(tankCanvas);
    }

    window.addEventListener('bioswim-theme-change', drawPlots);
    runMission();
    drawTankFrame();
    rafId = requestAnimationFrame(loopTank);

    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener('bioswim-theme-change', drawPlots);
    };
  }
};
