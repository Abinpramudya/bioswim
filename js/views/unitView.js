// Unit Page View — Continuous One-Long-Scroll Monograph (Lessons + Quiz + Live Lab + Cheat Sheet & Refs)
import { UNITS, getUnitById } from '../units/index.js';
import {
  isPartDone,
  togglePartDone,
  setLastRoute
} from '../data/progress.js';
import {
  renderPageCitationsSection,
  renderPartSourcesTable,
  escapeHtml
} from '../data/citations.js';
import { renderUnitKeelSection } from '../data/mathBridge.js';
import {
  svgIcon,
  mountSchematics,
  mountQuiz,
  renderCrossRefSection,
  mountCrossRefs,
  mountCitationPopover
} from '../ui/components.js';
import { renderPartFigure, mountPartIllustrations } from '../ui/illustrations.js';

export function renderUnitView(container, unitId, initialSectionId = null, { renderMath }) {
  const unit = getUnitById(unitId);
  const unitIdx = UNITS.findIndex(u => u.id === unit.id);
  const prevUnit = unitIdx > 0 ? UNITS[unitIdx - 1] : null;
  const nextUnit = unitIdx < UNITS.length - 1 ? UNITS[unitIdx + 1] : null;

  setLastRoute(window.location.hash || `#/u/${unit.id}`);

  const cleanups = [];

  const aggregatedSources = unit.parts.flatMap((pt, idx) =>
    (pt.sources || []).map(src => ({
      ...src,
      partLabel: `§${unit.num}.${idx + 1}`
    }))
  );

  const pages = [
    ...unit.parts.map((pt, i) => ({
      key: `part-${pt.id}`,
      href: `#/u/${unit.id}/p/${pt.id}`,
      tocLabel: `<span class="mono">§${unit.num}.${i + 1}</span><span class="toc-part-label">${escapeHtml(pt.title)}</span>`,
      navTitle: `§${unit.num}.${i + 1} ${pt.title}`,
      type: 'part',
      part: pt,
      index: i
    })),
    {
      key: 'unit-quiz',
      href: `#/u/${unit.id}/quiz`,
      tocLabel: 'Quiz',
      navTitle: `Unit ${unit.num} Quiz`,
      type: 'quiz'
    },
    {
      key: 'unit-case',
      href: `#/u/${unit.id}/case`,
      tocLabel: 'Live Lab',
      navTitle: `Unit ${unit.num} Live Lab`,
      type: 'case'
    },
    {
      key: 'unit-sources',
      href: `#/u/${unit.id}/sources`,
      tocLabel: `Cheat Sheet &amp; Refs (${unit.citations.length})`,
      navTitle: `Cheat Sheet & Refs (${unit.citations.length})`,
      type: 'sources'
    }
  ];

  const activeIdx = Math.max(0, pages.findIndex(pg => pg.key === initialSectionId));
  const activePage = pages[activeIdx];
  const prevPage = activeIdx > 0 ? pages[activeIdx - 1] : null;
  const nextPage = activeIdx < pages.length - 1 ? pages[activeIdx + 1] : null;

  let pageBodyHtml = '';
  if (activePage.type === 'part') {
    const pt = activePage.part;
    const done = isPartDone(unit.id, pt.id);
    pageBodyHtml = `
      <section class="lesson-section ${done ? 'is-done' : ''}" id="part-${pt.id}">
        <div class="lesson-head">
          <div>
            <span class="part-kicker">§ ${unit.num}.${activePage.index + 1} · Page ${activeIdx + 1} of ${pages.length}</span>
            <h2 class="part-title">${pt.title}</h2>
          </div>
          <button type="button"
            class="read-toggle ${done ? 'is-done' : ''}"
            data-toggle-part="${pt.id}"
            aria-pressed="${done ? 'true' : 'false'}">
            ${done ? `${svgIcon('check', 13)} Read` : 'Mark read'}
          </button>
        </div>
        ${pt.summary ? `<p class="part-summary">${pt.summary}</p>` : ''}
        ${pt.figureId ? renderPartFigure(pt.figureId) : ''}
        <div class="prose">${pt.bodyHtml}</div>
        ${renderCrossRefSection(pt.crossRefs, UNITS)}
      </section>
    `;
  } else if (activePage.type === 'quiz') {
    pageBodyHtml = `<section id="unit-quiz" class="unit-section"></section>`;
  } else if (activePage.type === 'case') {
    pageBodyHtml = `<section id="unit-case" class="unit-lab-section"></section>`;
  } else {
    pageBodyHtml = `
      <section id="unit-sources" class="unit-section">
        <div class="unit-sources-head">
          <span class="part-kicker">Unit ${unit.num} Summary &amp; Attribution</span>
          <h2 style="margin:2px 0 12px;">Formula Cheat Sheet, Keel Bridge &amp; References</h2>
        </div>

        <div class="prose">
          <ul>
            ${unit.cheatSheet.map(line => `<li>${line}</li>`).join('')}
          </ul>
        </div>

        ${renderUnitKeelSection(unit.id)}

        <details class="refs-disclosure">
          <summary>Cited Literature &amp; Claim Attribution (${unit.citations.length} papers · ${aggregatedSources.length} claims)</summary>
          <div class="refs-disclosure-body">
            ${aggregatedSources.length ? `
              <h3 style="margin-top:0;">Claim-by-Claim Attribution Across Unit ${unit.num}</h3>
              ${renderPartSourcesTable(aggregatedSources)}
            ` : ''}
            <h3 style="margin-top:20px;">Papers &amp; Theses Cited in Unit ${unit.num}</h3>
            ${renderPageCitationsSection(unit.citations)}
          </div>
        </details>
      </section>
    `;
  }

  container.innerHTML = `
    <article class="unit-monograph">
      <header class="unit-masthead">
        <div class="unit-kicker">
          <a href="#/">Curriculum</a> <span>/</span> ${unit.phaseTitle} <span>·</span> Unit ${unit.num} of 09
        </div>
        <h1>${unit.num}. ${unit.title}</h1>
        <p class="unit-lede">${unit.short}</p>
        <p class="unit-epigraph"><strong>Why this matters:</strong> ${unit.why}</p>
      </header>

      <nav class="chapter-toc" aria-label="Chapter pages">
        ${pages.map((pg, idx) => `
          ${pg.type === 'quiz' ? '<span class="toc-sep" aria-hidden="true"></span>' : ''}
          <a href="${pg.href}"
            data-toc-link="${pg.key}"
            title="${escapeHtml(pg.navTitle)}"
            class="${idx === activeIdx ? 'is-current' : ''}">
            ${pg.tocLabel}
          </a>
        `).join('')}
      </nav>

      ${pageBodyHtml}

      <nav class="unit-pager" aria-label="Page pagination">
        <div>
          ${prevPage
            ? `<a class="btn" href="${prevPage.href}">${svgIcon('arrow-left', 15)} ${escapeHtml(prevPage.navTitle)}</a>`
            : prevUnit
              ? `<a class="btn" href="#/u/${prevUnit.id}">${svgIcon('arrow-left', 15)} Unit ${prevUnit.num}: ${prevUnit.title}</a>`
              : `<a class="btn" href="#/">${svgIcon('arrow-left', 15)} Curriculum Syllabus</a>`}
        </div>
        <div>
          ${nextPage
            ? `<a class="btn primary" href="${nextPage.href}">Next · ${escapeHtml(nextPage.navTitle)} ${svgIcon('arrow-right', 15)}</a>`
            : nextUnit
              ? `<a class="btn primary" href="#/u/${nextUnit.id}">Next · Unit ${nextUnit.num}: ${nextUnit.title} ${svgIcon('arrow-right', 15)}</a>`
              : `<a class="btn primary" href="#/bibliography">Master Bibliography ${svgIcon('arrow-right', 15)}</a>`}
        </div>
      </nav>
    </article>
  `;

  cleanups.push(mountCitationPopover(container));
  mountSchematics(container, renderMath);
  mountCrossRefs(container, renderMath);
  cleanups.push(mountPartIllustrations(container, renderMath));

  container.querySelectorAll('[data-toggle-part]').forEach(btn => {
    btn.addEventListener('click', () => {
      const partId = btn.dataset.togglePart;
      const nowDone = togglePartDone(unit.id, partId);
      const sec = container.querySelector(`#part-${partId}`);
      sec?.classList.toggle('is-done', nowDone);
      btn.classList.toggle('is-done', nowDone);
      btn.setAttribute('aria-pressed', nowDone ? 'true' : 'false');
      btn.innerHTML = nowDone ? `${svgIcon('check', 13)} Read` : 'Mark read';
    });
  });

  const quizEl = container.querySelector('#unit-quiz');
  if (quizEl) {
    mountQuiz(quizEl, unit.id, unit.quiz, renderMath);
  }

  const caseEl = container.querySelector('#unit-case');
  if (caseEl) {
    const caseCleanup = unit.mountLiveCase(caseEl, { renderMath });
    if (typeof caseCleanup === 'function') cleanups.push(caseCleanup);
  }

  if (renderMath) renderMath(container);

  return () => {
    cleanups.forEach(fn => {
      try { if (typeof fn === 'function') fn(); } catch { /* ignore */ }
    });
  };
}
