// Unit 5: Multibody Dynamics, Recoil & Coupled Simulation
import { renderInlineCite } from '../data/citations.js';
import {
  renderFormulaBlock,
  renderTryIt,
  renderSpecChips
} from '../ui/components.js';
import {
  ostraciiformForces,
  strouhalNumber,
  setupHiDPICanvas,
  getCanvasPalette,
  drawLineChart
} from '../physics/fishMath.js';
import { recordCaseSolved } from '../data/progress.js';

export const unit5 = {
  id: 'u5',
  num: '05',
  phase: 'Phase 2 · Hardware, Experiments & Rigid-Body Physics',
  phaseTitle: 'Phase 2 · Hardware, Experiments & Rigid-Body Physics',
  title: 'Multibody Dynamics, Recoil & Coupled Simulation',
  short: 'Fossen’s 6-DOF matrices, why split ballast cuts yaw recoil by 1/3, frequency-invariant St, and differentiable unified FSI (Lee 2025).',
  why: 'A tail bolted to a test rig pushes straight ahead, but a free-swimming robot pivots sideways on every stroke. Multibody dynamics shows how mass placement and coupled FSI keep heading straight.',
  citations: [
    'TESI_COSTA',
    'COSTA_DEFENSE',
    'COSTA_2016_MESA',
    'COSTA_2019_IFTOMM',
    'FOSSEN_2011',
    'LEE_2025_RSS'
  ],
  keelPrimary: ['fossen', 'matrices', 'numerics', 'nonlin'],

  parts: [
    {
      id: 'p1',
      title: 'Why a Free-Swimming Robot Wobbles (Yaw Recoil)',
      summary: 'A free hull reacts to tail lateral force FL(t) at aft moment arm xt by oscillating sideways in head yaw ψ(t)—wasting forward energy unless yaw inertia Iz is large.',
      figureId: 'u5-p1-recoil',
      bodyHtml: `
        <h3>Physical Intuition: Action and Reaction Without a Steel Test Stand</h3>
        <p>
          In the laboratory water flume (Unit 4), a rigid vertical steel bar clamps the tail drive housing fixed to the floor so lateral force $F_L(t)$ is absorbed cleanly by the wall. Unclamp that robot in an open ocean tank and Newton’s third law takes over ${renderInlineCite('COSTA_2019_IFTOMM', 'pp. 240–248', 'Coupled CFD harmonic forces into MSC Adams View to quantify free-swimming head yaw recoil.')}${renderInlineCite('TESI_COSTA', 'Ch. 5', 'Analyzed multibody yaw recoil oscillations and speed loss in free flight.')}!
        </p>
        <p>
          Because the caudal fin pushes sideways at distance $x_t$ behind the Center of Gravity (CG), every sweep exerts an alternating yaw torque $M_z(t) \\approx x_t F_L(t)$ at beat frequency $f$. If the robot’s yaw moment of inertia $I_z$ is small (everything heavy packed in the middle), the nose snaps side-to-side through $6^\\circ\\text{–}10^\\circ$ of <strong>yaw recoil</strong> $\\psi_{amp}$, scooping huge broadside drag through water and blurring onboard vision cameras. Toggle the split-ballast button in the animation above to watch flywheel inertia tame the wobble!
        </p>

        <h3>Mechanical Yaw Angular Acceleration Relation</h3>
        ${renderFormulaBlock({
          title: 'Rotational Yaw Recoil Balance',
          latex: '(I_z - N_{\\dot{r}})\\,\\dot{r} + D_{yaw}(r) \\approx M_{tail}(t) = x_t F_L(t)',
          steps: [
            '1. Raising rotational inertia $I_z$ directly shrinks peak angular acceleration $\\dot{r}$ for the same tail side torque.',
            '2. Notice that water adds rotational added inertia $-N_{\\dot{r}}$, further damping abrupt yaw jerks on elongated hulls.'
          ],
          symbols: [
            { sym: '$I_z$', meaning: 'Rigid hull yaw moment of inertia around vertical CG axis', unit: 'kg·m²', typical: '0.45 – 0.85 kg·m²' },
            { sym: '$-N_{\\dot{r}}$', meaning: 'Fluid rotational added inertia in yaw', unit: 'kg·m²', typical: '~0.20 kg·m²' },
            { sym: '$x_t, F_L$', meaning: 'Moment arm from CG to tail pressure center and lateral force', unit: 'm, N', typical: 'xt ≈ 0.38 m, FL ≈ ±4 N' }
          ],
          keelId: 'fossen',
          keelWhy: 'See how Fossen derives added yaw inertia −Nṙ from slender-body strip integrals.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u5',
          partId: 'p3',
          relation: 'Hardware Solution',
          note: 'See how splitting neutral lead ballast outward cuts yaw recoil by 1/3 at zero extra weight.',
          summary: 'Moving ballast from the CG to nose/tail adds 2·mb·db² to Iz without raising robot mass or drag.',
          formula: 'I_z = I_{hull} + 2 m_b d_b^2'
        }
      ],
      sources: [
        { id: 'COSTA_2019_IFTOMM', section: 'pp. 240–248', claim: 'Free-swimming yaw recoil dynamics in MSC Adams View.' },
        { id: 'TESI_COSTA', section: 'Ch. 5', claim: 'Effect of yaw oscillation amplitude on hydrodynamic drag and swimming speed.' }
      ]
    },

    {
      id: 'p2',
      title: 'Reading Fossen’s 6-DOF Equation Term by Term',
      summary: 'Fossen’s compact marine equation (MRB + MA)ν̇ + (CRB + CA)ν + D(ν)ν + g(η) = τ maps rigid mass, water added mass, Coriolis coupling, and quadratic drag cleanly.',
      figureId: 'u5-p2-fossen',
      bodyHtml: `
        <h3>Physical Meaning of Every Matrix</h3>
        <p>
          Whether you read Costa’s multibody ADAMS model, Gioiello’s MATLAB NMPC simulator, or Cafaro’s BlueROV1 thesis, every modern underwater robotics paper speaks <strong>Fossen’s standardized 6-DOF vector notation</strong> ${renderInlineCite('FOSSEN_2011', 'Ch. 3–7', 'Canonical marine craft equations of motion uniting rigid-body Newton-Euler mechanics with fluid added mass.')}${renderInlineCite('TESI_COSTA', 'Table 5.2', 'Calibrated cylinder added-mass and quadratic damping matrices for DORI and 3R swimmers.')}:
        </p>

        ${renderFormulaBlock({
          title: 'Fossen Planar / 6-DOF Equations of Motion',
          latex: '\\underbrace{(M_{RB} + M_A)}_{M}\\dot{\\nu} + \\underbrace{\\bigl(C_{RB}(\\nu) + C_A(\\nu)\\bigr)}_{C(\\nu)}\\nu + \\underbrace{D(\\nu)}_{\\text{drag}}\\nu + g(\\eta) = \\tau_{tail}(t)',
          steps: [
            '1. <strong>Velocity vector $\\nu = [u, v, r]^T$:</strong> Body-fixed forward surge $u$, lateral sway $v$, and yaw turn rate $r = \\dot{\\psi}$.',
            '2. <strong>Total Inertia $M = M_{RB} + M_A$:</strong> Combines dry hull mass/inertia with added water mass $M_A = \\text{diag}(-X_{\\dot{u}}, -Y_{\\dot{v}}, -N_{\\dot{r}})$. Because pushing broadside shoves an entire cylinder of water while streamlined forward motion barely nudges it, lateral added mass $-Y_{\\dot{v}}$ is typically 10× larger than longitudinal $-X_{\\dot{u}}$!',
            '3. <strong>Coriolis &amp; Munk Moment $C(\\nu)\\nu$:</strong> When turning at speed $u$ ($v \\neq 0$), asymmetrical added mass creates an unbalancing yaw torque $(M_v - M_u) u v$ (the Munk moment) that naturally tries to turn un-finned torpedoes broadside unless dorsal/caudal fins stabilize them.',
            '4. <strong>Drag $D(\\nu)\\nu$ &amp; Tail Wrench $\\tau_{tail}$:</strong> Quadratic fluid resistance ($X_{u|u|}u|u|$, $Y_{v|v|}v|v|$, $N_{r|r|}r|r|$) driven by tail thrust, sway, and yaw torque $[F_T, F_L, M_z]^T$.'
          ],
          symbols: [
            { sym: '$\\nu = [u,v,r]^T$', meaning: 'Body-frame surge speed, sway speed, and yaw turn rate', unit: 'm/s, m/s, rad/s', typical: 'u=0.4 m/s, |v|<0.05, |ψ|<3°' },
            { sym: '$M_{RB}, M_A$', meaning: 'Rigid-body mass/inertia and fluid added-mass matrices', unit: 'kg, kg·m²', typical: 'Mu=6.76 kg, Mv≈24 kg' },
            { sym: '$D(\\nu)$', meaning: 'Hydrodynamic linear + quadratic drag damping matrix', unit: 'kg/m', typical: 'Xuu = −1.96 kg/m (3R)' },
            { sym: '$\\tau_{tail}$', meaning: 'Propulsive thrust, lateral side force, and yaw torque vector', unit: 'N, N, Nm', typical: '⟨FT⟩ ≈ 0.4 N at 1.5 Hz' }
          ],
          keelId: 'fossen',
          keelWhy: 'Study Keel’s interactive Fossen matrices lesson with step-by-step planar derivations.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u7',
          partId: 'p1',
          relation: 'Control Application',
          note: 'See how MATLAB’s New_Model.m and avg_nl_model.m simplify Fossen for real-time NMPC.',
          summary: 'For cruise speed control, Gioiello averages Fossen’s surge axis into u̇ = (0.58·f² + Xuu·u|u|)/Mu.',
          formula: '\\dot{\\bar{u}} = \\frac{0.58\\,f^2 + X_{u|u|}\\bar{u}|\\bar{u}|}{M_u}'
        }
      ],
      sources: [
        { id: 'FOSSEN_2011', section: 'Ch. 3–7', claim: 'Standard 6-DOF marine vehicle formulation (M, C, D, g, τ).' },
        { id: 'TESI_COSTA', section: 'Table 5.2, pp. 96–108', claim: 'Exact cylinder added-mass and quadratic damping values used for multibody simulation.' }
      ]
    },

    {
      id: 'p3',
      title: 'Split-Ballast Design & Frequency-Invariant Strouhal Cruise',
      summary: 'Splitting neutral ballast weights fore/aft multiplies Iz without adding weight, cutting yaw recoil by 1/3 while cruise St ≈ 0.41 stays invariant across frequencies.',
      figureId: 'u5-p3-ballast',
      bodyHtml: `
        <h3>Hardware Trick: Flywheel Inertia at Zero Mass Penalty</h3>
        <p>
          Inside a neutrally buoyant AUV, you already have to install lead trim weights so the submarine weighs identically to displaced water. Where inside the hull should you bolt that lead?
        </p>
        <p>
          Costa’s IFToMM study ${renderInlineCite('COSTA_2019_IFTOMM', 'pp. 244–248', 'Demonstrated that splitting lead ballast toward nose and aft compartments raises Iz, cutting yaw recoil by 1/3 while St remains ~0.41.')} and PhD defense ${renderInlineCite('COSTA_DEFENSE', 'Slide 22', 'Reported -40% yaw oscillation and +10% forward speed gain from ballast distribution optimization.')} split the ballast outward by $\\pm d_b$ from the CG: because moment of inertia scales with $d_b^2$, moving two small weights 5× further apart multiplies their rotational inertia contribution by 25× without adding a single gram of weight!
        </p>
        <p>
          Running parametric sweeps across 1.0–2.5 Hz also confirmed Costa’s kinematic invariant: because both thrust and drag scale quadratically, steady speed tracks frequency linearly ($U \\propto f$) and DORI locks onto $St \\approx 0.40\\text{–}0.41$ at every speed.
        </p>

        ${renderTryIt({
          question: 'Two $1.0\\text{ kg}$ trim weights sit close to the CG ($d_b = 0.05\\text{ m}$). You slide them symmetrically toward the nose and stern bulkhead ($d_b = 0.25\\text{ m}$). How much extra yaw inertia $\\Delta I_z$ did you unlock?',
          hint: 'Evaluate $\\Delta I_z = 2 m_b (d_{new}^2 - d_{old}^2)$.',
          solution: 'Before: $2(1.0)(0.05)^2 = 0.005\\text{ kg}\\cdot\\text{m}^2$. After: $2(1.0)(0.25)^2 = 0.125\\text{ kg}\\cdot\\text{m}^2$. Gain $= +0.120\\text{ kg}\\cdot\\text{m}^2$—a massive yaw flywheel boost with zero added mass!',
          answer: '$\\Delta I_z = +0.120\\text{ kg}\\cdot\\text{m}^2$.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u2',
          partId: 'p1',
          relation: 'Underlying Speed Scaling',
          note: 'Review why quadratic thrust–drag balance guarantees U ∝ f and invariant St.',
          summary: 'When ⟨FT⟩ = kT f² balances ½ρ CD S U², solving for U yields linear frequency tracking U ∝ f.',
          formula: 'St = \\frac{f A}{U} \\approx \\text{const}'
        }
      ],
      sources: [
        { id: 'COSTA_2019_IFTOMM', section: 'pp. 244–248', claim: 'Split ballast cuts yaw recoil by 1/3 and preserves St ≈ 0.41 invariance across beat frequencies.' },
        { id: 'COSTA_DEFENSE', section: 'Defense Slides', claim: '-40% yaw oscillation and +10% cruising speed gain from optimal mass placement.' },
        { id: 'TESI_COSTA', section: 'Ch. 5', claim: 'CFD–MSC Adams multibody simulation architecture.' }
      ]
    },

    {
      id: 'p4',
      title: 'Modern Frontier: Differentiable Unified FSI (Lee et al. 2025)',
      summary: 'Putting Navier–Stokes fluid PDEs and multibody mechanics into one differentiable variational integrator (Aquarium.jl / RExEel) cuts C-start sim-to-real error by 75%.',
      figureId: 'u5-p4-fsi',
      bodyHtml: `
        <h3>Beyond Quasi-Steady Surrogates: Agile Transient Turns</h3>
        <p>
          Precomputing steady-cruise CFD thrust curves ($F_T(St), F_L(St)$) works brilliantly for straight swimming and gentle turns. Yet imagine a predatory pike or robotic eel executing a violent $90^\\circ$ <strong>C-start escape turn</strong> in under half a second! During an explosive asymmetric bend, huge transient starting vortices peel off mid-body, violating steady periodic surrogate assumptions.
        </p>
        <p>
          In 2025, Lee, Hu, Kwok, Majidi &amp; Manchester ${renderInlineCite('LEE_2025_RSS', 'arXiv:2506.05012v2', 'Formulated coupled Navier–Stokes + multibody mechanics in one differentiable Aquarium.jl integrator, cutting 90° C-start sim-to-real error by 75% on RExEel.')} resolved this frontier with <strong>Aquarium.jl</strong> and the robotic eel <strong>RExEel</strong>: they coupled the incompressible Navier–Stokes fluid grid and articulated rigid-body Lagrangians inside a <em>single differentiable variational integrator</em>. Because exact gradients flow seamlessly through both water pressures and servo torques, trajectory optimization cuts real-world C-start tracking error by <strong>75%</strong> over decoupled added-mass models!
        </p>
      `,
      crossRefs: [
        {
          unitId: 'u8',
          partId: 'p2',
          relation: 'Related Modern Agile Approach',
          note: 'Compare differentiable physics optimization (Aquarium.jl) with GPU Deep RL (FishGym) in Unit 8.',
          summary: 'Lin et al. (2025) use GPU Lattice-Boltzmann simulation with 50 Hz SAC reinforcement learning to execute 1-second 180° C-flips.',
          formula: '\\pi^*(a_t \\mid s_t) \\text{ via 50 Hz SAC}'
        }
      ],
      sources: [
        { id: 'LEE_2025_RSS', section: 'RSS / arXiv:2506.05012v2', claim: 'Unified differentiable Navier–Stokes + multibody FSI cutting RExEel 90° C-start trajectory error by 75%.' }
      ]
    }
  ],

  quiz: [
    {
      q: 'In Fossen’s underwater equation $(M_{RB} + M_A)\\dot{\\nu} + (C_{RB} + C_A)\\nu + D\\nu = \\tau$, why does lateral added mass $-Y_{\\dot{v}}$ dwarf longitudinal added mass $-X_{\\dot{u}}$?',
      options: [
        'A streamlined torpedo pushes little water head-on, but pushing broadside displaces a full cylinder of water',
        'Water viscosity is higher sideways than forward',
        'Rotational inertia is negative',
        'Gravity acts sideways underwater'
      ],
      correct: 0,
      why: 'Moving broadside accelerates roughly the water volume of the circumscribed cylinder around the hull, whereas streamlined axial acceleration only nudges a thin boundary volume.'
    },
    {
      q: 'How does moving neutral-buoyancy ballast weights toward the bow and stern reduce yaw recoil without slowing the fish down?',
      options: [
        'It raises total mass $m$',
        'It increases yaw inertia $I_z = \\sum m_i d_i^2$ at constant total mass, resisting cyclic $M_z(t)$ torque and reducing energy lost to sideways drag',
        'It doubles caudal beat frequency automatically',
        'It eliminates $F_T$'
      ],
      correct: 1,
      why: 'Splitting ballast outward boosts $I_z$ quadratically without adding surge mass or frontal area—damping yaw oscillation by ~1/3 and slightly raising forward speed.'
    },
    {
      q: 'In Costa’s IFToMM multibody study of DORI across frequencies, what happened to steady cruising Strouhal number $St$?',
      options: [
        '$St$ grew linearly with $f$',
        '$St$ remained invariant around $\\approx 0.40\\text{–}0.41$ because cruise speed $U$ scaled linearly with $f$',
        '$St$ dropped to $0.05$',
        '$St$ alternated signs'
      ],
      correct: 1,
      why: 'Because both thrust and drag scale quadratically ($f^2$ vs $U^2$), $U \\propto f$ and $St = fA/U$ converges to a geometry-fixed constant.'
    },
    {
      q: 'What gap did Lee et al. (2025, Aquarium.jl / RExEel) solve compared to precomputed steady CFD surrogates?',
      options: [
        'Steady surrogates ignore electrical wire resistance',
        'Unified differentiable Navier–Stokes + multibody FSI accurately captures explosive transient vortex shedding in $90^\\circ$ C-start turns (-75% sim-to-real error)',
        'They eliminated the need for a caudal fin',
        'They replaced all PDEs with linear springs'
      ],
      correct: 1,
      why: 'Rapid C-start maneuvers shed transient asymmetric vortices that steady-cruise surrogates cannot predict; differentiable coupled FSI captures them and lets optimizers backpropagate through the fluid.'
    }
  ],

  cheatSheet: [
    'Fossen planar dynamics: $(M_{RB} + M_A)\\dot{\\nu} + (C_{RB}(\\nu) + C_A(\\nu))\\nu + D(\\nu)\\nu = \\tau_{tail}$.',
    'Ballast yaw inertia: $I_z = I_{hull} + 2 m_b d_b^2$ (cutting yaw recoil by ~1/3 when split toward ends).',
    'DORI multibody cruise invariance: $U \\propto f \\implies St \\approx 0.40\\text{–}0.41$ across frequencies.',
    'Transient agile turns ($90^\\circ$ C-start) require coupled FSI (Aquarium.jl, -75% trajectory error).'
  ],

  mountLiveCase(container) {
    container.innerHTML = `
      <div class="live-case-header">
        <div class="card-k">Applied Live Case · Unit 5</div>
        <h2 style="margin:0;">Rebalance Split Ballast to Suppress Yaw Recoil Below 3.0°</h2>
        <p class="muted small" style="margin:4px 0 0;">
          Simulate Costa’s planar 3-DOF Fossen fish driven by ostraciiform tail forces. Spread the $2\\times 1.1\\text{ kg}$ internal ballast blocks outward ($d_{ballast}$) and tune beat frequency $f$ so steady head yaw recoil stays $\\psi_{amp} \\lt 3.0^\\circ$ while cruising at $U \\ge 0.35\\text{ m/s}$!
        </p>
        <div id="u5-specs"></div>
      </div>

      <div class="lab-flow">
        <div class="live-controls">
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u5-db">Split Ballast Half-Span $d_b$</label>
              <span class="ctrl-val" id="u5-db-val">0.05 m</span>
            </div>
            <input id="u5-db" type="range" min="0.03" max="0.34" step="0.01" value="0.05" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u5-f">Tail Beat Frequency $f$</label>
              <span class="ctrl-val" id="u5-f-val">1.60 Hz</span>
            </div>
            <input id="u5-f" type="range" min="1.00" max="2.40" step="0.05" value="1.60" />
          </div>
          <div class="live-controls-foot">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <button type="button" class="btn tiny-btn" id="u5-preset-compact">Compact Mass (High Recoil)</button>
              <span class="muted tiny">Total mass m = 9.2 kg stays fixed; moving ballast outward increases yaw inertia $I_z$.</span>
            </div>
            <details class="lab-hint">
              <summary>Need a hint or reference preset?</summary>
              <div class="lab-hint-body">
                <span>Split ballast toward $d_b \\ge 0.26\\text{ m}$ and run $f \\ge 1.70\\text{ Hz}$ for steady cruise.</span>
                <button type="button" class="btn tiny-btn" id="u5-preset-split">Apply Split Ballast Preset</button>
              </div>
            </details>
          </div>
        </div>

        <div class="live-stage">
          <div class="canvas-box">
            <canvas id="u5-geom" width="820" height="175"></canvas>
          </div>
          <div class="canvas-box">
            <canvas id="u5-plot" width="820" height="240"></canvas>
          </div>
          <div class="telemetry-strip" id="u5-telemetry"></div>
        </div>
      </div>
    `;

    const dbEl = container.querySelector('#u5-db');
    const fEl = container.querySelector('#u5-f');
    const specsEl = container.querySelector('#u5-specs');
    const telEl = container.querySelector('#u5-telemetry');
    const geomCanvas = container.querySelector('#u5-geom');
    const plotCanvas = container.querySelector('#u5-plot');

    let solvedRecorded = false;
    let userInteracted = false;

    const runSim = () => {
      const db = parseFloat(dbEl.value);
      const f = parseFloat(fEl.value);

      const mBody = 9.2, mb = 1.1;
      const Iz = 0.14 + 2 * mb * db * db;
      const Mu = mBody + 0.9, Mv = mBody + 10.5, Mr = Iz + 0.24;
      const Xuu = 2.6, Yvv = 115, Nrr = 7.5;

      let u = 0.15, v = 0, r = 0, psi = 0;
      const dt = 0.005, Tsim = 8.0, steps = Math.round(Tsim / dt);
      const yawSeries = [];
      let maxYawDeg = 0, uSteady = 0;

      for (let i = 0; i <= steps; i++) {
        const t = i * dt;
        const forces = ostraciiformForces(t, f, Math.max(0.1, u));
        const recoilDragBoost = 1 + 0.015 * Math.pow(Math.abs((psi * 180) / Math.PI), 1.4);
        const du = (forces.FT - Xuu * recoilDragBoost * u * Math.abs(u) + Mv * v * r) / Mu;
        const dv = (forces.FL - Yvv * v * Math.abs(v) - Mu * u * r) / Mv;
        const dr = (forces.MZ - Nrr * r * Math.abs(r) - (Mv - Mu) * u * v) / Mr;

        u += du * dt; v += dv * dt; r += dr * dt; psi += r * dt;
        const yawDeg = (psi * 180) / Math.PI;
        if (t >= 5.0) {
          yawSeries.push({ x: t, y: yawDeg });
          if (Math.abs(yawDeg) > maxYawDeg) maxYawDeg = Math.abs(yawDeg);
          uSteady = u;
        }
      }

      const A = 2 * 0.20 * Math.sin((14 * Math.PI) / 180);
      const St = strouhalNumber(f, A, uSteady);
      return { db, f, Iz, uSteady, maxYawDeg, St, yawSeries };
    };

    const draw = () => {
      const m = runSim();
      container.querySelector('#u5-db-val').textContent = `${m.db.toFixed(2)} m`;
      container.querySelector('#u5-f-val').textContent = `${m.f.toFixed(2)} Hz`;

      const passYaw = m.maxYawDeg < 3.0;
      const passU = m.uSteady >= 0.35;
      const allPass = passYaw && passU;

      specsEl.innerHTML = renderSpecChips([
        { label: 'Yaw Recoil |ψ| < 3.0°', value: `${m.maxYawDeg.toFixed(2)}°`, pass: passYaw },
        { label: 'Cruise Speed U ≥ 0.35 m/s', value: `${m.uSteady.toFixed(2)} m/s`, pass: passU },
        { label: 'Total Yaw Inertia Iz', value: `${m.Iz.toFixed(3)} kg·m²`, pass: true }
      ]);

      telEl.innerHTML = `
        <span class="telemetry-item">Steady U = <strong>${m.uSteady.toFixed(2)} m/s</strong></span>
        <span class="telemetry-item">Strouhal <strong>St = ${m.St.toFixed(2)}</strong> (invariant)</span>
        <span class="telemetry-item">Ballast inertia <strong>Iz = ${m.Iz.toFixed(3)} kg·m²</strong></span>
      `;

      if (userInteracted && allPass && !solvedRecorded) {
        solvedRecorded = true;
        recordCaseSolved('u5', `db=${m.db.toFixed(2)}m, yaw=${m.maxYawDeg.toFixed(2)}°, U=${m.uSteady.toFixed(2)}m/s`);
      }

      const pal = getCanvasPalette();

      // Top full-width top-view ballast schematic
      const gW = 820, gH = 175;
      const gCtx = setupHiDPICanvas(geomCanvas, gW, gH);
      gCtx.fillStyle = pal.water; gCtx.fillRect(0, 0, gW, gH);
      gCtx.strokeStyle = pal.border; gCtx.strokeRect(0, 0, gW, gH);
      gCtx.fillStyle = pal.text; gCtx.font = '600 12.5px Inter, sans-serif'; gCtx.textAlign = 'left';
      gCtx.fillText(`Ballast Layout (Top View) · db = ±${m.db.toFixed(2)} m · Iz = ${m.Iz.toFixed(3)} kg·m²`, 18, 24);

      const cx = gW * 0.48, cy = gH * 0.56;
      gCtx.save();
      gCtx.translate(cx, cy);
      gCtx.rotate(((m.maxYawDeg > 8 ? 8 : m.maxYawDeg) * Math.PI) / 180);
      // Dorsal hull
      gCtx.beginPath(); gCtx.ellipse(0, 0, 185, 36, 0, 0, Math.PI * 2);
      gCtx.fillStyle = pal.accentSoft; gCtx.fill();
      gCtx.strokeStyle = pal.accent; gCtx.lineWidth = 2.2; gCtx.stroke();

      // Bilateral symmetric dorsal eyes near nose (-152, ±11)
      [-1, 1].forEach(side => {
        gCtx.beginPath(); gCtx.arc(-152, side * 11, 3.2, 0, Math.PI * 2);
        gCtx.fillStyle = pal.text; gCtx.fill();
      });

      // Thin dorsal caudal fin blade on right stern
      gCtx.beginPath();
      gCtx.moveTo(185, -3.5); gCtx.lineTo(234, -2.5); gCtx.lineTo(234, 2.5); gCtx.lineTo(185, 3.5);
      gCtx.closePath();
      gCtx.fillStyle = pal.okSoft; gCtx.fill();
      gCtx.strokeStyle = pal.ok; gCtx.lineWidth = 1.8; gCtx.stroke();

      const pxOff = m.db * 410;
      gCtx.fillStyle = pal.c1;
      gCtx.fillRect(-pxOff - 11, -11, 22, 22);
      gCtx.fillRect(pxOff - 11, -11, 22, 22);
      gCtx.restore();

      // Swim arrow ← U + anatomy labels
      gCtx.strokeStyle = pal.ok; gCtx.fillStyle = pal.ok; gCtx.lineWidth = 2;
      gCtx.beginPath(); gCtx.moveTo(cx - 200, cy); gCtx.lineTo(cx - 242, cy); gCtx.stroke();
      gCtx.beginPath();
      gCtx.moveTo(cx - 242, cy); gCtx.lineTo(cx - 234, cy - 4.5); gCtx.lineTo(cx - 234, cy + 4.5);
      gCtx.closePath(); gCtx.fill();
      gCtx.font = '600 10px JetBrains Mono, monospace'; gCtx.textAlign = 'center';
      gCtx.fillText('Swim U', cx - 221, cy - 9);
      gCtx.fillStyle = pal.ok; gCtx.textAlign = 'left';
      gCtx.fillText('Caudal Blade', cx + 242, cy + 4);

      gCtx.fillStyle = pal.muted; gCtx.font = '11px JetBrains Mono, monospace'; gCtx.textAlign = 'center';
      gCtx.fillText(`Split mass blocks (±${m.db.toFixed(2)} m from CG) · Peak head wobble |ψ| = ${m.maxYawDeg.toFixed(2)}°`, cx, gH - 12);

      const u5Badge = 'TOP-DOWN VIEW (Dorsal Plane)';
      gCtx.font = '600 10.5px JetBrains Mono, monospace';
      const u5bw = gCtx.measureText(u5Badge).width + 16;
      gCtx.fillStyle = pal.panel2;
      gCtx.strokeStyle = pal.border; gCtx.lineWidth = 1;
      gCtx.beginPath(); gCtx.roundRect(gW - u5bw - 14, 8, u5bw, 20, 5); gCtx.fill(); gCtx.stroke();
      gCtx.fillStyle = pal.accent; gCtx.textAlign = 'right';
      gCtx.fillText(u5Badge, gW - 22, 21.5);

      // Bottom full-width yaw recoil trace
      const pW = 820, pH = 240;
      const pCtx = setupHiDPICanvas(plotCanvas, pW, pH);
      drawLineChart(pCtx, { x: 0, y: 0, w: pW, h: pH }, [
        { label: 'Yaw Angle ψ(t) [deg]', data: m.yawSeries, color: passYaw ? pal.ok : pal.c2, width: 2.3 }
      ], {
        title: 'Simulated Head Yaw Recoil (t = 5..8 s · Green Band = Target |ψ| < 3.0°)',
        xMin: 5.0, xMax: 8.0, xTicks: 6, yMin: -6.5, yMax: 6.5,
        band: { min: -3.0, max: 3.0, color: pal.okSoft },
        xLabel: 'Time t (s)', yDecimals: 1
      });
    };

    container.querySelector('#u5-preset-compact')?.addEventListener('click', () => {
      userInteracted = true;
      dbEl.value = '0.04'; fEl.value = '1.80'; draw();
    });
    container.querySelector('#u5-preset-split')?.addEventListener('click', () => {
      userInteracted = true;
      dbEl.value = '0.28'; fEl.value = '1.80'; draw();
    });
    dbEl.addEventListener('input', () => { userInteracted = true; draw(); });
    fEl.addEventListener('input', () => { userInteracted = true; draw(); });
    window.addEventListener('bioswim-theme-change', draw);
    draw();

    return () => { window.removeEventListener('bioswim-theme-change', draw); };
  }
};
