const defaultData = {
  bug_description: "Off-by-one error: the loop skips the last element.",
  optimal_method: "Iterate directly over items or use correct bounds for indices.",
  fixed_code: "items = [1,2,3]\nfor i in range(len(items)):\n    print(items[i])",
  follow_up_QA: [
    { question: "What is an off-by-one error?", answer: "It happens when a loop runs one time too few or too many due to incorrect bounds." }
  ],
  extra_resources: [
    "https://docs.python.org/3/tutorial/controlflow.html#for-statements"
  ],
  detected_errors: [
    {
      type: "logic",
      message: "Loop bound uses len(items)-1 causing the last element to be skipped.",
      line: 2,
      snippet: "for i in range(len(items)-1):",
      how_to_detect: "Compare expected iterations vs. actual; print indices to verify.",
      severity: "medium"
    }
  ],
  fix_steps: [
    {
      step: 1,
      title: "Correct loop bound",
      action: "Change range(len(items)-1) to range(len(items)).",
      before: "for i in range(len(items)-1):",
      after: "for i in range(len(items)):",
      why: "You want to include the last index; range(n) yields 0..n-1."
    }
  ]
};

async function loadData() {
  try {
    const res = await fetch('data.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Falling back to embedded data:', err);
    return defaultData;
  }
}

function setText(selector, text) {
  const el = document.querySelector(selector);
  if (el) el.textContent = text ?? '';
}

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderBugDescription(data) {
  setText('#bugDescription', data.bug_description);
}

function renderOptimalMethod(data) {
  setText('#optimalMethod', data.optimal_method);
}

function renderFixedCode(data) {
  const code = document.getElementById('fixedCode');
  if (code) code.textContent = data.fixed_code || '';
}

function severityClass(severity) {
  const s = String(severity || '').toLowerCase();
  if (s === 'high') return 'badge badge--high';
  if (s === 'medium') return 'badge badge--medium';
  return 'badge badge--low';
}

function renderDetectedErrors(data) {
  const list = document.getElementById('errorsList');
  if (!list) return;
  list.innerHTML = '';
  (data.detected_errors || []).forEach((err, idx) => {
    const card = createEl('article', 'card');

    const head = createEl('div');
    const type = createEl('span', 'badge', err.type || 'n/a');
    const sev = createEl('span', severityClass(err.severity), (err.severity || 'low').toUpperCase());
    head.style.display = 'flex';
    head.style.gap = '8px';
    head.style.alignItems = 'center';
    head.append(type, sev);

    const msg = createEl('p');
    msg.style.margin = '8px 0 8px 0';
    msg.textContent = err.message || '';

    const meta = createEl('div', 'kv');
    const lineLabel = createEl('strong', null, 'Line');
    const lineVal = createEl('span', null, String(err.line ?? 'n/a'));
    meta.append(lineLabel, lineVal);

    const snippetWrap = createEl('div', 'code-card');
    const snippetHeader = createEl('div', 'code-card__header');
    const codeLabel = createEl('span', 'code-label', 'Snippet');
    const copyBtn = createEl('button', 'btn btn-small copy-btn');
    copyBtn.setAttribute('aria-label', 'Copy snippet');
    copyBtn.textContent = 'Copy';
    snippetHeader.append(codeLabel, copyBtn);
    const pre = createEl('pre', 'code-block');
    const code = createEl('code');
    code.textContent = err.snippet || '';
    pre.append(code);
    snippetWrap.append(snippetHeader, pre);

    const detect = createEl('div', 'kv');
    const howLabel = createEl('strong', null, 'How to detect');
    const howVal = createEl('span', null, err.how_to_detect || '');
    detect.append(howLabel, howVal);

    card.append(head, msg, meta, snippetWrap, detect);
    list.append(card);
  });
}

function renderFixSteps(data) {
  const list = document.getElementById('stepsList');
  if (!list) return;
  list.innerHTML = '';
  const steps = [...(data.fix_steps || [])].sort((a, b) => (a.step ?? 0) - (b.step ?? 0));
  steps.forEach((st) => {
    const li = createEl('li', 'step-card');

    const title = createEl('h3', 'step-card__title', `Step ${st.step ?? ''} — ${st.title || ''}`);
    const why = createEl('p', 'step-card__why', st.why || '');

    const duo = createEl('div', 'duo');

    const beforeCard = createEl('div', 'code-card');
    const bh = createEl('div', 'code-card__header');
    bh.append(createEl('span', 'code-label', 'Before'), (() => { const b = createEl('button', 'btn btn-small copy-btn'); b.textContent = 'Copy'; b.setAttribute('aria-label', 'Copy before'); return b; })());
    const bpre = createEl('pre', 'code-block');
    const bcode = createEl('code');
    bcode.textContent = st.before || '';
    bpre.append(bcode);
    beforeCard.append(bh, bpre);

    const afterCard = createEl('div', 'code-card');
    const ah = createEl('div', 'code-card__header');
    ah.append(createEl('span', 'code-label', 'After'), (() => { const b = createEl('button', 'btn btn-small copy-btn'); b.textContent = 'Copy'; b.setAttribute('aria-label', 'Copy after'); return b; })());
    const apre = createEl('pre', 'code-block');
    const acode = createEl('code');
    acode.textContent = st.after || '';
    apre.append(acode);
    afterCard.append(ah, apre);

    duo.append(beforeCard, afterCard);

    li.append(title, why, duo);
    list.append(li);
  });
}

function renderQA(data) {
  const dl = document.getElementById('qaList');
  if (!dl) return;
  dl.innerHTML = '';
  (data.follow_up_QA || []).forEach(q => {
    const dt = createEl('dt', null, q.question || '');
    const dd = createEl('dd', null, q.answer || '');
    dl.append(dt, dd);
  });
}

function renderResources(data) {
  const ul = document.getElementById('resourcesList');
  if (!ul) return;
  ul.innerHTML = '';
  (data.extra_resources || []).forEach(url => {
    const li = createEl('li');
    const a = createEl('a');
    a.href = url; a.textContent = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    li.append(a);
    ul.append(li);
  });
}

function bindCopyButtons() {
  document.addEventListener('click', async (e) => {
    const btn = e.target;
    if (!(btn instanceof HTMLElement)) return;
    if (!btn.classList.contains('copy-btn')) return;
    const card = btn.closest('.code-card');
    const code = card?.querySelector('code');
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.textContent || '');
      const prev = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = prev; }, 1200);
    } catch (err) {
      console.error('Copy failed', err);
    }
  });
}

function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  const apply = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    btn.textContent = theme === 'dark' ? '🌞' : '🌙';
  };
  let theme = localStorage.getItem('theme');
  if (!theme) {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    theme = prefersDark ? 'dark' : 'light';
  }
  apply(theme);
  btn?.addEventListener('click', () => {
    theme = (document.documentElement.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
    apply(theme);
  });
}

async function main() {
  initThemeToggle();
  bindCopyButtons();
  const data = await loadData();
  renderBugDescription(data);
  renderOptimalMethod(data);
  renderFixedCode(data);
  renderDetectedErrors(data);
  renderFixSteps(data);
  renderQA(data);
  renderResources(data);
}

main();