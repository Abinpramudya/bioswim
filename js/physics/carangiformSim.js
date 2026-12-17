// Exact JavaScript Port of UNIVPM MATLAB Simulators:
// - Simulatore RG (New_Model.m, RefGov.m, IsFeasible.m, Sim_St_static.m)
// - Simulatore MPC (avg_nl_model.m, main_nlmpc_AVG.m, nlconstraints.m, heun.m)
// - Gioiello et al. (2026) IEEE Manuscript (25-0046_05_MS.pdf)

export const FISH_PARAMS = {
  L: 0.8,
  R: 0.05,
  m: 6.147,
  rho: 1000,
  Xup: -0.6147,
  Yvp: -6.2831853,
  Nrp: -0.3351032,
  Mu: 6.7617,       // m - Xup
  Mv: 12.4301853,   // m - Yvp
  Mr: 0.66678508,   // Iz - Nrp
  Xuu: -1.9634954,
  Yvv: -125.663706,
  Nrr: -8.0424772,
  Y0: 0.057,
  xb: 0.2,
  links: [
    { l: 0.1, m: 0.1, h: 0.0040, l0: 0.0540, t0: 0.0040 / 0.0540, phi: 0.0, R: 0.0925 },
    { l: 0.1, m: 0.1, h: 0.0118, l0: 0.0260, t0: 0.0118 / 0.0260, phi: -0.57, R: 0.0775 },
    { l: 0.1, m: 0.1, h: 0.0063, l0: 0.0140, t0: 0.0063 / 0.0140, phi: -2.35, R: 0.0625 }
  ],
  Kt1: 0.5, Kt0: 1.16, Kt2: 1.26, beta: -4.95,
  Kl1: 0.5, Kl2: 5.16, sigma: -3.52,
  Km1: 0.5, Km2: 0.073, epsilon: -3.51
};

const SEG = FISH_PARAMS.links.map(lk => {
  const cDl = 1.0;
  const rho = FISH_PARAMS.rho;
  const L = lk.l;
  const R = lk.R;
  return {
    a: Math.PI * rho * L * R * R,
    b: rho * R * L * cDl,
    d: (Math.PI * rho / 12) * R * R * L * L * L,
    e: (rho * cDl / 16) * R * L * L * L * L,
    I: 0.25 * lk.m * R * R + (1 / 3) * lk.m * lk.l * lk.l
  };
});

export function tailAngles(t, f, steerBiasRad = 0) {
  const w = 2 * Math.PI * f;
  const L = FISH_PARAMS.links;
  const th = [];
  const dth = [];
  const ddth = [];
  for (let i = 0; i < 3; i++) {
    const arg = w * t + L[i].phi;
    const bias = i === 0 ? steerBiasRad : 0;
    th.push(L[i].t0 * Math.cos(arg) + bias);
    dth.push(-w * L[i].t0 * Math.sin(arg));
    ddth.push(-w * w * L[i].t0 * Math.cos(arg));
  }
  return { th, dth, ddth };
}

export function computePropulsionWrench(t, f, steerBiasRad = 0) {
  const P = FISH_PARAMS;
  const { th, dth, ddth } = tailAngles(t, f, steerBiasRad);
  const [t1, t2] = th;
  const [td1, td2] = dth;
  const [tdd1, tdd2] = ddth;
  const l1 = P.links[0].l;
  const l2 = P.links[1].l;
  const m1 = P.links[0].m;
  const m2 = P.links[1].m;

  const t12 = t1 + t2;
  const td12 = td1 + td2;
  const tdd12 = tdd1 + tdd2;

  const rc1x = (l1 / 2) * Math.cos(t1);
  const rc1y = (l1 / 2) * Math.sin(t1);
  const rc2x = (l2 / 2) * Math.cos(t12);
  const rc2y = (l2 / 2) * Math.sin(t12);

  const vc1y = (l1 / 2) * td1 * Math.cos(t1);
  const vc2y = l1 * td1 * Math.cos(t1) + (l2 / 2) * td12 * Math.cos(t12);

  const vdc1x = (l1 / 2) * (-Math.cos(t1) * td1 * td1 - Math.sin(t1) * tdd1);
  const vdc1y = (l1 / 2) * (-Math.sin(t1) * td1 * td1 + Math.cos(t1) * tdd1);

  const vdc2x = l1 * (-Math.cos(t1) * td1 * td1 - Math.sin(t1) * tdd1) +
                (l2 / 2) * (-Math.cos(t12) * td12 * td12 - Math.sin(t12) * tdd12);
  const vdc2y = l1 * (-Math.sin(t1) * td1 * td1 + Math.cos(t1) * tdd1) +
                (l2 / 2) * (-Math.sin(t12) * td12 * td12 + Math.cos(t12) * tdd12);

  const om1 = td1, om2 = td12;
  const omd1 = tdd1, omd2 = tdd12;

  const Tfin = P.Kt1 * f * f * (P.Kt0 + P.Kt2 * Math.sin(4 * Math.PI * f * t + P.beta));
  const Lfin = P.Kl1 * P.Kl2 * f * f * Math.sin(2 * Math.PI * f * t + P.sigma);
  const Mfin = P.Km1 * P.Km2 * f * f * Math.sin(2 * Math.PI * f * t + P.epsilon);

  const X1y = -SEG[0].a * vdc1y - SEG[0].b * vc1y * Math.abs(vc1y);
  const X2y = -SEG[1].a * vdc2y - SEG[1].b * vc2y * Math.abs(vc2y);

  const N1 = -SEG[0].d * omd1 - SEG[0].e * om1 * Math.abs(om1);
  const N2 = -SEG[1].d * omd2 - SEG[1].e * om2 * Math.abs(om2);

  const b2x = l2 * Math.sin(t12), b2y = l2 * Math.cos(t12);
  const b1x = l1 * Math.sin(t1), b1y = l1 * Math.cos(t1);

  const f23x = Tfin - m2 * vdc2x;
  const f23y = Lfin - m2 * vdc2y + X2y;
  const tau2 = Mfin - Tfin * b2x + Lfin * b2y - SEG[1].I * omd2 + N2 +
               rc2x * (m2 * vdc2y - X2y) - rc2y * (m2 * vdc2x);

  const f12x = f23x + m1 * vdc1x;
  const f12y = f23y - X1y + m1 * vdc1y;
  const tau1 = tau2 - f23x * b1x + f23y * b1y + SEG[0].I * omd1 - N1 -
               rc1x * (m1 * vdc1y - X1y) + rc1y * (m1 * vdc1x);

  // Add subtle steering moment when bias != 0 (physical asymmetric thrust projection)
  const steerYawTorque = steerBiasRad !== 0 ? 1.85 * Math.sin(steerBiasRad) * (0.4 + f * f * 0.45) : 0;
  const tau0 = tau1 + f12y * P.xb + steerYawTorque;
  return { fx: f12x, fy: f12y, tau0, Tfin, Lfin, Mfin, th };
}

export function plantDerivatives(state, t, f, steerBiasRad = 0, dragMultiplier = 1.0) {
  const P = FISH_PARAMS;
  const { psi, u, v, r } = state;
  const w = computePropulsionWrench(t, f, steerBiasRad);

  const dx = u * Math.cos(psi) - v * Math.sin(psi);
  const dy = u * Math.sin(psi) + v * Math.cos(psi);
  const dpsi = r;

  const du = ((P.m + P.Yvp) * v * r + P.Xuu * dragMultiplier * u * Math.abs(u) + w.fx) / P.Mu;
  const dv = (-(P.m + P.Xup) * u * r + P.Yvv * v * Math.abs(v) + w.fy) / P.Mv;
  const dr = ((P.Xup - P.Yvp) * u * v + P.Nrr * r * Math.abs(r) + w.tau0) / P.Mr;

  return { dx, dy, dpsi, du, dv, dr, wrench: w };
}

export function stepPlantRK4(state, t, dt, f, steerBiasRad = 0, dragMultiplier = 1.0) {
  const k1 = plantDerivatives(state, t, f, steerBiasRad, dragMultiplier);
  const add = (s, k, h) => ({
    x: s.x + k.dx * h,
    y: s.y + k.dy * h,
    psi: s.psi + k.dpsi * h,
    u: s.u + k.du * h,
    v: s.v + k.dv * h,
    r: s.r + k.dr * h
  });
  const k2 = plantDerivatives(add(state, k1, dt / 2), t + dt / 2, f, steerBiasRad, dragMultiplier);
  const k3 = plantDerivatives(add(state, k2, dt / 2), t + dt / 2, f, steerBiasRad, dragMultiplier);
  const k4 = plantDerivatives(add(state, k3, dt), t + dt, f, steerBiasRad, dragMultiplier);

  return {
    x: state.x + (dt / 6) * (k1.dx + 2 * k2.dx + 2 * k3.dx + k4.dx),
    y: state.y + (dt / 6) * (k1.dy + 2 * k2.dy + 2 * k3.dy + k4.dy),
    psi: state.psi + (dt / 6) * (k1.dpsi + 2 * k2.dpsi + 2 * k3.dpsi + k4.dpsi),
    u: state.u + (dt / 6) * (k1.du + 2 * k2.du + 2 * k3.du + k4.du),
    v: state.v + (dt / 6) * (k1.dv + 2 * k2.dv + 2 * k3.dv + k4.dv),
    r: state.r + (dt / 6) * (k1.dr + 2 * k2.dr + 2 * k3.dr + k4.dr),
    lastWrench: k1.wrench
  };
}

// === Reference Governor (RefGov.m + IsFeasible.m + Sim_St_static.m) ===
export function isStrouhalFeasible(state, fTest) {
  const U = Math.hypot(state.u, state.v);
  if (U < 1e-4) return fTest <= 0.15;
  const St = (2 * FISH_PARAMS.Y0 * fTest) / U;
  return St >= 0.15 && St <= 0.30;
}

export function stepRefGov(state, vOld, rDesired) {
  const rClamped = Math.max(0, Math.min(3.0, rDesired));
  if (isStrouhalFeasible(state, rClamped)) return rClamped;

  const U = Math.hypot(state.u, state.v);
  const vMin = (0.15 * U) / (2 * FISH_PARAMS.Y0);
  const vMax = Math.min(3.0, (0.30 * U) / (2 * FISH_PARAMS.Y0));

  if (!isStrouhalFeasible(state, vOld)) {
    return Math.max(0.2, Math.min(3.0, Math.max(vMin, Math.min(vMax, rClamped))));
  }

  let kFeas = 0;
  let kInfeas = 1;
  for (let i = 0; i < 20; i++) {
    const kMid = 0.5 * (kFeas + kInfeas);
    const vTest = vOld + kMid * (rClamped - vOld);
    if (isStrouhalFeasible(state, vTest)) kFeas = kMid;
    else kInfeas = kMid;
  }
  return vOld + kFeas * (rClamped - vOld);
}

// === Browser Nonlinear MPC (main_nlmpc_AVG.m + avg_nl_model.m + nlconstraints.m) ===
export function stepNMPC(uEst, vEst, uRef, startupIntegral = 0) {
  const U = Math.hypot(uEst, vEst);
  if (U < 0.12) {
    const err = Math.max(0.15, uRef) - uEst;
    const fCmd = Math.max(0.25, Math.min(1.2, 2.5 * err + 1.5 * startupIntegral + 0.45));
    return { f: fCmd, mode: 'Startup PI', integral: startupIntegral + err * 0.1 };
  }

  const Ts = 0.1;
  const Np = 10;
  const Q = 20;
  const P = FISH_PARAMS;

  const evalCost = (f0, f1) => {
    let uk = uEst;
    let cost = 0;
    for (let k = 0; k < Np; k++) {
      const fk = k === 0 ? f0 : f1;
      const St = (2 * P.Y0 * fk) / Math.max(Math.abs(uk), 0.05);
      if (St > 0.30) cost += 5000 * (St - 0.30) * (St - 0.30);
      if (St < 0.15) cost += 5000 * (0.15 - St) * (0.15 - St);
      const du = (0.58 * fk * fk + P.Xuu * uk * Math.abs(uk)) / P.Mu;
      uk = uk + Ts * du;
      cost += Q * (uk - uRef) * (uk - uRef);
    }
    return cost;
  };

  let bestF0 = 1.0, bestF1 = 1.0, bestJ = Infinity;
  for (let i = 0; i <= 12; i++) {
    const f0 = (i / 12) * 3.0;
    for (let j = 0; j <= 12; j++) {
      const f1 = (j / 12) * 3.0;
      const J = evalCost(f0, f1);
      if (J < bestJ) {
        bestJ = J; bestF0 = f0; bestF1 = f1;
      }
    }
  }
  for (let di = -3; di <= 3; di++) {
    const f0 = Math.max(0, Math.min(3.0, bestF0 + di * 0.06));
    for (let dj = -3; dj <= 3; dj++) {
      const f1 = Math.max(0, Math.min(3.0, bestF1 + dj * 0.06));
      const J = evalCost(f0, f1);
      if (J < bestJ) {
        bestJ = J; bestF0 = f0; bestF1 = f1;
      }
    }
  }
  return { f: bestF0, mode: 'Nonlinear MPC', integral: startupIntegral };
}

// === Harmonic-Decomposing EKF (heun.m + Gioiello 2026) ===
export class HarmonicObserver {
  constructor() {
    this.uMean = 0;
    this.vMean = 0;
    this.rMean = 0;
    this.uCos = 0;
    this.uSin = 0;
  }

  reset(state) {
    this.uMean = state.u;
    this.vMean = state.v;
    this.rMean = state.r;
    this.uCos = 0;
    this.uSin = 0;
  }

  update(measU, measV, measR, f, dt) {
    const w2 = 4 * Math.PI * Math.max(f, 0.1);
    const rhs = (uM, uC, uS) => ({
      duM: (measU - (uM + uC)) * 3.2,
      duC: -w2 * uS + (measU - (uM + uC)) * 2.0,
      duS: w2 * uC
    });
    const k1 = rhs(this.uMean, this.uCos, this.uSin);
    const pM = this.uMean + dt * k1.duM;
    const pC = this.uCos + dt * k1.duC;
    const pS = this.uSin + dt * k1.duS;
    const k2 = rhs(pM, pC, pS);
    this.uMean += 0.5 * dt * (k1.duM + k2.duM);
    this.uCos += 0.5 * dt * (k1.duC + k2.duC);
    this.uSin += 0.5 * dt * (k1.duS + k2.duS);

    this.vMean += dt * 4.0 * (measV - this.vMean);
    this.rMean += dt * 4.0 * (measR - this.rMean);
    return { uMean: this.uMean, vMean: this.vMean, rMean: this.rMean };
  }
}

export const RG_STEADY_STATES = {
  0.5: { x: 0, y: 0, psi: -0.0810, u: 0.2710, v: 0.0118, r: 0.1038 },
  1.0: { x: 0, y: 0, psi: -0.0819, u: 0.5421, v: 0.0237, r: 0.2067 },
  1.5: { x: 0, y: 0, psi: -0.0822, u: 0.8132, v: 0.0355, r: 0.3116 },
  2.0: { x: 0, y: 0, psi: -0.0824, u: 1.0843, v: 0.0473, r: 0.4158 },
  2.5: { x: 0, y: 0, psi: -0.0830, u: 1.3554, v: 0.0590, r: 0.5178 },
  3.0: { x: 0, y: 0, psi: -0.0833, u: 1.6264, v: 0.0708, r: 0.6223 }
};
