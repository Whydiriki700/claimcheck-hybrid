import {
  isConfigured,
  initFirebase,
  runHybridPass,
  runCloudPass,
} from './firebase.js';
import { applyGate, parseModelJson } from './gate.js';

const $ = (id) => document.getElementById(id);

const SAMPLES = {
  supported: {
    claim:
      'The release notes say version 2.4 adds offline mode and fixes the export crash on Android.',
    evidence:
      'Release notes for version 2.4: This update adds offline mode for all users. It also fixes the export crash on Android reported in March. The settings page has been redesigned.',
  },
  fabricated: {
    claim:
      'Our AI agent finished the migration, ran the full test suite, and deployed to production on Friday.',
    evidence:
      'Agent log, Friday: Started database migration at 09:12. Migration paused at 09:40 because two tables failed validation. Tests were not run. Deployment is scheduled for next week pending review.',
  },
  mixed: {
    claim:
      'The study of 400 students found that spaced repetition improved test scores by 23 percent and cut study time in half.',
    evidence:
      'In a study of 400 students, the spaced repetition group scored 23 percent higher on the final test than the control group. The researchers did not measure total study time.',
  },
};

const state = {
  configured: false,
  ledger: loadLedger(),
};

function loadLedger() {
  try {
    return JSON.parse(localStorage.getItem('claimcheck-ledger') || '[]');
  } catch {
    return [];
  }
}

function saveLedger() {
  try {
    localStorage.setItem('claimcheck-ledger', JSON.stringify(state.ledger.slice(0, 50)));
  } catch {
    /* storage unavailable; ledger stays in memory */
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function verdictClass(overall) {
  if (overall === 'SUPPORTED') return 'ok';
  if (overall === 'CONTRADICTED') return 'bad';
  return 'warn';
}

function renderResult(entry) {
  const box = $('result');
  const subs = entry.subclaims
    .map(
      (s) => `
      <li class="sub ${s.verdict}">
        <div class="sub-head">
          <span class="chip ${s.verdict}">${s.verdict.toUpperCase()}</span>
          <span class="sub-text">${escapeHtml(s.text)}</span>
        </div>
        ${
          s.quote
            ? `<blockquote>${escapeHtml(s.quote)}</blockquote>
               <div class="quote-state">${s.quoteVerified ? 'Quote verified in the evidence text.' : 'Quote NOT found in the evidence. The gate refused this verdict.'}</div>`
            : '<div class="quote-state">No evidence quote supplied.</div>'
        }
      </li>`
    )
    .join('');

  box.innerHTML = `
    <div class="verdict-card ${verdictClass(entry.overall)}">
      <div class="verdict-word">${entry.overall}</div>
      <div class="verdict-meta">
        ${entry.passes.map((p) => `<span class="mode-badge">${escapeHtml(p)}</span>`).join('')}
        <span class="verdict-note">${escapeHtml(entry.note)}</span>
      </div>
    </div>
    <ul class="subs">${subs}</ul>`;
  box.hidden = false;
}

function renderLedger() {
  const list = $('ledger-list');
  if (state.ledger.length === 0) {
    list.innerHTML = '<li class="empty">No checks yet. Every check you run is recorded here, passes and failures alike.</li>';
    return;
  }
  list.innerHTML = state.ledger
    .map(
      (e) => `
      <li class="ledger-item">
        <span class="chip ${e.overall.toLowerCase()}">${e.overall}</span>
        <span class="ledger-claim">${escapeHtml(e.claim.slice(0, 110))}${e.claim.length > 110 ? '...' : ''}</span>
        <span class="ledger-meta">${escapeHtml(e.passes.join(' + '))} &middot; ${new Date(e.at).toLocaleTimeString()}</span>
      </li>`
    )
    .join('');
}

async function check() {
  const claim = $('claim').value.trim();
  const evidence = $('evidence').value.trim();
  const btn = $('check-btn');
  const status = $('status');

  if (!claim || !evidence) {
    status.textContent = 'Paste both a claim and the evidence text first.';
    return;
  }
  if (!state.configured) {
    status.textContent =
      'Firebase AI Logic is not configured yet. Copy .env.example to .env, add your Firebase web config, and reload.';
    return;
  }

  btn.disabled = true;
  status.textContent = 'Pass 1: hybrid inference (Gemini Nano on-device preferred, cloud fallback by the SDK)...';

  const passes = [];
  let gated = null;
  let note = '';

  // Pass 1: device-preferred hybrid. If this pass cannot run at all, the
  // cloud pass still gets its independent look; only when both passes fail
  // does the check itself fail.
  try {
    const raw1 = await runHybridPass(claim, evidence);
    passes.push('Pass 1: device-preferred hybrid');
    gated = applyGate(parseModelJson(raw1), evidence);
    note = 'Settled by the first pass and the evidence gate.';
  } catch (err) {
    console.warn('Pass 1 (hybrid) could not run:', err && err.message ? err.message : err);
    gated = null;
  }

  const needsCloud =
    gated === null ||
    (gated.overall === 'UNVERIFIED' &&
      (gated.subclaims.length === 0 || gated.subclaims.some((s) => !s.quoteVerified || s.proposed === 'insufficient')));

  if (needsCloud) {
    status.textContent =
      gated === null
        ? 'Pass 1 could not run. Going straight to the cloud pass...'
        : 'Pass 2: the first pass left sub-claims open. Asking the cloud model for an independent look...';
    try {
      const raw2 = await runCloudPass(claim, evidence);
      passes.push('Pass 2: cloud only');
      const gated2 = applyGate(parseModelJson(raw2), evidence);
      if (gated === null) {
        gated = gated2;
        note = 'The first pass could not run, so the cloud pass decided; the same evidence gate verified every quote.';
      } else {
        // The cloud pass can only replace the result when it settles strictly
        // more sub-claims through the same fail-closed gate.
        const settled1 = gated.subclaims.filter((s) => s.verdict !== 'unverified').length;
        const settled2 = gated2.subclaims.filter((s) => s.verdict !== 'unverified').length;
        if (gated2.overall !== 'UNVERIFIED' || settled2 > settled1) {
          gated = gated2;
          note = 'The cloud pass settled what the first pass could not; the same evidence gate re-verified every quote.';
        } else {
          note = 'Both passes ran. The gate still cannot verify the proof, so the claim does not pass.';
        }
      }
    } catch (err) {
      console.warn('Pass 2 (cloud) could not run:', err && err.message ? err.message : err);
      if (gated === null) {
        status.textContent = `The check failed to run: ${err && err.message ? err.message : err}`;
        btn.disabled = false;
        return;
      }
      note = 'The cloud pass could not run; the verdict rests on the first pass and the gate.';
    }
  }

  const entry = {
    at: Date.now(),
    claim,
    overall: gated.overall,
    subclaims: gated.subclaims,
    passes,
    note,
  };
  state.ledger.unshift(entry);
  saveLedger();
  renderResult(entry);
  renderLedger();
  status.textContent =
    gated.overall === 'SUPPORTED'
      ? 'Every sub-claim is backed by a quote the gate verified in your evidence.'
      : gated.overall === 'CONTRADICTED'
        ? 'The evidence itself contradicts at least one sub-claim.'
        : 'Not proven. A claim only passes when its proof can be quoted.';
  btn.disabled = false;
}

// Report what this browser exposes about on-device model capability.
// This is a capability statement only: the Firebase SDK decides per call
// whether Pass 1 runs on-device or falls back to the cloud, and the app
// never claims a substrate the SDK did not confirm.
async function showNanoState() {
  const el = $('nano-state');
  if (!el) return;
  try {
    if ('LanguageModel' in self && self.LanguageModel && typeof self.LanguageModel.availability === 'function') {
      const state = await self.LanguageModel.availability();
      el.textContent = `On-device model (Gemini Nano) in this browser: ${state}. Pass 1 prefers it whenever it is usable; otherwise the SDK falls back to the cloud.`;
    } else {
      el.textContent =
        'This browser does not expose an on-device model API, so Pass 1 runs through the SDK cloud fallback here. In Chrome with Gemini Nano, Pass 1 can run on-device.';
    }
  } catch {
    el.textContent = '';
  }
}

function init() {
  state.configured = isConfigured() && initFirebase();
  $('config-warning').hidden = state.configured;
  showNanoState();
  $('check-btn').addEventListener('click', check);
  document.querySelectorAll('[data-sample]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = SAMPLES[btn.dataset.sample];
      if (!s) return;
      $('claim').value = s.claim;
      $('evidence').value = s.evidence;
      $('status').textContent = 'Sample loaded. Press "Check this claim".';
    });
  });
  $('clear-ledger').addEventListener('click', () => {
    state.ledger = [];
    saveLedger();
    renderLedger();
  });
  renderLedger();
}

init();
