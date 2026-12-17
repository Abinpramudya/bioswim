// Unit 1: Fish Anatomy, Swimming Modes & Basic Kinematics
import { renderInlineCite } from '../data/citations.js';
import {
  renderFormulaBlock,
  renderInteractiveSchematic,
  renderTryIt,
  renderSpecChips
} from '../ui/components.js';
import {
  BCF_MODES,
  lighthillWave,
  reynoldsNumber,
  strouhalNumber,
  costOfTransport,
  setupHiDPICanvas,
  getCanvasPalette
} from '../physics/fishMath.js';
import { recordCaseSolved } from '../data/progress.js';
import { renderPartFigure } from '../ui/illustrations.js';
import { renderDofScenarioControls } from '../ui/finMixer.js';
import { renderDofStepsBox } from '../ui/dofStepsAnim.js';

export const unit1 = {
  id: 'u1',
  num: '01',
  phase: 'Phase 1 · Swimming Foundations',
  phaseTitle: 'Phase 1 · Swimming Foundations',
  title: 'Fish Anatomy, Swimming Modes & Basic Kinematics',
  short: 'Start here: how a fish moves in 3D water (4 forces & 6-DOF fin control), which fin does what, spine waves, Strouhal number St = fA/U, and a sneak peek of every math model ahead.',
  why: 'Before sizing motors or tuning controllers on a robotic fish, you must see how water flows around a swimming body across all 6 degrees of freedom, which fin creates which force, and why every math model later in this course solves a real physical bottleneck.',
  citations: [
    'TESI_COSTA',
    'SCARADOZZI_2017_OE',
    'EVOLUZIONE_DOCX',
    'BREDER_1926',
    'GRAY_1936',
    'LIGHTHILL_1971',
    'WEBB_1984',
    'TRIANTAFYLLOU_1995',
    'SFAKIOTAKIS_1999',
    'FOSSEN_2011'
  ],
  keelPrimary: ['trig', 'algebra', 'fishswim'],

  parts: [
    {
      id: 'p1',
      title: 'Fish Body Parts & Which Fin Does What (BCF vs. MPF)',
      summary: 'Biological swimmers split into high-speed spine/caudal propulsors (BCF) and precision low-speed pectoral/median fin maneuverers (MPF).',
      bodyHtml: `
        <h3>Physical Intuition: Two Solutions to Moving Through Water</h3>
        <p>
          In terrestrial robotics, a wheel pushes against solid ground that hardly moves. Underwater, there is no floor to push against—a swimmer must grab parcels of surrounding water and accelerate them backward so that Newton’s third law pushes the body forward.
          Nearly a century ago, ichthyologist Charles Breder ${renderInlineCite('BREDER_1926', 'pp. 159–297', 'Introduced the classical taxonomy separating Body/Caudal Fin (BCF) vs. Median/Paired Fin (MPF) fish swimming.')} sorted almost every swimming species into two functional families, later mapped quantitatively into engineering trade-offs by Paul Webb ${renderInlineCite('WEBB_1984', 'pp. 72–82', 'Showed morphological specialization toward cruising (BCF tuna), rapid acceleration (pike), or low-speed maneuvering (MPF angelfish).')} and Daniele Costa ${renderInlineCite('TESI_COSTA', 'Ch. 2.1', 'Established the BCF/MPF classification baseline used to select ostraciiform, carangiform, and labriform actuators.')}.
        </p>
        <ul>
          <li><strong>Body and/or Caudal Fin (BCF):</strong> Thrust comes from bending the trunk spine and sweeping the rear caudal fin. Concentrating power in one aft propulsor keeps the forward hull streamlined and stiff, unlocking high cruising efficiency (60%–86%) and sprint acceleration.</li>
          <li><strong>Median and/or Paired Fin (MPF):</strong> Thrust comes from rowing, flapping, or undulating smaller side pectoral, dorsal, or anal fins. Keeping the main body rigid allows zero-speed hovering, backing up, and tight harbor turns down to 0.1–0.5 body lengths ${renderInlineCite('SCARADOZZI_2017_OE', 'Sec. 2', 'Benchmarked NEMO biological swimmers against 73 commercial AUVs to quantify BCF cruising vs. MPF agility.')}.</li>
        </ul>

        ${renderInteractiveSchematic({
          id: 'u1-anatomy',
          title: 'Interactive Anatomical Blueprint — Click Any Body Part to Pin Details',
          caption: 'Click any anatomical region on the fish or list to lock its engineering role, governing equation, and prototype benchmark. Hovering previews without changing your selection.',
          svgHtml: `
            <svg viewBox="0 0 680 278" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrFlowU1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0 1 L8 5 L0 9 z" fill="var(--accent)" />
                </marker>
              </defs>
              <!-- Water streamlines -->
              <path d="M620 44 C490 42, 350 48, 210 46" fill="none" stroke="var(--grid)" stroke-width="1.8" />
              <path d="M620 222 C490 224, 350 218, 210 220" fill="none" stroke="var(--grid)" stroke-width="1.8" />
              <line x1="215" y1="26" x2="96" y2="26" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#arrFlowU1)" />
              <text x="155" y="18" font-size="11" font-weight="600" fill="var(--accent)" text-anchor="middle">Forward Cruise U</text>

              <!-- Dorsal stabilizer fin with rays -->
              <path class="part-hotspot" data-part="dorsal" d="M268 72 L342 26 L388 78 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="2" />
              <line x1="292" y1="72" x2="340" y2="33" stroke="var(--accent)" stroke-width="1" opacity="0.55" />
              <line x1="318" y1="74" x2="354" y2="44" stroke="var(--accent)" stroke-width="1" opacity="0.55" />
              <line x1="344" y1="76" x2="368" y2="58" stroke="var(--accent)" stroke-width="1" opacity="0.55" />

              <!-- Pelvic & Anal trim fins -->
              <path class="part-hotspot" data-part="pelvic" d="M300 184 L352 224 L378 176 Z" fill="var(--c4)" fill-opacity="0.16" stroke="var(--c4)" stroke-width="2" />
              <path class="part-hotspot" data-part="pelvic" d="M402 172 L438 206 L456 164 Z" fill="var(--c4)" fill-opacity="0.16" stroke="var(--c4)" stroke-width="2" />

              <!-- Forebody / Rigid Electronics Hull -->
              <path class="part-hotspot is-active" data-part="forebody" d="M52 132 C90 64, 245 56, 384 82 L384 182 C245 208, 90 200, 52 132 Z" fill="var(--panel-2)" stroke="var(--c1)" stroke-width="2.2" />
              <ellipse cx="110" cy="114" rx="14" ry="14" fill="var(--panel)" stroke="var(--c1)" stroke-width="1.6" />
              <circle cx="108" cy="114" r="6" fill="var(--fg)" />
              <path d="M156 100 Q170 132 156 164" fill="none" stroke="var(--muted)" stroke-width="1.6" />
              <text x="235" y="136" font-size="11" font-weight="600" fill="var(--c1)" text-anchor="middle" pointer-events="none">Electronics &amp; Ballast Hull</text>

              <!-- Pectoral fin -->
              <path class="part-hotspot" data-part="pectoral" d="M180 154 L252 212 L166 200 Z" fill="var(--warn-weak)" stroke="var(--warn)" stroke-width="2" />
              <line x1="184" y1="162" x2="234" y2="204" stroke="var(--warn)" stroke-width="1.1" opacity="0.65" />
              <line x1="176" y1="174" x2="210" y2="202" stroke="var(--warn)" stroke-width="1.1" opacity="0.65" />

              <!-- Peduncle -->
              <path class="part-hotspot" data-part="peduncle" d="M384 82 C442 96, 482 108, 514 114 L514 150 C482 156, 442 168, 384 182 Z" fill="var(--panel-2)" stroke="var(--c5)" stroke-width="2" />

              <!-- Caudal fin with fin rays -->
              <path class="part-hotspot" data-part="caudal" d="M514 114 L622 50 L588 132 L622 214 L514 150 Z" fill="var(--ok-weak)" stroke="var(--ok)" stroke-width="2.2" />
              <line x1="516" y1="122" x2="606" y2="68" stroke="var(--ok)" stroke-width="1.1" opacity="0.65" />
              <line x1="516" y1="132" x2="586" y2="132" stroke="var(--ok)" stroke-width="1.1" opacity="0.65" />
              <line x1="516" y1="142" x2="606" y2="196" stroke="var(--ok)" stroke-width="1.1" opacity="0.65" />

              <!-- Dimension bar -->
              <line x1="52" y1="246" x2="622" y2="246" stroke="var(--muted)" stroke-width="1.4" />
              <line x1="52" y1="239" x2="52" y2="253" stroke="var(--muted)" stroke-width="1.4" />
              <line x1="622" y1="239" x2="622" y2="253" stroke="var(--muted)" stroke-width="1.4" />
              <text x="337" y="264" font-size="11.5" font-weight="600" fill="var(--muted)" text-anchor="middle" font-family="JetBrains Mono, monospace">Total Body Length L (e.g. DORI = 0.86 m, 3R Mackerel = 0.80 m)</text>
            </svg>
          `,
          legendItems: [
            {
              key: 'forebody',
              label: 'Rigid Forebody Hull',
              sym: 'L_head · Iz',
              role: 'Waterproof electronics & split-ballast housing; resists yaw recoil',
              formula: 'R_{eq} = \\lambda \\cdot H_{av}, \\quad I_z = I_{hull} + 2 m_b d_b^2',
              hardware: 'UNIVPM DORI (0.86 m, 9.2 kg) & BRAVe (1.50 m, 110 m depth)',
              desc: 'Pressure-tight front compartment containing batteries, IMU, depth sensor, and actuator motor. Keeping the anterior 50–80% rigid minimizes wetted drag and lets engineers split lead ballast outward fore/aft to cut yaw recoil by ~1/3.'
            },
            {
              key: 'peduncle',
              label: 'Caudal Peduncle',
              sym: 'x_p → L',
              role: 'Low-added-mass structural linkage driving the caudal blade',
              formula: 'y_{TW}(x,t) = (c_1 x + c_2 x^2)\\sin(kx - \\omega t)',
              hardware: 'UNIVPM 3R Mackerel Double-Cardan coaxial peduncle (±19°/joint)',
              desc: 'The slender "waist" immediately ahead of the tail fin. Narrowing the vertical cross-section sharply reduces lateral added mass (−Y_v̇) so swinging the tail transmits torque to the caudal fin without stirring extra water along the stalk.'
            },
            {
              key: 'caudal',
              label: 'Caudal (Tail) Fin',
              sym: 'c, S, A',
              role: 'Primary BCF propulsor generating 2f thrust & reverse Kármán jet',
              formula: 'St = \\frac{f \\cdot A}{U} \\in [0.25,\\, 0.35], \\quad \\eta = \\frac{\\langle F_T \\rangle U}{\\langle P_{in} \\rangle}',
              hardware: 'NACA0015 (60×20 mm flume rig, +85.9% CFD flapping peak in Alberti 2023)',
              desc: 'Main oscillatory or undulatory thrust surface at the posterior boundary x = L. Trailing-edge sweep width A and beat frequency f inject rearward fluid momentum twice per full cycle (2f) while setting the wake vortex street spacing.'
            },
            {
              key: 'pectoral',
              label: 'Pectoral Fins (MPF)',
              sym: 'γ(t), α_p(t)',
              role: 'Low-speed harbor steering, dynamic pitch trim & zero-speed hovering',
              formula: 'R_{turn} \\approx 0.53\\text{ BL (Labriform feathered rowing)}',
              hardware: 'Costa et al. (2022) 3:1 Quick-Return Glyph + 4-Spoke Geneva Thruster',
              desc: 'Paired lateral control surfaces positioned behind the gill curve. By combining backward broadside power strokes with 90°-feathered forward recovery strokes, MPF actuators pivot a robotic fish in tight harbors without propellers.'
            },
            {
              key: 'pelvic',
              label: 'Pelvic & Anal Trim Fins',
              sym: 'M_pitch · M_yaw',
              role: 'Roll-pitch trim stability and directional keel damping',
              formula: '\\dot{r} = \\frac{M_{tail}(t) - D_{yaw}(r)}{I_z - N_{\\dot{r}}}',
              hardware: 'Passive ventral hydrofoils on Guizzo Xp & Poseidrone hulls',
              desc: 'Ventral paired pelvic fins and single anal fin balance overturning hydrodynamic moments during steady swimming, preventing Munk yaw divergence and stabilizing slow-speed gliding.'
            },
            {
              key: 'dorsal',
              label: 'Dorsal Stabilizer Fin',
              sym: 'M_roll',
              role: 'Passive vertical keel opposing roll oscillation & Munk instability',
              formula: 'M_K = -(I_z - N_{\\dot{r}})\\text{ passive roll/yaw damping}',
              hardware: 'Rigid dorsal centerboard integrated on BRAVe & DORI composite shells',
              desc: 'Vertical dorsal surface aligned along the spine centerline. Like a sailboat keel, it creates restoring pressure lift whenever the body slips laterally or rolls, preserving straight-line heading without active actuators.'
            }
          ]
        })}

        <h3>Practical Robotics Takeaway</h3>
        <p>
          Pure BCF prototypes like UNIVPM’s DORI and 3R Carangiform Mackerel excel at open-water transects because batteries and sensors sit safely inside a rigid hull ahead of a single tail actuator ${renderInlineCite('EVOLUZIONE_DOCX', 'Era 1–2', 'Synthesizes how UNIVPM progressed from rigid-body ostraciiform DORI/BRAVe to flexible 3R carangiform and hybrid labriform hulls.')}. Whenever tight pipe inspection or hovering is needed, engineers bolt on MPF pectoral fins rather than forcing the tail to do sideways station-keeping.
        </p>

        ${renderTryIt({
          question: 'An autonomous benthic survey robot must transit 2 km from shore at steady speed, then turn around inside a 1 m harbor dock without thrusters sucking up silt. Which propulsive pairing matches this mission?',
          hint: 'Combine Webb’s cruising vs. maneuvering distinction.',
          solution: 'Use an efficient BCF caudal fin for the 2 km open-water transit (minimal drag and low power draw), then switch off or idle the tail and use feathered MPF pectoral fins to pivot on the spot inside the harbor.',
          answer: 'Hybrid BCF caudal cruising + MPF pectoral maneuvering (exactly the philosophy explored across Units 6 and 8).'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u6',
          partId: 'p4',
          relation: 'MPF Engineering Realization',
          note: 'See how paired pectoral fins generate 0.53 BL harbor turns without bulky propellers.',
          summary: 'Costa et al. (2022) drive a single pectoral fin through a 3:1 quick-return glyph and 90° Geneva feathering wheel.',
          formula: '\\text{Turn radius} \\approx 0.53\\text{ BL}'
        },
        {
          unitId: 'u2',
          partId: 'p3',
          relation: 'Next Design Step',
          note: 'Learn how forebody dimensions Req scale relative to caudal fin height Hav.',
          summary: 'Costa sizes streamlined AUV hulls using Req = λ·Hav to balance internal battery payload against wetted surface drag.',
          formula: 'R_{eq} = \\lambda \\cdot H_{av}'
        }
      ],
      sources: [
        { id: 'BREDER_1926', section: 'pp. 159–297', claim: 'Original biological taxonomy splitting BCF vs. MPF fish locomotion.' },
        { id: 'WEBB_1984', section: 'pp. 72–82', claim: 'Functional morphological trade-off among acceleration, cruising, and maneuvering swimmers.' },
        { id: 'TESI_COSTA', section: 'Ch. 2.1, pp. 17–24', claim: 'Engineering adaptation of BCF/MPF modes for bio-inspired AUV design.' },
        { id: 'SCARADOZZI_2017_OE', section: 'Sec. 2', claim: 'Comparative benchmarking of biological swimmers vs. 73 commercial AUVs.' }
      ]
    },

    {
      id: 'p0_physics',
      title: 'Basic Physics Underwater, 6-DOF Refresher & Fin Propulsion',
      summary: 'Why moving in water differs from wheeled robotics: neutral buoyancy, streamlines, the 6 degrees of freedom, and how individual fin forces add up to one wrench τ.',
      bodyHtml: `
        <h3>1. Living in a 3D Fluid (No Floor, No Wheels)</h3>
        <p>
          In the ocean or a river, a fish lives suspended inside a three-dimensional fluid roughly 800× denser than air. There is no solid road for tires to push against, and gravity is almost canceled by water displaced around the body ${renderInlineCite('WEBB_1984', 'pp. 72–82', 'Explains neutral buoyancy and how functional fish morphology trades cruising, maneuvering, and acceleration.')}${renderInlineCite('SFAKIOTAKIS_1999', 'Sec. II', 'Reviews aquatic propulsion forces, buoyancy equilibrium, and fin-driven controllability across swimming modes.')}.
        </p>
        <ul>
          <li><strong>Buoyancy ($B$) vs. Weight ($W$):</strong> Using an internal swim bladder (or tuned ballast in a robot), the fish keeps upward buoyancy $B$ nearly equal to body weight $W$, leaving its fins free to steer instead of constantly holding itself up. Notice that the center of buoyancy ($CB$) usually sits slightly <em>above</em> the center of gravity ($CG$)—just like a pendulum—so the fish naturally stays upright.</li>
          <li><strong>Water Flow &amp; Streamlines:</strong> Water parted at the nose must close smoothly behind the tail. Because the torso tapers gently (a teardrop cross-section), thin fluid layers hug the skin cleanly instead of breaking into a wide, energy-sapping turbulent suction wake behind the head.</li>
          <li><strong>Newton’s 3rd Law:</strong> To go forward, up, down, or sideways, a fish never “pulls” on anything—it sweeps a fin so surrounding water is accelerated in the <em>opposite</em> direction, and fluid pressure pushes the body the way it wants to go.</li>
        </ul>
        <figure class="editorial-figure">
          <div class="figure-stage">
            <svg viewBox="0 0 740 195" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arr3D_c1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c1)" /></marker>
                <marker id="arr3D_c2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c2)" /></marker>
                <marker id="arr3D_ok" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--ok)" /></marker>
                <marker id="arr3D_bad" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--bad)" /></marker>
              </defs>
              <line x1="246" y1="12" x2="246" y2="183" stroke="var(--border)" stroke-dasharray="4 4" />
              <line x1="494" y1="12" x2="494" y2="183" stroke="var(--border)" stroke-dasharray="4 4" />

              <!-- Panel A: Buoyancy vs Weight -->
              <text x="12" y="22" font-size="11" font-weight="700" fill="var(--c1)" font-family="var(--mono)">A. BUOYANCY B vs. WEIGHT W</text>
              <path d="M40 102 C62 72, 132 72, 172 90 L190 94 L212 72 L204 102 L212 132 L190 110 L172 114 C132 132, 62 132, 40 102 Z" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="1.8" />
              <ellipse cx="112" cy="91" rx="22" ry="8" fill="var(--c1)" fill-opacity="0.22" stroke="var(--c1)" stroke-dasharray="3 2" />
              <circle cx="112" cy="91" r="3" fill="var(--c1)" />
              <text x="140" y="90" font-size="9" font-weight="700" fill="var(--c1)" font-family="var(--mono)">CB</text>
              <line x1="112" y1="86" x2="112" y2="40" stroke="var(--c1)" stroke-width="2.4" marker-end="url(#arr3D_c1)" />
              <text x="120" y="52" font-size="9.5" font-weight="700" fill="var(--c1)" font-family="var(--mono)">B = ρgV (↑)</text>
              <circle cx="112" cy="111" r="3" fill="var(--c2)" />
              <text x="140" y="114" font-size="9" font-weight="700" fill="var(--c2)" font-family="var(--mono)">CG</text>
              <line x1="112" y1="116" x2="112" y2="156" stroke="var(--c2)" stroke-width="2.4" marker-end="url(#arr3D_c2)" />
              <text x="120" y="152" font-size="9.5" font-weight="700" fill="var(--c2)" font-family="var(--mono)">W = mg (↓)</text>
              <text x="123" y="177" font-size="9.5" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">CB above CG → upright pendulum</text>

              <!-- Panel B: Streamlines vs Bluff Wake -->
              <text x="260" y="22" font-size="11" font-weight="700" fill="var(--accent)" font-family="var(--mono)">B. STREAMLINES vs. BLUFF WAKE</text>
              <!-- Teardrop hull (top half) -->
              <path d="M275 44 C320 44, 340 42, 390 45 C425 48, 455 55, 480 55" fill="none" stroke="var(--c1)" stroke-width="1.3" stroke-dasharray="4 3" />
              <path d="M275 80 C320 80, 340 82, 390 79 C425 76, 455 69, 480 69" fill="none" stroke="var(--c1)" stroke-width="1.3" stroke-dasharray="4 3" />
              <path d="M292 62 C315 44, 365 46, 412 58 L432 62 L412 66 C365 78, 315 80, 292 62 Z" fill="var(--panel-2)" stroke="var(--ok)" stroke-width="1.8" />
              <text x="438" y="65" font-size="9.5" font-weight="700" fill="var(--ok)" font-family="var(--mono)">Low drag</text>
              <!-- Blunt sphere (bottom half) -->
              <circle cx="315" cy="134" r="18" fill="var(--bad-weak)" stroke="var(--bad)" stroke-width="1.8" />
              <path d="M272 118 Q312 104, 346 112" fill="none" stroke="var(--c1)" stroke-width="1.2" stroke-dasharray="4 3" />
              <path d="M272 150 Q312 164, 346 156" fill="none" stroke="var(--c1)" stroke-width="1.2" stroke-dasharray="4 3" />
              <circle cx="362" cy="124" r="6" fill="none" stroke="var(--bad)" stroke-dasharray="2 2" />
              <circle cx="378" cy="142" r="7" fill="none" stroke="var(--bad)" stroke-dasharray="2 2" />
              <text x="394" y="137" font-size="9.5" font-weight="700" fill="var(--bad)" font-family="var(--mono)">Suction wake</text>
              <text x="370" y="177" font-size="9.5" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">Teardrop body prevents flow separation</text>

              <!-- Panel C: Newton's 3rd Law -->
              <text x="508" y="22" font-size="11" font-weight="700" fill="var(--ok)" font-family="var(--mono)">C. NEWTON’S 3RD LAW IN WATER</text>
              <path d="M542 98 C562 74, 616 74, 646 90 L664 94 L684 72 L674 98 L684 124 L664 102 L646 106 C616 122, 562 122, 542 98 Z" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="1.8" />
              <line x1="536" y1="98" x2="498" y2="98" stroke="var(--ok)" stroke-width="2.6" marker-end="url(#arr3D_ok)" />
              <text x="518" y="84" font-size="9.5" font-weight="700" fill="var(--ok)" text-anchor="middle" font-family="var(--mono)">Fish +F</text>
              <line x1="686" y1="98" x2="728" y2="98" stroke="var(--c1)" stroke-width="2.6" marker-end="url(#arr3D_c1)" />
              <text x="708" y="84" font-size="9.5" font-weight="700" fill="var(--c1)" text-anchor="middle" font-family="var(--mono)">Water −F</text>
              <text x="617" y="152" font-size="9.5" fill="var(--fg)" text-anchor="middle" font-family="var(--mono)">Push water backward → body moves forward</text>
              <text x="617" y="177" font-size="9.5" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">No ground needed: momentum exchange</text>
            </svg>
          </div>
          <figcaption class="figure-caption"><strong>3D Fluid Fundamentals.</strong> (A) Swim-bladder buoyancy $B$ balances weight $W$ with $CB$ above $CG$. (B) Streamlined hulls avoid wide suction wakes. (C) Every fin acceleration pushes water opposite to desired body motion.</figcaption>
        </figure>

        <h3>2. The 6 Degrees of Freedom, Defined Once and Clearly</h3>
        <p>
          A rigid body in water can move in exactly six independent ways: it can <strong>slide</strong> along three axes and <strong>spin</strong> about the same three axes. Marine engineers attach these axes to the fish itself (the <em>body frame</em>): $x$ points out of the nose, $y$ points to the fish’s right side (starboard), and $z$ points down through the belly ${renderInlineCite('FOSSEN_2011', 'Ch. 2–3', 'Defines the body-fixed frame (x forward, y starboard, z down), pose η = [x, y, z, φ, θ, ψ]ᵀ and velocities ν = [u, v, w, p, q, r]ᵀ.')}.
        </p>
        <figure class="editorial-figure">
          <div class="figure-stage">
            <svg viewBox="0 0 740 205" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arr6_x" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--ok)" /></marker>
                <marker id="arr6_y" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c2)" /></marker>
                <marker id="arr6_z" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c1)" /></marker>
              </defs>
              <line x1="455" y1="12" x2="455" y2="192" stroke="var(--border)" stroke-dasharray="4 4" />
              <text x="14" y="22" font-size="11" font-weight="700" fill="var(--accent)" font-family="var(--mono)">FOSSEN BODY FRAME (ATTACHED TO CG): 3 SLIDES + 3 SPINS</text>

              <!-- Fish silhouette centered at (240, 102), nose pointing left-down (+x) -->
              <path d="M126 112 C156 76, 245 72, 305 88 L334 92 L364 68 L352 98 L364 128 L334 106 L305 110 C245 134, 156 134, 126 112 Z" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="2" />
              <circle cx="154" cy="103" r="3" fill="var(--fg)" />
              <!-- CG origin -->
              <circle cx="235" cy="102" r="4" fill="var(--fg)" />

              <!-- +x Surge axis (forward out nose) -->
              <line x1="235" y1="102" x2="64" y2="122" stroke="var(--ok)" stroke-width="2.6" marker-end="url(#arr6_x)" />
              <text x="58" y="114" font-size="10.5" font-weight="700" fill="var(--ok)" text-anchor="end" font-family="var(--mono)">+x Surge</text>
              <!-- Roll phi arc around +x -->
              <path d="M104 96 A 14 22 0 1 0 104 134" fill="none" stroke="var(--ok)" stroke-width="1.8" marker-end="url(#arr6_x)" />
              <text x="92" y="152" font-size="9.5" font-weight="700" fill="var(--ok)" text-anchor="middle" font-family="var(--mono)">Roll φ</text>

              <!-- +y Sway axis (starboard / into-page-right) -->
              <line x1="235" y1="102" x2="322" y2="48" stroke="var(--c2)" stroke-width="2.6" marker-end="url(#arr6_y)" />
              <text x="328" y="46" font-size="10.5" font-weight="700" fill="var(--c2)" font-family="var(--mono)">+y Sway (stbd)</text>
              <!-- Pitch theta arc around +y -->
              <path d="M286 52 A 16 14 0 1 1 312 72" fill="none" stroke="var(--c2)" stroke-width="1.8" marker-end="url(#arr6_y)" />
              <text x="322" y="76" font-size="9.5" font-weight="700" fill="var(--c2)" font-family="var(--mono)">Pitch θ</text>

              <!-- +z Heave axis (downward through belly) -->
              <line x1="235" y1="102" x2="235" y2="180" stroke="var(--c1)" stroke-width="2.6" marker-end="url(#arr6_z)" />
              <text x="244" y="180" font-size="10.5" font-weight="700" fill="var(--c1)" font-family="var(--mono)">+z Heave (down)</text>
              <!-- Yaw psi arc around +z -->
              <path d="M214 152 A 22 10 0 1 0 256 152" fill="none" stroke="var(--c1)" stroke-width="1.8" marker-end="url(#arr6_z)" />
              <text x="235" y="196" font-size="9.5" font-weight="700" fill="var(--c1)" text-anchor="middle" font-family="var(--mono)">Yaw ψ</text>

              <!-- Right side: Camera Planes Quick Map -->
              <text x="472" y="22" font-size="11" font-weight="700" fill="var(--accent)" font-family="var(--mono)">3 CAMERA PLANES COVER ALL 6 DOF</text>
              <rect x="472" y="38" width="254" height="42" rx="6" fill="var(--panel-2)" stroke="var(--border)" />
              <text x="484" y="55" font-size="10" font-weight="700" fill="var(--accent)" font-family="var(--mono)">SIDE VIEW (x–z)</text>
              <text x="484" y="70" font-size="9.5" fill="var(--fg)" font-family="var(--mono)">Surge x · Heave z · Pitch θ</text>

              <rect x="472" y="88" width="254" height="42" rx="6" fill="var(--panel-2)" stroke="var(--border)" />
              <text x="484" y="105" font-size="10" font-weight="700" fill="var(--ok)" font-family="var(--mono)">TOP VIEW (x–y)</text>
              <text x="484" y="120" font-size="9.5" fill="var(--fg)" font-family="var(--mono)">Surge x · Sway y · Yaw ψ</text>

              <rect x="472" y="138" width="254" height="42" rx="6" fill="var(--panel-2)" stroke="var(--border)" />
              <text x="484" y="155" font-size="10" font-weight="700" fill="var(--c1)" font-family="var(--mono)">REAR VIEW (y–z)</text>
              <text x="484" y="170" font-size="9.5" fill="var(--fg)" font-family="var(--mono)">Sway y · Heave z · Roll φ</text>
            </svg>
          </div>
          <figcaption class="figure-caption"><strong>6 Degrees of Freedom &amp; Camera Planes.</strong> Three body-fixed axes ($x$ forward, $y$ starboard, $z$ down) define three slides and three rotations; each 2D camera plane captures two slides and one rotation.</figcaption>
        </figure>
        <table>
          <thead>
            <tr><th>DOF</th><th>Kind</th><th>Axis (body frame)</th><th>Velocity</th><th>Everyday picture</th><th>Where to look in the mixer</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Surge</strong> $x$</td><td>slide</td><td>along $x$ (out of the nose)</td><td>$u$</td><td>walking forward</td><td>Side &amp; Top views</td></tr>
            <tr><td><strong>Sway</strong> $y$</td><td>slide</td><td>along $y$ (to the right)</td><td>$v$</td><td>side-stepping</td><td>Top &amp; Rear views</td></tr>
            <tr><td><strong>Heave</strong> $z$</td><td>slide</td><td>along $z$ (down is positive)</td><td>$w$</td><td>riding an elevator</td><td>Side &amp; Rear views</td></tr>
            <tr><td><strong>Roll</strong> $\\phi$</td><td>spin</td><td>about $x$</td><td>$p$</td><td>a plane banking; tilting your head to your shoulder</td><td>Rear view</td></tr>
            <tr><td><strong>Pitch</strong> $\\theta$</td><td>spin</td><td>about $y$</td><td>$q$</td><td>nodding “yes”</td><td>Side view</td></tr>
            <tr><td><strong>Yaw</strong> $\\psi$</td><td>spin</td><td>about $z$</td><td>$r$</td><td>shaking your head “no”</td><td>Top view</td></tr>
          </tbody>
        </table>
        <p>
          <strong>Camera rule of thumb:</strong> each view is a flat plane that holds two of the three axes. In it you can see the two slides along those axes, plus the one spin about the third axis (the one pointing straight out of the screen).
          Side view ($x$–$z$) shows surge, heave and pitch. Top view ($x$–$y$) shows surge, sway and yaw. Rear view ($y$–$z$) shows sway, heave and roll.
          Three views with three motions each cover all six DOF; every slide simply appears in two views.
        </p>
        <p>
          <strong>Sign note:</strong> the mixer’s bars label each direction in words (up/down, left/right), because Fossen’s convention puts $+z$ <em>downward</em>. In the textbook, a climb is a <em>negative</em> heave force $Z$, and a nose-up pitch is a positive $\\theta$.
        </p>

        ${renderFormulaBlock({
          title: '6-DOF Underwater Pose & Steady Force Equilibrium',
          latex: '\\boldsymbol{\\eta} = \\bigl[x,\\; y,\\; z,\\; \\phi,\\; \\theta,\\; \\psi\\bigr]^T, \\qquad \\langle F_T \\rangle = F_D \\;(\\text{steady cruise}), \\qquad B + F_{L} = W \\;(\\text{constant depth})',
          steps: [
            '1. <strong>Pose $\\boldsymbol{\\eta}$:</strong> three positions ($x, y, z$) say <em>where</em> the fish is; three angles ($\\phi, \\theta, \\psi$) say <em>which way it points</em>.',
            '2. <strong>Steady cruise:</strong> speed stops changing when mean tail thrust equals hull drag. Since drag grows like $u^2$, doubling thrust raises speed by only about $\\sqrt{2} \\approx 1.41\\times$.',
            '3. <strong>Constant depth:</strong> buoyancy plus any fin lift must balance weight. A neutral swim bladder ($B = W$) lets the fins stay idle; tilting them adds $F_L$ to climb or dive.'
          ],
          symbols: [
            { sym: '$x, y, z$', meaning: 'Surge (forward), sway (right), heave (down) position', unit: 'm', typical: 'Cruise U ≈ 0.4–1.0 m/s' },
            { sym: '$\\phi, \\theta, \\psi$', meaning: 'Roll (bank), pitch (nose up/down), yaw (heading)', unit: 'rad or °', typical: '|φ|, |ψ| recoil < 3° at steady cruise' },
            { sym: '$F_T, F_D$', meaning: 'Mean tail thrust vs. hull drag opposing motion', unit: 'N', typical: '0.2–2.5 N (robot fish)' },
            { sym: '$B, W, F_L$', meaning: 'Buoyancy, weight, and dynamic fin lift', unit: 'N', typical: 'B ≈ W ≈ 90 N (9.2 kg DORI)' }
          ],
          keelId: 'fossen',
          keelWhy: 'See how marine engineers pack these 3 slides and 3 spins into Fossen’s vector notation.'
        })}

        <h3>3. Fin Combinations: Symmetric Pairs Slide, Asymmetric Pairs Spin</h3>
        <p>
          Every fin pushes on the water at a specific point on the hull—and because that point is almost never the center of gravity ($CG$), a single fin force usually creates <em>both</em> a linear push and a rotational twist ($\\text{torque} = \\text{lever arm} \\times \\text{force}$, just like pushing a door near its handle rather than its hinges) ${renderInlineCite('SFAKIOTAKIS_1999', 'Sec. II–IV', 'Describes how caudal, pectoral, dorsal and anal fins are combined to produce thrust, lift, braking and stabilizing moments.')}${renderInlineCite('WEBB_1984', 'pp. 72–82', 'Relates fin placement and body form to braking, turning and hovering ability.')}. Fish exploit left–right symmetry to separate sliding from spinning:
        </p>
        <ul>
          <li><strong>Symmetric Pair (Both Fins Act Alike $\\implies$ Slide):</strong> When left and right pectorals both tilt up to push downward on the water, both produce upward lift ($+F_L$). Their vertical pushes <strong>add</strong> ($2F_L$ upward heave), while their equal-and-opposite side arms ($-y_p$ and $+y_p$) produce opposite roll twists that <strong>cancel</strong> ($K = 0$). <em>(Because the pectoral shoulders sit slightly ahead of $CG$ at $+r_x$, that combined $2F_L$ lift also pitches the nose up!)</em></li>
          <li><strong>Asymmetric Pair (Fins Act Opposite $\\implies$ Spin):</strong> When the left pectoral pushes up ($+F_L$) and the right pectoral pushes down ($-F_L$), their vertical lifts <strong>cancel</strong> ($+F_L - F_L = 0$, no depth change), while both twists point the <em>same</em> rotational way and <strong>add</strong> into a pure roll couple ($K = 2 y_p F_L$). The same trick steers yaw: flaring only the left pectoral creates backward drag on one side only, spinning the nose left.</li>
        </ul>
        <figure class="editorial-figure">
          <div class="figure-stage">
            <svg viewBox="0 0 740 212" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrF_c1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c1)" /></marker>
                <marker id="arrF_c2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c2)" /></marker>
                <marker id="arrF_ok" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--ok)" /></marker>
              </defs>
              <line x1="370" y1="12" x2="370" y2="200" stroke="var(--border)" stroke-dasharray="4 4" />

              <!-- Panel A: Symmetric Pair -> Slide (Forces Add, Roll Cancels) -->
              <text x="16" y="24" font-size="11" font-weight="700" fill="var(--ok)" font-family="var(--mono)">A. SYMMETRIC PAIR → PURE SLIDE (REAR y–z)</text>
              <text x="16" y="38" font-size="9.5" fill="var(--muted)" font-family="var(--mono)">Both pectorals tilt up (+F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> left, +F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> right)</text>

              <!-- Rear hull cross-section A -->
              <path d="M182 82 L185 52 L188 82 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.4" />
              <path d="M183 142 L185 162 L187 142 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.4" />
              <ellipse cx="185" cy="112" rx="22" ry="30" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="1.8" />
              <circle cx="185" cy="112" r="3.5" fill="var(--c2)" />
              <text x="185" y="103" font-size="8.5" font-weight="700" fill="var(--c2)" text-anchor="middle" font-family="var(--mono)">CG</text>
              <!-- Wings A -->
              <path d="M163 114 L104 118 L104 124 L163 120 Z" fill="var(--c1-weak, var(--accent-weak))" stroke="var(--c1)" stroke-width="1.6" />
              <path d="M207 114 L266 118 L266 124 L207 120 Z" fill="var(--c1-weak, var(--accent-weak))" stroke="var(--c1)" stroke-width="1.6" />
              <!-- Lever arm lines A -->
              <line x1="112" y1="132" x2="185" y2="132" stroke="var(--muted)" stroke-dasharray="2 2" />
              <text x="148" y="144" font-size="9" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">−y<tspan dy="2.5" font-size="78%">p</tspan><tspan dy="-2.5">&#8203;</tspan></text>
              <line x1="185" y1="132" x2="258" y2="132" stroke="var(--muted)" stroke-dasharray="2 2" />
              <text x="222" y="144" font-size="9" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">+y<tspan dy="2.5" font-size="78%">p</tspan><tspan dy="-2.5">&#8203;</tspan></text>
              <!-- Upward lift arrows A -->
              <line x1="112" y1="112" x2="112" y2="58" stroke="var(--ok)" stroke-width="2.5" marker-end="url(#arrF_ok)" />
              <text x="102" y="72" font-size="10" font-weight="700" fill="var(--ok)" text-anchor="end" font-family="var(--mono)">+F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> (↑)</text>
              <line x1="258" y1="112" x2="258" y2="58" stroke="var(--ok)" stroke-width="2.5" marker-end="url(#arrF_ok)" />
              <text x="268" y="72" font-size="10" font-weight="700" fill="var(--ok)" font-family="var(--mono)">+F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> (↑)</text>
              <!-- Summary A -->
              <text x="185" y="182" font-size="10" font-weight="700" fill="var(--ok)" text-anchor="middle" font-family="var(--mono)">Heave Z = 2·F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> (adds) · Roll K = 0 (cancels)</text>
              <text x="185" y="198" font-size="9" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">Plus nose-up Pitch M = r<tspan dy="2.5" font-size="78%">x</tspan><tspan dy="-2.5">&#8203;</tspan>·(2F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan>) ahead of CG</text>

              <!-- Panel B: Asymmetric Pair -> Pure Spin (Forces Cancel, Twists Add) -->
              <text x="386" y="24" font-size="11" font-weight="700" fill="var(--c2)" font-family="var(--mono)">B. ASYMMETRIC PAIR → PURE SPIN (REAR y–z)</text>
              <text x="386" y="38" font-size="9.5" fill="var(--muted)" font-family="var(--mono)">Left tilts up (+F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan>), right tilts down (−F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan>)</text>

              <!-- Rear hull cross-section B -->
              <path d="M552 82 L555 52 L558 82 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.4" />
              <path d="M553 142 L555 162 L557 142 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.4" />
              <ellipse cx="555" cy="112" rx="22" ry="30" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="1.8" />
              <circle cx="555" cy="112" r="3.5" fill="var(--c2)" />
              <text x="555" y="103" font-size="8.5" font-weight="700" fill="var(--c2)" text-anchor="middle" font-family="var(--mono)">CG</text>
              <!-- Wings B -->
              <path d="M533 114 L474 118 L474 124 L533 120 Z" fill="var(--c1-weak, var(--accent-weak))" stroke="var(--c1)" stroke-width="1.6" />
              <path d="M577 114 L636 118 L636 124 L577 120 Z" fill="var(--c1-weak, var(--accent-weak))" stroke="var(--c1)" stroke-width="1.6" />
              <!-- Left UP arrow (+F_L) -->
              <line x1="482" y1="112" x2="482" y2="58" stroke="var(--ok)" stroke-width="2.5" marker-end="url(#arrF_ok)" />
              <text x="472" y="72" font-size="10" font-weight="700" fill="var(--ok)" text-anchor="end" font-family="var(--mono)">+F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> (↑)</text>
              <!-- Right DOWN arrow (-F_L) -->
              <line x1="628" y1="126" x2="628" y2="164" stroke="var(--c2)" stroke-width="2.5" marker-end="url(#arrF_c2)" />
              <text x="638" y="152" font-size="10" font-weight="700" fill="var(--c2)" font-family="var(--mono)">−F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> (↓)</text>
              <!-- Clockwise Roll Couple arc around CG -->
              <path d="M525 78 A 34 34 0 0 1 585 78" fill="none" stroke="var(--c2)" stroke-width="2.2" marker-end="url(#arrF_c2)" />
              <text x="594" y="72" font-size="10" font-weight="700" fill="var(--c2)" font-family="var(--mono)">Roll K = 2·y<tspan dy="2.5" font-size="78%">p</tspan><tspan dy="-2.5">&#8203;</tspan>·F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan></text>
              <!-- Summary B -->
              <text x="555" y="182" font-size="10" font-weight="700" fill="var(--c2)" text-anchor="middle" font-family="var(--mono)">Heave Z = 0 (cancels) · Roll K = 2·y<tspan dy="2.5" font-size="78%">p</tspan><tspan dy="-2.5">&#8203;</tspan>·F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> (adds)</text>
              <text x="555" y="198" font-size="9" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">Pure banking couple — same principle for Yaw turns</text>
            </svg>
          </div>
          <figcaption class="figure-caption"><strong>Symmetric vs. Asymmetric Fin Pairs.</strong> (A) Identical fin deflections add linear forces while canceling side-to-side roll. (B) Opposite fin deflections cancel net lift and add into a pure rotational couple.</figcaption>
        </figure>

        ${renderFormulaBlock({
          title: 'Fin Superposition: How Separate Fins Add Up to One 6-DOF Wrench',
          latex: '\\boldsymbol{\\tau} = \\begin{bmatrix} X \\\\ Y \\\\ Z \\\\ K \\\\ M \\\\ N \\end{bmatrix} = \\sum_{i\\,\\in\\,\\text{fins}} \\begin{bmatrix} \\mathbf{F}_i \\\\ \\mathbf{r}_i \\times \\mathbf{F}_i \\end{bmatrix}',
          steps: [
            '1. <strong>Top half (forces $X, Y, Z$) add directly.</strong> Two pectorals tilted up both push up, so heave adds. Their roll twists are equal and opposite, so roll cancels.',
            '2. <strong>Bottom half (moments $K, M, N$) = lever arm × force.</strong> The pectorals sit ahead of the CG ($r_x \\gt 0$), so their lift also pitches the nose. A fin that sits out to one side ($r_y \\neq 0$) also rolls or yaws the body.',
            '3. <strong>This $\\boldsymbol{\\tau}$ is the right-hand side of Fossen’s 6-DOF equation</strong> in Unit 05. The mixer’s bars are a qualitative, normalized preview of exactly this vector.'
          ],
          symbols: [
            { sym: '$\\boldsymbol{\\tau}$', meaning: 'Fin wrench: three forces (X, Y, Z) and three moments (K, M, N)', unit: 'N, N·m', typical: 'Shown normalized in the mixer bars' },
            { sym: '$\\mathbf{F}_i$', meaning: 'Force from fin i (thrust, lift, or drag)', unit: 'N', typical: '0.1–2 N per fin (robot scale)' },
            { sym: '$\\mathbf{r}_i$', meaning: 'Position of fin i measured from the CG', unit: 'm', typical: 'Pectorals ≈ 0.15–0.25 m ahead, ±0.05 m to the side' },
            { sym: '$\\mathbf{r}_i \\times \\mathbf{F}_i$', meaning: 'Moment (twist) that fin i produces about the CG', unit: 'N·m', typical: '0.01–0.3 N·m' }
          ],
          keelId: 'vectors',
          keelWhy: 'Practice the cross product r × F: it is exactly how an off-centre fin force becomes roll, pitch, or yaw.'
        })}


        <h3>4. Sneak Peek: Why Each Math Model Matters</h3>
        <p>
          Every interaction you just explored turns into a dedicated mathematical tool across Units 1–7 ${renderInlineCite('TESI_COSTA', 'Ch. 1–6', 'Connects biological propulsion mechanics sequentially into kinematics, added-mass sizing, cam mechanics, 6-DOF multibody simulation, and multi-joint foils.')}:
        </p>

        <table>
          <thead>
            <tr><th>What You Saw in Water</th><th>The Math Model Ahead</th><th>Why Engineers Need It</th><th>Study It Here</th></tr>
          </thead>
          <tbody>
            <tr><td>Tail wave sliding backward</td><td><strong>Lighthill Wave $y(x,t)$</strong> &amp; <strong>Strouhal $St = fA/U$</strong></td><td>Predicts cruise speed and locks the wake inside $St \\in [0.25, 0.35]$ so thrust doesn’t waste energy churning sideways.</td><td><a href="#/u/u1/p/p2">§01.4–§01.5</a></td></tr>
            <tr><td>Heavy water hugging accelerating fins</td><td><strong>Added Mass $I_{am}$ &amp; Torsion Spring $k^*$</strong></td><td>Water moved by DORI’s fin acts 16.7× heavier than the metal fin itself; tuning a spring cancels braking losses by ~10%.</td><td><a href="#/u/u2">Unit 02</a> · <a href="#/u/u3">Unit 03</a></td></tr>
            <tr><td>Nose turning &amp; rolling every beat</td><td><strong>Fossen 6-DOF $(M_{RB}+M_A)\\dot{\\nu} + C\\nu + D\\nu + g(\\eta) = \\tau$</strong></td><td>Couples surge, sway, heave, roll, pitch, and yaw recoil ($|ψ|$) so ballast splitting and controllers keep sensors steady.</td><td><a href="#/u/u5">Unit 05</a></td></tr>
            <tr><td>Pectoral/lunate fins tilting for climb or thrust</td><td><strong>Effective Angle of Attack $\\alpha_i(t)$</strong></td><td>Avoids dynamic stall when flapping fast so lift stays attached and reaches up to 85.9% hydro efficiency.</td><td><a href="#/u/u6">Unit 06</a></td></tr>
            <tr><td>Changing cruise speed safely in real time</td><td><strong>Averaged Surge Model + NMPC &amp; Ref. Governor</strong></td><td>Keeps frequency $f$ inside safe $St$ bounds during commands so sudden steps don’t stall the tail ($St \\to 0.84$).</td><td><a href="#/u/u7">Unit 07</a></td></tr>
          </tbody>
        </table>


      `,
            crossRefs: [
        {
          unitId: 'u5',
          partId: 'p2',
          relation: 'Full 6-DOF Matrix Equation',
          note: 'Jump ahead when ready to see every force and moment from this view written in Fossen’s 6-DOF matrix form.',
          summary: 'Fossen unites rigid-body inertia, fluid added mass, Coriolis Munk moments, and quadratic drag in one vector equation.',
          formula: '(M_{RB} + M_A)\\dot{\\nu} + (C_{RB}(\\nu) + C_A(\\nu))\\nu + D(\\nu)\\nu + g(\\eta) = \\tau_{tail}(t)'
        },
        {
          unitId: 'u6',
          partId: 'p4',
          relation: 'Pectoral Mechanical Actuation',
          note: 'See how Costa builds motorized pectoral fins for feathered turning and 3D pitch/heave control.',
          summary: 'A single-motor 3:1 quick-return glyph + 90° Geneva wheel drives broadside power strokes and edge-on recovery.',
          formula: 'R_{turn} \\approx 0.53\\text{ BL}'
        }
      ],
      sources: [
        { id: 'BREDER_1926', section: 'pp. 159–297', claim: 'Baseline swimming locomotion taxonomy and fin force roles.' },
        { id: 'WEBB_1984', section: 'pp. 72–82', claim: 'Buoyancy, body streamlining, and functional propulsion specialization.' },
        { id: 'SFAKIOTAKIS_1999', section: 'Sec. II', claim: 'Hydrodynamic forces, fin-based control surfaces, and 6-DOF swimming survey.' },
        { id: 'FOSSEN_2011', section: 'Ch. 2–3', claim: 'Standard 6-DOF pose η = [x,y,z,φ,θ,ψ]ᵀ and hydrostatic/hydrodynamic force balance.' },
        { id: 'TESI_COSTA', section: 'Ch. 1–2', claim: 'From biological swimming mechanics to UNIVPM bio-inspired AUV architecture.' }
      ]
    },
    {
      id: 'p0_dof',
      title: '6-DOF Movements: Split Simulators, Physics & Full Sandbox',
      summary: 'Explore each of the 6 degrees of freedom with its own live two-plane simulator and physics diagram—then combine all fins freely in the full sandbox at the bottom.',
      bodyHtml: `
        <p>
          Below, each swimming movement has its own focused two-plane simulator paired with its governing fluid diagram. Experiment with one motion at a time first, then scroll to the <strong>Full 6-DOF Fin Sandbox</strong> at the bottom to mix any combination of fins.
        </p>
        <h3>1. Surge ($+x$) &amp; Braking ($-x$): Jet Momentum vs. Quadratic Drag</h3>
        <p>
          When the caudal tail beats, it traps a parcel of water and accelerates it rearward faster than the fish moves forward. By Newton’s 2nd law, thrust equals the water mass flow rate times that velocity jump (<strong>Formula 1a</strong>). Meanwhile, skin friction and wake pressure combine into quadratic hull drag (<strong>Formula 1b</strong>). At steady cruise, thrust balances drag—so doubling your speed requires $4\\times$ the thrust and $8\\times$ the mechanical power. To brake rapidly, flaring both pectorals perpendicular to the flow jumps drag area $C_D S$ by an order of magnitude, converting forward momentum into broadside eddies.
        </p>
        ${renderDofStepsBox('surge')}
        <figure class="editorial-figure">
          <div class="figure-stage">
            <canvas data-dof-sim="surge" width="800" height="262"></canvas>
            ${renderDofScenarioControls('surge')}
          </div>
          <figcaption class="figure-caption"><strong>Live Surge &amp; Braking Simulator (Side x–z + Top x–y).</strong> Switch between Cruise, Sprint, and Brake to watch tail jet momentum vs. flared pectoral drag.</figcaption>
        </figure>
        <figure class="editorial-figure">
          <div class="figure-stage">
            <svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrS_ok" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--ok)" /></marker>
                <marker id="arrS_bad" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--bad)" /></marker>
                <marker id="arrS_c1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c1)" /></marker>
              </defs>
              <line x1="360" y1="12" x2="360" y2="178" stroke="var(--border)" stroke-dasharray="4 4" />
              <!-- Left: Cruise Surge -->
              <text x="16" y="22" font-size="11.5" font-weight="700" fill="var(--accent)" font-family="var(--mono)">A. CRUISE SURGE (+x): F<tspan dy="2.5" font-size="78%">T</tspan><tspan dy="-2.5">&#8203;</tspan> = F<tspan dy="2.5" font-size="78%">D</tspan><tspan dy="-2.5">&#8203;</tspan></text>
              <path d="M340 52 C240 46, 150 56, 40 52" fill="none" stroke="var(--c1)" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.65" />
              <path d="M340 138 C240 144, 150 134, 40 138" fill="none" stroke="var(--c1)" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.65" />
              <path d="M95 95 C120 62, 195 62, 240 84 L258 88 L286 64 L276 95 L286 126 L258 102 L240 106 C195 128, 120 128, 95 95 Z" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="2" />
              <circle cx="118" cy="87" r="3" fill="var(--fg)" />
              <line x1="88" y1="95" x2="26" y2="95" stroke="var(--ok)" stroke-width="2.6" marker-end="url(#arrS_ok)" />
              <text x="55" y="84" font-size="10.5" font-weight="700" fill="var(--ok)" text-anchor="middle" font-family="var(--mono)">F<tspan dy="2.5" font-size="78%">T</tspan><tspan dy="-2.5">&#8203;</tspan> (Thrust)</text>
              <line x1="292" y1="95" x2="346" y2="95" stroke="var(--c1)" stroke-width="2.2" marker-end="url(#arrS_c1)" />
              <text x="316" y="83" font-size="10" font-weight="600" fill="var(--c1)" text-anchor="middle" font-family="var(--mono)">Jet v<tspan dy="2.5" font-size="78%">j</tspan><tspan dy="-2.5">&#8203;</tspan> &gt; U</text>
              <text x="180" y="166" font-size="10" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">Streamlined hull keeps C<tspan dy="2.5" font-size="78%">D</tspan><tspan dy="-2.5">&#8203;</tspan> low · T = ṁ(v<tspan dy="2.5" font-size="78%">j</tspan><tspan dy="-2.5">&#8203;</tspan> − U)</text>
              <!-- Right: Flared Brake -->
              <text x="378" y="22" font-size="11.5" font-weight="700" fill="var(--bad)" font-family="var(--mono)">B. BRAKE (−x): FLARED PECTORAL DRAG</text>
              <path d="M465 95 C490 65, 560 65, 605 85 L624 89 L648 68 L640 95 L648 122 L624 101 L605 105 C560 125, 490 125, 465 95 Z" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="2" />
              <circle cx="488" cy="87" r="3" fill="var(--fg)" />
              <!-- Flared broadside pectorals (top view cues) -->
              <path d="M518 72 L528 38 L538 72 Z" fill="var(--bad-weak)" stroke="var(--bad)" stroke-width="2" />
              <path d="M518 118 L528 152 L538 118 Z" fill="var(--bad-weak)" stroke="var(--bad)" stroke-width="2" />
              <line x1="538" y1="54" x2="606" y2="54" stroke="var(--bad)" stroke-width="2.4" marker-end="url(#arrS_bad)" />
              <line x1="538" y1="136" x2="606" y2="136" stroke="var(--bad)" stroke-width="2.4" marker-end="url(#arrS_bad)" />
              <text x="615" y="58" font-size="10.5" font-weight="700" fill="var(--bad)" font-family="var(--mono)">F<tspan dy="2.5" font-size="78%">D</tspan><tspan dy="-2.5">&#8203;</tspan> = ½ρC<tspan dy="2.5" font-size="78%">D</tspan><tspan dy="-2.5">&#8203;</tspan> S u²</text>
              <text x="615" y="140" font-size="10" fill="var(--bad)" font-family="var(--mono)">Broadside eddies</text>
              <text x="545" y="166" font-size="10" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">Flaring pectorals spikes frontal area S and C<tspan dy="2.5" font-size="78%">D</tspan><tspan dy="-2.5">&#8203;</tspan></text>
            </svg>
          </div>
          <figcaption class="figure-caption"><strong>Surge &amp; Braking Physics.</strong> Forward speed settles where caudal jet momentum balances quadratic hull drag; flaring pectorals spikes $C_D S$ to stop quickly.</figcaption>
        </figure>


        <h3>2. Heave ($z$) &amp; Pitch ($\\theta$): Hydrofoil Lift Ahead of the CG + Swim Bladder</h3>
        <p>
          How does a cruising fish climb or dive without waiting to inflate its swim bladder? Its paired pectoral fins act like underwater airplane wings (hydrofoils). Tilting the leading edge upward at angle of attack $\\alpha$ against oncoming flow deflects water downward, creating upward lift ahead of the $CG$ (<strong>Formula 2a</strong>). Because the pectoral shoulder sits forward of the $CG$ by distance $r_x$, that upward lift also pitches the nose up, aiming tail thrust along the climb. At zero forward speed ($U = 0$), foil lift vanishes, so vertical depth changes must rely on swim-bladder volume ($B$ vs. $W$) or active rowing.
        </p>
        ${renderDofStepsBox('heave')}
        <figure class="editorial-figure">
          <div class="figure-stage">
            <canvas data-dof-sim="heave" width="800" height="262"></canvas>
            ${renderDofScenarioControls('heave')}
          </div>
          <figcaption class="figure-caption"><strong>Live Heave &amp; Pitch Simulator (Side x–z + Rear y–z).</strong> Switch between Climb, Dive, and Swim Bladder Rise to compare forward-flow foil lift against static buoyancy.</figcaption>
        </figure>
        <figure class="editorial-figure">
          <div class="figure-stage">
            <svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrH_c1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c1)" /></marker>
                <marker id="arrH_ok" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--ok)" /></marker>
                <marker id="arrH_c2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c2)" /></marker>
              </defs>
              <line x1="395" y1="12" x2="395" y2="178" stroke="var(--border)" stroke-dasharray="4 4" />
              <!-- Left: Dynamic Foil Lift + Pitch -->
              <text x="16" y="22" font-size="11.5" font-weight="700" fill="var(--accent)" font-family="var(--mono)">A. DYNAMIC CLIMB (SIDE x–z): FOIL LIFT + PITCH</text>
              <g transform="translate(190,104) rotate(12)">
                <path d="M-110 0 C-82 -34, 8 -34, 58 -14 L82 -8 L112 -32 L98 0 L112 32 L82 8 L58 14 C8 34, -82 34, -110 0 Z" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="2" />
                <circle cx="-80" cy="-10" r="3" fill="var(--fg)" />
                <circle cx="-12" cy="4" r="3.8" fill="var(--c2)" />
                <text x="-4" y="16" font-size="9.5" font-weight="700" fill="var(--c2)" font-family="var(--mono)">CG</text>
                <!-- Tilted pectoral foil -->
                <path d="M-56 10 L-20 22 L-48 28 Z" fill="var(--c1-weak, var(--accent-weak))" stroke="var(--c1)" stroke-width="2" />
              </g>
              <line x1="146" y1="112" x2="146" y2="52" stroke="var(--c1)" stroke-width="2.6" marker-end="url(#arrH_c1)" />
              <text x="136" y="54" font-size="10.5" font-weight="700" fill="var(--c1)" text-anchor="end" font-family="var(--mono)">Lift F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> (↑)</text>
              <text x="136" y="68" font-size="9.5" fill="var(--c1)" text-anchor="end" font-family="var(--mono)">Moment M = r<tspan dy="2.5" font-size="78%">x</tspan><tspan dy="-2.5">&#8203;</tspan>·F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan></text>
              <!-- Downwash arrow behind tilted pectoral -->
              <line x1="158" y1="128" x2="215" y2="156" stroke="var(--ok)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arrH_ok)" />
              <text x="222" y="158" font-size="9.5" fill="var(--ok)" font-family="var(--mono)">Downwash Δv<tspan dy="2.5" font-size="78%">z</tspan><tspan dy="-2.5">&#8203;</tspan></text>
              <text x="195" y="176" font-size="10" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> = ½ρC<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan>(α)S U² (needs forward flow U &gt; 0)</text>
              <!-- Right: Hydrostatic Swim Bladder -->
              <text x="414" y="22" font-size="11.5" font-weight="700" fill="var(--c1)" font-family="var(--mono)">B. HYDROSTATIC DEPTH (U = 0): B vs. W</text>
              <path d="M445 104 C470 72, 550 72, 595 92 L615 96 L640 72 L630 104 L640 136 L615 112 L595 116 C550 136, 470 136, 445 104 Z" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="2" />
              <ellipse cx="525" cy="94" rx="26" ry="9" fill="var(--c1)" fill-opacity="0.22" stroke="var(--c1)" stroke-dasharray="3 2" />
              <text x="525" y="97" font-size="8.5" font-weight="600" fill="var(--c1)" text-anchor="middle" font-family="var(--mono)">Bladder</text>
              <line x1="525" y1="84" x2="525" y2="42" stroke="var(--c1)" stroke-width="2.4" marker-end="url(#arrH_c1)" />
              <text x="534" y="54" font-size="10" font-weight="700" fill="var(--c1)" font-family="var(--mono)">Buoyancy B = ρgV</text>
              <line x1="525" y1="124" x2="525" y2="160" stroke="var(--c2)" stroke-width="2.4" marker-end="url(#arrH_c2)" />
              <text x="534" y="156" font-size="10" font-weight="700" fill="var(--c2)" font-family="var(--mono)">Weight W = mg</text>
              <text x="558" y="176" font-size="10" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">Neutral when B = W · Inflating rises even at U = 0</text>
            </svg>
          </div>
          <figcaption class="figure-caption"><strong>Heave &amp; Pitch Physics.</strong> Tilting pectorals deflect oncoming flow $U$ to create lift $F_L$ ahead of $CG$, pitching the nose and climbing; the swim bladder trims static buoyancy $B$ vs. $W$.</figcaption>
        </figure>


        <h3>3. Yaw ($\\psi$) &amp; Sway ($y$): Lever-Arm Turning Torque &amp; Lateral Added Mass</h3>
        <p>
          To steer left or right in the horizontal $x$–$y$ plane, the fish combines tail side force at long rear arm $x_t$ with inside pectoral drag at lateral arm $y_p$ to generate yaw torque (<strong>Formula 3a</strong>). Both twist the nose in the exact same direction! Whenever the body turns or slips sideways, the tall vertical side of the hull must shove a wide cylinder of water out of the way—producing lateral <strong>added mass</strong> roughly $10\\times$ larger than longitudinal added mass, which prevents sideways skidding and lets the nose carve cleanly into the turn.
        </p>
        ${renderDofStepsBox('yaw')}
        <figure class="editorial-figure">
          <div class="figure-stage">
            <canvas data-dof-sim="yaw" width="800" height="262"></canvas>
            ${renderDofScenarioControls('yaw')}
          </div>
          <figcaption class="figure-caption"><strong>Live Yaw &amp; Sway Simulator (Top x–y + Rear y–z).</strong> Switch between Left Turn, Right Turn, and Keels Folded to see tail side force, pectoral drag, and roll/yaw recoil.</figcaption>
        </figure>
        <figure class="editorial-figure">
          <div class="figure-stage">
            <svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrY_c2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c2)" /></marker>
                <marker id="arrY_bad" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--bad)" /></marker>
                <marker id="arrY_acc" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--accent)" /></marker>
              </defs>
              <text x="16" y="22" font-size="11.5" font-weight="700" fill="var(--accent)" font-family="var(--mono)">TOP-DOWN TURN LEFT (x–y): YAW MOMENT N = x<tspan dy="2.5" font-size="78%">t</tspan><tspan dy="-2.5">&#8203;</tspan>·F<tspan dy="2.5" font-size="78%">tail</tspan><tspan dy="-2.5">&#8203;</tspan> + y<tspan dy="2.5" font-size="78%">p</tspan><tspan dy="-2.5">&#8203;</tspan>·F<tspan dy="2.5" font-size="78%">pec</tspan><tspan dy="-2.5">&#8203;</tspan></text>
              <!-- Curved turning trajectory -->
              <path d="M220 96 Q125 96, 65 144" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arrY_acc)" />
              <text x="64" y="160" font-size="10" font-weight="600" fill="var(--accent)" font-family="var(--mono)">Carved path (Yaw −ψ)</text>
              <!-- Dorsal hull curving tail to right (+y starboard) to push nose left -->
              <path d="M225 96 C255 68, 345 72, 415 88 C455 96, 488 112, 514 134 L506 140 C482 122, 452 108, 412 104 C345 116, 255 124, 225 96 Z" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="2" />
              <circle cx="252" cy="88" r="2.8" fill="var(--fg)" />
              <circle cx="252" cy="104" r="2.8" fill="var(--fg)" />
              <!-- CG marker -->
              <circle cx="332" cy="96" r="4" fill="var(--c2)" />
              <text x="332" y="86" font-size="9.5" font-weight="700" fill="var(--c2)" text-anchor="middle" font-family="var(--mono)">CG</text>
              <!-- Flared inside (left/port) pectoral fin at bottom -->
              <path d="M286 113 L296 148 L308 112 Z" fill="var(--bad-weak)" stroke="var(--bad)" stroke-width="2" />
              <line x1="306" y1="138" x2="368" y2="138" stroke="var(--bad)" stroke-width="2.4" marker-end="url(#arrY_bad)" />
              <text x="376" y="142" font-size="10" font-weight="700" fill="var(--bad)" font-family="var(--mono)">Inside Pec Drag F<tspan dy="2.5" font-size="78%">pec</tspan><tspan dy="-2.5">&#8203;</tspan> (arm y<tspan dy="2.5" font-size="78%">p</tspan><tspan dy="-2.5">&#8203;</tspan>)</text>
              <!-- Tail side force pushing rear up/right so nose swings left -->
              <line x1="504" y1="128" x2="504" y2="62" stroke="var(--c2)" stroke-width="2.6" marker-end="url(#arrY_c2)" />
              <text x="514" y="76" font-size="10.5" font-weight="700" fill="var(--c2)" font-family="var(--mono)">Tail Side Force F<tspan dy="2.5" font-size="78%">tail</tspan><tspan dy="-2.5">&#8203;</tspan></text>
              <text x="514" y="90" font-size="9.5" fill="var(--c2)" font-family="var(--mono)">Rear lever arm x<tspan dy="2.5" font-size="78%">t</tspan><tspan dy="-2.5">&#8203;</tspan></text>
              <!-- Lateral added mass cue -->
              <text x="560" y="164" font-size="9.5" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">Broadside added mass (−Y<tspan dy="2.5" font-size="78%">v̇</tspan><tspan dy="-2.5">&#8203;</tspan>) limits sideways skid</text>
            </svg>
          </div>
          <figcaption class="figure-caption"><strong>Yaw &amp; Sway Physics.</strong> Tail side force at rear arm $x_t$ and inside pectoral drag at lateral arm $y_p$ combine into a single turning torque $N$, while lateral added mass prevents excessive skidding.</figcaption>
        </figure>


        <h3>4. Roll ($\\phi$): Passive Gravity Pendulum, Keel Damping &amp; Active Banking</h3>
        <p>
          Look at the fish from directly behind (rear $y$–$z$ plane). Most fish stay upright passively because the center of buoyancy ($CB$) sits above the center of gravity ($CG$): any roll tilt separates $B$ and $W$ horizontally into a restoring pendulum couple, while dorsal and anal keels damp rotation (<strong>Formula 4a</strong>). When the fish intentionally banks into a turn, opposite left/right pectoral lifts cancel net heave and add into a pure roll torque.
        </p>
        ${renderDofStepsBox('roll')}
        <figure class="editorial-figure">
          <div class="figure-stage">
            <canvas data-dof-sim="roll" width="800" height="262"></canvas>
            ${renderDofScenarioControls('roll')}
          </div>
          <figcaption class="figure-caption"><strong>Live Roll Simulator (Rear y–z + Side x–z).</strong> Switch between Bank Right, Bank Left, and Passive Upright to see CB above CG righting and pure opposite-fin couples.</figcaption>
        </figure>
        <figure class="editorial-figure">
          <div class="figure-stage">
            <svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrR_c1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c1)" /></marker>
                <marker id="arrR_c2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c2)" /></marker>
                <marker id="arrR_ok" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--ok)" /></marker>
              </defs>
              <line x1="360" y1="12" x2="360" y2="178" stroke="var(--border)" stroke-dasharray="4 4" />
              <!-- Left: Passive Righting Pendulum -->
              <text x="16" y="22" font-size="11.5" font-weight="700" fill="var(--accent)" font-family="var(--mono)">A. PASSIVE ROLL RIGHTING (REAR y–z)</text>
              <g transform="translate(175,104) rotate(22)">
                <path d="M-3 -32 L0 -68 L3 -32 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.6" />
                <path d="M-2.5 32 L0 56 L2.5 32 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.6" />
                <ellipse cx="0" cy="0" rx="22" ry="32" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="2" />
              </g>
              <!-- World-space CB (shifted right-up) and CG (shifted left-down) -->
              <circle cx="180" cy="91" r="3.5" fill="var(--c1)" />
              <line x1="180" y1="87" x2="180" y2="42" stroke="var(--c1)" stroke-width="2.4" marker-end="url(#arrR_c1)" />
              <text x="190" y="54" font-size="10" font-weight="700" fill="var(--c1)" font-family="var(--mono)">B (at CB)</text>
              <circle cx="170" cy="117" r="3.5" fill="var(--c2)" />
              <line x1="170" y1="121" x2="170" y2="162" stroke="var(--c2)" stroke-width="2.4" marker-end="url(#arrR_c2)" />
              <text x="160" y="156" font-size="10" font-weight="700" fill="var(--c2)" text-anchor="end" font-family="var(--mono)">W (at CG)</text>
              <text x="208" y="106" font-size="9.5" fill="var(--muted)" font-family="var(--mono)">Offset arm z<tspan dy="2.5" font-size="78%">BG</tspan><tspan dy="-2.5">&#8203;</tspan>·sin φ</text>
              <text x="208" y="120" font-size="9.5" fill="var(--ok)" font-family="var(--mono)">↺ Restores upright</text>
              <!-- Right: Active Bank Couple -->
              <text x="378" y="22" font-size="11.5" font-weight="700" fill="var(--ok)" font-family="var(--mono)">B. ACTIVE BANK COUPLE (OPPOSITE PECS)</text>
              <g transform="translate(540,104)">
                <path d="M-3 -32 L0 -64 L3 -32 Z" fill="var(--accent-weak)" stroke="var(--accent)" stroke-width="1.6" />
                <ellipse cx="0" cy="0" rx="22" ry="32" fill="var(--panel-2)" stroke="var(--accent)" stroke-width="2" />
                <path d="M-21 6 L-72 10 L-72 16 L-21 12 Z" fill="var(--c1-weak, var(--accent-weak))" stroke="var(--c1)" stroke-width="1.8" />
                <path d="M21 6 L72 10 L72 16 L21 12 Z" fill="var(--c1-weak, var(--accent-weak))" stroke="var(--c1)" stroke-width="1.8" />
              </g>
              <line x1="478" y1="106" x2="478" y2="58" stroke="var(--ok)" stroke-width="2.4" marker-end="url(#arrR_ok)" />
              <text x="466" y="74" font-size="10" font-weight="700" fill="var(--ok)" text-anchor="end" font-family="var(--mono)">+F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> (left ↑)</text>
              <line x1="602" y1="118" x2="602" y2="164" stroke="var(--c2)" stroke-width="2.4" marker-end="url(#arrR_c2)" />
              <text x="612" y="154" font-size="10" font-weight="700" fill="var(--c2)" font-family="var(--mono)">−F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan> (right ↓)</text>
              <text x="540" y="176" font-size="10" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">Heave cancels (0) · Pure Roll K = 2·y<tspan dy="2.5" font-size="78%">p</tspan><tspan dy="-2.5">&#8203;</tspan>·F<tspan dy="2.5" font-size="78%">L</tspan><tspan dy="-2.5">&#8203;</tspan></text>
            </svg>
          </div>
          <figcaption class="figure-caption"><strong>Roll Stability &amp; Banking Physics.</strong> Separating $CB$ above $CG$ passively rights the hull like a weighted keel, while opposing pectoral tilts generate pure roll torque $K$.</figcaption>
        </figure>


        <h3>5. Zero-Speed Hovering &amp; MPF Rowing: Feathered Recovery vs. Power Stroke</h3>
        <p>
          Inside tight harbors where forward speed $U \\approx 0$, foil lift fails and sweeping a large tail pushes the robot ahead. Instead, MPF swimmers row their pectorals in a two-phase cycle: a slow <strong>0° feathered recovery</strong> forward followed by a brisk <strong>90° broadside power sweep</strong> backward (<strong>Formula 5a</strong>). Unit 06 mechanizes this exact cycle with a single-motor 3:1 quick-return glyph and 90° Geneva wheel.
        </p>
        ${renderDofStepsBox('hover')}
        <figure class="editorial-figure">
          <div class="figure-stage">
            <canvas data-dof-sim="hover" width="800" height="262"></canvas>
            ${renderDofScenarioControls('hover')}
          </div>
          <figcaption class="figure-caption"><strong>Live Hover &amp; MPF Rowing Simulator (Top x–y + Side x–z).</strong> Compare zero-speed MPF pectoral rowing against forward BCF tail cruising.</figcaption>
        </figure>
        <figure class="editorial-figure">
          <div class="figure-stage">
            <svg viewBox="0 0 720 165" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="arrM_c1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c1)" /></marker>
                <marker id="arrM_c2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--c2)" /></marker>
                <marker id="arrM_ok" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L8 5 L0 9 z" fill="var(--ok)" /></marker>
              </defs>
              <line x1="360" y1="10" x2="360" y2="155" stroke="var(--border)" stroke-dasharray="4 4" />
              <!-- Left: Feathered Recovery -->
              <text x="16" y="22" font-size="11" font-weight="700" fill="var(--c1)" font-family="var(--mono)">1. FEATHERED RECOVERY (0° EDGE-ON)</text>
              <rect x="135" y="76" width="66" height="6" rx="3" fill="var(--c1)" />
              <line x1="125" y1="79" x2="72" y2="79" stroke="var(--c1)" stroke-width="2.2" marker-end="url(#arrM_c1)" />
              <text x="168" y="106" font-size="10" fill="var(--muted)" text-anchor="middle" font-family="var(--mono)">Slices forward cleanly · tiny drag</text>
              <text x="168" y="122" font-size="10" fill="var(--c1)" text-anchor="middle" font-family="var(--mono)">Slow stroke (75% of cycle)</text>
              <!-- Right: Broadside Power Stroke -->
              <text x="378" y="22" font-size="11" font-weight="700" fill="var(--c2)" font-family="var(--mono)">2. BROADSIDE POWER (90° FLAT-ON)</text>
              <rect x="526" y="48" width="12" height="58" rx="3" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c2)" stroke-width="2" />
              <line x1="546" y1="77" x2="604" y2="77" stroke="var(--c2)" stroke-width="2.6" marker-end="url(#arrM_c2)" />
              <text x="612" y="81" font-size="10" font-weight="700" fill="var(--c2)" font-family="var(--mono)">Water pushed</text>
              <line x1="518" y1="77" x2="454" y2="77" stroke="var(--ok)" stroke-width="2.6" marker-end="url(#arrM_ok)" />
              <text x="446" y="81" font-size="10" font-weight="700" fill="var(--ok)" text-anchor="end" font-family="var(--mono)">Net Thrust</text>
              <text x="540" y="128" font-size="10" fill="var(--c2)" text-anchor="middle" font-family="var(--mono)">Fast 3:1 sweep (25% of cycle · works at U = 0)</text>
            </svg>
          </div>
          <figcaption class="figure-caption"><strong>MPF Rowing Cycle.</strong> Alternating edge-on recovery with rapid flat-face sweeps produces net thrust or zero-radius turning even at $U = 0$.</figcaption>
        </figure>


        <h3>6. Formulas Used in §01.3 (Reference Hub: Formulas 1a–5a)</h3>
        <p>
          All equations referenced in Movements 1–5 above are collected here in one place. Expand any formula’s variable menu to check symbol meanings, units, and typical robotic-fish values.
        </p>

        ${renderFormulaBlock({
          title: 'Formula 1a · Tail Jet Momentum Thrust',
          latex: 'F_T \\approx \\dot{m}\\,(v_j - U)',
          steps: ['1. Thrust arises only when the tail accelerates captured water rearward faster than forward speed ($v_j \\gt U$).'],
          symbols: [
            { sym: '$F_T$', meaning: 'Forward propulsive thrust force', unit: 'N', typical: '0.2–2.5 N (robot fish)' },
            { sym: '$\\dot{m}$', meaning: 'Water mass flow rate accelerated by tail', unit: 'kg/s', typical: '1–6 kg/s' },
            { sym: '$v_j, U$', meaning: 'Rearward wake jet speed and fish cruise speed', unit: 'm/s', typical: 'vj ≈ 1.2–1.5 U' }
          ],
          keelId: 'vectors',
          keelWhy: 'Review momentum change and force direction.'
        })}

        ${renderFormulaBlock({
          title: 'Formula 1b · Quadratic Hull Drag & Cubic Cruise Power',
          latex: 'F_D = \\frac{1}{2}\\rho\\, C_D\\, S\\, u|u|, \\qquad P = F_D\\, U \\propto U^3',
          steps: ['1. At steady cruise $F_T = F_D$; doubling speed multiplies drag by $4\\times$ and required mechanical power by $8\\times$.'],
          symbols: [
            { sym: '$F_D$', meaning: 'Hydrodynamic drag opposing surge motion', unit: 'N', typical: '0.2–2.5 N at cruise' },
            { sym: '$\\rho$', meaning: 'Water mass density', unit: 'kg/m³', typical: '1000 kg/m³' },
            { sym: '$C_D, S$', meaning: 'Drag coefficient and reference area', unit: '–, m²', typical: 'CD ≈ 0.025 (streamlined)' },
            { sym: '$P$', meaning: 'Mechanical propulsive power', unit: 'W', typical: '2–18 W (DORI)' }
          ],
          keelId: 'algebra',
          keelWhy: 'Practice quadratic drag and cubic power scaling.'
        })}

        ${renderFormulaBlock({
          title: 'Formula 2a · Pectoral Hydrofoil Lift, Pitch & Depth Equilibrium',
          latex: 'F_L = \\frac{1}{2}\\rho\\, C_L(\\alpha)\\, S_{\\text{pec}}\\, U^2, \\qquad M = r_x\\, F_L, \\qquad B + F_L = W',
          steps: ['1. Hydrofoil lift scales with $U^2$ (vanishes at $U=0$), while forward lever arm $r_x$ couples climb with nose-up pitch.'],
          symbols: [
            { sym: '$F_L$', meaning: 'Hydrodynamic lift from tilted pectorals', unit: 'N', typical: '0.1–1.2 N' },
            { sym: '$C_L(\\alpha)$', meaning: 'Lift coefficient at angle of attack α', unit: '–', typical: '0.2–1.1 (pre-stall)' },
            { sym: '$r_x, M$', meaning: 'Pectoral distance ahead of CG and pitch moment', unit: 'm, N·m', typical: 'rx ≈ 0.18 m' },
            { sym: '$B, W$', meaning: 'Static buoyancy and body weight', unit: 'N', typical: 'B ≈ W ≈ 90 N (DORI)' }
          ],
          keelId: 'trig',
          keelWhy: 'Review angle-of-attack decomposition and moment arms.'
        })}

        ${renderFormulaBlock({
          title: 'Formula 3a · Asymmetric Yaw Torque & Lateral Added Mass',
          latex: 'N = x_t\\, F_{\\text{tail}} + y_p\\, F_{\\text{pec}}, \\qquad (I_z - N_{\\dot{r}})\\dot{r} \\approx N, \\qquad |Y_{\\dot{v}}| \\gg |X_{\\dot{u}}|',
          steps: ['1. Tail side force and inside pectoral drag twist together, while large lateral added mass prevents skidding.'],
          symbols: [
            { sym: '$N$', meaning: 'Net yaw turning moment about CG', unit: 'N·m', typical: '0.05–0.4 N·m' },
            { sym: '$x_t, y_p$', meaning: 'Tail rear lever arm and pectoral side arm', unit: 'm', typical: 'xt ≈ 0.35 m, yp ≈ 0.06 m' },
            { sym: '$I_z - N_{\\dot{r}}$', meaning: 'Effective yaw inertia (hull + added inertia)', unit: 'kg·m²', typical: '0.6–1.0 kg·m²' },
            { sym: '$Y_{\\dot{v}}, X_{\\dot{u}}$', meaning: 'Lateral vs. longitudinal fluid added mass', unit: 'kg', typical: '−Yv̇ ≈ 10× (−Xu̇)' }
          ],
          keelId: 'fossen',
          keelWhy: 'See how Fossen models yaw inertia and lateral added mass.'
        })}

        ${renderFormulaBlock({
          title: 'Formula 4a · Passive Roll Righting & Active Bank Couple',
          latex: 'K_{\\text{rest}} = -W\\, z_{BG}\\sin\\phi, \\qquad K_{\\text{bank}} = y_p\\,(F_{L,L} - F_{L,R})',
          steps: ['1. Keeping CB above CG ($z_{BG} \\gt 0$) passively restores roll, while opposite pectoral lifts bank cleanly with zero heave.'],
          symbols: [
            { sym: '$K_{\\text{rest}}$', meaning: 'Gravity/buoyancy restoring roll torque', unit: 'N·m', typical: 'Pulls φ → 0°' },
            { sym: '$z_{BG}$', meaning: 'Vertical separation of CB above CG', unit: 'm', typical: '0.005–0.02 m' },
            { sym: '$\\phi$', meaning: 'Hull roll (bank) angle', unit: 'rad / °', typical: '|φ| \\lt 3° steady' },
            { sym: '$K_{\\text{bank}}$', meaning: 'Pure bank torque from opposite pectorals', unit: 'N·m', typical: '0.02–0.2 N·m' }
          ],
          keelId: 'trig',
          keelWhy: 'Practice sin(φ) restoring couples and cross-product arms.'
        })}

        ${renderFormulaBlock({
          title: 'Formula 5a · MPF Feathered Rowing Impulse (Zero-Speed Thrust)',
          latex: '\\langle F_X \\rangle = \\frac{1}{T}\\int_0^T \\Bigl(\\underbrace{\\tfrac{1}{2}\\rho C_{D,\\text{flat}} S_{\\text{flat}} v_{\\text{pow}}^2}_{\\text{Power sweep}} - \\underbrace{\\tfrac{1}{2}\\rho C_{D,\\text{edge}} S_{\\text{edge}} v_{\\text{rec}}^2}_{\\text{Edge recovery }\\approx\\,0}\\Bigr)\\,dt',
          steps: ['1. Because $S_{\\text{flat}} \\gg S_{\\text{edge}}$ and $v_{\\text{pow}} = 3\\,v_{\\text{rec}}$, net cycle thrust stays positive even at $U = 0$.'],
          symbols: [
            { sym: '$\\langle F_X \\rangle$', meaning: 'Cycle-averaged forward rowing thrust', unit: 'N', typical: '0.1–0.6 N at U = 0' },
            { sym: '$S_{\\text{flat}}, S_{\\text{edge}}$', meaning: 'Broadside vs. feathered pectoral area', unit: 'm²', typical: 'Sflat ≈ 8–12× Sedge' },
            { sym: '$v_{\\text{pow}}, v_{\\text{rec}}$', meaning: 'Power vs. recovery sweep speed', unit: 'm/s', typical: '3:1 quick-return ratio' },
            { sym: '$T$', meaning: 'One full rowing cycle period', unit: 's', typical: '0.7–1.2 s' }
          ],
          keelId: 'integrals',
          keelWhy: 'Practice cycle-averaged force integrals.'
        })}

        <h3>7. Full 6-DOF Fin Sandbox (Mix Any Combination)</h3>
        <p>
          Now put everything together: combine caudal tail beats, left/right pectoral angles, dorsal/anal keels, and swim-bladder buoyancy at the same time and watch all three camera planes plus the live 6-DOF wrench bars respond together.
        </p>
        ${renderPartFigure('u1-p0-hydro')}
        <table>
          <thead>
            <tr><th>Mixer preset</th><th>Caudal</th><th>Left pectoral</th><th>Right pectoral</th><th>What adds up</th><th>What cancels</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Cruise</strong></td><td>Beat</td><td>Tucked</td><td>Tucked</td><td>Surge: tail jet thrust balances drag</td><td>Everything else (the fish is symmetric)</td></tr>
            <tr><td><strong>Climb</strong></td><td>Beat</td><td>Tilt up</td><td>Tilt up</td><td>Heave up, plus nose-up pitch (lift acts ahead of the CG)</td><td>Roll (left and right twists are equal and opposite)</td></tr>
            <tr><td><strong>Dive</strong></td><td>Beat</td><td>Tilt down</td><td>Tilt down</td><td>Heave down, plus nose-down pitch</td><td>Roll</td></tr>
            <tr><td><strong>Turn left</strong></td><td>Bias → left</td><td>Flare</td><td>Tucked</td><td>Yaw left: tail side force and left-fin drag twist the same way</td><td>Nothing; the fish also slows down and slips sideways a little</td></tr>
            <tr><td><strong>Bank right</strong></td><td>Beat</td><td>Tilt up</td><td>Tilt down</td><td>Roll right: opposite lifts form a pure couple</td><td>Heave and pitch</td></tr>
            <tr><td><strong>Brake</strong></td><td>Off</td><td>Flare</td><td>Flare</td><td>Backward surge force from broadside drag</td><td>Yaw</td></tr>
            <tr><td><strong>Hover / creep</strong></td><td>Off</td><td>Row</td><td>Row</td><td>Small surge with no forward flow needed</td><td>Yaw</td></tr>
            <tr><td><strong>Rise</strong></td><td>Off</td><td>Tucked</td><td>Tucked</td><td>Heave up from the swim bladder ($B &gt; W$)</td><td>Everything else</td></tr>
            <tr><td><strong>Sprint</strong></td><td>Fast beat</td><td>Tucked</td><td>Tucked</td><td>Maximum surge; folded keels cut drag</td><td>Nothing: roll and yaw recoil wobble grows</td></tr>
          </tbody>
        </table>
        <p>
          <strong>Try this in the mixer:</strong> choose <em>Climb</em>, then switch the caudal fin to <em>Off</em>. The climb force almost disappears, because lift fins need water flowing over them. Rowing and the swim bladder still work at zero speed, which is why rowing pectorals (MPF swimming, Unit 06) are the tool of choice for hovering and station-keeping.
        </p>


        ${renderTryIt({
          question: 'A robot fish is hovering level ($B = W$) while cruising forward. The pilot wants it to dive downward ($-z$) smoothly without stopping its tail. Which fin movement achieves this cleanly?',
          hint: 'Think of an airplane elevator or underwater hydrofoil deflecting oncoming flow.',
          solution: 'Pitch the leading edge of both paired pectoral fins slightly downward into the oncoming water flow: water is deflected upward, pressing the nose down ($-\\theta$ pitch) and generating downward hydrodynamic lift ($-F_L$) so the robot dives smoothly while caudal thrust keeps it moving.',
          answer: 'Rotate both pectoral fins nose-down into the flow to deflect water upward and generate downward hydrodynamic lift + pitch moment.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u5',
          partId: 'p2',
          relation: 'Full 6-DOF Matrix Equation',
          note: 'Jump ahead when ready to see every force and moment from this view written in Fossen’s 6-DOF matrix form.',
          summary: 'Fossen unites rigid-body inertia, fluid added mass, Coriolis Munk moments, and quadratic drag in one vector equation.',
          formula: '(M_{RB} + M_A)\\dot{\\nu} + (C_{RB}(\\nu) + C_A(\\nu))\\nu + D(\\nu)\\nu + g(\\eta) = \\tau_{tail}(t)'
        },
        {
          unitId: 'u6',
          partId: 'p4',
          relation: 'Pectoral Mechanical Actuation',
          note: 'See how Costa builds motorized pectoral fins for feathered turning and 3D pitch/heave control.',
          summary: 'A single-motor 3:1 quick-return glyph + 90° Geneva wheel drives broadside power strokes and edge-on recovery.',
          formula: 'R_{turn} \\approx 0.53\\text{ BL}'
        }
      ],
      sources: [
        { id: 'BREDER_1926', section: 'pp. 159–297', claim: 'Baseline swimming locomotion taxonomy and fin force roles.' },
        { id: 'WEBB_1984', section: 'pp. 72–82', claim: 'Buoyancy, body streamlining, and functional propulsion specialization.' },
        { id: 'SFAKIOTAKIS_1999', section: 'Sec. II', claim: 'Hydrodynamic forces, fin-based control surfaces, and 6-DOF swimming survey.' },
        { id: 'FOSSEN_2011', section: 'Ch. 2–3', claim: 'Standard 6-DOF pose η = [x,y,z,φ,θ,ψ]ᵀ and hydrostatic/hydrodynamic force balance.' },
        { id: 'TESI_COSTA', section: 'Ch. 1–2', claim: 'From biological swimming mechanics to UNIVPM bio-inspired AUV architecture.' }
      ]
    },
    {
      id: 'p2',
      title: 'From Rigid Wagging to a Travelling Wave',
      summary: 'Lighthill’s wave y(x,t) = (c₁x + c₂x²)sin(kx − ωt) captures how body flexibility grows toward the tail to keep the head steady and push water backward.',
      figureId: 'u1-p2-wave',
      bodyHtml: `
        <h3>Physical Intuition: Why Bend Instead of Swing Like a Door?</h3>
        <p>
          If you glue a rigid paddle to a boxfish hull (<strong>Ostraciiform</strong> mode), the hinge is easy to waterproof with a single radial seal, so deep diving is straightforward. However, swinging a flat plate back and forth wastes energy shoving water sideways before shedding a burst at each extreme—capping Froude efficiency around ≈ 17% ${renderInlineCite('TESI_COSTA', 'Ch. 2.2, 3.1', 'Contrasts ostraciiform pendulum hinges (~17% efficiency) with undulatory BCF waves reaching 70–86%.')}.
        </p>
        <p>
          By contrast, eels (<strong>Anguilliform</strong>), trout (<strong>Sub-Carangiform</strong>), mackerel (<strong>Carangiform</strong>), and tuna (<strong>Thunniform</strong>) propagate a smooth sinusoidal wave from head to tail. Imagine snapping a long garden hose: each bulge pushes against stationary water obliquely as it slides backward along the spine, delivering smooth rearward acceleration along the tail rather than slapping the water broadside. Toggle the modes in the animation above to inspect where flexing begins along the spine!
        </p>

        <h3>Building Lighthill’s Travelling Wave Equation Step by Step</h3>
        <p>
          Sir James Lighthill ${renderInlineCite('LIGHTHILL_1971', 'pp. 125–138', 'Formulated the quadratic spine-amplitude envelope and travelling-wave kinematics in elongated-body theory.')} modeled instantaneous lateral spine displacement $y_{TW}(x, t)$ as the product of a growing spatial envelope and a travelling sine wave:
        </p>

        ${renderFormulaBlock({
          title: 'Lighthill Travelling Spine Wave',
          latex: 'y_{TW}(x, t) = \\underbrace{(c_1 x + c_2 x^2)}_{\\text{Amplitude envelope } A(x)} \\cdot \\sin(kx - \\omega t)',
          steps: [
            '1. <strong>Head anchoring ($x = 0$):</strong> Plugging in $x = 0$ makes $c_1(0) + c_2(0)^2 = 0$, pinning the nose near zero lateral motion so onboard sensors stay relatively steady.',
            '2. <strong>Smooth growth toward the tail ($x \\to L$):</strong> The quadratic curvature term $c_2 x^2$ keeps the stiff anterior half almost straight (carangiform/thunniform) while whipping the trailing third up to maximum half-sweep $A/2$.',
            '3. <strong>Backward wave speed ($V$):</strong> Tracking a constant phase crest $kx - \\omega t = \\text{const}$ gives $dx/dt = \\omega / k = f\\lambda = V$. A positive minus sign in $(kx - \\omega t)$ guarantees crests glide backward from head to tail!'
          ],
          symbols: [
            { sym: '$y_{TW}(x,t)$', meaning: 'Lateral spine displacement perpendicular to forward travel', unit: 'm', typical: '0 at head → ±0.07 m at tail' },
            { sym: '$x$', meaning: 'Axial coordinate from nose (0) to tail trailing edge (L)', unit: 'm', typical: '0 to 0.80 m' },
            { sym: '$c_1, c_2$', meaning: 'Linear & quadratic spine flexibility envelope weights', unit: '–, m⁻¹', typical: 'c₁ ≈ 0.01–0.05, c₂ ≈ 0.15–0.25' },
            { sym: '$k = 2\\pi / \\lambda$', meaning: 'Spatial wavenumber along spine (wavelength λ)', unit: 'rad/m', typical: 'λ ≈ 0.65–1.0 m' },
            { sym: '$\\omega = 2\\pi f$', meaning: 'Tail beat angular frequency', unit: 'rad/s', typical: 'f ≈ 1.0–2.5 Hz' }
          ],
          keelId: 'trig',
          keelWhy: 'Review radians, angular frequency ω = 2πf, and why kx − ωt shifts waves rightward/aft.'
        })}

        ${renderTryIt({
          question: 'A carangiform robotic mackerel ($L = 0.80\\text{ m}$) uses envelope constants $c_1 = 0.01$ and $c_2 = 0.22\\text{ m}^{-1}$ with wavelength $\\lambda = 0.90\\text{ m}$ and beat frequency $f = 2.0\\text{ Hz}$. (a) Find wave speed $V$. (b) Evaluate the lateral tail amplitude $y_{max}(x=0.80\\text{ m})$ if $(c_1 x + c_2 x^2)$ covers the full spine.',
          hint: 'Use $V = f\\lambda$ and plug $x = 0.80\\text{ m}$ into $c_1 x + c_2 x^2$.',
          solution: '(a) $V = 2.0 \\times 0.90 = 1.80\\text{ m/s}$. (b) $y_{max} = 0.01(0.80) + 0.22(0.64) = 0.008 + 0.1408 = 0.1488\\text{ m}$ (about $0.30\\text{ m}$ peak-to-peak if unscaled). Notice that at half-body $x=0.40\\text{ m}$, amplitude is only $0.004 + 0.0352 = 0.039\\text{ m}$—over 3.8× smaller than at the tail!',
          answer: '$V = 1.80\\text{ m/s}$; quadratic $c_2 x^2$ confines most flexing to the posterior body.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u6',
          partId: 'p3',
          relation: 'Hardware Realization',
          note: 'See how Costa discretizes this continuous Lighthill wave onto 3 rigid spatial-cam joints.',
          summary: 'The 3R Carangiform Mackerel minimizes an added-mass integral fitting three rigid links to Lighthill’s curve.',
          formula: 'e_i = \\int_{x_{i-1}}^{x_i} \\rho\\pi R(x)^2 |h_T(x) - g_i(x)|\\,dx'
        }
      ],
      sources: [
        { id: 'LIGHTHILL_1971', section: 'pp. 125–138', claim: 'Quadratic amplitude envelope yTW = (c₁x + c₂x²)sin(kx − ωt) and wave velocity V = fλ.' },
        { id: 'TESI_COSTA', section: 'Ch. 2.2, pp. 24–33', claim: 'Classification of oscillatory (ostraciiform/thunniform) vs. undulatory BCF modes.' }
      ]
    },

    {
      id: 'p3',
      title: 'Wave Speed vs. Swim Speed & The Strouhal Number (St)',
      summary: 'Tail sweep A and forward stride U/f form St = fA/U; thrust wakes require a reverse von Kármán jet (0.25 ≤ St ≤ 0.35) and slip U/V < 1.',
      figureId: 'u1-p3-wake',
      bodyHtml: `
        <h3>Physical Intuition: Why Wave Speed Must Outpace Cruise Speed</h3>
        <p>
          Think of walking backward down an airport moving walkway: if the belt slides backward slower than your stride, you move forward relative to the terminal; if it slides at the exact speed you step, you push no air and go nowhere.
          Similarly, a fish’s spine wave travels rearward at phase speed $V = f\\lambda$. Forward swimming speed $U$ must stay strictly slower than $V$ ($U/V \\lt 1$, called the <strong>slip ratio</strong>, typically 0.60–0.85 in fast swimmers) so water is continuously pushed backward relative to the lake ${renderInlineCite('TESI_COSTA', 'Ch. 2.2', 'Details the slip condition U < V required for net positive Lighthill thrust.')}.
        </p>

        <h3>Reverse von Kármán Vortex Street &amp; Deriving $St$</h3>
        <p>
          Click the toggle button on the animated figure above to see the fluid secret revealed by Triantafyllou et al. ${renderInlineCite('TRIANTAFYLLOU_1995', 'pp. 64–70', 'Discovered that oscillating foils shed reverse von Kármán wakes tuned to wake instability at 0.25 < St < 0.35.')}:
          a stationary pole sheds vortices that scoop momentum <em>backward</em> relative to the water (drag!). An oscillating caudal fin sheds vortices with the <strong>opposite spin sign</strong> (clockwise on top, counter-clockwise below). Between the two vortex rows, induced swirl speeds water up into a clean rearward <strong>thrust jet</strong>.
        </p>
        <p>
          How tightly spaced are those vortices? In one beat period $T = 1/f$, the fish advances one <strong>stride</strong> $U/f$ while the tail tip sweeps vertically across peak-to-peak excursion $A$. Dividing those two geometric lengths yields the dimensionless <strong>Strouhal number</strong>:
        </p>

        ${renderFormulaBlock({
          title: 'Strouhal Number (Sweep-to-Stride Aspect Ratio)',
          latex: 'St = \\frac{\\text{tail sweep } A}{\\text{forward stride } (U/f)} = \\frac{f \\cdot A}{U}',
          steps: [
            '1. <strong>$St \\lt 0.20$ (too low):</strong> The fish strides far forward per beat; fluid meets the blade almost edge-on, giving weak thrust or drag.',
            '2. <strong>$0.25 \\le St \\le 0.35$ (biological sweet spot):</strong> Wake shear-layer frequency matches natural vortex growth—giving maximum thrust jet velocity per watt spent.',
            '3. <strong>$St \\gt 0.45$ (high slip / ostraciiform / start-up):</strong> Tail sweeps wide relative to forward stride; extra kinetic energy churns sideways (high thrust during acceleration, lower steady cruise efficiency).'
          ],
          symbols: [
            { sym: '$St$', meaning: 'Dimensionless Strouhal wake aspect ratio (sweep ÷ stride)', unit: '–', typical: '0.25–0.35 optimal' },
            { sym: '$f$', meaning: 'Tail beat frequency', unit: 'Hz', typical: '1.2–2.2 Hz (robot cruise)' },
            { sym: '$A$', meaning: 'Peak-to-peak trailing-edge sweep ($2 y_{max}$)', unit: 'm', typical: '0.11–0.18 m (~0.15–0.20 L)' },
            { sym: '$U$', meaning: 'Forward swimming speed through water', unit: 'm/s', typical: '0.35–1.10 m/s' }
          ],
          keelId: 'fishswim',
          keelWhy: 'See Keel’s dedicated lesson on Strouhal geometry and Lighthill thrust.'
        })}

        ${renderTryIt({
          question: 'A carangiform fish beats at $f = 1.8\\text{ Hz}$ with peak-to-peak tail excursion $A = 0.14\\text{ m}$ and cruises at $U = 0.85\\text{ m/s}$. What is its forward stride per beat, its Strouhal number $St$, and is it inside nature’s peak efficiency window?',
          hint: 'Stride is $U/f$; then compute $St = fA/U$.',
          solution: 'Stride per beat $= 0.85 / 1.8 = 0.472\\text{ m}$. $St = 0.14 / 0.472 = (1.8 \\times 0.14) / 0.85 = 0.252 / 0.85 \\approx 0.296$.',
          answer: 'Stride $= 0.472\\text{ m}$, $St \\approx 0.296$ (right in the middle of $0.25 \\le St \\le 0.35$!).'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u7',
          partId: 'p2',
          relation: 'Closed-Loop Control Application',
          note: 'See how UNIVPM’s Reference Governor protects this Strouhal corridor during speed steps.',
          summary: 'Without a governor, commanding an abrupt step in f spikes St up to 0.84; 20-step bisection clamps f so St ∈ [0.15, 0.30].',
          formula: '0.15 \\le \\frac{2 Y_0 f(t)}{u(t)} \\le 0.30'
        },
        {
          unitId: 'u6',
          partId: 'p2',
          relation: 'High-Order CFD Discovery',
          note: 'Discover why large-heave efficiency flips cleanly across St ≈ 0.25.',
          summary: 'Alberti et al. (2023) ran 56 DG-URANS CFD cases showing large heave hits 85.9% at St=0.20 but loses to compact heave past St ≈ 0.25.',
          formula: '\\eta_p = 85.9\\% \\text{ at } (h_0/c = 3.0,\\; St = 0.20)'
        }
      ],
      sources: [
        { id: 'TRIANTAFYLLOU_1995', section: 'pp. 64–70', claim: 'Reverse von Kármán thrust jet and optimal biological Strouhal window 0.25 ≤ St ≤ 0.35.' },
        { id: 'TESI_COSTA', section: 'Ch. 2.2, pp. 26–31', claim: 'Strouhal formulation, stride interpretation, and slip ratio condition U < V.' }
      ]
    },

    {
      id: 'p4',
      title: 'Scale Matters: Reynolds Number & Gray’s Paradox',
      summary: 'Reynolds number Re = LU/ν separates viscous larval swimming from adult inertial swimming (10⁴–10⁶), resolving Gray’s Paradox via compliant wake recapture.',
      figureId: 'u1-p4-reynolds',
      bodyHtml: `
        <h3>Physical Intuition: Why Water Feels Like Honey to Microbes and Air to Tuna</h3>
        <p>
          Two identically shaped fish—one 5 mm long and one 1.0 m long—experience completely different worlds underwater ${renderInlineCite('SFAKIOTAKIS_1999', 'Sec. 2', 'Quantifies how swimming forces shift from viscous skin friction to pressure drag, lift, and acceleration reaction across Re = 10³–10⁵.')}.
          To a millimeter larva, viscous stickiness glues fluid layers together so coasting stops almost instantly. To an adult mackerel or a 0.8 m AUV, inertia dominates: water retains momentum in swirling vortices long after the tail leaves, and thrust scales with displaced fluid kinetic energy ($\\rho U^2$).
        </p>

        <h3>Resolving Gray’s Paradox &amp; Quantifying Cost of Transport</h3>
        <p>
          In 1936, zoologist Sir James Gray ${renderInlineCite('GRAY_1936', 'pp. 192–199', 'Formulated Gray’s Paradox by computing rigid turbulent drag that exceeded dolphin muscle capability by ~7×.')} computed a dolphin’s required propulsive power assuming it endured rigid turbulent torpedo drag—and concluded the dolphin needed 7× more muscle power per kilogram than biology could supply!
          Subsequent robotics and PIV experiments proved two answers: flexible undulating skin suppresses turbulent boundary-layer separation, and the tail recaptures favorable upstream vortices instead of fighting dead wake drag.
        </p>

        ${renderFormulaBlock({
          title: 'Reynolds Number & Dimensionless Cost of Transport',
          latex: 'Re = \\frac{\\text{Inertial Forces}}{\\text{Viscous Forces}} = \\frac{L \\cdot U}{\\nu}, \\qquad COT = \\frac{P}{m \\cdot g \\cdot U}',
          steps: [
            '1. In freshwater at 20 °C, $\\nu \\approx 1.004 \\times 10^{-6}\\text{ m}^2/\\text{s}$, so even slow robotic fish ($L = 0.5\\text{ m}, U = 0.3\\text{ m/s}$) swim at $Re \\approx 1.5 \\times 10^5$ (strongly inertial).',
            '2. <strong>Cost of Transport ($COT$):</strong> Normalizes power draw $P$ by weight $mg$ and speed $U$ so a 350 g Guizzo Xp can be fairly compared against a 15 kg BRAVe or a yellowfin tuna.'
          ],
          symbols: [
            { sym: '$Re$', meaning: 'Reynolds number (inertial vs. viscous fluid ratio)', unit: '–', typical: '10⁴–10⁶ (adult fish/AUVs)' },
            { sym: '$L$', meaning: 'Characteristic body length (nose to tail tip)', unit: 'm', typical: '0.35–1.50 m' },
            { sym: '$\\nu$', meaning: 'Kinematic viscosity of freshwater at 20 °C', unit: 'm²/s', typical: '1.004×10⁻⁶ m²/s' },
            { sym: '$COT$', meaning: 'Dimensionless Cost of Transport (energy per weight & distance)', unit: '–', typical: '0.10–0.25 (steady BCF)' },
            { sym: '$P, m, g$', meaning: 'Average input power, robot mass, gravity', unit: 'W, kg, m/s²', typical: '9.5 W, 6.15 kg, 9.81 m/s²' }
          ],
          keelId: 'algebra',
          keelWhy: 'Practice scientific-notation unit powers ($10^5$) and rearranging COT formulas.'
        })}

        ${renderTryIt({
          question: 'Suppose the $6.15\\text{ kg}$ 3R carangiform mackerel robot ($L = 0.80\\text{ m}$) cruises at $U = 1.08\\text{ m/s}$ while drawing $P = 9.5\\text{ W}$ mechanical power. Compute its Reynolds number $Re$ and dimensionless $COT$.',
          hint: 'Use $\\nu = 1.0 \\times 10^{-6}\\text{ m}^2/\\text{s}$ and $g = 9.81\\text{ m/s}^2$.',
          solution: '$Re = (0.80 \\times 1.08) / 10^{-6} = 8.64 \\times 10^5$. Weight $mg = 6.15 \\times 9.81 = 60.33\\text{ N}$. Then $COT = 9.5 / (60.33 \\times 1.08) = 9.5 / 65.16 \\approx 0.146$.',
          answer: '$Re = 8.64 \\times 10^5$ (purely inertial), $COT \\approx 0.146$.'
        })}
      `,
      crossRefs: [
        {
          unitId: 'u4',
          partId: 'p1',
          relation: 'Lab Flume Scaling',
          note: 'See how Re and St combine in Buckingham Π scaling inside Costa’s water tunnel.',
          summary: 'Scaling a NACA0015 fin down for a 10 m flume requires keeping Re > 10⁴ inertial similarity while matching St exactly.',
          formula: 'f_m = f_p \\frac{\\lambda_U}{\\lambda_c}'
        },
        {
          unitId: 'u2',
          partId: 'p1',
          relation: 'Next Unit',
          note: 'Move on to longitudinal force balance: why thrust equals quadratic drag at steady cruise.',
          summary: 'Because Re is high, drag scales with U² and thrust scales with f², dictating the linear cruise law U ∝ f.',
          formula: '\\langle F_T \\rangle = \\tfrac{1}{2}\\rho C_D S U^2 \\implies U \\propto f'
        }
      ],
      sources: [
        { id: 'SFAKIOTAKIS_1999', section: 'Sec. 2, pp. 237–242', claim: 'Reynolds-number force regime breakdown across Re = 10³–10⁵.' },
        { id: 'GRAY_1936', section: 'pp. 192–199', claim: 'Historical formulation of Gray’s Paradox on dolphin muscle power vs. rigid turbulent drag.' },
        { id: 'TESI_COSTA', section: 'Ch. 1–2, pp. 1–20', claim: 'Resolution via vorticity recapture and COT biomimetic efficiency metrics.' }
      ]
    }
  ],

  quiz: [
    {
      q: 'What physical ratio does the Strouhal number $St = fA/U$ measure?',
      options: [
        'Ratio of inertial drag to water viscosity',
        'Ratio of tail lateral sweep to forward stride per beat',
        'Ratio of motor electrical voltage to shaft speed',
        'Ratio of caudal fin area to total hull volume'
      ],
      correct: 1,
      why: 'Since $U/f$ is the forward distance traveled in one beat period (stride), $St = A / (U/f) = fA/U$ compares lateral tail sweep to forward advance.'
    },
    {
      q: 'If a carangiform wave travels rearward at $V = f\\lambda = 1.6\\text{ m/s}$, what must be true for forward cruising thrust?',
      options: [
        'Forward speed $U$ must exceed wave speed $V$',
        'Wave speed $V$ must exceed forward speed $U$',
        'The wave must travel from tail to head',
        'Frequency $f$ must equal zero'
      ],
      correct: 1,
      why: 'Just like a propeller pitch speed, positive rearward momentum injection requires the wave phase velocity $V = f\\lambda$ to outpace the swimming speed $U$ ($U/V \\lt 1$).'
    },
    {
      q: 'Which swimming category is the ONLY oscillatory (non-undulatory) mode among rigid-body BCF boxfish designs like DORI and BRAVe?',
      options: [
        'Anguilliform',
        'Sub-carangiform',
        'Carangiform',
        'Ostraciiform'
      ],
      correct: 3,
      why: 'Ostraciiform swimming keeps the armored forebody rigid and oscillates a single hinged caudal fin like a pendulum, making waterproofing simple at lower peak efficiency (~17%).'
    },
    {
      q: 'A $0.5\\text{ m}$ fish robot cruises at $0.6\\text{ m/s}$ in $20^\\circ\\text{C}$ water ($\\nu \\approx 10^{-6}\\text{ m}^2/\\text{s}$). What is its approximate Reynolds number?',
      options: [
        '$3 \\times 10^2$ (viscous creeping flow)',
        '$3 \\times 10^4$',
        '$3 \\times 10^5$ (inertial regime)',
        '$3 \\times 10^7$'
      ],
      correct: 2,
      why: '$Re = L U / \\nu = (0.5 \\times 0.6) / 10^{-6} = 3.0 \\times 10^5$, squarely in the adult fish inertial regime where added mass and vortex dynamics dominate.'
    }
  ],

  cheatSheet: [
    'Lighthill spine wave: $y_{TW}(x,t) = (c_1 x + c_2 x^2)\\sin(kx - \\omega t)$ with wave speed $V = f\\lambda$.',
    'Strouhal number: $St = fA/U$. Optimal biological band: $0.25 \\le St \\le 0.35$.',
    'Reynolds number: $Re = LU/\\nu$ ($10^4\\text{–}10^6$ inertial regime for most AUVs/fish).',
    'Slip ratio condition for thrust: $U/V \\lt 1$ (typical efficient cruising slip $0.60\\text{–}0.85$).'
  ],

  mountLiveCase(container) {
    container.innerHTML = `
      <div class="live-case-header">
        <div class="card-k">Applied Live Case · Unit 1</div>
        <h2 style="margin:0;">Tune a Carangiform Swimmer Into Nature’s Strouhal Window</h2>
        <p class="muted small" style="margin:4px 0 0;">
          Adjust tail frequency $f$, body wavelength $\\lambda$, and peak-to-peak tail sweep $A$ on an $L = 0.80\\text{ m}$ carangiform hull so the robot achieves a fast cruise while staying inside the optimal vortex-shedding regime.
        </p>
        <div id="u1-specs"></div>
      </div>

      <div class="lab-flow">
        <div class="live-controls">
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u1-mode">BCF Swimming Mode</label>
            </div>
            <select id="u1-mode" class="ctrl-select">
              <option value="carangiform" selected>Carangiform (Mackerel)</option>
              <option value="thunniform">Thunniform (Tuna)</option>
              <option value="subcarangiform">Sub-Carangiform (Trout)</option>
              <option value="anguilliform">Anguilliform (Eel)</option>
              <option value="ostraciiform">Ostraciiform (Boxfish)</option>
            </select>
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u1-f">Tail Frequency $f$</label>
              <span class="ctrl-val" id="u1-f-val">1.60 Hz</span>
            </div>
            <input id="u1-f" type="range" min="0.5" max="4.0" step="0.05" value="1.60" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u1-a">Tail Sweep $A$</label>
              <span class="ctrl-val" id="u1-a-val">0.12 m</span>
            </div>
            <input id="u1-a" type="range" min="0.06" max="0.28" step="0.01" value="0.12" />
          </div>
          <div class="ctrl-row">
            <div class="ctrl-head">
              <label for="u1-lam">Body Wavelength $\\lambda$</label>
              <span class="ctrl-val" id="u1-lam-val">0.70 m</span>
            </div>
            <input id="u1-lam" type="range" min="0.45" max="1.60" step="0.05" value="0.70" />
          </div>
          <div class="live-controls-foot">
            <span class="muted tiny">
              Raising $f$ increases both $V = f\\lambda$ and cruise speed $U$; widening sweep $A$ raises $St = fA/U$.
            </span>
            <details class="lab-hint">
              <summary>Need a hint or reference preset?</summary>
              <div class="lab-hint-body">
                <span>Try a carangiform hull around $f \\approx 1.9\\text{ Hz}$, $A \\approx 0.15\\text{ m}$, $\\lambda \\approx 0.65\\text{ m}$.</span>
                <button type="button" class="btn tiny-btn" id="u1-preset-opt">Apply Reference Preset</button>
              </div>
            </details>
          </div>
        </div>

        <div class="live-stage">
          <div class="canvas-box">
            <canvas id="u1-canvas" width="820" height="310"></canvas>
          </div>
          <div class="telemetry-strip" id="u1-telemetry"></div>
        </div>
      </div>
    `;

    const modeEl = container.querySelector('#u1-mode');
    const fEl = container.querySelector('#u1-f');
    const aEl = container.querySelector('#u1-a');
    const lamEl = container.querySelector('#u1-lam');
    const specsEl = container.querySelector('#u1-specs');
    const telEl = container.querySelector('#u1-telemetry');
    const canvas = container.querySelector('#u1-canvas');

    let rafId = null;
    let isVisible = true;
    let destroyed = false;
    const t0 = performance.now();
    let solvedRecorded = false;
    let userInteracted = false;

    const computeMetrics = () => {
      const modeKey = modeEl.value;
      const mode = BCF_MODES[modeKey];
      const f = parseFloat(fEl.value);
      const A = parseFloat(aEl.value);
      const lam = parseFloat(lamEl.value);
      const L = 0.80;
      const V = modeKey === 'ostraciiform' ? f * (2 * Math.PI * 0.2) : f * lam;
      const slipFactor = { ostraciiform: 0.52, anguilliform: 0.66, subcarangiform: 0.71, carangiform: 0.74, thunniform: 0.80 }[modeKey] ?? 0.74;
      const U = Math.min(V * 0.90, Math.max(0.08, slipFactor * V * Math.pow(A / 0.14, 0.25) * (mode.etaMax / 0.72)));
      const St = strouhalNumber(f, A, U);
      const Re = reynoldsNumber(L, U);
      const slip = U / Math.max(0.01, V);
      const cot = costOfTransport(0.9 + 2.8 * Math.pow(f * A, 2.2), 6.1, U);

      const passSpeed = U >= 0.60;
      const passSt = St >= 0.25 && St <= 0.35;
      const passSlip = slip >= 0.60 && slip <= 0.85;
      return { modeKey, mode, f, A, lam, L, V, U, St, Re, slip, cot, passSpeed, passSt, passSlip, allPass: passSpeed && passSt && passSlip };
    };

    const syncUi = () => {
      const m = computeMetrics();
      container.querySelector('#u1-f-val').textContent = `${m.f.toFixed(2)} Hz`;
      container.querySelector('#u1-a-val').textContent = `${m.A.toFixed(2)} m`;
      container.querySelector('#u1-lam-val').textContent = `${m.lam.toFixed(2)} m`;

      specsEl.innerHTML = renderSpecChips([
        { label: 'Cruise U ≥ 0.60 m/s', value: `${m.U.toFixed(2)} m/s`, pass: m.passSpeed },
        { label: '0.25 ≤ St ≤ 0.35', value: m.St.toFixed(3), pass: m.passSt },
        { label: 'Slip U/V ∈ [0.60, 0.85]', value: m.slip.toFixed(2), pass: m.passSlip }
      ]);

      telEl.innerHTML = `
        <span class="telemetry-item">Wave speed <strong>V = ${m.V.toFixed(2)} m/s</strong></span>
        <span class="telemetry-item">Reynolds <strong>Re = ${(m.Re / 1e5).toFixed(2)}×10⁵</strong></span>
        <span class="telemetry-item">Est. COT <strong>${m.cot.toFixed(3)}</strong></span>
        <span class="telemetry-item">Peak mode η <strong>${Math.round(m.mode.etaMax * 100)}%</strong></span>
      `;

      if (userInteracted && m.allPass && !solvedRecorded) {
        solvedRecorded = true;
        recordCaseSolved('u1', `U=${m.U.toFixed(2)} m/s, St=${m.St.toFixed(3)}, U/V=${m.slip.toFixed(2)}`);
      }
      return m;
    };

    container.querySelector('#u1-preset-opt')?.addEventListener('click', () => {
      userInteracted = true;
      modeEl.value = 'carangiform';
      fEl.value = '1.90';
      aEl.value = '0.15';
      lamEl.value = '0.65';
      syncUi();
      renderOnce(performance.now());
    });

    [modeEl, fEl, aEl, lamEl].forEach(el => {
      el.addEventListener('input', () => {
        userInteracted = true;
        syncUi();
        renderOnce(performance.now());
      });
    });

    const renderOnce = now => {
      const m = syncUi();
      const t = (now - t0) / 1000;
      const W = 820, H = 310;
      const ctx = setupHiDPICanvas(canvas, W, H);
      const pal = getCanvasPalette();

      ctx.fillStyle = pal.water;
      ctx.fillRect(0, 0, W, H);

      const offset = (t * m.U * 160) % 52;
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let gx = -offset; gx < W; gx += 52) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }

      const tailBaseX = 430;
      const midY = H * 0.52;
      const stridePx = Math.max(32, (m.U / m.f) * 165);
      const ampPx = m.A * 310;
      for (let i = 0; i < 6; i++) {
        const vx = tailBaseX + 28 + ((t * m.U * 160 + i * (stridePx * 0.5)) % (W - tailBaseX - 10));
        const sign = i % 2 === 0 ? -1 : 1;
        const vy = midY + sign * Math.min(54, ampPx * 0.35);
        ctx.beginPath(); ctx.arc(vx, vy, 10, 0, Math.PI * 2);
        ctx.strokeStyle = sign < 0 ? pal.c1 : pal.c2; ctx.lineWidth = 1.6;
        ctx.setLineDash([3, 2]); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = sign < 0 ? pal.c1 : pal.c2;
        ctx.font = '9px JetBrains Mono, monospace'; ctx.textAlign = 'center';
        ctx.fillText(sign < 0 ? 'CW' : 'CCW', vx, vy + 3);
      }

      const noseX = 115;
      const bodyLenPx = tailBaseX - noseX;
      const N = 44;
      const pts = [];
      const kScaled = (2 * Math.PI * m.L) / m.lam;
      for (let i = 0; i <= N; i++) {
        const xn = i / N;
        const yOff = lighthillWave(xn, t, {
          c1: m.mode.c1,
          c2: (m.A / 0.28) * 0.24,
          k: kScaled,
          f: m.f,
          mode: m.modeKey
        });
        pts.push({ x: noseX + xn * bodyLenPx, y: midY + yOff * 195 });
      }

      const swTop = midY - ampPx * 0.5;
      const swBot = midY + ampPx * 0.5;
      ctx.strokeStyle = pal.c2; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(tailBaseX + 14, swTop); ctx.lineTo(tailBaseX + 14, swBot); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = pal.c2; ctx.font = '600 11px JetBrains Mono, monospace'; ctx.textAlign = 'center';
      ctx.fillText(`Sweep A = ${m.A.toFixed(2)} m`, tailBaseX + 14, Math.max(54, swTop - 10));

      // Top-down dorsal half-width profile: rounded snout -> widest shoulder -> narrow peduncle -> thin edge-on caudal blade
      const halfW = xn => {
        if (xn < 0.22) return 26 * Math.sin((xn / 0.22) * (Math.PI / 2));
        if (xn < 0.78) return 26 * (1 - 0.81 * ((xn - 0.22) / 0.56));
        if (xn < 0.88) return 5 - 1.5 * ((xn - 0.78) / 0.10);
        return 3.5 - 1.5 * ((xn - 0.88) / 0.12);
      };

      // Bilateral pectoral fins (top-down cue) around xn ≈ 0.27
      const pecBase = pts[12];
      const pecTipX = pecBase.x + 14;
      const pecSpread = 32;
      [-1, 1].forEach(side => {
        ctx.beginPath();
        ctx.moveTo(pecBase.x - 6, pecBase.y + side * 22);
        ctx.quadraticCurveTo(pecTipX + 8, pecBase.y + side * (pecSpread + 6), pecTipX + 4, pecBase.y + side * pecSpread);
        ctx.lineTo(pecBase.x + 12, pecBase.y + side * 19);
        ctx.closePath();
        ctx.fillStyle = pal.accentSoft; ctx.fill();
        ctx.strokeStyle = pal.accent; ctx.lineWidth = 1.6; ctx.stroke();
      });

      // Dorsal hull outline
      ctx.beginPath();
      pts.forEach((p, idx) => { const hw = halfW(idx / N); if (idx === 0) ctx.moveTo(p.x, p.y - hw); else ctx.lineTo(p.x, p.y - hw); });
      for (let idx = N; idx >= 0; idx--) { const p = pts[idx]; const hw = halfW(idx / N); ctx.lineTo(p.x, p.y + hw); }
      ctx.closePath();
      ctx.fillStyle = pal.accentSoft; ctx.fill();
      ctx.strokeStyle = pal.accent; ctx.lineWidth = 2; ctx.stroke();

      // Highlight caudal fin blade segment (xn >= 0.86) in bright c2 edge stroke
      ctx.beginPath();
      const tailIdxStart = Math.round(0.86 * N);
      for (let idx = tailIdxStart; idx <= N; idx++) {
        if (idx === tailIdxStart) ctx.moveTo(pts[idx].x, pts[idx].y);
        else ctx.lineTo(pts[idx].x, pts[idx].y);
      }
      ctx.strokeStyle = pal.c2; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke();
      ctx.lineCap = 'butt';

      // Active spine centerline y(x,t)
      ctx.beginPath(); pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.strokeStyle = pal.c1; ctx.lineWidth = 1.6; ctx.stroke();

      // Rigid forebody / active wave hinge marker per swimming mode
      const hingeFrac = { anguilliform: 0.0, subcarangiform: 0.35, carangiform: 0.52, thunniform: 0.68, ostraciiform: 0.78 }[m.modeKey] ?? 0.52;
      if (hingeFrac > 0.05) {
        const hIdx = Math.round(hingeFrac * N);
        const hp = pts[hIdx];
        const hhw = halfW(hingeFrac);
        ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.2; ctx.setLineDash([3, 2]);
        ctx.beginPath(); ctx.moveTo(hp.x, hp.y - hhw - 6); ctx.lineTo(hp.x, hp.y + hhw + 6); ctx.stroke();
        ctx.setLineDash([]);
      }

      // Two symmetric dorsal eyes near head (clear top-down orientation)
      const eyeP = pts[4];
      [-1, 1].forEach(side => {
        ctx.beginPath();
        ctx.arc(eyeP.x, eyeP.y + side * 10, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = pal.text; ctx.fill();
      });

      // Swim direction arrow ← U near nose
      const arrY = midY;
      ctx.strokeStyle = pal.ok; ctx.fillStyle = pal.ok; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(noseX - 16, arrY); ctx.lineTo(noseX - 58, arrY); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(noseX - 58, arrY);
      ctx.lineTo(noseX - 50, arrY - 4.5);
      ctx.lineTo(noseX - 50, arrY + 4.5);
      ctx.closePath(); ctx.fill();
      ctx.font = '600 10.5px JetBrains Mono, monospace'; ctx.textAlign = 'center';
      ctx.fillText('Swim U', noseX - 38, arrY - 9);

      // Clear anatomy callout labels (placed outside hull)
      ctx.font = '500 10.5px JetBrains Mono, monospace';
      // Nose
      ctx.fillStyle = pal.muted; ctx.textAlign = 'center';
      ctx.fillText('Nose (x=0)', noseX + 4, midY + 44);
      ctx.strokeStyle = pal.border; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(noseX + 4, midY + 10); ctx.lineTo(noseX + 4, midY + 32); ctx.stroke();

      // Pectoral fins
      ctx.fillStyle = pal.accent; ctx.textAlign = 'center';
      ctx.fillText('Pectoral Fins', pecBase.x + 6, pecBase.y - pecSpread - 12);

      // Forebody vs active spine
      const midBodyX = hingeFrac > 0.25 ? noseX + hingeFrac * 0.55 * bodyLenPx : noseX + 0.45 * bodyLenPx;
      ctx.fillStyle = pal.text; ctx.textAlign = 'center';
      ctx.fillText(hingeFrac > 0.25 ? 'Rigid Forebody' : 'Active Spine y(x,t)', midBodyX, midY + 56);

      // Peduncle & Caudal fin blade
      const pedP = pts[Math.round(0.81 * N)];
      ctx.fillStyle = pal.c1; ctx.textAlign = 'center';
      ctx.fillText('Peduncle', pedP.x, pedP.y + 42);
      ctx.beginPath(); ctx.moveTo(pedP.x, pedP.y + 7); ctx.lineTo(pedP.x, pedP.y + 30); ctx.strokeStyle = pal.border; ctx.stroke();

      const tipP = pts[N];
      ctx.fillStyle = pal.c2; ctx.textAlign = 'center';
      ctx.fillText('Caudal Blade (x=L)', tailBaseX + 10, H - 16);
      ctx.strokeStyle = pal.c2; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(tipP.x, tipP.y + 4); ctx.lineTo(tailBaseX + 10, H - 28); ctx.stroke();

      // Wake label at far right
      ctx.fillStyle = pal.muted; ctx.textAlign = 'right';
      ctx.fillText('Reverse Kármán Wake (CW / CCW)', W - 16, H - 16);

      // Header + top-right viewpoint badge
      ctx.fillStyle = pal.text; ctx.font = '600 12.5px Inter, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(`Mode: ${m.mode.name} · U = ${m.U.toFixed(2)} m/s · St = ${m.St.toFixed(3)}`, 16, 24);

      const badgeTxt = 'TOP-DOWN VIEW (From above · x–y plane)';
      ctx.font = '600 10.5px JetBrains Mono, monospace';
      const bw = ctx.measureText(badgeTxt).width + 18;
      ctx.fillStyle = pal.panel2;
      ctx.strokeStyle = pal.border; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(W - bw - 14, 10, bw, 22, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.accent; ctx.textAlign = 'right';
      ctx.fillText(badgeTxt, W - 23, 24.5);
    };

    const drawFrame = now => {
      if (destroyed || !isVisible) {
        rafId = null;
        return;
      }
      renderOnce(now);
      rafId = requestAnimationFrame(drawFrame);
    };

    let io = null;
    if (typeof IntersectionObserver === 'function') {
      io = new IntersectionObserver(entries => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !rafId && !destroyed) rafId = requestAnimationFrame(drawFrame);
      }, { threshold: 0.01 });
      io.observe(canvas);
    }

    renderOnce(performance.now());
    rafId = requestAnimationFrame(drawFrame);
    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
    };
  }
};
