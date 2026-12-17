// Publication-Grade 680x260 Engineering SVG Illustrations for Conceptual Parts (20 figures)
// Supports interactive part hotspots alongside renderInteractiveSchematic or static textbook diagrams.

export const SVG_FIGURES = {
  'u1-p4-reynolds': {
    title: 'Fluid Flow Regimes Across Reynolds Number (Re = LU/ν)',
    caption: 'From microscopic viscous swimming (Re < 10) through adult robotic fish (10⁴ < Re < 10⁶, added-mass & vortex jet dominated) up to whales.',
    svgHtml: `
      <svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="18" width="648" height="194" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <text x="34" y="44" font-size="13" font-weight="700" fill="var(--fg)">Inertial vs. Viscous Swimming Regimes (Sfakiotakis 1999 · Gray 1936)</text>

        <!-- Regimes bar -->
        <rect x="34" y="72" width="160" height="44" rx="6" fill="var(--warn-weak)" stroke="var(--warn)" stroke-width="1.5" />
        <text x="114" y="92" font-size="11" font-weight="700" fill="var(--warn)" text-anchor="middle">Viscous / Stokes</text>
        <text x="114" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">Re &lt; 10³ (Larvae)</text>

        <rect x="200" y="72" width="140" height="44" rx="6" fill="var(--panel)" stroke="var(--c1)" stroke-width="1.5" />
        <text x="270" y="92" font-size="11" font-weight="700" fill="var(--c1)" text-anchor="middle">Transitional</text>
        <text x="270" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10³ – 10⁴</text>

        <rect x="346" y="72" width="298" height="44" rx="6" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2.2" />
        <text x="495" y="92" font-size="11.5" font-weight="700" fill="var(--accent)" text-anchor="middle">Inertial &amp; Added-Mass Regime (Fish &amp; Bio-AUVs)</text>
        <text x="495" y="108" font-size="10" fill="var(--fg)" text-anchor="middle">10⁴ &lt; Re &lt; 10⁷ · Thrust ∝ ρU² · Vortex Jet</text>

        <!-- Callout box for Gray's Paradox -->
        <rect x="34" y="134" width="610" height="62" rx="8" fill="var(--panel)" stroke="var(--line)" />
        <text x="50" y="156" font-size="11.5" font-weight="700" fill="var(--c2)">Gray’s Paradox Resolved (1936 → Lighthill / Triantafyllou):</text>
        <text x="50" y="174" font-size="11" fill="var(--fg)">Rigid flat-plate drag estimates implied dolphins needed ~7× more muscle power than measured.</text>
        <text x="50" y="189" font-size="11" fill="var(--muted)">In reality, compliant spine undulation captures wake vorticity &amp; avoids boundary-layer separation.</text>
      </svg>
    `
  },

  'u2-p3-sizing': {
    title: 'Costa’s Parametric Hull Sizing Law (Req = λ·Hav) & Cross-Platform Benchmarks',
    caption: 'Sizing equivalent hull radius Req relative to caudal fin height Hav trades off internal battery/electronics volume against quadratic wetted-surface drag.',
    svgHtml: `
      <svg viewBox="0 0 680 245" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="218" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <!-- Left cross-section Req vs Hav -->
        <rect x="28" y="28" width="290" height="190" rx="8" fill="var(--panel)" stroke="var(--line)" />
        <text x="42" y="50" font-size="12" font-weight="700" fill="var(--fg)">Cross-Section Sizing Geometry</text>
        <circle cx="122" cy="134" r="46" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2.2" />
        <line x1="122" y1="134" x2="168" y2="134" stroke="var(--c2)" stroke-width="2.2" />
        <text x="145" y="126" font-size="11" font-weight="700" fill="var(--c2)" text-anchor="middle">Req</text>
        <text x="122" y="140" font-size="10" fill="var(--muted)" text-anchor="middle">Payload Vol</text>
        <!-- Fin Height bar -->
        <path d="M210 66 L282 104 L268 134 L282 164 L210 202 Z" fill="var(--ok-weak)" stroke="var(--ok)" stroke-width="2" />
        <line x1="196" y1="66" x2="196" y2="202" stroke="var(--ok)" stroke-width="2" />
        <text x="242" y="138" font-size="11" font-weight="700" fill="var(--ok)" text-anchor="middle">Hav</text>
        <text x="172" y="208" font-size="11" font-family="JetBrains Mono, monospace" fill="var(--fg)" text-anchor="middle">Req = λ · Hav</text>

        <!-- Right platform comparison bars -->
        <rect x="330" y="28" width="322" height="190" rx="8" fill="var(--panel)" stroke="var(--line)" />
        <text x="344" y="50" font-size="12" font-weight="700" fill="var(--fg)">Robotic Fish Length &amp; Speed Spectrum</text>
        <text x="344" y="78" font-size="11" fill="var(--fg)">BRAVe (1.50 m) — Hybrid Deep 110 m</text>
        <rect x="344" y="84" width="270" height="14" rx="4" fill="var(--c1)" opacity="0.85" />
        <text x="344" y="118" font-size="11" fill="var(--fg)">DORI (0.86 m) — Ostraciiform 0.42 BL/s</text>
        <rect x="344" y="124" width="155" height="14" rx="4" fill="var(--accent)" />
        <text x="344" y="158" font-size="11" fill="var(--fg)">MIT SoFi (0.47 m) — Soft Acoustic 18 m</text>
        <rect x="344" y="164" width="85" height="14" rx="4" fill="var(--c5)" />
        <text x="344" y="198" font-size="11" fill="var(--fg)">Tunabot (0.26 m) — Tendon &gt;4.0 BL/s</text>
        <rect x="344" y="204" width="48" height="10" rx="4" fill="var(--c2)" />
      </svg>
    `
  },

  'u4-p1-flume': {
    title: 'UNIVPM 10 m Recirculating Water Flume & Optical + Strain Rig',
    caption: 'Scaled NACA0015 foil (60×20 mm, AR=3) driven by a Nylon 66 vertical shaft while Kinovea 240 fps tracks θ(t) and dye visualizes vortices.',
    svgHtml: `
      <svg viewBox="0 0 680 235" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="208" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <!-- Water channel -->
        <rect x="32" y="96" width="616" height="108" rx="6" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.6" />
        <text x="50" y="120" font-size="11" font-weight="700" fill="var(--accent)">Flow Velocity Um →</text>
        <line x1="50" y1="134" x2="155" y2="134" stroke="var(--accent)" stroke-width="2" />
        <line x1="50" y1="164" x2="155" y2="164" stroke="var(--accent)" stroke-width="2" />

        <!-- Top Motor & Optical Camera -->
        <rect x="260" y="24" width="120" height="44" rx="6" fill="var(--panel)" stroke="var(--c1)" stroke-width="1.8" />
        <text x="320" y="44" font-size="11" font-weight="700" fill="var(--c1)" text-anchor="middle">Stepper + Encoder</text>
        <text x="320" y="59" font-size="10" fill="var(--muted)" text-anchor="middle">240 fps Kinovea Sync</text>

        <!-- Nylon Strain-Gage Shaft -->
        <line x1="320" y1="68" x2="320" y2="155" stroke="var(--warn)" stroke-width="7" />
        <rect x="309" y="102" width="22" height="24" rx="3" fill="var(--panel)" stroke="var(--warn)" stroke-width="1.8" />
        <text x="342" y="114" font-size="10.5" font-weight="700" fill="var(--warn)">3× Wheatstone</text>
        <text x="342" y="128" font-size="10" fill="var(--fg)">Full Bridges (εi=4εb)</text>

        <!-- Foil & dye wake -->
        <path d="M312 150 Q345 140 392 155 Q345 170 312 160 Z" fill="var(--ok-weak)" stroke="var(--ok)" stroke-width="2" />
        <text x="352" y="186" font-size="10.5" font-weight="700" fill="var(--ok)" text-anchor="middle">NACA0015 (60×20 mm)</text>

        <!-- Dye trace vortices -->
        <circle cx="445" cy="140" r="11" fill="none" stroke="var(--c2)" stroke-width="1.6" stroke-dasharray="3 2" />
        <circle cx="485" cy="168" r="11" fill="none" stroke="var(--c1)" stroke-width="1.6" stroke-dasharray="3 2" />
        <circle cx="525" cy="140" r="11" fill="none" stroke="var(--c2)" stroke-width="1.6" stroke-dasharray="3 2" />
        <text x="530" y="192" font-size="10.5" fill="var(--muted)" text-anchor="middle">Dye-Traced Reverse von Kármán Jet</text>
      </svg>
    `
  },

  'u4-p3-forebody': {
    title: 'Forebody Hydrodynamic Interaction (+2.6% to +9.8% Thrust Boost) & Pivot Offset',
    caption: 'Mounting the rigid forebody hull immediately ahead of the NACA0015 fin constructively guides boundary-layer vorticity onto the foil leading edge.',
    svgHtml: `
      <svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="202" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <!-- Top half: Isolated Fin -->
        <rect x="28" y="26" width="624" height="84" rx="8" fill="var(--panel)" stroke="var(--line)" />
        <text x="44" y="48" font-size="11.5" font-weight="700" fill="var(--muted)">1. Isolated Foil in Uniform Stream (Baseline Thrust = 100%)</text>
        <line x1="50" y1="74" x2="185" y2="74" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 3" />
        <path d="M210 74 Q245 60 315 74 Q245 88 210 74 Z" fill="var(--panel-2)" stroke="var(--c1)" stroke-width="2" />
        <circle cx="216" cy="74" r="4" fill="var(--c2)" />
        <text x="340" y="78" font-size="11" fill="var(--muted)">Pivot sweep: 5% chord vs 25% chord changes trailing amplitude &amp; torque</text>

        <!-- Bottom half: Forebody + Fin -->
        <rect x="28" y="120" width="624" height="84" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.6" />
        <text x="44" y="142" font-size="11.5" font-weight="700" fill="var(--ok)">2. Upstream Forebody + Foil (+2.6% to +9.8% Measured Net Thrust Boost · Costa 2021 ASME)</text>
        <path d="M62 168 C82 146, 152 146, 198 164 L198 172 C152 190, 82 190, 62 168 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.8" />
        <path d="M210 168 Q245 154 315 168 Q245 182 210 168 Z" fill="var(--ok-weak)" stroke="var(--ok)" stroke-width="2" />
        <path d="M180 152 Q200 158 214 162" fill="none" stroke="var(--c2)" stroke-width="2" />
        <path d="M180 184 Q200 178 214 174" fill="none" stroke="var(--c2)" stroke-width="2" />
        <text x="340" y="172" font-size="11" fill="var(--fg)">Forebody boundary-layer eddies energize fin leading-edge suction!</text>
      </svg>
    `
  },

  'u5-p2-fossen': {
    title: 'Anatomy of Fossen’s 6-DOF Marine Equation of Motion',
    caption: 'Every matrix in (MRB + MA)ν̇ + (CRB + CA)ν + D(ν)ν + g(η) = τ maps directly to physical inertia, water added mass, Munk turning couples, and quadratic drag.',
    svgHtml: `
      <svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="202" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <text x="32" y="42" font-size="13" font-weight="700" fill="var(--fg)">Breaking Down Fossen’s Matrix Equation (Fossen 2011 · Costa Ch. 5)</text>

        <rect x="30" y="62" width="142" height="132" rx="8" fill="var(--panel)" stroke="var(--c1)" stroke-width="1.8" />
        <text x="101" y="88" font-size="12" font-weight="700" fill="var(--c1)" text-anchor="middle">(MRB + MA) ν̇</text>
        <text x="101" y="110" font-size="10.5" fill="var(--fg)" text-anchor="middle">Total Inertia</text>
        <text x="101" y="128" font-size="10" fill="var(--muted)" text-anchor="middle">Rigid mass plus</text>
        <text x="101" y="143" font-size="10" fill="var(--muted)" text-anchor="middle">water added mass</text>
        <text x="101" y="164" font-size="10" font-family="JetBrains Mono, monospace" fill="var(--c1)" text-anchor="middle">-Yv̇ ≫ -Xu̇</text>

        <rect x="184" y="62" width="142" height="132" rx="8" fill="var(--panel)" stroke="var(--c5)" stroke-width="1.8" />
        <text x="255" y="88" font-size="12" font-weight="700" fill="var(--c5)" text-anchor="middle">C(ν) ν</text>
        <text x="255" y="110" font-size="10.5" fill="var(--fg)" text-anchor="middle">Coriolis &amp; Munk</text>
        <text x="255" y="128" font-size="10" fill="var(--muted)" text-anchor="middle">Cross-coupling</text>
        <text x="255" y="143" font-size="10" fill="var(--muted)" text-anchor="middle">between u, v &amp; r</text>
        <text x="255" y="164" font-size="10" font-family="JetBrains Mono, monospace" fill="var(--c5)" text-anchor="middle">destabilizes yaw</text>

        <rect x="338" y="62" width="142" height="132" rx="8" fill="var(--panel)" stroke="var(--bad)" stroke-width="1.8" />
        <text x="409" y="88" font-size="12" font-weight="700" fill="var(--bad)" text-anchor="middle">D(ν) ν</text>
        <text x="409" y="110" font-size="10.5" fill="var(--fg)" text-anchor="middle">Hydro Drag</text>
        <text x="409" y="128" font-size="10" fill="var(--muted)" text-anchor="middle">Quadratic fluid</text>
        <text x="409" y="143" font-size="10" fill="var(--muted)" text-anchor="middle">resistance</text>
        <text x="409" y="164" font-size="10" font-family="JetBrains Mono, monospace" fill="var(--bad)" text-anchor="middle">Xuu·u|u|, Yvv·v|v|</text>

        <rect x="492" y="62" width="156" height="132" rx="8" fill="var(--ok-weak)" stroke="var(--ok)" stroke-width="2" />
        <text x="570" y="88" font-size="12" font-weight="700" fill="var(--ok)" text-anchor="middle">= τtail(t)</text>
        <text x="570" y="110" font-size="10.5" fill="var(--fg)" text-anchor="middle">Propulsive Wrench</text>
        <text x="570" y="128" font-size="10" fill="var(--muted)" text-anchor="middle">Thrust FT (2f),</text>
        <text x="570" y="143" font-size="10" fill="var(--muted)" text-anchor="middle">Lateral FL (f),</text>
        <text x="570" y="164" font-size="10" font-family="JetBrains Mono, monospace" fill="var(--ok)" text-anchor="middle">Yaw Moment Mz</text>
      </svg>
    `
  },

  'u5-p3-ballast': {
    title: 'Split-Ballast Inertia Scaling & Frequency-Invariant Strouhal Cruise',
    caption: 'Separating neutral ballast weights raises yaw inertia Iz = Σ m·d² quadratically, cutting yaw recoil by 1/3 while cruise speed stays linear in frequency (St ≈ 0.41).',
    svgHtml: `
      <svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="192" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <rect x="30" y="30" width="300" height="160" rx="8" fill="var(--panel)" stroke="var(--c1)" stroke-width="1.6" />
        <text x="44" y="54" font-size="12" font-weight="700" fill="var(--c1)">Parallel-Axis Flywheel Gain</text>
        <ellipse cx="180" cy="112" rx="115" ry="30" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.8" />
        <rect x="78" y="100" width="22" height="24" rx="4" fill="var(--c1)" />
        <rect x="260" y="100" width="22" height="24" rx="4" fill="var(--c1)" />
        <line x1="89" y1="154" x2="271" y2="154" stroke="var(--c1)" stroke-width="1.5" />
        <text x="180" y="172" font-size="11" font-family="JetBrains Mono, monospace" fill="var(--fg)" text-anchor="middle">Iz += 2·mb·db² (-33% recoil)</text>

        <rect x="346" y="30" width="304" height="160" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.6" />
        <text x="360" y="54" font-size="12" font-weight="700" fill="var(--ok)">MSC Adams Cruise Invariance (IFToMM)</text>
        <line x1="378" y1="162" x2="625" y2="162" stroke="var(--muted)" />
        <line x1="378" y1="74" x2="378" y2="162" stroke="var(--muted)" />
        <line x1="378" y1="156" x2="615" y2="82" stroke="var(--ok)" stroke-width="2.6" />
        <text x="500" y="108" font-size="11" font-weight="700" fill="var(--ok)" text-anchor="middle">U ∝ f (St ≈ 0.41 constant)</text>
        <text x="500" y="178" font-size="10.5" fill="var(--muted)" text-anchor="middle">Tail Beat Frequency f (Hz)</text>
      </svg>
    `
  },

  'u5-p4-fsi': {
    title: 'Quasi-Steady Surrogates vs. Differentiable Unified FSI (Aquarium.jl / RExEel)',
    caption: 'Precomputed steady surrogates miss rapid vortex dynamics during 90° C-start escape maneuvers; coupled differentiable FSI cuts trajectory error by 75%.',
    svgHtml: `
      <svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="192" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <rect x="30" y="30" width="295" height="160" rx="8" fill="var(--panel)" stroke="var(--line)" />
        <text x="46" y="54" font-size="12" font-weight="700" fill="var(--fg)">Explosive 90° C-Start Escape</text>
        <path d="M90 155 Q125 148 140 110 Q152 74 115 70" fill="none" stroke="var(--accent)" stroke-width="10" stroke-linecap="round" />
        <circle cx="152" cy="128" r="14" fill="none" stroke="var(--c2)" stroke-width="2" stroke-dasharray="4 2" />
        <text x="176" y="132" font-size="10.5" fill="var(--c2)">Asymmetric C-bend vortex</text>
        <text x="46" y="176" font-size="10.5" fill="var(--muted)">Steady cruise surrogates under-predict lateral impulses</text>

        <rect x="342" y="30" width="308" height="160" rx="8" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.8" />
        <text x="358" y="54" font-size="12" font-weight="700" fill="var(--accent)">Aquarium.jl Differentiable Coupling</text>
        <text x="358" y="84" font-size="11" fill="var(--fg)">1. Incompressible Navier–Stokes Fluid Grid</text>
        <text x="358" y="106" font-size="11" fill="var(--fg)">2. Articulated Lagrangian Rigid Links</text>
        <text x="358" y="128" font-size="11" fill="var(--fg)">3. Backpropagate ∂Loss / ∂τ through FSI!</text>
        <text x="358" y="164" font-size="12" font-weight="700" fill="var(--ok)">→ -75% sim-to-real trajectory error</text>
      </svg>
    `
  },

  'u6-p2-alberti': {
    title: 'Alberti et al. (2023) 56-Case DG-URANS: St ≈ 0.25 Inversion & Phase Optimum',
    caption: 'Large heave (h0/c = 3) achieves 85.9% efficiency at St = 0.20, but loses to small heave past St ≈ 0.25; phase lead ψ = 105°–120° beats textbook 90°.',
    svgHtml: `
      <svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="202" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <rect x="28" y="28" width="380" height="174" rx="8" fill="var(--panel)" stroke="var(--line)" />
        <text x="44" y="48" font-size="12" font-weight="700" fill="var(--fg)">Efficiency Inversion Across St ≈ 0.25</text>
        <line x1="210" y1="58" x2="210" y2="178" stroke="var(--warn)" stroke-width="1.8" stroke-dasharray="4 3" />
        <text x="210" y="192" font-size="10.5" font-weight="700" fill="var(--warn)" text-anchor="middle">Inversion Boundary St ≈ 0.25</text>
        <!-- Large heave curve -->
        <path d="M54 90 Q130 58 210 112 T385 162" fill="none" stroke="var(--accent)" stroke-width="2.6" />
        <text x="92" y="72" font-size="10.5" font-weight="700" fill="var(--accent)">h0/c = 3.0 (85.9%)</text>
        <!-- Small heave curve -->
        <path d="M54 114 Q145 96 210 108 T385 128" fill="none" stroke="var(--c2)" stroke-width="2.4" stroke-dasharray="5 3" />
        <text x="315" y="114" font-size="10.5" font-weight="700" fill="var(--c2)">h0/c = 0.75 (44% wins!)</text>

        <rect x="422" y="28" width="230" height="174" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.6" />
        <text x="438" y="52" font-size="12" font-weight="700" fill="var(--ok)">Phase Shift Findings</text>
        <text x="438" y="84" font-size="11" fill="var(--fg)">• Baseline ψ = 90° → η = 75.2%</text>
        <text x="438" y="108" font-size="11" font-weight="700" fill="var(--ok)">• Optimal ψ = 105–120° → 77.7%</text>
        <text x="438" y="132" font-size="11" fill="var(--bad)">• Over-rotated ψ = 180° → 25.2%</text>
        <text x="438" y="166" font-size="10.5" fill="var(--muted)">Avoid dynamic stall (2P wake): keep |αi| &lt; 25°.</text>
      </svg>
    `
  },

  'u6-p3-cardan': {
    title: 'Single-Motor 2R/3R Double-Cardan Tail & Mackerel Lighthill Fit',
    caption: 'Coaxial hollow shafts + Double Cardans (±19°/joint) drive multi-link tails from one motor; joint amplitudes vector-add at cam offset δ = −111°.',
    svgHtml: `
      <svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="202" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <!-- Left: 3-link mackerel spline -->
        <rect x="28" y="28" width="340" height="174" rx="8" fill="var(--panel)" stroke="var(--line)" />
        <text x="44" y="50" font-size="12" font-weight="700" fill="var(--fg)">3R Carangiform Mackerel (800 mm, 6.147 kg)</text>
        <path d="M52 118 Q100 84 155 112 L215 118 L275 104 L335 128" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" />
        <circle cx="155" cy="112" r="5" fill="var(--c2)" />
        <circle cx="215" cy="118" r="5" fill="var(--c2)" />
        <circle cx="275" cy="104" r="5" fill="var(--c2)" />
        <text x="44" y="162" font-size="10.5" font-family="JetBrains Mono, monospace" fill="var(--muted)">Joint phases φ = [0, -0.57, -2.35] rad</text>
        <text x="44" y="182" font-size="11" font-weight="700" fill="var(--ok)">Added-mass fit → Invariant St ≈ 0.236, η ≈ 70%</text>

        <!-- Right: Vector Triangle synthesis -->
        <rect x="382" y="28" width="270" height="174" rx="8" fill="var(--panel)" stroke="var(--c1)" stroke-width="1.6" />
        <text x="398" y="50" font-size="12" font-weight="700" fill="var(--c1)">2R Cam Phasor Triangle</text>
        <line x1="422" y1="145" x2="542" y2="145" stroke="var(--c1)" stroke-width="2.6" />
        <line x1="542" y1="145" x2="542" y2="75" stroke="var(--c2)" stroke-width="2.6" />
        <line x1="422" y1="145" x2="542" y2="75" stroke="var(--ok)" stroke-width="2.6" />
        <text x="482" y="162" font-size="10.5" fill="var(--c1)" text-anchor="middle">Link 1 (λ1∠0°)</text>
        <text x="588" y="114" font-size="10.5" fill="var(--c2)" text-anchor="middle">Target α0∠Δ</text>
        <text x="466" y="102" font-size="10.5" fill="var(--ok)" text-anchor="middle">Link 2 (λ2∠δ)</text>
        <text x="398" y="184" font-size="10.5" fill="var(--muted)">Disk offset δ = −111° locks Δ = 90°</text>
      </svg>
    `
  },

  'u7-p1-arch': {
    title: 'Dual-Rate Closed-Loop Control Architecture (MATLAB Simulatore RG / MPC)',
    caption: 'A slow 10 Hz constraint governor or NMPC shapes tail frequency f(t) inside St ∈ [0.15, 0.30] while a Harmonic EKF filters 2f ripples from the 400 Hz RK4 fish plant.',
    svgHtml: `
      <svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="188" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <text x="34" y="42" font-size="12" font-weight="700" fill="var(--fg)">Reference Speed u<tspan dy="2.5" font-size="78%">ref</tspan><tspan dy="-2.5">&#8203;</tspan> →</text>
        <rect x="190" y="34" width="165" height="62" rx="8" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2" />
        <text x="272" y="60" font-size="11.5" font-weight="700" fill="var(--accent)" text-anchor="middle">NMPC / RefGov (Ts=0.1s)</text>
        <text x="272" y="78" font-size="10" fill="var(--muted)" text-anchor="middle">Enforces 0.15 ≤ St ≤ 0.30</text>

        <line x1="355" y1="65" x2="415" y2="65" stroke="var(--accent)" stroke-width="2.2" />
        <text x="385" y="56" font-size="10.5" font-weight="700" fill="var(--c2)" text-anchor="middle">f*(t)</text>

        <rect x="418" y="34" width="215" height="62" rx="8" fill="var(--panel)" stroke="var(--c1)" stroke-width="2" />
        <text x="525" y="60" font-size="11.5" font-weight="700" fill="var(--c1)" text-anchor="middle">3R Carangiform Plant (RK4)</text>
        <text x="525" y="78" font-size="10" fill="var(--muted)" text-anchor="middle">New_Model.m (Δt = 0.0025 s)</text>

        <rect x="260" y="124" width="240" height="54" rx="8" fill="var(--warn-weak)" stroke="var(--warn)" stroke-width="1.8" />
        <text x="380" y="148" font-size="11.5" font-weight="700" fill="var(--warn)" text-anchor="middle">Harmonic EKF (heun.m)</text>
        <text x="380" y="164" font-size="10" fill="var(--fg)" text-anchor="middle">Extracts clean ū(t) from 2f ripple</text>

        <path d="M525 96 L525 151 L502 151" fill="none" stroke="var(--c5)" stroke-width="2" />
        <path d="M260 151 L130 151 L130 65 L188 65" fill="none" stroke="var(--warn)" stroke-width="2" />
      </svg>
    `
  },

  'u7-p2-rg': {
    title: 'Reference Governor Bisection vs. Unconstrained Step Strouhal Violation',
    caption: 'Jumping frequency immediately spikes St to ~0.84; 20-step bisection smoothly rides the St = 0.30 boundary until cruise speed builds.',
    svgHtml: `
      <svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="188" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <rect x="30" y="28" width="620" height="160" rx="8" fill="var(--panel)" stroke="var(--line)" />
        <rect x="65" y="96" width="560" height="44" fill="var(--ok-weak)" />
        <text x="615" y="114" font-size="10.5" font-weight="700" fill="var(--ok)" text-anchor="end">Safe Band [0.15, 0.30]</text>
        <path d="M65 118 L120 42 Q190 48 290 112 L620 116" fill="none" stroke="var(--bad)" stroke-width="2.4" stroke-dasharray="5 3" />
        <text x="155" y="54" font-size="11" font-weight="700" fill="var(--bad)">Open Step Spikes St ≈ 0.84!</text>
        <path d="M65 118 L110 98 L330 98 L620 114" fill="none" stroke="var(--accent)" stroke-width="2.8" />
        <text x="275" y="88" font-size="11" font-weight="700" fill="var(--accent)">RefGov Bisection Rides St = 0.30 Ceiling</text>
      </svg>
    `
  },

  'u7-p3-nmpc': {
    title: 'Receding Horizon NMPC (Np = 10, Nc = 2) + Rest-Launch Startup PI Handoff',
    caption: 'Below u = 0.12 m/s, dividing by near-zero speed makes St singular; Startup PI safely accelerates into cruise flow before handing off to NMPC.',
    svgHtml: `
      <svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="188" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <rect x="32" y="34" width="235" height="148" rx="8" fill="var(--warn-weak)" stroke="var(--warn)" stroke-width="1.8" />
        <text x="149" y="64" font-size="12" font-weight="700" fill="var(--warn)" text-anchor="middle">Phase A: Startup PI</text>
        <text x="149" y="86" font-size="11" fill="var(--fg)" text-anchor="middle">0 ≤ u &lt; 0.12 m/s</text>
        <text x="149" y="110" font-size="10.5" fill="var(--muted)" text-anchor="middle">Avoids St = 2Y0f/u → ∞</text>
        <text x="149" y="130" font-size="10.5" fill="var(--muted)" text-anchor="middle">launch singularity at rest</text>

        <text x="292" y="112" font-size="18" font-weight="700" fill="var(--accent)" text-anchor="middle">→</text>

        <rect x="320" y="34" width="324" height="148" rx="8" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2" />
        <text x="482" y="64" font-size="12" font-weight="700" fill="var(--accent)" text-anchor="middle">Phase B: Nonlinear MPC (u ≥ 0.12 m/s)</text>
        <text x="482" y="88" font-size="11" fill="var(--fg)" text-anchor="middle">Predicts Np = 10 steps (1.0 s) on avg_nl_model.m</text>
        <text x="482" y="112" font-size="11" fill="var(--fg)" text-anchor="middle">Optimizes 2 control moves (Nc = 2, Q = 20)</text>
        <text x="482" y="144" font-size="11.5" font-weight="700" fill="var(--ok)" text-anchor="middle">98.9% nominal / 96.8% perturbed St compliance</text>
      </svg>
    `
  },

  'u8-p1-vision': {
    title: 'Dual-UnitV2 Stereo Census Pod (8 cm Baseline) & IoU Bivalve Detection',
    caption: 'Rated to 40 m depth, quantized TFLite YOLOv8n achieves 86.9% mAP@0.5 across cluttered clam (92.9%) and mussel (80.9%) habitats.',
    svgHtml: `
      <svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="192" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <rect x="32" y="32" width="135" height="156" rx="8" fill="var(--panel)" stroke="var(--c1)" stroke-width="1.8" />
        <text x="99" y="56" font-size="11.5" font-weight="700" fill="var(--c1)" text-anchor="middle">Dual UnitV2 Pod</text>
        <circle cx="99" cy="88" r="10" fill="var(--accent)" />
        <circle cx="99" cy="144" r="10" fill="var(--accent)" />
        <line x1="99" y1="98" x2="99" y2="134" stroke="var(--c2)" stroke-width="2" />
        <text x="99" y="174" font-size="10.5" fill="var(--c2)" text-anchor="middle">b = 8 cm stereo</text>

        <!-- Stereo frustum -->
        <polygon points="167,88 355,44 355,190 167,144" fill="var(--accent-weak)" stroke="var(--accent)" stroke-dasharray="4 3" />
        <text x="272" y="120" font-size="11" font-weight="700" fill="var(--accent)" text-anchor="middle">30–40 cm Range</text>

        <!-- Detected Bounding Box -->
        <rect x="380" y="32" width="268" height="156" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.6" />
        <text x="396" y="56" font-size="12" font-weight="700" fill="var(--ok)">TFLite YOLOv8n Benchmarks</text>
        <rect x="405" y="74" width="84" height="46" rx="4" fill="var(--ok-weak)" stroke="var(--ok)" stroke-width="2" />
        <text x="447" y="101" font-size="10.5" font-weight="700" fill="var(--ok)" text-anchor="middle">Clam: 92.9%</text>
        <rect x="505" y="74" width="118" height="46" rx="4" fill="var(--c1)" fill-opacity="0.14" stroke="var(--c1)" stroke-width="2" />
        <text x="564" y="101" font-size="10.5" font-weight="700" fill="var(--c1)" text-anchor="middle">Mussel: 80.9%</text>
        <text x="396" y="150" font-size="11" fill="var(--fg)">Overall mAP@0.5: 86.9% (1,587 turbid frames)</text>
        <text x="396" y="170" font-size="10.5" fill="var(--muted)">SciURo K210 MobileNetV1: &gt;0.95 ROC-AUC</text>
      </svg>
    `
  },

  'u8-p2-rl': {
    title: 'End-to-End 50 Hz SAC Deep RL Without CPGs (Lin et al. 2025 · FishGym)',
    caption: 'By sampling raw joint torques at 50 Hz directly from state observations inside GPU LBM fluid physics, SAC discovers 180° C-flips and coast-and-glide.',
    svgHtml: `
      <svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="188" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <rect x="34" y="34" width="180" height="148" rx="8" fill="var(--panel)" stroke="var(--c5)" stroke-width="1.8" />
        <text x="124" y="60" font-size="12" font-weight="700" fill="var(--c5)" text-anchor="middle">50 Hz SAC Policy π(a|s)</text>
        <text x="124" y="88" font-size="10.5" fill="var(--fg)" text-anchor="middle">Zero hand-coded CPGs!</text>
        <text x="124" y="110" font-size="10.5" fill="var(--muted)" text-anchor="middle">Direct joint actions</text>
        <text x="124" y="132" font-size="10.5" fill="var(--muted)" text-anchor="middle">Trained in GPU FishGym</text>

        <rect x="240" y="34" width="404" height="148" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.6" />
        <text x="256" y="60" font-size="12" font-weight="700" fill="var(--ok)">Autonomous Emergent Behaviors Discovered:</text>
        <text x="256" y="90" font-size="11" fill="var(--fg)">1. Explosive 1-second 180° C-Flip Turn</text>
        <text x="256" y="114" font-size="11" fill="var(--fg)">2. High-Frequency Steady Sprint Gait</text>
        <text x="256" y="138" font-size="11" fill="var(--fg)">3. Energy-Saving Coast-and-Glide Cycles</text>
        <text x="256" y="164" font-size="11" font-weight="700" fill="var(--accent)">Zero-shot sim-to-real transfer on 145° Pentagram path!</text>
      </svg>
    `
  },

  'u9-p1-so3': {
    title: 'Geometric Control on Lie Group SO(3) vs. Euler Angle Gimbal Lock',
    caption: 'Cafaro (2023) represents 3D AUV orientation globally via 3×3 orthogonal rotation matrices Ṙ = R·ω̂ to avoid trigonometric singularities.',
    svgHtml: `
      <svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="188" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <rect x="30" y="30" width="295" height="156" rx="8" fill="var(--panel)" stroke="var(--bad)" stroke-width="1.6" />
        <text x="46" y="54" font-size="12" font-weight="700" fill="var(--bad)">Euler Angles (φ, θ, ψ)</text>
        <text x="46" y="84" font-size="11" fill="var(--fg)">Steep vertical pitch θ → ±90°:</text>
        <text x="46" y="106" font-size="11" fill="var(--bad)">Roll &amp; Yaw axes align (Gimbal Lock!)</text>
        <text x="46" y="136" font-size="10.5" fill="var(--muted)">Inverse Jacobian divides by cos(θ) → 0</text>

        <rect x="342" y="30" width="308" height="156" rx="8" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2" />
        <text x="358" y="54" font-size="12" font-weight="700" fill="var(--accent)">Lie Group SO(3) Backstepping</text>
        <text x="358" y="84" font-size="11" font-family="JetBrains Mono, monospace" fill="var(--fg)">R ∈ SO(3), RᵀR = I, det(R) = +1</text>
        <text x="358" y="108" font-size="11" fill="var(--fg)">Global smooth kinematics: Ṙ = R·ω̂</text>
        <text x="358" y="140" font-size="11" font-weight="700" fill="var(--ok)">Supports Semi-HE, BFV FHE &amp; Enc-NMPC</text>
      </svg>
    `
  },

  'u9-p2-paillier': {
    title: 'Paillier Encrypted BlueROV1 Control Loop + SanityCheck Timing Trade-Off',
    caption: 'Ciphertext addition E(m₁)·E(m₂) mod N² blocks MitM command tampering, while 128-bit (+130%) vs 256-bit (+2500%) sets real-time bandwidth bounds.',
    svgHtml: `
      <svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="652" height="192" rx="10" fill="var(--panel-2)" stroke="var(--line)" />
        <rect x="30" y="34" width="160" height="72" rx="8" fill="var(--panel)" stroke="var(--c1)" stroke-width="1.8" />
        <text x="110" y="64" font-size="11.5" font-weight="700" fill="var(--c1)" text-anchor="middle">BlueROV1 Plant</text>
        <text x="110" y="84" font-size="10" fill="var(--muted)" text-anchor="middle">Encrypt Sensor y → E(y)</text>

        <rect x="245" y="34" width="180" height="72" rx="8" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2" />
        <text x="335" y="64" font-size="11.5" font-weight="700" fill="var(--accent)" text-anchor="middle">Cloud Encrypted PID</text>
        <text x="335" y="84" font-size="10" fill="var(--fg)" text-anchor="middle">Never decrypts state!</text>

        <rect x="480" y="34" width="170" height="72" rx="8" fill="var(--ok-weak)" stroke="var(--ok)" stroke-width="2" />
        <text x="565" y="64" font-size="11.5" font-weight="700" fill="var(--ok)" text-anchor="middle">Onboard SanityCheck</text>
        <text x="565" y="84" font-size="10" fill="var(--fg)" text-anchor="middle">Drops MitM spoofs</text>

        <!-- Latency comparison bar -->
        <rect x="30" y="122" width="620" height="68" rx="8" fill="var(--panel)" stroke="var(--line)" />
        <text x="46" y="146" font-size="11.5" font-weight="700" fill="var(--fg)">DTU ASTA Latency Penalty (Cafaro et al. 2025 IFAC):</text>
        <text x="46" y="168" font-size="11" fill="var(--ok)">• 128-bit Paillier: +130% cycle time → Stable!</text>
        <text x="360" y="168" font-size="11" fill="var(--bad)">• 256-bit Paillier: +2500% jitter → Unstable lag!</text>
      </svg>
    `
  }
};
