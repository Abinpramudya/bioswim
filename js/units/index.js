// Ordered Curriculum Index (9 Progressive PhD Units across 4 Phases)
import { unit1 } from './unit1.js';
import { unit2 } from './unit2.js';
import { unit3 } from './unit3.js';
import { unit4 } from './unit4.js';
import { unit5 } from './unit5.js';
import { unit6 } from './unit6.js';
import { unit7 } from './unit7.js';
import { unit8 } from './unit8.js';
import { unit9 } from './unit9.js';

export const UNITS = [unit1, unit2, unit3, unit4, unit5, unit6, unit7, unit8, unit9];

export function getUnitById(id) {
  return UNITS.find(u => u.id === id) || UNITS[0];
}

export function groupUnitsByPhase() {
  const phases = [];
  for (const u of UNITS) {
    let grp = phases.find(p => p.title === u.phaseTitle);
    if (!grp) {
      grp = { title: u.phaseTitle, units: [] };
      phases.push(grp);
    }
    grp.units.push(u);
  }
  return phases;
}
