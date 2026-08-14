import { esc } from '../utils.js';

export function renderToast(message) {
  if (!message) return '';
  return `<div class="toast" role="status" aria-live="polite">${esc(message)}</div>`;
}
