// Reference Views: Cheat Sheets (#/cheatsheets), Bibliography (#/bibliography), Keel Study Map (#/keel-map)
import { UNITS } from '../units/index.js';
import { CITATIONS, formatSourceLocation, escapeHtml } from '../data/citations.js';
import { KEEL_BASE_URL, KEEL_TOPICS, UNIT_MATH_BRIDGE } from '../data/mathBridge.js';

export function renderCheatSheets(container, { renderMath }) {
  container.innerHTML = `
    <div class="crumbs"><a href="#/">Home</a> / <strong>Formula Cheat Sheets</strong></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
      <h1>Master Formula &amp; Benchmark Cheat Sheets</h1>
      <button type="button" class="btn" id="btn-print-cs">Print Cheat Sheets</button>
    </div>
    <p class="lede">Concise summary of equations, experimentally measured constants, and regime bounds across Units 1–9.</p>

    ${UNITS.map(u => `
      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;">
          <h2 style="margin:0;">Unit ${u.num} — ${u.title}</h2>
          <a class="small" href="#/u/${u.id}">Open Unit ↗</a>
        </div>
        <div class="prose" style="margin-top:8px;">
          <ul>
            ${u.cheatSheet.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </section>
    `).join('')}
  `;

  container.querySelector('#btn-print-cs')?.addEventListener('click', () => window.print());
  if (renderMath) renderMath(container);
  return null;
}

export function renderBibliography(container, queryParam = '') {
  const initialQ = decodeURIComponent(queryParam || '');

  container.innerHTML = `
    <div class="crumbs"><a href="#/">Home</a> / <strong>Bibliography &amp; Credits</strong></div>
    <h1>Master Bibliography &amp; Credits (${CITATIONS.length} Sources)</h1>
    <p class="lede">
      Complete attribution for Daniele Costa’s Ph.D. Dissertation (baseline), all UNIVPM papers, presentations, theses, and MATLAB simulators from the UNIVPM Biomimetic Robotics research archive, plus complementary foundational papers.
    </p>

    <div class="filter-bar">
      <input id="bib-search" type="search" placeholder="Search by author, title, year, keyword, or paper ID…" value="${escapeHtml(initialQ)}" />
      <select id="bib-origin" class="ctrl-select" style="width:auto;min-width:175px;">
        <option value="all">All Sources (${CITATIONS.length})</option>
        <option value="baseline">Baseline Thesis</option>
        <option value="folder">PhD Folder Papers &amp; Code</option>
        <option value="external">Foundational / Online Papers</option>
      </select>
    </div>

    <div id="bib-count" class="muted small" style="margin-bottom:8px;"></div>
    <div class="page-citations-grid" id="bib-grid"></div>
  `;

  const searchEl = container.querySelector('#bib-search');
  const originEl = container.querySelector('#bib-origin');
  const countEl = container.querySelector('#bib-count');
  const gridEl = container.querySelector('#bib-grid');

  const drawList = () => {
    const q = (searchEl.value || '').trim().toLowerCase();
    const org = originEl.value;
    const filtered = CITATIONS.filter(c => {
      if (org !== 'all' && c.origin !== org) return false;
      if (!q) return true;
      const hay = `${c.id} ${c.shortLabel} ${c.authors} ${c.title} ${c.venue} ${c.folderPath} ${c.takeaway} ${c.year}`.toLowerCase();
      return hay.includes(q);
    });

    countEl.textContent = `Showing ${filtered.length} of ${CITATIONS.length} cataloged sources.`;
    gridEl.innerHTML = filtered.map(c => {
      const badgeClass = c.origin === 'baseline' ? 'pill accent' : c.origin === 'external' ? 'pill warn' : 'pill ok';
      const badgeText = c.origin === 'baseline' ? 'Baseline Thesis' : c.origin === 'external' ? 'Foundational / Online' : 'Folder Source';
      const cardClass = c.origin === 'baseline' ? 'baseline' : c.origin === 'external' ? 'external' : '';
      const unitLinks = (c.modules || [])
        .filter(m => m.startsWith('u'))
        .map(m => `<a class="pill" href="#/u/${m}">${m.toUpperCase()}</a>`)
        .join(' ');
      const doiHtml = c.doi
        ? `<div class="small"><span class="muted">DOI:</span> <a href="https://doi.org/${encodeURIComponent(c.doi)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.doi)}</a></div>`
        : '';

      const loc = formatSourceLocation(c);

      return `
        <article class="citation-card ${cardClass}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="${badgeClass}">${badgeText}</span>
            <span class="mono muted tiny">${c.year}</span>
          </div>
          <div class="cite-title-strong">${escapeHtml(c.authors)} (${c.year})</div>
          <div><em>${escapeHtml(c.title)}</em></div>
          <div class="muted small">${escapeHtml(c.venue)}</div>
          ${doiHtml}
          ${loc ? `<div class="mono muted tiny" style="word-break:break-word;">${escapeHtml(loc)}</div>` : ''}
          <div class="cite-takeaway">${escapeHtml(c.takeaway)}</div>
          ${unitLinks ? `<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">${unitLinks}</div>` : ''}
        </article>
      `;
    }).join('');
  };

  searchEl.addEventListener('input', drawList);
  originEl.addEventListener('change', drawList);
  drawList();
  return null;
}

export function renderKeelMap(container) {
  container.innerHTML = `
    <div class="crumbs"><a href="#/">Home</a> / <strong>Evening Keel Math Map</strong></div>
    <h1>Day-to-Night Companion Map (BioSwim ↔ Keel)</h1>
    <p class="lede">
      Use <strong>BioSwim</strong> (<code>http://localhost:8766</code>) by day to master biomimetic swimming physics and robotics papers. When a formula feels rusty at night, jump straight to the matching math lesson in <strong>Keel</strong> (<code>http://localhost:8765</code>).
    </p>

    <div class="card prose">
      <table>
        <thead>
          <tr>
            <th>BioSwim Unit</th>
            <th>Prerequisite Math in Keel</th>
            <th>Direct PhD Bridge in Keel</th>
          </tr>
        </thead>
        <tbody>
          ${UNITS.map(u => {
            const br = UNIT_MATH_BRIDGE[u.id];
            const fmtLinks = arr => (arr || []).map(item => {
              const t = KEEL_TOPICS[item.id];
              if (!t) return '';
              return `<div style="margin-bottom:6px;"><a href="${KEEL_BASE_URL}/#/t/${item.id}" target="_blank" rel="noopener noreferrer"><strong>${t.title}</strong> ↗</a> <span class="muted tiny">(Phase ${t.phase})</span><br/><span class="muted tiny">${item.why}</span></div>`;
            }).join('');
            return `
              <tr>
                <td style="vertical-align:top;min-width:190px;">
                  <a href="#/u/${u.id}"><strong>Unit ${u.num}: ${u.title}</strong></a>
                  <div class="muted tiny" style="margin-top:4px;">${br?.summary || ''}</div>
                </td>
                <td style="vertical-align:top;">${fmtLinks(br?.foundations)}</td>
                <td style="vertical-align:top;">${fmtLinks(br?.phdBridge)}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
  return null;
}
