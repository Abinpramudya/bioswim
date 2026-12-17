// Cross-Reference Bridge to Keel (http://localhost:8765)
// Links every BioSwim unit and equation derivation directly to Keel lessons & cheat sheets
// so evening math study directly reinforces daytime PhD robotics concepts.

export const KEEL_BASE_URL = 'http://localhost:8765';

export const KEEL_TOPICS = {
  numbers:     { phase: 'A', title: 'Numbers, fractions & powers', short: 'Arithmetic, roots, powers, unit conversions' },
  equations:   { phase: 'A', title: 'Equations & rearranging', short: 'Solving, isolating variables, 2x2 systems' },
  functions:   { phase: 'A', title: 'Functions & graphs', short: 'Slopes, quadratics, composition, inverses' },
  algebra:     { phase: 'A', title: 'Algebra & exponentials', short: 'Rearranging, square roots, exp and ln' },
  trig:        { phase: 'A', title: 'Angles, trig & headings', short: 'Radians, sin/cos, atan2, wrapping, ROS yaw' },
  vectors:     { phase: 'A', title: 'Vectors', short: 'Velocities, currents, dot & cross products' },
  matrices:    { phase: 'B', title: 'Matrices & coordinate frames', short: 'Rotation matrices, body↔world, tf chains, inverses' },
  eigen:       { phase: 'B', title: 'Eigenvalues & modes', short: 'Matrix stretching, poles = stability' },
  rot3d:       { phase: 'B', title: 'Rotations in 3-D', short: 'Euler angles, R=RzRyRx, skew matrices, SO(3)' },
  derivatives: { phase: 'C', title: 'Derivatives & linearization', short: 'Rates of change, tangent-line approximations' },
  integrals:   { phase: 'C', title: 'Integrals & accumulation', short: 'Area under curves, dead reckoning, energy budgets' },
  multivar:    { phase: 'C', title: 'Functions of several variables', short: 'Gradient, Jacobian, Hessian, chain rule, Taylor' },
  ode1:        { phase: 'D', title: 'First-order ODEs: surge dynamics', short: 'm·v̇ = −d·v + T: time constants, step tests' },
  ode2:        { phase: 'D', title: 'Second-order systems: heave & roll', short: 'Mass–spring–damper, ωn and ζ, resonance' },
  numerics:    { phase: 'D', title: 'Simulating dynamics: Euler, Heun, RK4', short: 'Integration schemes, step size, stability' },
  laplace:     { phase: 'E', title: 'Laplace & transfer functions', short: 'G(s), poles in the s-plane, DC gain' },
  statespace:  { phase: 'E', title: 'State space', short: 'ẋ = Ax + Bu, phase portraits, simulation' },
  feedback:    { phase: 'E', title: 'Feedback & PID design', short: 'Closing the loop, steady-state error, tuning' },
  signals:     { phase: 'E', title: 'Frequency response and signals', short: 'Phasors, Bode, Fourier averaging, sampling' },
  nonlin:      { phase: 'F', title: 'Nonlinear systems & equilibria', short: 'ẋ = f(x), equilibria, Jacobians, limit cycles' },
  lyapunov:    { phase: 'F', title: 'Lyapunov stability', short: 'Energy-like V(x), stability without solving' },
  robust:      { phase: 'F', title: 'Sliding mode & backstepping', short: 'Controllers under model mismatch & step-by-step design' },
  optimal:     { phase: 'G', title: 'LQR & model predictive control', short: 'Gains from cost functions; MPC over horizons' },
  optim:       { phase: 'G', title: 'Optimisation and constraints', short: 'Least squares, Lagrange/KKT, QPs, reference governors' },
  fossen:      { phase: 'H', title: 'Marine craft equations of motion', short: 'M, C, D, g, τ: added mass, drag, rotations' },
  guidance:    { phase: 'H', title: 'Guidance: LOS path following', short: 'Cross-track error, lookahead LOS heading' },
  fishswim:    { phase: 'I', title: 'How fish swim: models', short: 'Body waves, Strouhal number, Lighthill thrust' },
  fishctl:     { phase: 'I', title: 'Controlling a robotic fish', short: 'Averaged models, frequency speed, tail-bias steering' },
  prob:        { phase: 'J', title: 'Probability and random variables', short: 'Bayes, expectation, variance, link budgets' },
  gauss:       { phase: 'J', title: 'Gaussians, covariance and fusion', short: 'Normal distributions, covariance, least squares' },
  kalman:      { phase: 'J', title: 'Kalman filtering & GNSS-denied nav', short: 'Predict + measure update, dead reckoning, EKF' },
  graphs:      { phase: 'K', title: 'Graphs and consensus', short: 'Adjacency, Laplacian, consensus under dropouts' },
  maxplus:     { phase: 'K', title: 'Max-plus algebra for mission timing', short: '(max, +) semiring, daters, Kleene star' },
  mlmath:      { phase: 'L', title: 'The math under learning and detection', short: 'Gradient descent, cross-entropy, F1, IoU, mAP, MDPs' }
};

export const UNIT_MATH_BRIDGE = {
  u1: {
    summary: 'Lighthill’s wave y(x,t) = (c₁x + c₂x²)sin(kx − ωt) and dimensionless ratios (St, Re, COT) rely on trig waves, basic algebra rearranging, and Keel’s dedicated fish-swimming chapter.',
    foundations: [
      { id: 'trig', why: 'Understanding phase kx − ωt, period T = 1/f, frequency, and sine wave propagation.' },
      { id: 'algebra', why: 'Rearranging Re = LU/ν, St = fA/U, and COT = P/(m·g·U) across length scales.' }
    ],
    phdBridge: [
      { id: 'fishswim', why: 'Direct Keel companion to Unit 1: body waves, Strouhal band [0.25, 0.35], and reverse Kármán jets.' }
    ]
  },
  u2: {
    summary: 'Cruise thrust–drag equilibrium, added-mass reaction forces, and hull sizing R_eq = λ·H_av build directly on first-order surge ODEs, vector decomposition, and Fossen added mass.',
    foundations: [
      { id: 'ode1', why: 'Surge dynamics m·u̇ = F_T − d·u|u|: why steady cruise speed scales linearly with frequency f.' },
      { id: 'vectors', why: 'Decomposing fluid reaction into thrust F_T (forward) and recoil F_L (lateral).' },
      { id: 'algebra', why: 'Rearranging Req = λ·Hav, wetted area S, and Froude efficiency η = ⟨T⟩U/⟨P⟩.' }
    ],
    phdBridge: [
      { id: 'fossen', why: 'Explains why water added mass I_am dwarfs dry fin inertia I_fin (16.7× in DORI).' }
    ]
  },
  u3: {
    summary: 'Spatial-cam kinematics (tan θ = (h/L)cos φ), instantaneous cycle power, and torsion-spring resonance k* = (2πf*)²(I_am + I_fin) are classic derivatives, integrals, and 2nd-order resonance.',
    foundations: [
      { id: 'trig', why: 'Small-angle tangent tan θ ≈ θ and crank phase φ = ωt.' },
      { id: 'derivatives', why: 'Differentiating θ(t) = θ₀ cos(2πft) twice for angular velocity θ̇ and acceleration θ̈.' },
      { id: 'ode2', why: 'Mass–spring–damper resonance: why ω_n = √(k/I_eq) cancels reactive added-mass torque!' }
    ],
    phdBridge: [
      { id: 'integrals', why: 'Integrating positive motor work L⁺ = ∫ max(0, P_m) dt vs negative braking loss L⁻.' },
      { id: 'signals', why: 'Sinusoidal power harmonics at ω and 2ω.' }
    ]
  },
  u4: {
    summary: 'Buckingham Π scaling, Wheatstone bridge calibration, and rotating (c, n) strain-gage frames into ground (x, y) thrust use 2×2 equations, rotation matrices, and least-squares regression.',
    foundations: [
      { id: 'equations', why: 'Solving similitude ratios (λ_c, λ_U) and cantilever bending moment arm b = EJ·ε/P.' },
      { id: 'matrices', why: 'Rotating moving-frame (c, n) bridge measurements into ground (x, y) thrust and sway.' }
    ],
    phdBridge: [
      { id: 'gauss', why: 'Cross-talk inverse calibration matrix and least-squares sensor fitting.' },
      { id: 'signals', why: 'Why thrust oscillates at 2f (double beat frequency) while sway oscillates at f.' }
    ]
  },
  u5: {
    summary: 'Coupling tail forces to a rigid forebody uses Fossen’s 6-DOF matrix equation, nonlinear equilibrium stability, and Runge–Kutta numerical time-stepping.',
    foundations: [
      { id: 'matrices', why: 'Assembling inertia M = M_RB + M_A and body-to-world kinematics.' },
      { id: 'numerics', why: 'How RK4 and Adams solvers step dynamics forward and why Δt stability matters.' }
    ],
    phdBridge: [
      { id: 'fossen', why: 'Exact match to Costa Table 5.2 cylinder added mass, Coriolis C(ν), and quadratic drag D(ν).' },
      { id: 'nonlin', why: 'Limit-cycle yaw recoil and frequency-invariant cruise Strouhal equilibria.' }
    ],
    beyondNote: 'Lee et al. (2025) Unified FSI couples Navier–Stokes PDEs with multibody Lagrangians; Keel’s Matrices, Fossen, and Numerics cover the rigid-body solver half.'
  },
  u6: {
    summary: 'Flapping-foil kinematics combine heave and pitch via arctan(ṡ/U), 2R/3R cam synthesis solves a 2D vector triangle, and 3R Lighthill fitting minimizes an added-mass integral.',
    foundations: [
      { id: 'trig', why: 'Effective angle of attack α_i(t) = α(t) − atan(ṡ/U) and quick-return glyph tangent equations.' },
      { id: 'vectors', why: 'Adding joint rotations λ₁ and λ₂ at phase δ to match target tip amplitude α₀∠Δ.' },
      { id: 'integrals', why: 'Minimizing added-mass error e_i = ∫|h_T(x) − g(x)| dx for the 6.15 kg mackerel.' },
      { id: 'multivar', why: 'Parameter sweeps across (St, h₀/c, θ₀, ψ) to find η_p peaks without stall.' }
    ],
    phdBridge: [
      { id: 'fishswim', why: 'Pitch–heave flapping foil efficiency and trailing-edge thrust intuition.' }
    ],
    beyondNote: 'Alberti et al. (2023) DG-URANS solves 2D Navier–Stokes + Spalart–Allmaras turbulence; Keel’s Trig, Integrals, and Multivar cover all kinematic and optimization math.'
  },
  u7: {
    summary: 'Closed-loop robotic fish control unites averaged surge ODEs, Reference Governor bisection (RefGov.m), Nonlinear MPC (avg_nl_model.m), and a 12-state Harmonic EKF (heun.m).',
    foundations: [
      { id: 'numerics', why: 'Exact match to Heun predictor–corrector (heun.m) and RK4 (New_Model.m).' },
      { id: 'feedback', why: 'Startup PI controller and inner speed/heading loop stability.' }
    ],
    phdBridge: [
      { id: 'optim', why: 'Exact match! Keel even includes a dedicated Reference Governor for a Strouhal-constrained fish.' },
      { id: 'optimal', why: 'Receding-horizon Nonlinear MPC (Np = 10, Nc = 2, Q = 20) with St bounds.' },
      { id: 'kalman', why: 'Extended Kalman Filter separating mean surge u from 2f tail oscillations.' },
      { id: 'fishctl', why: 'Keel’s flagship chapter on averaged models, frequency speed, and tail-bias steering.' }
    ]
  },
  u8: {
    summary: 'Autonomy across vision, RL, and shoals relies on detection metrics (IoU, AUC, mAP), Markov Decision Processes for SAC, and (max, +) discrete-event algebra.',
    foundations: [
      { id: 'prob', why: 'Precision, recall, false-positive rates on shell debris, and classification trade-offs.' }
    ],
    phdBridge: [
      { id: 'mlmath', why: 'IoU, mAP@0.5 (YOLOv8n bivalves), ROC-AUC (SciURo), and MDP value/policy updates (SAC).' },
      { id: 'maxplus', why: 'Direct match to MAXFISH: (max, +) semiring, daters x(k+1) = A⊗x(k) ⊕ B⊗u(k+1), and Kleene star.' },
      { id: 'graphs', why: 'Multi-agent shoal communication topology under acoustic dropouts.' }
    ]
  },
  u9: {
    summary: 'Cyber-resilient ROVs and low-cost Guizzo Xp rely on SO(3) rotation matrices, backstepping, LOS heading feedback, and basic unit/torque scaling.',
    foundations: [
      { id: 'numbers', why: 'Quantization scaling b^δ and torque/buoyancy arithmetic for Guizzo Xp.' }
    ],
    phdBridge: [
      { id: 'rot3d', why: 'SO(3) rotation matrices and skew operators from Cafaro’s Lie-group thesis.' },
      { id: 'robust', why: 'Step-by-step backstepping trajectory tracking on Lie groups.' },
      { id: 'feedback', why: 'PID control loops and why 256-bit encryption latency triggers timing instability.' },
      { id: 'guidance', why: 'Lookahead LOS path-following geometry for field AUVs/ROVs.' }
    ],
    beyondNote: 'Paillier & BFV modular encryption (mod N²) are cryptography extensions; Keel’s Numbers, Feedback, Rot3D, and Robust cover all underlying control.'
  }
};

export function renderInlineKeelLink(topicId, reason = '') {
  const meta = KEEL_TOPICS[topicId];
  if (!meta) return '';
  const url = `${KEEL_BASE_URL}/#/t/${topicId}`;
  return `
    <div class="keel-inline">
      <strong>Math bridge:</strong>
      <a href="${url}" target="_blank" rel="noopener noreferrer">${meta.title} (Keel Phase ${meta.phase}) ↗</a>${reason ? ` — ${reason}` : ''}
    </div>
  `;
}

export function renderUnitKeelSection(unitId) {
  const bridge = UNIT_MATH_BRIDGE[unitId];
  if (!bridge) return '';

  const renderItem = (item, kind) => {
    const meta = KEEL_TOPICS[item.id];
    if (!meta) return '';
    const lessonUrl = `${KEEL_BASE_URL}/#/t/${item.id}`;
    const cheatUrl = `${KEEL_BASE_URL}/#/cs/${item.id}`;
    const badgeCls = kind === 'foundations' ? 'pill warn' : 'pill accent';
    const badgeLabel = kind === 'foundations' ? `Phase ${meta.phase} · Prerequisite` : `Phase ${meta.phase} · Direct Match`;
    return `
      <div class="math-topic-item">
        <div class="math-topic-top">
          <span class="${badgeCls}">${badgeLabel}</span>
          <a class="mono tiny" href="${cheatUrl}" target="_blank" rel="noopener noreferrer">Cheat Sheet ↗</a>
        </div>
        <div class="cite-title-strong" style="margin-top:4px;">
          <a href="${lessonUrl}" target="_blank" rel="noopener noreferrer">${meta.title} ↗</a>
        </div>
        <div class="muted small">${item.why}</div>
      </div>
    `;
  };

  return `
    <div class="keel-unit-block">
      <div class="keel-unit-head">
        <div>
          <div class="card-k">Evening Math Companion · Keel (localhost:8765)</div>
          <h3 style="margin:0;">Evening Reinforcement in Keel</h3>
          <p class="muted small" style="margin:4px 0 0;max-width:68ch;">${bridge.summary}</p>
        </div>
        <a class="small" href="${KEEL_BASE_URL}/#/map" target="_blank" rel="noopener noreferrer" style="font-weight:600;white-space:nowrap;">Full Keel Map ↗</a>
      </div>
      <div class="math-bridge-grid">
        ${bridge.foundations.map(f => renderItem(f, 'foundations')).join('')}
        ${bridge.phdBridge.map(p => renderItem(p, 'phd')).join('')}
      </div>
      ${bridge.beyondNote ? `<p class="muted small" style="margin-top:12px;border-left:2.5px solid var(--warn);padding-left:12px;"><strong>Scope note:</strong> ${bridge.beyondNote}</p>` : ''}
    </div>
  `;
}
