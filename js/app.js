/* ============================================
   TikTok Link Collector — app.js
   ============================================ */

const MAX_LINKS = 20;
let links = [];

// ---- DOM refs ----
const countEl       = document.getElementById('count');
const progressEl    = document.getElementById('progress-fill');
const fullPill      = document.getElementById('full-pill');
const linkInput     = document.getElementById('link-input');
const errorLine     = document.getElementById('error-line');
const btnAdd        = document.getElementById('btn-add');
const linksList     = document.getElementById('links-list');
const emptyState    = document.getElementById('empty-state');
const bottomActions = document.getElementById('bottom-actions');
const popupWarning  = document.getElementById('popup-warning');
const toastEl       = document.getElementById('toast');

// ---- Guide toggle ----
function toggleGuide() {
  const panel = document.getElementById('guide-panel');
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

// ---- Toast ----
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

// ---- Error ----
let errorTimer = null;
function showError(msg) {
  errorLine.textContent = msg;
  errorLine.classList.add('visible');
  clearTimeout(errorTimer);
  errorTimer = setTimeout(() => {
    errorLine.classList.remove('visible');
  }, 2800);
}

// ---- Add link ----
function addLink() {
  const val = linkInput.value.trim();
  if (!val) { showError('Paste a TikTok link first.'); return; }
  if (links.length >= MAX_LINKS) { showError('Maximum 20 links reached!'); return; }
  if (links.includes(val)) { showError('This link is already in the list.'); linkInput.value = ''; return; }
  links.push(val);
  linkInput.value = '';
  render();
  showToast(`✓ Link ${links.length} saved`);
}

// ---- Paste from clipboard ----
async function doPaste() {
  try {
    const text = await navigator.clipboard.readText();
    if (!text.trim()) { showError('Clipboard is empty — copy a TikTok link first!'); return; }
    linkInput.value = text.trim();
    addLink();
  } catch {
    showToast('Long-press the box → Paste');
  }
}

// ---- Copy single link ----
function copyLink(url) {
  navigator.clipboard.writeText(url)
    .then(() => showToast('Link copied!'))
    .catch(() => fallbackCopy(url, 'Link copied!'));
}

// ---- Copy all links ----
function copyAll() {
  if (!links.length) return;
  const text = links.join('\n');
  navigator.clipboard.writeText(text)
    .then(() => showToast(`✓ All ${links.length} links copied!`))
    .catch(() => fallbackCopy(text, `All ${links.length} links copied!`));
}

// ---- Open all links ----
function openAll() {
  if (!links.length) return;
  popupWarning.style.display = 'none';
  let blocked = false;

  links.forEach((url, i) => {
    setTimeout(() => {
      const w = window.open(url, '_blank');
      if (!w && !blocked) {
        blocked = true;
        popupWarning.style.display = 'block';
      }
    }, i * 450);
  });

  if (!blocked) showToast(`Opening ${links.length} links…`);
}

// ---- Remove single link ----
function removeLink(index) {
  links.splice(index, 1);
  render();
  showToast('Link removed');
}

// ---- Clear all ----
function clearAll() {
  if (!links.length) return;
  if (!confirm(`Clear all ${links.length} saved links?`)) return;
  links = [];
  render();
  showToast('All links cleared');
}

// ---- Fallback copy (older browsers) ----
function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch {
    showToast('Could not copy — try manually');
  }
  document.body.removeChild(ta);
}

// ---- Render ----
function render() {
  const n = links.length;

  // Stats
  countEl.textContent = n;
  progressEl.style.width = Math.round((n / MAX_LINKS) * 100) + '%';
  fullPill.style.display = n >= MAX_LINKS ? 'flex' : 'none';
  btnAdd.disabled = n >= MAX_LINKS;

  // Empty / list
  if (n === 0) {
    emptyState.style.display = 'flex';
    linksList.innerHTML = '';
    bottomActions.style.display = 'none';
    popupWarning.style.display = 'none';
  } else {
    emptyState.style.display = 'none';
    bottomActions.style.display = 'flex';

    linksList.innerHTML = links.map((url, i) => `
      <li class="link-card">
        <div class="link-num">${i + 1}</div>
        <div class="link-url">${escapeHtml(url)}</div>
        <div class="link-btns">
          <button class="btn-icon" title="Copy link" onclick="copyLink(${JSON.stringify(url)})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2"/>
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
            </svg>
          </button>
          <button class="btn-icon danger" title="Remove" onclick="removeLink(${i})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </li>
    `).join('');
  }
}

// ---- Escape HTML ----
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ---- Keyboard shortcut: Enter to add ----
linkInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    addLink();
  }
});

// ---- Init ----
render();
