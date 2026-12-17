// Unified Technical Figure Registry & Mounting (Live Canvas + Engineering SVG Figures)
import { CANVAS_FIGURES, mountCanvasFigure } from './illustrationsCanvas.js';
import { SVG_FIGURES } from './illustrationsSvg.js';
import { mountDofMiniSim } from './finMixer.js';
import { mountDofStepsAnim } from './dofStepsAnim.js';

export function hasFigure(figureId) {
  return Boolean(CANVAS_FIGURES[figureId] || SVG_FIGURES[figureId]);
}

export function renderPartFigure(figureId) {
  if (!figureId) return '';

  const cSpec = CANVAS_FIGURES[figureId];
  if (cSpec) {
    return `
      <figure class="editorial-figure" data-canvas-figure="${figureId}">
        <div class="figure-stage">
          <canvas id="fig-canvas-${figureId}" width="800" height="${cSpec.height || 290}"></canvas>
          ${cSpec.controlsHtml || ''}
        </div>
        <figcaption class="figure-caption">
          <strong>${cSpec.title}.</strong> ${cSpec.caption}
        </figcaption>
      </figure>
    `;
  }

  const sSpec = SVG_FIGURES[figureId];
  if (sSpec) {
    return `
      <figure class="editorial-figure">
        <div class="figure-stage">
          ${sSpec.svgHtml}
        </div>
        <figcaption class="figure-caption">
          <strong>${sSpec.title}.</strong> ${sSpec.caption}
        </figcaption>
      </figure>
    `;
  }

  return '';
}

export function mountPartIllustrations(rootEl, renderMath) {
  const cleanups = [];
  rootEl.querySelectorAll('[data-canvas-figure]').forEach(fig => {
    const figId = fig.dataset.canvasFigure;
    const canvas = fig.querySelector(`#fig-canvas-${figId}`);
    if (canvas) {
      const destroy = mountCanvasFigure(canvas, figId, rootEl);
      if (typeof destroy === 'function') cleanups.push(destroy);
    }
  });
  rootEl.querySelectorAll('canvas[data-dof-sim]').forEach(canvas => {
    const scKey = canvas.dataset.dofSim;
    const destroy = mountDofMiniSim(canvas, scKey, rootEl);
    if (typeof destroy === 'function') cleanups.push(destroy);
  });
  rootEl.querySelectorAll('canvas[data-dof-steps]').forEach(canvas => {
    const scKey = canvas.dataset.dofSteps;
    const destroy = mountDofStepsAnim(canvas, scKey, rootEl, renderMath);
    if (typeof destroy === 'function') cleanups.push(destroy);
  });
  return () => {
    cleanups.forEach(fn => {
      try { fn(); } catch { /* ignore */ }
    });
  };
}
