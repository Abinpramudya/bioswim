// Home Dashboard View — Editorial Textbook Syllabus Overview
import { UNITS, groupUnitsByPhase } from '../units/index.js';
import { getProgress } from '../data/progress.js';
import { CITATIONS } from '../data/citations.js';
import { svgIcon } from '../ui/components.js';

export function renderHome(container) {
  const prog = getProgress();
  const totalParts = UNITS.reduce((s, u) => s + u.parts.length, 0);

  let continueRoute = prog.lastRoute || '#/u/u1';
  let continueLabel = 'Start Unit 01: Fish Anatomy & Kinematics';
  for (const u of UNITS) {
    const doneList = prog.partsDone[u.id] || [];
    const doneCount = doneList.length;
    const quizOk = Boolean(prog.quizPassed[u.id]?.passed);
    const caseOk = Boolean(prog.casesSolved[u.id]?.solved);
    if (doneCount < u.parts.length || !quizOk || !caseOk) {
      const nextPt = u.parts.find(p => !doneList.includes(p.id));
      continueRoute = nextPt
        ? `#/u/${u.id}/p/${nextPt.id}`
        : (!quizOk ? `#/u/${u.id}/quiz` : `#/u/${u.id}/case`);
      continueLabel = doneCount === 0 && prog.partsDoneCount === 0
        ? `Begin Unit ${u.num}: ${u.title}`
        : `Resume Unit ${u.num}: ${nextPt ? nextPt.title : u.title}`;
      break;
    }
  }

  const phases = groupUnitsByPhase();

  container.innerHTML = `
    <header class="home-masthead">
      <div class="eyebrow">PhD Study Monograph · UNIVPM Biomimetic Robotics Corpus</div>
      <h1>Bio-Inspired Underwater Robotics</h1>
      <p class="lede">
        A continuous, intuition-first curriculum from fish kinematics and Strouhal swimming to Costa’s dissertation, water-flume mechanics, NMPC/RG simulators, embedded vision, and cyber-resilient shoals.
      </p>
      <div class="home-bar">
        <div class="home-bar-actions">
          <a class="btn primary" href="${continueRoute}">${svgIcon('book', 15)} ${continueLabel} →</a>
          <nav class="home-utils" aria-label="Reference tools">
            <a href="#/cheatsheets">Formula Cheat Sheets</a>
            <span aria-hidden="true">·</span>
            <a href="#/keel-map">Keel Math Map (:8765)</a>
            <span aria-hidden="true">·</span>
            <a href="#/bibliography">Bibliography (${CITATIONS.length})</a>
          </nav>
        </div>
        <div class="home-progress-summary">
          ${prog.partsDoneCount}/${totalParts} sections read · ${prog.quizzesPassedCount}/${UNITS.length} quizzes · ${prog.casesSolvedCount}/${UNITS.length} labs solved
        </div>
      </div>
    </header>

    <section class="syllabus-toc" aria-label="Course syllabus">
      ${phases.map(ph => `
        <div class="syllabus-phase">
          <h2 class="syllabus-phase-title">${ph.title}</h2>
          <div class="syllabus-list">
            ${ph.units.map(u => {
              const doneParts = (prog.partsDone[u.id] || []).length;
              const totalU = u.parts.length;
              const qOk = Boolean(prog.quizPassed[u.id]?.passed);
              const cOk = Boolean(prog.casesSolved[u.id]?.solved);
              const mastered = doneParts === totalU && qOk && cOk;
              return `
                <a class="syllabus-row ${mastered ? 'is-mastered' : ''}" href="#/u/${u.id}">
                  <span class="mono accent-num">${u.num}</span>
                  <div class="syl-body">
                    <div class="syl-title">${u.title}</div>
                    <div class="syl-short muted small">${u.short}</div>
                  </div>
                  <div class="syl-meta">
                    <span class="${doneParts === totalU ? 'is-ok' : ''}">${doneParts}/${totalU} read</span>
                    <span aria-hidden="true">·</span>
                    <span class="${qOk ? 'is-ok' : ''}">Quiz${qOk ? ' ✓' : ''}</span>
                    <span aria-hidden="true">·</span>
                    <span class="${cOk ? 'is-ok' : ''}">Lab${cOk ? ' ✓' : ''}</span>
                  </div>
                </a>
              `;
            }).join('')}
          </div>
        </div>
      `).join('')}
    </section>
  `;

  return null;
}
