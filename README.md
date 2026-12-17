# BioSwim — PhD Companion for Bio-Inspired Underwater Robotics

A **100% local**, calm, reading-first study web application built around **Daniele Costa’s Ph.D. Dissertation (UNIVPM, 2019)** as the baseline, synthesizing every paper, thesis, presentation, and MATLAB simulator in `/home/zkab/Documents/PhD/papers/flavia/OneDrive_1_11-11-2026` plus foundational marine locomotion literature.

Modeled directly after the evening math companion **Keel** (`/home/zkab/Documents/math_webapp` on `http://localhost:8765`), every unit teaches slowly from physical anatomy and intuition to formulas, Flash Quizzes, and **Applied Live Cases** where you tune real robotic models against quantitative engineering specs.

## Running Locally (Side-by-Side with Keel)

Zero build steps — runs locally via Python's built-in HTTP server:

```bash
cd /home/zkab/Documents/antigravity/fish_webapp
./start.sh
```

- Opens at **`http://localhost:8766`** (progress and Light/Dark theme are saved in `localStorage`).
- Paired directly with **Keel** (`http://localhost:8765`): every formula derivation and Cheat Sheet links straight to the exact Keel chapter (`#/t/<id>` and `#/cs/<id>`) for evening reinforcement.

## 4-Phase Progressive Curriculum (9 Units + Reference Hub)

### Phase 1 · Swimming Foundations
- **Unit 01 — Fish Anatomy, Swimming Modes & Basic Kinematics**: Which fin does what (BCF vs. MPF), Lighthill travelling wave $y(x,t)$, wave speed vs. swim speed, Strouhal number $St = fA/U$, Reynolds scaling, and Gray's Paradox.
- **Unit 02 — Hydrodynamic Forces & Sizing a Robotic Fish**: Thrust–drag balance ($U \propto f$), water added-mass inertia ($16.7\times$ dry fin), Froude efficiency, Costa's sizing law $R_{eq} = \lambda H_{av}$, and platform benchmarks (BRAVe, DORI, NEMO, SoFi, Tunabot).

### Phase 2 · Hardware, Experiments & Rigid-Body Physics
- **Unit 03 — Mechanical Transmissions & Elastic Resonance**: Positive vs. negative motor work, Spatial-Cam vs. Scotch-Yoke, and resonant torsion springs ($k^* = (2\pi f^*)^2(I_{am} + I_{fin})$).
- **Unit 04 — Water-Flume Testing & Experimental Validation**: Buckingham $\Pi$ similitude, full-bridge strain gages, rotating $(c,n) \to (x,y)$ frame projection, $2f$ thrust vs. $f$ sway harmonics, and $+2.6\text{–}9.8\%$ forebody thrust boost.
- **Unit 05 — Multibody Dynamics, Recoil & Coupled Simulation**: Fossen's 6-DOF matrices, split-ballast $I_z$ yaw recoil suppression (-1/3), frequency-invariant $St$, and differentiable unified FSI (`Aquarium.jl` / `RExEel`).

### Phase 3 · High-Efficiency Propulsion & Control
- **Unit 06 — Carangiform 3R, Thunniform Flapping & Labriform Steering**: Flapping-foil effective AoA $\alpha_i(t)$, Alberti et al. (2023) 56-case DG-URANS ($\eta_p = 85.9\%$, $St \approx 0.25$ inversion, $\psi = 105^\circ\text{–}120^\circ$), Double Cardan 2R/3R mackerel, and Glyph+Geneva pectoral turning ($0.53\text{ BL}$).
- **Unit 07 — Closed-Loop Control & State Estimation**: Exact JS port of UNIVPM MATLAB `Simulatore RG` (`RefGov.m`, `New_Model.m`) and `Simulatore MPC` (`avg_nl_model.m`, `heun.m` Harmonic EKF, Startup PI) enforcing $St \in [0.15, 0.30]$.

### Phase 4 · Autonomy, Multi-Agent Systems & Security
- **Unit 08 — Underwater Perception, Deep RL & Multi-Agent Shoals**: SciURo (K210 MobileNetV1), dual-UnitV2 stereo YOLOv8n bivalve census (86.9% mAP@0.5), 50 Hz SAC without CPGs (`FishGym`), and MAXFISH Max-Plus Algebra shoal scheduling.
- **Unit 09 — Cyber-Resilient Control & STEM Field Robotics**: Geometric control on $SO(3)$, Paillier homomorphic BlueROV1 PID + `SanityCheck` latency trade-offs, Guizzo Xp (€142 BOM, moving-battery trim), and Loreto STEM / RoboAquaria outcomes.

### Reference Hub
- **Formula Cheat Sheets (`#/cheatsheets`)** · **Master Bibliography & Credits (`#/bibliography`)** · **Keel Evening Math Map (`#/keel-map`)**
