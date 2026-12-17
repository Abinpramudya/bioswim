// Complete Citation Registry for BioSwim Study Companion
// Covers Baseline Thesis, UNIVPM Biomimetic Robotics papers/simulators archive,
// and complementary online/foundational literature.

export const CITATIONS = [
  // === BASELINE THESIS & DEFENSE ===
  {
    id: 'TESI_COSTA',
    origin: 'baseline',
    category: 'Baseline Thesis',
    shortLabel: 'Costa (2019) PhD Thesis [Baseline]',
    authors: 'Costa, D.',
    year: 2019,
    title: 'Development of biomimetic propulsive systems in a multiphysics environment',
    venue: 'Ph.D. Dissertation, XVII edition (new series), Corso di Dottorato in Ingegneria Industriale, Università Politecnica delle Marche (Supervisors: M. Callegari, D. Scaradozzi)',
    doi: '',
    folderPath: 'Tesi/Tesi_Costa.pdf',
    takeaway: 'Baseline dissertation establishing BCF locomotion physics, MIGALE DG-CFD of oscillating/flapping foils, spatial-cam vs Scotch-Yoke transmissions, BRAVe & DORI prototypes, torsion-spring energy recovery, flume strain-gage validation, and CFD–Adams multibody sizing.',
    modules: ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'refs']
  },
  {
    id: 'COSTA_DEFENSE',
    origin: 'folder',
    category: 'Baseline Thesis',
    shortLabel: 'Costa (2019) PhD Defense Deck',
    authors: 'Costa, D.',
    year: 2019,
    title: 'Development of biomimetic propulsive systems in a multiphysics environment (Final Defense Presentation)',
    venue: 'Ph.D. Final Examination Slides, Università Politecnica delle Marche',
    doi: '',
    folderPath: 'Tesi/Costa Daniele - Esame Finale.pptx',
    takeaway: 'Synthesizes the 4-pillar multiphysics loop, DORI 860 mm / 9.2 kg test metrics (0.36 m/s measured vs 0.40 m/s predicted), -10% torsion spring energy savings, and +10% speed / -40% yaw recoil from mass distribution optimization.',
    modules: ['u2', 'u3', 'u5', 'refs']
  },

  // === OSTRACIIFORM, CFD, BRAVE/DORI & VALIDATION ===
  {
    id: 'COSTA_2016_MESA',
    origin: 'folder',
    category: 'Ostraciiform & Validation',
    shortLabel: 'Costa et al. (2016) MESA',
    authors: 'Costa, D., Palmieri, G., Palpacelli, M.-C., Callegari, M., & Scaradozzi, D.',
    year: 2016,
    title: 'Design of a bio-inspired underwater vehicle',
    venue: '2016 12th IEEE/ASME International Conference on Mechatronic and Embedded Systems and Applications (MESA), pp. 1–6',
    doi: '10.1109/MESA.2016.7587116',
    folderPath: 'Articoli/Articoli Dowload/Design_of_a_bio-inspired_underwater_vehicle.pdf',
    takeaway: 'Origin paper introducing the parametric sizing law Req = λ·Hav, the spatial-cam transmission for ostraciiform propulsion, Perspex hull with split sliding ballast, and the initial torsion-spring concept.',
    modules: ['u2', 'u3', 'refs']
  },
  {
    id: 'SCARADOZZI_2017_OE',
    origin: 'folder',
    category: 'Ostraciiform & Validation',
    shortLabel: 'Scaradozzi et al. (2017) Ocean Eng.',
    authors: 'Scaradozzi, D., Palmieri, G., Costa, D., & Pinelli, A.',
    year: 2017,
    title: 'BCF swimming locomotion for autonomous underwater robots: a review and a novel solution to improve control and efficiency',
    venue: 'Ocean Engineering, Vol. 130, pp. 437–453',
    doi: '10.1016/j.oceaneng.2016.11.055',
    folderPath: 'Articoli/Articoli Dowload/BCF swimming locomotion.pdf',
    takeaway: 'Foundational BCF review benchmarking NEMO marine animals vs 73 AUVs and demonstrating the first Perspex spatial-cam fish consuming 15.7–20.4% less current than a BlueRobotics T200 screw thruster.',
    modules: ['u1', 'u2', 'u3', 'refs']
  },
  {
    id: 'SCARADOZZI_2017_BRAVE',
    origin: 'folder',
    category: 'Ostraciiform & Validation',
    shortLabel: 'Scaradozzi et al. (2017) IJAT [BRAVe]',
    authors: 'Scaradozzi, D., Palmieri, G., Costa, D., Zingaretti, S., Panebianco, L., Ciuccoli, N., Pinelli, A., & Callegari, M.',
    year: 2017,
    title: 'UNIVPM BRAVe: A Hybrid Propulsion Underwater Research Vehicle',
    venue: 'International Journal of Automation Technology (IJAT), Vol. 11, No. 3, pp. 404–414',
    doi: '10.20965/ijat.2017.p0404',
    folderPath: 'Articoli/Articoli Dowload/UNIVPM BRAVe.pdf',
    takeaway: 'Documents the 3-compartment (1500/1700 mm, 15 kg, 110 m depth-rated) hybrid AUV BRAVe, dual-laser rotating stereo vision compartment, NATO CMRE trials, and Gulf of Baratti archaeological 3D SfM survey.',
    modules: ['u2', 'refs']
  },
  {
    id: 'COSTA_2017_ROBIO',
    origin: 'folder',
    category: 'Ostraciiform & Validation',
    shortLabel: 'Costa et al. (2017) ROBIO',
    authors: 'Costa, D., Franciolini, M., Palmieri, G., Crivellini, A., & Scaradozzi, D.',
    year: 2017,
    title: 'Computational fluid dynamics analysis and design of an ostraciiform swimming robot',
    venue: '2017 IEEE International Conference on Robotics and Biomimetics (ROBIO), pp. 135–140',
    doi: '10.1109/ROBIO.2017.8324407',
    folderPath: 'Articoli/Articoli Dowload/Computational_fluid_dynamics_analysis_and_design_of_an_ostraciiform_swimming_robot.pdf',
    takeaway: 'Couples MIGALE 2D DG-RANS CFD with a thin-foil + Sedov added-mass analytical model (<9% thrust error), proving peak ostraciiform Froude efficiency η = 17% at St = 0.4 and θ0 = 15°, sizing the aluminum DORI hull.',
    modules: ['u3', 'u4', 'refs']
  },
  {
    id: 'COSTA_2018_JIRS',
    origin: 'folder',
    category: 'Ostraciiform & Validation',
    shortLabel: 'Costa et al. (2018) JIRS [DORI]',
    authors: 'Costa, D., Palmieri, G., Palpacelli, M.-C., Panebianco, L., & Scaradozzi, D.',
    year: 2018,
    title: 'Design of a Bio-Inspired Autonomous Underwater Robot',
    venue: 'Journal of Intelligent & Robotic Systems, Vol. 91, No. 2, pp. 181–192',
    doi: '10.1007/s10846-017-0678-3',
    folderPath: 'Articoli/Articoli Dowload/Design of a Bio-Inspired Autonomous Underwater Robot.pdf',
    takeaway: 'Quantifies spatial-cam (79.2% mechanical eff., +9% peak torque) vs Scotch-Yoke (70.6% eff., +17% torque, +25 mm length), details the 5-thread LabVIEW MAS NGC architecture, and diagnoses DORI’s 0.42 BL/s pool test.',
    modules: ['u2', 'u3', 'refs']
  },
  {
    id: 'COSTA_2018_MESA',
    origin: 'folder',
    category: 'Ostraciiform & Validation',
    shortLabel: 'Costa et al. (2018) MESA [Flume]',
    authors: 'Costa, D., Callegari, M., Palmieri, G., Scaradozzi, D., Brocchini, M., & Zitti, G.',
    year: 2018,
    title: 'Experimental setup for the validation of the bio-inspired thruster of an ostraciiform swimming robot',
    venue: '2018 14th IEEE/ASME International Conference on Mechatronic and Embedded Systems and Applications (MESA), pp. 1–6',
    doi: '10.1109/MESA.2018.8449165',
    folderPath: 'Articoli/Articoli Dowload/Experimental Setup for the Validation of the Bio-Inspired Thruster of an Ostraciiform Swimming Robot.pdf',
    takeaway: 'Presents the 10 m UNIVPM water flume rig, 3-full-bridge Nylon strain-gage shaft sensor, 240 fps Kinovea optical tracking, dye-tracer reverse von Kármán wake visualization, and cubic motor current scaling.',
    modules: ['u4', 'refs']
  },
  {
    id: 'COSTA_2021_ASME',
    origin: 'folder',
    category: 'Ostraciiform & Validation',
    shortLabel: 'Costa et al. (2021) ASME JDSMC',
    authors: 'Costa, D., Palmieri, G., Scaradozzi, D., & Callegari, M.',
    year: 2021,
    title: 'Experimental validation of a bio-inspired thruster',
    venue: 'ASME Journal of Dynamic Systems, Measurement, and Control, Vol. 143, No. 8, Article 081004',
    doi: '10.1115/1.4050258',
    folderPath: 'Articoli/Articoli Dowload/Experimental validation of a bio-inspired thruster_ds_143_08_081004.pdf',
    takeaway: 'Validates 6th-order DG-CFD against flume NACA0015 (60×20 mm, AR=3) tests at 5% vs 25% chord pivots, quantifies cross-talk calibration, and discovers a +2.6–9.8% thrust boost when placing a fish forebody ahead of the fin.',
    modules: ['u4', 'refs']
  },
  {
    id: 'COSTA_2019_IFTOMM',
    origin: 'folder',
    category: 'Ostraciiform & Validation',
    shortLabel: 'Costa et al. (2019) IFToMM [Multibody]',
    authors: 'Costa, D., Palmieri, G., Scaradozzi, D., & Callegari, M.',
    year: 2019,
    title: 'Multi-body Analysis of a Bio-Inspired Underwater Robot',
    venue: 'Advances in Italian Mechanism Science (IFToMM ITALY 2018), Mechanisms and Machine Science Vol. 68, Springer, pp. 240–248',
    doi: '10.1007/978-3-030-03320-0_26',
    folderPath: 'Articoli/Articoli Dowload/2018_Multi-BodyAnalysisofaBio-inspiredUnderwaterRobot.pdf',
    takeaway: 'Integrates CFD harmonic thrust/sway/yaw surrogates into MSC Adams View with cylinder added mass & damping, proving St ≈ 0.40 invariance (U ∝ f) and cutting yaw recoil by 1/3 via split ballast inertia Iz.',
    modules: ['u5', 'refs']
  },
  {
    id: 'PALMIERI_2019_IDETC',
    origin: 'folder',
    category: 'Ostraciiform & Validation',
    shortLabel: 'Palmieri et al. (2019) ASME IDETC [Spring]',
    authors: 'Palmieri, G., Callegari, M., Costa, D., Palpacelli, M.-C., & Scaradozzi, D.',
    year: 2019,
    title: 'Study of a biomimetic energy-efficient thruster for underwater vehicles',
    venue: 'Proceedings of the ASME 2019 IDETC/CIE, Vol. 5A, Paper IDETC2019-97451',
    doi: '10.1115/DETC2019-97451',
    folderPath: 'Articoli/Articoli Dowload/Study of a biomimetic energy-efficient thruster for underwater vehicles_ASME-IDETC2019-97451.pdf',
    takeaway: 'Derives resonant torsion spring stiffness k* = (2πf*)²(Iam + Ifin) = 6.98 Nm/rad (where water added-mass Iam is 16.7× fin inertia), eliminating negative braking power and cutting cycle energy by 10% at cruise.',
    modules: ['u3', 'refs']
  },

  // === CARANGIFORM, THUNNIFORM, LABRIFORM & SYNTHESIS ===
  {
    id: 'COSTA_2019_MEDER',
    origin: 'folder',
    category: 'Carangiform & Thunniform',
    shortLabel: 'Costa et al. (2019) MEDER [2R Flapper]',
    authors: 'Costa, D., Palmieri, G., Scaradozzi, D., & Callegari, M.',
    year: 2019,
    title: 'Functional design of a biomimetic flapper',
    venue: 'Mechanism Design for Robotics (MEDER 2018), Mechanisms and Machine Science Vol. 66, Springer, pp. 302–309',
    doi: '10.1007/978-3-030-00365-4_36',
    folderPath: 'Articoli/Articoli Dowload/Functional design of a biomimetic flapper_costa2018.pdf',
    takeaway: 'Synthesizes the single-motor 2R series spatial-cam flapper generating coupled harmonic heave s(t) and pitch α(t) with mechanically locked phase shift Δ = 90° (disk offset δ = -111°).',
    modules: ['u6', 'refs']
  },
  {
    id: 'COSTA_2020_RAAD',
    origin: 'folder',
    category: 'Carangiform & Thunniform',
    shortLabel: 'Costa et al. (2020) RAAD [3R Thunniform]',
    authors: 'Costa, D., Palmieri, G., Palpacelli, M., Callegari, M., & Scaradozzi, D.',
    year: 2020,
    title: 'Design of a Thunniform Swimming Robot in a Multiphysics Environment',
    venue: 'Proceedings of RAAD 2020 (29th International Conference on Robotics in Alpe-Adria-Danube Region)',
    doi: '',
    folderPath: 'Articoli/Articoli Dowload/RAAD2020_Design of a Thunniform Swimming Robot in a Multiphysics Environment[36026].docx',
    takeaway: 'Replaces flexible couplings with Double Cardan joints (±19°/joint) in a 3R thunniform tail (s0 = 100 mm), achieving 2 BL/s (1 m/s) at 0.85 Hz, St = 0.20, 83.2% hydro efficiency, and 67% whole-robot mechanical efficiency.',
    modules: ['u6', 'refs']
  },
  {
    id: 'COSTA_2020_BIOMIMETICS',
    origin: 'folder',
    category: 'Carangiform & Thunniform',
    shortLabel: 'Costa et al. (2020) Biomimetics [3R Carangiform]',
    authors: 'Costa, D., Palmieri, G., Palpacelli, M.-C., Scaradozzi, D., & Callegari, M.',
    year: 2020,
    title: 'Design of a Carangiform Swimming Robot through a Multiphysics Simulation Environment',
    venue: 'Biomimetics, Vol. 5, No. 4, Article 46, pp. 1–18',
    doi: '10.3390/biomimetics5040046',
    folderPath: 'Articoli/Articoli Dowload/Design of a Carangiform Swimming Robot.pdf',
    takeaway: 'Designs the 800 mm, 6.147 kg 2:1 mackerel robot driven by a single motor + 3R cut-sphere spatial cams + homokinetic Double Cardans fitted to Lighthill’s wave via added-mass error minimization (invariant St ≈ 0.236, η ≈ 70%).',
    modules: ['u6', 'u7', 'refs']
  },
  {
    id: 'COSTA_2022_ROBOTICS',
    origin: 'folder',
    category: 'Carangiform & Thunniform',
    shortLabel: 'Costa et al. (2022) Robotics [Labriform]',
    authors: 'Costa, D., Scoccia, C., Palpacelli, M., Callegari, M., & Scaradozzi, D.',
    year: 2022,
    title: 'Design of a Labriform-Steering Underwater Robot Using a Multiphysics Simulation Environment',
    venue: 'Robotics, Vol. 11, No. 1, Article 11, pp. 1–16',
    doi: '10.3390/robotics11010011',
    folderPath: 'Articoli/Articoli Dowload/Design of a Labriform-Steering.pdf',
    takeaway: 'Couples a quick-return oscillating glyph (3:1 fast power / slow recovery yaw) with a 2-pin/4-spoke Geneva wheel (90° pitch feathering) and Double Cardan on one motor, achieving 0.53 BL turnabout radius at low speed.',
    modules: ['u6', 'refs']
  },
  {
    id: 'COSTA_2022_MESA',
    origin: 'folder',
    category: 'Carangiform & Thunniform',
    shortLabel: 'Costa et al. (2022) MESA [nR Unified]',
    authors: 'Costa, D., Palpacelli, M. C., Palmieri, G., Carbonari, L., Scoccia, C., & Scaradozzi, D.',
    year: 2022,
    title: 'Design of an Underwater Robot Propelled by a Novel Class of Bio-Inspired Thrusters',
    venue: '2022 18th IEEE/ASME International Conference on Mechatronic and Embedded Systems and Applications (MESA)',
    doi: '10.1109/MESA55290.2022.10004452',
    folderPath: 'Articoli/Articoli Dowload/Design_of_an_Underwater_Robot_Propelled_by_a_Novel_Class_of_Bio-Inspired_Thrusters.pdf',
    takeaway: 'Generalizes single-motor nR spatial-cam synthesis across BCF modes, reveals the s0 ≤ 1.5c kinematic distortion bound on angle-of-attack, and optimizes a 1 m hybrid thunniform+labriform robot to 2 BL/s at St = 0.25.',
    modules: ['u6', 'refs']
  },
  {
    id: 'ALBERTI_2023_BIOMIMETICS',
    origin: 'folder',
    category: 'Carangiform & Thunniform',
    shortLabel: 'Alberti et al. (2023) Biomimetics [56 CFD]',
    authors: 'Alberti, L., Carnevali, E., Costa, D., & Crivellini, A.',
    year: 2023,
    title: 'A Computational Fluid Dynamics Investigation of a Flapping Hydrofoil as a Thruster',
    venue: 'Biomimetics, Vol. 8, No. 2, Article 135, pp. 1–22',
    doi: '10.3390/biomimetics8020135',
    folderPath: 'Articoli/Articoli Dowload/A Computational Fluid Dynamics Investigation.pdf',
    takeaway: 'Runs 56 high-order DG-URANS cases on NACA0015 (Re=3e5): reaches ηp = 85.9% at h0/c=3, St=0.2; discovers St≈0.25 regime inversion between large and small heave and shows optimal phase shift is ψ=105°–120° (77.7%), not 90°.',
    modules: ['u6', 'refs']
  },
  {
    id: 'EVOLUZIONE_DOCX',
    origin: 'folder',
    category: 'Carangiform & Thunniform',
    shortLabel: 'UNIVPM Synthesis (2025) [20-Paper Review]',
    authors: 'UNIVPM Biomimetic Robotics Research Group',
    year: 2025,
    title: 'Stato dell’arte dei robotic fish e dei propulsori bioispirati (2016–2025 Compendium)',
    venue: 'Internal Research Review Document',
    doi: '',
    folderPath: 'Articoli/Evoluzione_Robotic_fish.docx',
    takeaway: 'Chronological synthesis of 20 UNIVPM papers from 2016 to 2025 across 4 eras: Ostraciiform (DORI/BRAVe) → Elastic/3R Carangiform/Thunniform → Labriform/Guizzo Xp → SciURo AI & MAXFISH swarms.',
    modules: ['u1', 'refs']
  },
  {
    id: 'LISTA_BIB_DOCX',
    origin: 'folder',
    category: 'Baseline Thesis',
    shortLabel: 'Costa & Scaradozzi Bibliography Index',
    authors: 'Costa, D., & Scaradozzi, D.',
    year: 2025,
    title: 'Lista articoli Costa + Scaradozzi (Master APA Bibliography)',
    venue: 'Internal Reference Catalogue (21 Publications, 2016–2025)',
    doi: '',
    folderPath: 'Articoli/Lista_articoli_Costa+Scara.docx',
    takeaway: 'Canonical APA reference list indexing DOIs, journals, and publication metadata across the UNIVPM bio-inspired robotics corpus.',
    modules: ['refs']
  },

  // === CONTROL, NMPC & MATLAB SIMULATORS ===
  {
    id: 'GIOIELLO_2026_NMPC',
    origin: 'folder',
    category: 'Control & Simulators',
    shortLabel: 'Gioiello et al. (2026) IEEE [NMPC+EKF]',
    authors: 'Gioiello, F., Costa, D., Ciuccoli, N., & Scaradozzi, D.',
    year: 2026,
    title: 'Strouhal Number Optimization for Propulsion Efficiency in Bioinspired Fish using Model Predictive Control',
    venue: 'IEEE Journal Manuscript (25-0046_05_MS, PNRR DM 630/2024 & PRIN MAXFISH)',
    doi: '',
    folderPath: '25-0046_05_MS.pdf',
    takeaway: 'Pairs an averaged Fossen surge model with Nonlinear MPC (Np=10, Nc=2, Ts=0.1 s), a startup PI handoff (avoiding U=0 singularity), and a 12-state harmonic EKF to keep 0.15 ≤ St ≤ 0.30 for 98.9% (nominal) / 96.8% (perturbed) of run time.',
    modules: ['u7', 'refs']
  },
  {
    id: 'SIM_MPC_MATLAB',
    origin: 'folder',
    category: 'Control & Simulators',
    shortLabel: 'MATLAB Simulatore MPC (avg_nl_model + Heun EKF)',
    authors: 'Gioiello, F., Costa, D., Ciuccoli, N., & Scaradozzi, D.',
    year: 2025,
    title: 'Simulatore MPC: Nonlinear MPC & Heun-Integrated Harmonic EKF MATLAB/Simulink Suite',
    venue: 'MATLAB/Simulink Source Code Archive',
    doi: '',
    folderPath: 'Simulatori/Simulatore MPC/main_nlmpc_AVG.m (avg_nl_model.m, heun.m, nlconstraints.m, Model_real_nlmpc.slx, _README.docx)',
    takeaway: 'Executable 12-state Fossen + 3-link carangiform tail plant, averaged surge prediction model, Heun EKF separating f/2f recoil oscillations, and nonlinear Strouhal constraints ported directly into our browser Control Arena.',
    modules: ['u7', 'refs']
  },
  {
    id: 'SIM_RG_MATLAB',
    origin: 'folder',
    category: 'Control & Simulators',
    shortLabel: 'MATLAB Simulatore RG (Reference Governor)',
    authors: 'UNIVPM Control & Biomimetics Group',
    year: 2025,
    title: 'Simulatore RG: Scalar Reference Governor for Strouhal-Constrained Robotic Fish',
    venue: 'MATLAB Source Code Archive (30 Step Scenarios vs NoRG)',
    doi: '',
    folderPath: 'Simulatori/Simulatore RG/RefGov.m (New_Model.m, IsFeasible.m, Sim_St.m, Sim_St_static.m, main.m, NoRG.m, _README.docx)',
    takeaway: 'Implements 20-step bisection Reference Governor clamping frequency transitions onto the instantaneous St ∈ [0.15, 0.30] band so step commands never spike St to 0.84 or plunge to 0.05.',
    modules: ['u7', 'refs']
  },

  // === AI, COMPUTER VISION, RL & MULTI-AGENT SWARMS ===
  {
    id: 'GIOIELLO_2025_MED',
    origin: 'folder',
    category: 'AI, Vision & Swarms',
    shortLabel: 'Gioiello et al. (2025) MED [SciURo AI]',
    authors: 'Gioiello, F., Moliterno, B., Bartolucci, V., Di Nardo, F., Costa, D., & Scaradozzi, D.',
    year: 2025,
    title: 'AI-Driven Detection and Control in a Bioinspired Robotic Fish',
    venue: '33rd Mediterranean Conference on Control and Automation (MED 2025), pp. 114–119',
    doi: '10.1109/MED64031.2025.11073237',
    folderPath: 'Articoli/Articoli Dowload/AI-Driven_Detection_and_Control_in_a_Bioinspired_Robotic_Fish.pdf (and author manuscript Altro/Visione/MED2025.pdf)',
    takeaway: 'Introduces SciURo (2-DoF Lighthill servo tail + moving-battery pitch + K210 MobileNetV1 4-class marine classifier >0.95 AUC + Telegram delay-tolerant caching); achieves 1 BL C-shape turns and 0.2 BL/s swimming.',
    modules: ['u8', 'refs']
  },
  {
    id: 'GIOIELLO_2026_VISION',
    origin: 'folder',
    category: 'AI, Vision & Swarms',
    shortLabel: 'Gioiello et al. (2026) MED26 [YOLOv8n Stereo]',
    authors: 'Gioiello, F., Bartolucci, V., Beni, F., Dimitri, R., Pizzuto, A., & Scaradozzi, D.',
    year: 2026,
    title: 'Feasibility Analysis of an Embedded AI Vision System for Automated Underwater Bivalve Visual Census',
    venue: 'Mediterranean Conference on Control and Automation (MED 2026, Revised Manuscript)',
    doi: '',
    folderPath: 'Altro/Visione/AI_VisionMED26_revised.pdf',
    takeaway: '40 m-rated dual-UnitV2 (8 cm baseline, 30–40 cm stereo sweet spot) TFLite YOLOv8n census pod: 86.9% mAP@0.5 overall (92.9% clams, 80.9% mussels) on 1,587 turbid/noisy benthic images with Dropbox sync.',
    modules: ['u8', 'refs']
  },
  {
    id: 'SCARADOZZI_2025_ACCESS',
    origin: 'folder',
    category: 'AI, Vision & Swarms',
    shortLabel: 'Scaradozzi et al. (2025) IEEE Access [MAXFISH]',
    authors: 'Scaradozzi, D., Bartolucci, V., Gioiello, F., Costa, D., Castagna, B., Zattoni, E., Antonelli, G., Di Vito, D., Marino, A., Arrichiello, F., Di Lillo, P., Chiaverini, S., & Gillini, G.',
    year: 2025,
    title: 'Simulation and Coordination of Autonomous Bio-Inspired Underwater Agents',
    venue: 'IEEE Access, Vol. 13, pp. 175870–175883',
    doi: '10.1109/ACCESS.2025.3617767',
    folderPath: 'Articoli/Articoli Dowload/Simulation_and_Coordination_of_Autonomous_Bio-Inspired_Underwater_Agents.pdf',
    takeaway: 'Unites Poseidrone (106 cm, 9.5 kg) + towed GNSS/LTE buoys in a Digital Twin + Max-Plus Algebra discrete-event coordinator ensuring deadlock-free mutual exclusion (R1 > R2 > R3) and 10 h recharge synchronization.',
    modules: ['u8', 'refs']
  },
  {
    id: 'LEE_2025_RSS',
    origin: 'folder',
    category: 'AI, Vision & Swarms',
    shortLabel: 'Lee et al. (2025) RSS / arXiv [Unified FSI]',
    authors: 'Lee, J. H., Hu, J., Kwok, S., Majidi, C., & Manchester, Z.',
    year: 2025,
    title: 'Realizing Robotic Swimming with Unified Fluid-Robot Multiphysics',
    venue: 'Robotics: Science and Systems (RSS) / arXiv:2506.05012v2 (Aquarium.jl & RExEel)',
    doi: '10.48550/arXiv.2506.05012',
    folderPath: 'Articoli/ArticoliAltri/2506.05012v2.pdf',
    takeaway: 'Formulates coupled Navier–Stokes + articulated multibody mechanics in one differentiable variational integrator (Aquarium.jl), reducing sim-to-real trajectory error by up to 75% on explosive 90° C-start turns in RExEel.',
    modules: ['u5', 'u8', 'refs']
  },
  {
    id: 'LIN_2025_RAL',
    origin: 'folder',
    category: 'AI, Vision & Swarms',
    shortLabel: 'Lin et al. (2025) IEEE RA-L [End-to-End RL]',
    authors: 'Lin, X., Liu, X., & Wang, Y.',
    year: 2025,
    title: 'Learning Agile Swimming: An End-to-End Approach Without CPGs',
    venue: 'IEEE Robotics and Automation Letters (RA-L), Vol. 10, No. 2, pp. 1992–1999',
    doi: '10.1109/LRA.2025.3527757',
    folderPath: 'Articoli/ArticoliAltri/Learning_Agile_Swimming_An_End-to-End_Approach_Without_CPGs.pdf',
    takeaway: 'Trains 50 Hz SAC deep RL in GPU LBM (FishGym) with zero CPGs: autonomously discovers 1 s 180° C-flips, sprint, and coast-and-glide, transferring zero-shot to hardware on sharp 145° Pentagram turns.',
    modules: ['u8', 'refs']
  },

  // === CYBERSECURITY & LIE GROUPS ===
  {
    id: 'CAFARO_2025_IFAC',
    origin: 'folder',
    category: 'Cybersecurity & Lie Groups',
    shortLabel: 'Cafaro et al. (2025) IFAC [Encrypted ROV]',
    authors: 'Cafaro, A. D., Louédec, M., Scaradozzi, D., & Galeazzi, R.',
    year: 2025,
    title: 'Experimental Verification of an Encrypted Path Following Controller for an ROV',
    venue: 'IFAC-PapersOnLine, Vol. 59, Issue 22, pp. 100–105',
    doi: '10.1016/j.ifacol.2025.11.615',
    folderPath: 'Altro/Cybersecurity/Experimental_Cafaro.pdf',
    takeaway: 'Demonstrates Paillier semi-homomorphic encrypted PID + SanityCheck blocking MitM plaintext command-injection on BlueROV1 at DTU ASTA, while exposing +130% (128-bit) and +2500% (256-bit) cycle-time jitter.',
    modules: ['u9', 'refs']
  },
  {
    id: 'CAFARO_2023_THESIS',
    origin: 'folder',
    category: 'Cybersecurity & Lie Groups',
    shortLabel: 'Cafaro (2023) MSc Thesis [Lie Group SO(3)]',
    authors: 'Cafaro, A. D.',
    year: 2023,
    title: 'Modellazione, controllo sicuro e simulazione numerica di un sistema ROV tramite gruppi di Lie',
    venue: 'Master’s Thesis, UNIVPM / DTU Lyngby (Advisors: S. Fiori, D. Scaradozzi, R. Galeazzi)',
    doi: '',
    folderPath: 'Altro/Cybersecurity/Modellazione__controllo_sicuro_e_simulazione_numerica_di_un_sistema_ROV_tramite_gruppi_di_Lie.pdf',
    takeaway: 'Models 6-DOF underwater vehicle dynamics on Lie group SO(3) with backstepping control and compares 3 encrypted control frameworks: Semi-Homomorphic, BFV Fully Homomorphic, and Algebraic-Encrypted NMPC.',
    modules: ['u9', 'refs']
  },

  // === STEM EDUCATION & OCEAN LITERACY ===
  {
    id: 'COSTA_2022_ISEMMS',
    origin: 'folder',
    category: 'STEM & Education',
    shortLabel: 'Costa et al. (2022) ISEMMS [Guizzo Xp]',
    authors: 'Costa, D., Scaradozzi, D., Screpanti, L., & Callegari, M.',
    year: 2022,
    title: 'Guizzo Xp: a Robotic Toolkit for STEM Education and Raising Awareness of Aquatic Environment Protection',
    venue: 'Submitted to ISEMMS (RoboPisces / ANcybernetics s.r.l.)',
    doi: '',
    folderPath: 'Articoli/Articoli Dowload/GuizzoXP_Submitted_ISEMMS.pdf',
    takeaway: 'Introduces Guizzo Xp (350 mm, 550 g, M5StickC Blockly, wireless charging, magnetic reed buttons, ±30° moving-battery pitch ballast, ~1 BL/s) and the 2-level FISH Curriculum.',
    modules: ['u9', 'refs']
  },
  {
    id: 'COSTA_2023_BIOMIMETICS',
    origin: 'folder',
    category: 'STEM & Education',
    shortLabel: 'Costa et al. (2023) Biomimetics [STEM]',
    authors: 'Costa, D., Screpanti, L., & Scaradozzi, D.',
    year: 2023,
    title: 'Disseminating STEM Subjects and Ocean Literacy through a Bioinspired Toolkit',
    venue: 'Biomimetics, Vol. 8, No. 2, Article 161, pp. 1–21',
    doi: '10.3390/biomimetics8020161',
    folderPath: 'Articoli/Articoli Dowload/Disseminating STEM Subjects.pdf',
    takeaway: 'Full CE-safety engineering, €142 BOM, Traxxas 2065A torque saturation (>1.3 Hz), and Loreto camp empirical study (n=25, 52% female): self-efficacy jumps 40%→68% and marine conservation goals jump to 60%.',
    modules: ['u9', 'refs']
  },
  {
    id: 'PUSKAR_2023_OCEANS',
    origin: 'folder',
    category: 'STEM & Education',
    shortLabel: 'Puškar et al. (2023) OCEANS [RoboAquaria]',
    authors: 'Puškar, L., Sović Kržić, A., Scaradozzi, D., Pyrini, A., Pantela, N., Kosmas, P., Costa, D., & Screpanti, L.',
    year: 2023,
    title: 'Robots in aquatic environments to promote STEM and environmental awareness',
    venue: 'OCEANS 2023 - Limerick (IEEE), pp. 1–6',
    doi: '10.1109/OCEANSLimerick52467.2023.10244554',
    folderPath: 'Articoli/Articoli Dowload/Robots_in_aquatic_environments_to_promote_STEM_and_environmental_awareness.pdf',
    takeaway: 'Presents the 5-country Erasmus+ RoboAquaria framework uniting a sensorized IoT robotic aquarium, custom 3D-printed fish robots, SMART KPIs, and 5 integrated STEAM pedagogies.',
    modules: ['u9', 'refs']
  },

  // === COMPLEMENTARY ONLINE & FOUNDATIONAL LITERATURE ===
  {
    id: 'BREDER_1926',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Breder (1926) Zoologica',
    authors: 'Breder, C. M.',
    year: 1926,
    title: 'The locomotion of fishes',
    venue: 'Zoologica, Vol. 4, pp. 159–297',
    doi: '',
    folderPath: 'External Foundational Literature (cited in Costa Ch. 2 [13])',
    takeaway: 'Classic biological taxonomy classifying BCF and MPF fish swimming modes (Anguilliform, Carangiform, Ostraciiform, etc.).',
    modules: ['u1', 'refs']
  },
  {
    id: 'GRAY_1936',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Gray (1936) J. Exp. Biol.',
    authors: 'Gray, J.',
    year: 1936,
    title: 'Studies in animal locomotion VI. The propulsive powers of the dolphin',
    venue: 'Journal of Experimental Biology, Vol. 13, pp. 192–199',
    doi: '10.1242/jeb.13.2.192',
    folderPath: 'External Foundational Literature (cited in Costa Ch. 1 [7])',
    takeaway: 'Formulated Gray’s Paradox: rigid turbulent drag predictions required 7× more power than dolphin muscles produce—later explained by undulating vorticity recapture.',
    modules: ['u1', 'refs']
  },
  {
    id: 'LIGHTHILL_1971',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Lighthill (1960–1971) Elongated-Body',
    authors: 'Lighthill, M. J.',
    year: 1971,
    title: 'Large-amplitude elongated-body theory of fish locomotion',
    venue: 'Proceedings of the Royal Society of London, Series B, Vol. 179, No. 1055, pp. 125–138',
    doi: '10.1098/rspb.1971.0085',
    folderPath: 'External Foundational Literature (cited in Costa Ch. 2 [15–16, 22–23])',
    takeaway: 'Establishes the Travelling Wave function yTW = (c1·x + c2·x²)sin(kx + ωt) and proves mean thrust depends on trailing-edge kinematics and added mass.',
    modules: ['u1', 'u6', 'refs']
  },
  {
    id: 'WEBB_1984',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Webb (1984) Sci. Am.',
    authors: 'Webb, P. W.',
    year: 1984,
    title: 'Form and function in fish swimming',
    venue: 'Scientific American, Vol. 251, No. 1, pp. 72–82',
    doi: '10.1038/scientificamerican0784-72',
    folderPath: 'External Foundational Literature (cited in Costa Ch. 2 [14])',
    takeaway: 'Maps fish body morphology into three functional optima: Acceleration (pike/eel), Cruising (tuna/BCF), and Maneuvering (angelfish/MPF).',
    modules: ['u1', 'refs']
  },
  {
    id: 'TRIANTAFYLLOU_1995',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Triantafyllou (1993–95) RoboTuna',
    authors: 'Triantafyllou, M. S., & Triantafyllou, G. S.',
    year: 1995,
    title: 'An efficient swimming machine',
    venue: 'Scientific American, Vol. 272, No. 3, pp. 64–70',
    doi: '10.1038/scientificamerican0395-64',
    folderPath: 'External Foundational Literature (cited in Costa Ch. 1–2 [6, 17, 19, 24])',
    takeaway: 'Reveals reverse von Kármán thrust wakes, optimal biological Strouhal band 0.25 < St < 0.35, and MIT RoboTuna vorticity recapture.',
    modules: ['u1', 'u4', 'u6', 'refs']
  },
  {
    id: 'SFAKIOTAKIS_1999',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Sfakiotakis et al. (1999) IEEE JOE',
    authors: 'Sfakiotakis, M., Lane, D. M., & Davies, J. B. C.',
    year: 1999,
    title: 'Review of fish swimming modes for aquatic locomotion',
    venue: 'IEEE Journal of Oceanic Engineering, Vol. 24, No. 2, pp. 237–252',
    doi: '10.1109/48.757275',
    folderPath: 'External Foundational Literature (cited in Costa Ch. 2 [12])',
    takeaway: 'Quantifies swimming force regimes across Reynolds number (Re = 10³–10⁵: pressure drag, lift, acceleration reaction).',
    modules: ['u1', 'refs']
  },
  {
    id: 'SCHOUVEILER_2005',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Schouveiler et al. (2005) JFS',
    authors: 'Schouveiler, L., Hover, F. S., & Triantafyllou, M. S.',
    year: 2005,
    title: 'Performance of flapping foil propulsion',
    venue: 'Journal of Fluids and Structures, Vol. 20, No. 7, pp. 949–959',
    doi: '10.1016/j.jfluidstructs.2005.05.009',
    folderPath: 'External Foundational Literature (cited in Costa Ch. 6 [102] & MESA 2022)',
    takeaway: 'Experimental flapping foil baseline identifying high-efficiency regime at St ≈ 0.25, Δ = 90°, and controlled maximum angle of attack.',
    modules: ['u6', 'refs']
  },
  {
    id: 'FOSSEN_2011',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Fossen (2002/2011) Marine Control',
    authors: 'Fossen, T. I.',
    year: 2011,
    title: 'Handbook of Marine Craft Hydrodynamics and Motion Control',
    venue: 'John Wiley & Sons (and Marine Cybernetics, 2002)',
    doi: '10.1002/9781119994138',
    folderPath: 'External Foundational Literature (cited in Costa Ch. 5 [99] & MATLAB Simulators)',
    takeaway: 'Standard 6-DOF marine vehicle equations M·ν̇ + C(ν)·ν + D(ν)·ν + g(η) = τ used across Costa’s multibody models, MATLAB MPC/RG simulators, and Cafaro’s ROV.',
    modules: ['u5', 'u7', 'u9', 'refs']
  },
  {
    id: 'MURPHY_NEMO_2011',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Murphy & Haroutunian (2011) NEMO',
    authors: 'Murphy, A. J., & Haroutunian, M.',
    year: 2011,
    title: 'Using bioInspiration to improve capabilities of underwater vehicles (NEMO Database)',
    venue: '17th International Unmanned Untethered Submersible Technology Conference (UUST), pp. 20–31',
    doi: '',
    folderPath: 'External Foundational Literature (cited in Costa Ch. 2.3 [21])',
    takeaway: 'Benchmarks 73 commercial AUVs against marine animals on absolute speed, BL/s speed, turning radius (2–6 BL vs 0.1–0.3 BL), COT, and endurance.',
    modules: ['u2', 'refs']
  },
  {
    id: 'KATZSCHMANN_2018_SOFI',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Katzschmann et al. (2018) Sci. Robot. [SoFi]',
    authors: 'Katzschmann, R. K., DelPreto, J., MacCurdy, R., & Rus, D.',
    year: 2018,
    title: 'Exploration of underwater life with an acoustically controlled soft robotic fish (SoFi)',
    venue: 'Science Robotics, Vol. 3, No. 16, eaar3449',
    doi: '10.1126/scirobotics.aar3449',
    folderPath: 'Online Reference Paper (Complementary Soft Robotic Fish Landmark)',
    takeaway: 'MIT soft silicone hydraulic-pumped robotic fish controlled acoustically by divers down to 18 m in coral reefs for non-disruptive marine observation.',
    modules: ['u2', 'refs']
  },
  {
    id: 'ZHU_2019_TUNABOT',
    origin: 'external',
    category: 'External / Online Papers',
    shortLabel: 'Zhu et al. (2019) Sci. Robot. [Tunabot]',
    authors: 'Zhu, J., White, C., Wainwright, D. K., Di Santo, V., Lauder, G. V., & Bart-Smith, H.',
    year: 2019,
    title: 'Tuna robotics: A high-frequency experimental platform exploring the performance space of swimming fishes',
    venue: 'Science Robotics, Vol. 4, No. 34, eaax4615',
    doi: '10.1126/scirobotics.aax4615',
    folderPath: 'Online Reference Paper (Complementary High-Frequency Thunniform Landmark)',
    takeaway: 'High-frequency tendon-driven Tunabot matching live yellowfin tuna kinematics and quantifying COT scaling up to 4+ BL/s.',
    modules: ['u2', 'u6', 'refs']
  }
];

export function getCitationById(id) {
  return CITATIONS.find(c => c.id === id) || null;
}

export function getCitationsByIds(ids) {
  const map = new Map(CITATIONS.map(c => [c.id, c]));
  return ids.map(id => map.get(id)).filter(Boolean);
}

export function formatShortAuthorYear(item) {
  if (!item) return '';
  if (item.id === 'SIM_MPC_MATLAB') return '(Simulatore MPC, 2025)';
  if (item.id === 'SIM_RG_MATLAB') return '(Simulatore RG, 2025)';
  if (item.id === 'EVOLUZIONE_DOCX') return '(UNIVPM Review, 2025)';
  if (item.id === 'LISTA_BIB_DOCX') return '(Costa & Scaradozzi, 2025)';
  const base = (item.shortLabel || '').replace(/\s*\[.*\]/, '').trim();
  const m = base.match(/^(.+?)\s*\(([^)]+)\)/);
  if (m) {
    return `(${m[1].trim()}, ${item.year || m[2].trim()})`;
  }
  const firstAuthor = (item.authors || '').split(',')[0].trim() || item.id;
  return `(${firstAuthor}, ${item.year})`;
}

export function formatSourceLocation(c) {
  if (!c || c.origin === 'external' || !c.folderPath) return '';
  const main = c.folderPath.split(/\s+\(/)[0].trim();
  const file = main.split('/').pop() || main;
  if (c.id === 'SIM_MPC_MATLAB' || c.id === 'SIM_RG_MATLAB') {
    return `Simulator: ${file}`;
  }
  return `Archive file: ${file}`;
}

export function renderCitationChips(ids) {
  const items = getCitationsByIds(ids);
  return `
    <div class="sources-chips-body">
      ${items.map(c => {
        const cls = c.origin === 'baseline' ? 'pill accent' : c.origin === 'external' ? 'pill warn' : 'pill';
        return `<button type="button" class="${cls} cite-chip-btn" data-cite-id="${escapeHtml(c.id)}" title="${escapeHtml(c.title)}">${escapeHtml(c.shortLabel)}</button>`;
      }).join('')}
    </div>
  `;
}

export function renderInlineCite(id, detail = '', claim = '') {
  const item = CITATIONS.find(c => c.id === id);
  if (!item) return '';
  const label = formatShortAuthorYear(item);
  const titleHint = detail ? `${item.title} (${detail})` : item.title;
  return `<button type="button" class="cite-inline" data-cite-id="${escapeHtml(item.id)}" data-cite-detail="${escapeHtml(detail)}" data-cite-claim="${escapeHtml(claim)}" title="Inspect source: ${escapeHtml(titleHint)}">${escapeHtml(label)}</button>`;
}

export function renderPartSourcesTable(sources = []) {
  if (!sources || sources.length === 0) return '';
  const hasSection = sources.some(s => s.partLabel);
  return `
    <div class="sources-table-wrap">
      <table class="sources-table">
        <thead>
          <tr>
            ${hasSection ? '<th>Section</th>' : ''}
            <th>Concept / Equation / Benchmark</th>
            <th>Source &amp; Reference</th>
            <th>Origin</th>
          </tr>
        </thead>
        <tbody>
          ${sources.map(src => {
            const item = getCitationById(src.id);
            if (!item) return '';
            const badgeClass = item.origin === 'baseline' ? 'pill accent' : item.origin === 'external' ? 'pill warn' : 'pill ok';
            const badgeText = item.origin === 'baseline' ? 'Baseline Thesis' : item.origin === 'external' ? 'Foundational' : 'UNIVPM Archive';
            const loc = formatSourceLocation(item);
            return `
              <tr>
                ${hasSection ? `<td class="mono muted tiny" style="white-space:nowrap;">${escapeHtml(src.partLabel || '')}</td>` : ''}
                <td>${escapeHtml(src.claim)}</td>
                <td>
                  <button type="button" class="cite-inline" data-cite-id="${escapeHtml(item.id)}" data-cite-detail="${escapeHtml(src.section || '')}" data-cite-claim="${escapeHtml(src.claim)}">
                    ${escapeHtml(formatShortAuthorYear(item))}
                  </button>
                  ${src.section ? `<span class="muted tiny"> · ${escapeHtml(src.section)}</span>` : ''}
                </td>
                <td>
                  <span class="${badgeClass}">${badgeText}</span>
                  ${loc ? `<div class="mono muted tiny" style="margin-top:3px;word-break:break-word;">${escapeHtml(loc)}</div>` : ''}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

export function renderPageCitationsSection(ids) {
  const items = getCitationsByIds(ids);
  return `
    <div class="page-citations-grid">
      ${items.map(c => {
        const badgeClass = c.origin === 'baseline' ? 'pill accent' : c.origin === 'external' ? 'pill warn' : 'pill ok';
        const badgeText = c.origin === 'baseline' ? 'Baseline Thesis' : c.origin === 'external' ? 'Foundational / Online' : 'UNIVPM Archive';
        const cardClass = c.origin === 'baseline' ? 'baseline' : c.origin === 'external' ? 'external' : '';
        const loc = formatSourceLocation(c);
        const doiHtml = c.doi
          ? `<div class="small"><span class="muted">DOI:</span> <a href="https://doi.org/${encodeURIComponent(c.doi)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.doi)}</a></div>`
          : '';
        return `
          <article class="citation-card ${cardClass}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="${badgeClass}">${badgeText}</span>
              <span class="mono muted tiny">${c.year}</span>
            </div>
            <div class="cite-title-strong">${escapeHtml(c.authors)} (${c.year})</div>
            <div><em>${escapeHtml(c.title)}</em></div>
            <div class="muted small">${escapeHtml(c.venue)}</div>
            ${doiHtml}
            ${loc ? `<div class="mono muted tiny" style="word-break:break-word;">${escapeHtml(loc)}</div>` : ''}
            <div class="cite-takeaway">${escapeHtml(c.takeaway)}</div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
