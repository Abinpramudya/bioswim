// Main Hash Router, Collapsible Syllabus Navigation, Theme Switcher & KaTeX Renderer
import { groupUnitsByPhase } from './units/index.js';
import { getProgress, subscribeProgress, resetProgress, getTheme, setTheme, setLastRoute } from './data/progress.js';
import { renderHome } from './views/home.js';
import { renderUnitView } from './views/unitView.js';
import { renderCheatSheets, renderBibliography, renderKeelMap } from './views/referenceViews.js';
import { svgIcon } from './ui/components.js';

const SIDE_COLLAPSED_KEY = 'bioswim_side_collapsed';

let currentDestroy = null;
let currentRoute = '';
let mountedUnitId = null;

export function renderMath(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  } catch {
    // Graceful fallback if KaTeX fails
  }
}

function syncThemeIcons() {
  const dark = getTheme() === 'dark';
  const icon = dark ? svgIcon('sun', 17) : svgIcon('moon', 17);
  const label = dark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  for (const id of ['theme-toggle-side', 'theme-toggle-top']) {
    const btn = document.getElementById(id);
    if (btn) {
      btn.innerHTML = icon;
      btn.title = label;
      btn.setAttribute('aria-label', label);
    }
  }
}

function parseSectionTarget(token) {
  if (!token) return null;
  if (token === 'quiz' || token === 'unit-quiz') return 'unit-quiz';
  if (token === 'case' || token === 'unit-case') return 'unit-case';
  if (token === 'sources' || token === 'unit-sources') return 'unit-sources';
  if (token.startsWith('part-')) return token;
  if (/^p\d+$/i.test(token)) return `part-${token}`;
  return token;
}

export function parseHash(hashStr) {
  const hash = hashStr || '#/';
  if (hash.startsWith('#/u/')) {
    const rest = hash.slice(4);
    const [pathPart, anchorPart] = rest.split('#');
    const segs = pathPart.split('/').filter(Boolean);
    const unitId = segs[0] || 'u1';
    let sectionId = null;

    if (segs[1] === 'p' && segs[2]) {
      sectionId = `part-${segs[2]}`;
    } else if (segs[1] === 'quiz' || segs[1] === 'case' || segs[1] === 'sources') {
      sectionId = `unit-${segs[1]}`;
    } else if (anchorPart) {
      sectionId = parseSectionTarget(anchorPart);
    }

    return { view: 'unit', unitId, sectionId };
  }
  if (hash.startsWith('#/cheatsheets')) return { view: 'cheatsheets' };
  if (hash.startsWith('#/bibliography')) {
    const qMatch = hash.match(/\?q=([^&]+)/);
    return { view: 'bibliography', query: qMatch ? qMatch[1] : '' };
  }
  if (hash.startsWith('#/keel-map')) return { view: 'keel-map' };
  return { view: 'home' };
}

function buildSidebarNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const prog = getProgress();
  const phases = groupUnitsByPhase();
  const parsed = parseHash(window.location.hash || '#/');

  let html = `
    <a href="#/" class="${parsed.view === 'home' ? 'active' : ''}" style="font-weight:600;">
      <span>Home &amp; Syllabus</span>
    </a>
  `;

  phases.forEach(ph => {
    html += `<div class="nav-phase">${ph.title}</div>`;
    ph.units.forEach(u => {
      const doneList = prog.partsDone[u.id] || [];
      const doneParts = doneList.length;
      const totalParts = u.parts.length;
      const quizOk = Boolean(prog.quizPassed[u.id]?.passed);
      const caseOk = Boolean(prog.casesSolved[u.id]?.solved);
      const mastered = doneParts === totalParts && quizOk && caseOk;
      const isActiveUnit = parsed.view === 'unit' && parsed.unitId === u.id;

      html += `
        <a href="#/u/${u.id}" class="${isActiveUnit ? 'active' : ''}" title="${u.title}">
          <span class="nav-unit-title">
            <span class="nav-num">${u.num}</span>
            <span class="nav-label-txt">${u.title}</span>
          </span>
          <span class="nav-count ${mastered ? 'done' : ''}">${mastered ? '✓' : `${doneParts}/${totalParts}`}</span>
        </a>
      `;
    });
  });

  html += `
    <div class="nav-phase">Reference Hub</div>
    <a href="#/cheatsheets" class="${parsed.view === 'cheatsheets' ? 'active' : ''}">
      <span>Formula Cheat Sheets</span>
    </a>
    <a href="#/bibliography" class="${parsed.view === 'bibliography' ? 'active' : ''}">
      <span>Bibliography &amp; Credits</span>
    </a>
    <a href="#/keel-map" class="${parsed.view === 'keel-map' ? 'active' : ''}">
      <span>Keel Evening Math Map</span>
    </a>
  `;

  nav.innerHTML = html;
}

function closeDrawer() {
  document.getElementById('side')?.classList.remove('open');
  document.getElementById('drawer-backdrop')?.classList.remove('open');
  document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'false');
}

function applySidebarCollapsed(collapsed) {
  document.body.classList.toggle('side-collapsed', collapsed);
  document.getElementById('side-collapse-btn')?.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
  document.getElementById('side-reopen-btn')?.setAttribute('aria-hidden', collapsed ? 'false' : 'true');
  try {
    localStorage.setItem(SIDE_COLLAPSED_KEY, collapsed ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

function scrollToSection(sectionId, behavior = 'instant') {
  if (!sectionId) {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior, block: 'start' });
  } else {
    window.scrollTo({ top: 0, behavior });
  }
}

function route() {
  const hash = window.location.hash || '#/';
  const main = document.getElementById('main');
  if (!main) return;
  if (hash === currentRoute && main.innerHTML.trim()) return;

  const parsed = parseHash(hash);

  currentRoute = hash;

  if (typeof currentDestroy === 'function') {
    try { currentDestroy(); } catch { /* ignore */ }
    currentDestroy = null;
  }

  closeDrawer();
  buildSidebarNav();
  main.innerHTML = '';

  mountedUnitId = parsed.view === 'unit' ? parsed.unitId : null;

  let cleanup = null;
  if (parsed.view === 'unit') {
    cleanup = renderUnitView(main, parsed.unitId, parsed.sectionId, { renderMath });
  } else if (parsed.view === 'cheatsheets') {
    cleanup = renderCheatSheets(main, { renderMath });
  } else if (parsed.view === 'bibliography') {
    cleanup = renderBibliography(main, parsed.query);
  } else if (parsed.view === 'keel-map') {
    cleanup = renderKeelMap(main);
  } else {
    cleanup = renderHome(main, { renderMath });
  }

  if (typeof cleanup === 'function') currentDestroy = cleanup;
  renderMath(main);

  if (parsed.view === 'unit' && parsed.sectionId) {
    requestAnimationFrame(() => scrollToSection(parsed.sectionId, 'instant'));
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  syncThemeIcons();
  subscribeProgress(() => buildSidebarNav());

  try {
    if (localStorage.getItem(SIDE_COLLAPSED_KEY) === '1') {
      applySidebarCollapsed(true);
    } else {
      applySidebarCollapsed(false);
    }
  } catch {
    applySidebarCollapsed(false);
  }

  document.getElementById('side-collapse-btn')?.addEventListener('click', () => applySidebarCollapsed(true));
  document.getElementById('side-reopen-btn')?.addEventListener('click', () => applySidebarCollapsed(false));

  const toggleTheme = () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    syncThemeIcons();
  };

  document.getElementById('theme-toggle-side')?.addEventListener('click', toggleTheme);
  document.getElementById('theme-toggle-top')?.addEventListener('click', toggleTheme);

  document.getElementById('menu-toggle')?.addEventListener('click', () => {
    const side = document.getElementById('side');
    const backdrop = document.getElementById('drawer-backdrop');
    const open = side?.classList.toggle('open');
    backdrop?.classList.toggle('open', Boolean(open));
    document.getElementById('menu-toggle')?.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.getElementById('drawer-backdrop')?.addEventListener('click', closeDrawer);

  document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
    if (window.confirm('Reset all completed parts, quiz scores, and solved live cases?')) {
      resetProgress();
      currentRoute = '';
      mountedUnitId = null;
      route();
    }
  });

  window.addEventListener('hashchange', route);
  window.addEventListener('load', () => { renderMath(document.getElementById('main')); });

  route();
});
