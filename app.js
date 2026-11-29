const EXAMPLES = [
  {
    label: "Terse reply",
    text: "Sure. I'll look at it."
  },
  {
    label: "Passive-aggressive",
    text: "Per my last email, the deadline was Friday. As I mentioned in the meeting, this needs to be prioritized. Thanks."
  },
  {
    label: "Condescending",
    text: "Actually, it's pretty simple if you think about it. Obviously the first step is to read the documentation. Does that make sense?"
  },
  {
    label: "Over-hedged",
    text: "Sorry to bother you, just a quick question. I just thought maybe we could just think about this differently? Just a suggestion."
  }
];

let debounceTimer = null;

function init() {
  const textarea = document.getElementById('input');
  const examplesContainer = document.getElementById('examples');

  EXAMPLES.forEach(ex => {
    const btn = document.createElement('button');
    btn.className = 'example-btn';
    btn.textContent = ex.label;
    btn.addEventListener('click', () => {
      textarea.value = ex.text;
      runAnalysis();
    });
    examplesContainer.appendChild(btn);
  });

  textarea.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runAnalysis, 300);
    updateCharCount();
  });

  updateCharCount();
}

function updateCharCount() {
  const len = document.getElementById('input').value.length;
  document.getElementById('char-count').textContent = len > 0 ? `${len}` : '';
}

function runAnalysis() {
  const text = document.getElementById('input').value;
  const results = document.getElementById('results');
  const meter = document.getElementById('meter');

  if (!text.trim()) {
    results.innerHTML = '<div class="empty-state">Paste a message to check its tone</div>';
    meter.classList.add('hidden');
    return;
  }

  const { findings, overall } = Analyzer.analyze(text);

  if (!overall || findings.length === 0) {
    meter.classList.remove('hidden');
    document.getElementById('meter-dot').className = 'meter-dot clear';
    document.getElementById('meter-label').textContent = 'Looks clear';
    document.getElementById('meter-count').textContent = 'No signals detected';
    results.innerHTML = '<div class="empty-state">No tone gaps detected — this reads as intended</div>';
    return;
  }

  meter.classList.remove('hidden');
  document.getElementById('meter-dot').className = `meter-dot ${overall.color}`;
  document.getElementById('meter-label').textContent = overall.label;
  document.getElementById('meter-count').textContent = `${findings.length} signal${findings.length === 1 ? '' : 's'}`;

  results.innerHTML = findings.map(f => {
    const severityClass = f.severity >= 0.6 ? 'hot' : f.severity >= 0.35 ? 'warm' : 'mild';
    const quoteText = f.start >= 0 ? `"${f.text}"` : f.text;
    return `
      <div class="finding ${severityClass}">
        <div class="finding-quote">${escapeHtml(quoteText)}</div>
        <div class="finding-gap">
          <span class="gap-label intent">probably meant</span>
          <span class="gap-text">${escapeHtml(f.intent)}</span>
          <span class="gap-arrow">&rarr;</span>
          <span class="gap-label reads">reads as</span>
          <span class="gap-text">${escapeHtml(f.reads)}</span>
        </div>
      </div>
    `;
  }).join('');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', init);
