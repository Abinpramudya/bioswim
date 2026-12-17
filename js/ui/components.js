// Shared Academic UI Components for BioSwim
import { renderInlineKeelLink } from '../data/mathBridge.js';
import { getCitationById, formatSourceLocation, escapeHtml } from '../data/citations.js';
import { recordQuizResult, getProgress } from '../data/progress.js';

export function svgIcon(name, size = 16) {
  const s = size;
  const props = `viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
  switch (name) {
    case 'check':
      return `<svg ${props}><polyline points="20 6 9 17 4 12" /></svg>`;
    case 'book':
      return `<svg ${props}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>`;
    case 'quiz':
      return `<svg ${props}><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>`;
    case 'flask':
      return `<svg ${props}><path d="M9 3h6" /><path d="M10 3v6l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3" /></svg>`;
    case 'file':
      return `<svg ${props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>`;
    case 'sun':
      return `<svg ${props}><circle cx="12" cy="12" r="4" /><line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" /><line x1="4.93" y1="4.93" x2="6.34" y2="6.34" /><line x1="17.66" y1="17.66" x2="19.07" y2="19.07" /><line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" /><line x1="4.93" y1="19.07" x2="6.34" y2="17.66" /><line x1="17.66" y1="6.34" x2="19.07" y2="4.93" /></svg>`;
    case 'moon':
      return `<svg ${props}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>`;
    case 'target':
      return `<svg ${props}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>`;
    case 'arrow-left':
      return `<svg ${props}><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>`;
    case 'arrow-right':
      return `<svg ${props}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>`;
    case 'link':
      return `<svg ${props}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>`;
    case 'eye':
      return `<svg ${props}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>`;
    case 'x':
      return `<svg ${props}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>`;
    default:
      return '';
  }
}

export function renderFormulaBlock({ title, latex, steps = [], symbols = [], keelId = '', keelWhy = '' }) {
  const stepsHtml = steps.length
    ? `<div class="derivation-steps">${steps.map(st => `<div>${st}</div>`).join('')}</div>`
    : '';

  const hasTypical = symbols.some(row => row.typical);
  const symHtml = symbols.length
    ? `
      <details class="sym-details">
        <summary>What does each symbol mean? (${symbols.length} variable${symbols.length === 1 ? '' : 's'} &amp; values)</summary>
        <table class="sym-table">
          <thead>
            <tr><th>Symbol</th><th>Physical meaning</th><th>Unit</th>${hasTypical ? '<th>Typical value</th>' : ''}</tr>
          </thead>
          <tbody>
            ${symbols.map(row => `<tr><td>${row.sym}</td><td>${row.meaning}</td><td class="mono">${row.unit}</td>${hasTypical ? `<td class="mono">${row.typical || '—'}</td>` : ''}</tr>`).join('')}
          </tbody>
        </table>
      </details>
    `
    : '';

  const keelHtml = keelId ? renderInlineKeelLink(keelId, keelWhy) : '';

  return `
    <div class="formula-block">
      ${title ? `<div class="formula-title">${title}</div>` : ''}
      <div class="formula-eq">$$${latex}$$</div>
      ${stepsHtml}
      ${symHtml}
      ${keelHtml}
    </div>
  `;
}

function buildSchematicDetailHtml(item) {
  if (!item) return '';
  const dlRows = [];
  if (item.role) {
    dlRows.push(`<dt>Function / Role</dt><dd>${escapeHtml(item.role)}</dd>`);
  }
  if (item.formula) {
    dlRows.push(`<dt>Key Equation / Metric</dt><dd class="schematic-eq">$${item.formula}$</dd>`);
  }
  if (item.hardware) {
    dlRows.push(`<dt>Prototype Benchmark</dt><dd>${escapeHtml(item.hardware)}</dd>`);
  }
  return `
    <div class="anatomy-detail-head">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:1rem;">${escapeHtml(item.label)}</strong>
        ${item.sym ? `<span class="pill mono tiny">${escapeHtml(item.sym)}</span>` : ''}
      </div>
      <span class="pill accent">Pinned</span>
    </div>
    <p class="anatomy-detail-desc">${escapeHtml(item.desc)}</p>
    ${dlRows.length ? `<dl class="schematic-dl">${dlRows.join('')}</dl>` : ''}
  `;
}

export function renderInteractiveSchematic({ id, title = 'Interactive Schematic', caption = '', svgHtml, legendItems = [] }) {
  const first = legendItems[0];
  return `
    <figure class="schematic-figure" data-schematic-id="${id}">
      <div class="schematic-head">
        <div>
          <span class="card-k">Interactive Schematic</span>
          <strong class="schematic-title">${title}</strong>
        </div>
        <span class="muted tiny">Click diagram hotspot or pill to inspect</span>
      </div>
      <div class="schematic-stage">${svgHtml}</div>
      <div class="schematic-pills" role="tablist" aria-label="${escapeHtml(title)} parts">
        ${legendItems.map((item, idx) => `
          <button type="button"
            class="anatomy-chip ${idx === 0 ? 'is-active' : ''}"
            aria-pressed="${idx === 0 ? 'true' : 'false'}"
            data-part="${escapeHtml(item.key)}"
            data-label="${escapeHtml(item.label)}"
            data-sym="${escapeHtml(item.sym || '')}"
            data-role="${escapeHtml(item.role || '')}"
            data-formula="${escapeHtml(item.formula || '')}"
            data-hardware="${escapeHtml(item.hardware || '')}"
            data-desc="${escapeHtml(item.desc || '')}">
            <span>${escapeHtml(item.label)}</span>
            ${item.sym ? `<span class="mono tiny muted">${escapeHtml(item.sym)}</span>` : ''}
          </button>
        `).join('')}
      </div>
      <div class="schematic-inspector" id="anatomy-detail-${id}">
        ${buildSchematicDetailHtml(first)}
      </div>
      ${caption ? `<figcaption class="figure-caption">${caption}</figcaption>` : ''}
    </figure>
  `;
}

export function mountSchematics(rootEl, renderMath) {
  const boxes = rootEl.querySelectorAll('.schematic-figure[data-schematic-id]');
  boxes.forEach(box => {
    const id = box.dataset.schematicId;
    const detailEl = box.querySelector(`#anatomy-detail-${id}`);
    const svgEl = box.querySelector('.schematic-stage svg');
    if (svgEl) svgEl.classList.add('has-selection');

    const pin = key => {
      const chip = box.querySelector(`.anatomy-chip[data-part="${key}"]`);
      if (!chip) return;
      box.querySelectorAll('.anatomy-chip').forEach(c => {
        const active = c.dataset.part === key;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      box.querySelectorAll('.part-hotspot').forEach(h => {
        h.classList.toggle('is-active', h.dataset.part === key);
      });
      if (svgEl) svgEl.classList.add('has-selection');

      const item = {
        key,
        label: chip.dataset.label || key,
        sym: chip.dataset.sym || '',
        role: chip.dataset.role || '',
        formula: chip.dataset.formula || '',
        hardware: chip.dataset.hardware || '',
        desc: chip.dataset.desc || ''
      };
      if (detailEl) {
        detailEl.innerHTML = buildSchematicDetailHtml(item);
        if (renderMath) renderMath(detailEl);
      }
    };

    const setHover = (key, hovering) => {
      box.querySelectorAll('.part-hotspot').forEach(h => {
        if (h.dataset.part === key) h.classList.toggle('is-hovered', hovering);
        else if (!hovering) h.classList.remove('is-hovered');
      });
      box.querySelectorAll('.anatomy-chip').forEach(c => {
        if (c.dataset.part === key) c.classList.toggle('is-hovered', hovering);
        else if (!hovering) c.classList.remove('is-hovered');
      });
    };

    box.querySelectorAll('.anatomy-chip').forEach(chip => {
      chip.addEventListener('click', () => pin(chip.dataset.part));
      chip.addEventListener('mouseenter', () => setHover(chip.dataset.part, true));
      chip.addEventListener('mouseleave', () => setHover(chip.dataset.part, false));
    });
    box.querySelectorAll('.part-hotspot').forEach(el => {
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      const labelEl = box.querySelector(`.anatomy-chip[data-part="${el.dataset.part}"]`);
      if (labelEl) el.setAttribute('aria-label', `Inspect ${labelEl.dataset.label || el.dataset.part}`);
      el.addEventListener('click', () => pin(el.dataset.part));
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pin(el.dataset.part);
        }
      });
      el.addEventListener('mouseenter', () => setHover(el.dataset.part, true));
      el.addEventListener('mouseleave', () => setHover(el.dataset.part, false));
    });
  });
}

export function renderCrossRefSection(crossRefs = [], unitsList = []) {
  if (!crossRefs || crossRefs.length === 0) return '';
  return `
    <aside class="crossref-strip" aria-label="Related concepts">
      <div class="crossref-strip-k">Related in BioSwim</div>
      <ul class="crossref-list">
        ${crossRefs.map((ref, idx) => {
          const targetUnit = unitsList.find(u => u.id === ref.unitId);
          const targetPart = targetUnit?.parts?.find(p => p.id === ref.partId);
          const title = targetPart ? `Unit ${targetUnit.num} · ${targetPart.title}` : (ref.title || `${ref.unitId.toUpperCase()} ${ref.partId}`);
          const previewSummary = ref.summary || targetPart?.summary || '';
          const previewFormula = ref.formula || '';
          return `
            <li class="crossref-item" data-crossref-idx="${idx}">
              <div class="crossref-row">
                <div class="crossref-main">
                  <span class="crossref-rel">${escapeHtml(ref.relation || 'Related')}</span>
                  <a class="crossref-link" href="#/u/${ref.unitId}/p/${ref.partId}">${escapeHtml(title)} →</a>
                  ${ref.note ? `<span class="muted small"> — ${ref.note}</span>` : ''}
                </div>
                <button type="button" class="btn tiny-btn ghost" data-peek-toggle="${idx}">
                  ${svgIcon('eye', 13)} Quick Peek
                </button>
              </div>
              <div class="crossref-preview hidden">
                ${previewSummary ? `<p style="margin:0 0 6px;">${previewSummary}</p>` : ''}
                ${previewFormula ? `<div class="crossref-eq">$$${previewFormula}$$</div>` : ''}
                <div style="margin-top:6px;">
                  <a class="small" href="#/u/${ref.unitId}/p/${ref.partId}">Jump to Unit ${targetUnit?.num || ''} →</a>
                </div>
              </div>
            </li>
          `;
        }).join('')}
      </ul>
    </aside>
  `;
}

export function mountCrossRefs(rootEl, renderMath) {
  rootEl.querySelectorAll('[data-peek-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.crossref-item');
      const preview = item?.querySelector('.crossref-preview');
      if (!preview) return;
      const isHidden = preview.classList.toggle('hidden');
      btn.innerHTML = isHidden
        ? `${svgIcon('eye', 13)} Quick Peek`
        : `${svgIcon('x', 13)} Hide Peek`;
      if (!isHidden && renderMath) renderMath(preview);
    });
  });
}

export function mountCitationPopover(rootEl) {
  let pop = document.getElementById('bioswim-cite-popover');
  if (!pop) {
    pop = document.createElement('div');
    pop.id = 'bioswim-cite-popover';
    pop.className = 'cite-popover hidden';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Source attribution details');
    document.body.appendChild(pop);
  }

  const hide = () => pop.classList.add('hidden');

  const show = (id, detail, claim) => {
    const item = getCitationById(id);
    if (!item) return;
    const badgeClass = item.origin === 'baseline' ? 'pill accent' : item.origin === 'external' ? 'pill warn' : 'pill ok';
    const badgeText = item.origin === 'baseline' ? 'Baseline PhD Thesis' : item.origin === 'external' ? 'Foundational / External' : 'UNIVPM Archive';
    const loc = formatSourceLocation(item);
    pop.innerHTML = `
      <div class="cite-pop-head">
        <span class="${badgeClass}">${badgeText}${detail ? ` · ${escapeHtml(detail)}` : ''}</span>
        <button type="button" class="icon-btn" id="cite-pop-close" aria-label="Close source details" style="min-width:30px;min-height:30px;">${svgIcon('x', 15)}</button>
      </div>
      <div class="cite-pop-body">
        <div class="cite-title-strong">${escapeHtml(item.authors)} (${item.year})</div>
        <div style="margin:2px 0 4px;"><em>${escapeHtml(item.title)}</em></div>
        <div class="muted small">${escapeHtml(item.venue)}</div>
        ${claim ? `<div class="cite-claim-box"><strong>Cited here for:</strong> ${escapeHtml(claim)}</div>` : ''}
        <div class="cite-takeaway" style="margin-top:6px;">${escapeHtml(item.takeaway)}</div>
        ${loc ? `<div class="mono muted tiny" style="margin-top:6px;word-break:break-word;">${escapeHtml(loc)}</div>` : ''}
        <div class="cite-pop-foot">
          ${item.doi ? `<a class="btn tiny-btn" href="https://doi.org/${encodeURIComponent(item.doi)}" target="_blank" rel="noopener noreferrer">DOI ↗</a>` : ''}
          <a class="btn tiny-btn primary" href="#/bibliography?q=${encodeURIComponent(item.id)}" id="cite-pop-bib">Inspect in Bibliography →</a>
        </div>
      </div>
    `;
    pop.classList.remove('hidden');
    pop.querySelector('#cite-pop-close')?.addEventListener('click', hide);
    pop.querySelector('#cite-pop-bib')?.addEventListener('click', hide);
  };

  const onClick = e => {
    const btn = e.target.closest('[data-cite-id]');
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      show(btn.dataset.citeId, btn.dataset.citeDetail || '', btn.dataset.citeClaim || '');
      return;
    }
    if (!pop.classList.contains('hidden') && !pop.contains(e.target)) {
      hide();
    }
  };

  const onKeyDown = e => {
    if (e.key === 'Escape') hide();
  };

  rootEl.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeyDown);

  return () => {
    rootEl.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKeyDown);
    hide();
  };
}

export function renderTryIt({ question, hint = '', solution, answer }) {
  return `
    <div class="try-it">
      <div class="try-it-k">Try It · Worked Self-Check</div>
      <div>${question}</div>
      ${hint ? `<div class="muted small" style="margin-top:4px;"><strong>Hint:</strong> ${hint}</div>` : ''}
      <details>
        <summary>Show step-by-step solution</summary>
        <div class="try-it-sol">
          <div>${solution}</div>
          <div style="margin-top:6px;"><strong>Result:</strong> ${answer}</div>
        </div>
      </details>
    </div>
  `;
}

export function renderSpecChips(specs) {
  return `
    <div class="spec-list">
      ${specs.map(s => `
        <span class="spec ${s.pass ? 'pass' : 'fail'}">
          ${s.pass ? svgIcon('check', 13) : '×'} ${s.label}: <span class="mono">${s.value}</span>
        </span>
      `).join('')}
    </div>
  `;
}

export function mountQuiz(container, unitId, questions, renderMath) {
  const prog = getProgress().quizPassed[unitId];

  const render = (submission = null) => {
    const score = submission ? submission.score : null;
    const total = questions.length;
    const passed = submission ? submission.passed : Boolean(prog && prog.passed);

    container.innerHTML = `
      <div class="quiz-header">
        <div>
          <div class="part-kicker">Concept Recall Check</div>
          <h2 style="margin:0;">Flash Quiz (${total} Questions · 80% to Pass)</h2>
          <p class="muted small" style="margin:4px 0 0;">No hints during the check. Review the worked explanations after submitting.</p>
        </div>
        ${passed
          ? `<span class="pill ok">${svgIcon('check', 13)} ${submission ? `Passed (${score}/${total})` : `Previously passed (${prog.score}/${prog.total})`}</span>`
          : `<span class="pill">Not passed yet</span>`}
      </div>

      <form id="unit-quiz-form">
        ${questions.map((q, qi) => {
          const picked = submission ? submission.answers[qi] : null;
          const isOk = submission ? picked === q.correct : null;
          const cls = submission ? (isOk ? 'correct' : 'incorrect') : '';
          return `
            <div class="quiz-question ${cls}">
              <div class="quiz-q-title">${qi + 1}. ${q.q}</div>
              <div class="quiz-opts">
                ${q.options.map((opt, oi) => `
                  <label class="quiz-opt">
                    <input type="radio" name="q_${qi}" value="${oi}" ${picked === oi ? 'checked' : ''} ${submission ? 'disabled' : ''} />
                    <span>${opt}</span>
                  </label>
                `).join('')}
              </div>
              ${submission ? `
                <div class="quiz-exp ${isOk ? 'ok' : 'bad'}">
                  <strong>${isOk ? 'Correct.' : 'Not quite.'}</strong> ${q.why}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}

        <div class="quiz-footer">
          ${submission ? `
            <div>
              <strong>Score: ${score} / ${total}</strong> (${Math.round((score / total) * 100)}%) —
              <span style="color:${submission.passed ? 'var(--ok)' : 'var(--bad)'};font-weight:600;">
                ${submission.passed ? 'Mastered! Continue to the Live Lab below.' : 'Review the explanations above and retry.'}
              </span>
            </div>
            <button type="button" class="btn primary" id="quiz-retry-btn">Retake Quiz</button>
          ` : `
            <span class="muted small">Select one answer per question before grading.</span>
            <button type="submit" class="btn primary">Grade Flash Quiz</button>
          `}
        </div>
      </form>
    `;

    if (renderMath) renderMath(container);

    const form = container.querySelector('#unit-quiz-form');
    if (form && !submission) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const answers = questions.map((q, qi) => {
          const el = form.querySelector(`input[name="q_${qi}"]:checked`);
          return el ? Number(el.value) : -1;
        });
        let sc = 0;
        answers.forEach((a, i) => { if (a === questions[i].correct) sc += 1; });
        const res = recordQuizResult(unitId, sc, questions.length);
        render({ score: sc, passed: res.passed, answers });
      });
    }

    container.querySelector('#quiz-retry-btn')?.addEventListener('click', () => render(null));
  };

  render(null);
}
