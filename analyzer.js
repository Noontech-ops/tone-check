const Analyzer = (() => {

  function analyze(text) {
    if (!text.trim()) return { findings: [], overall: null, signals: {} };

    const sentences = splitSentences(text);
    const findings = [];
    const signals = {
      hasGreeting: false,
      hasClosing: false,
      isTerse: false,
      exclamationCount: 0,
      sentenceCount: sentences.length,
      wordCount: text.split(/\s+/).filter(Boolean).length
    };

    // Check greeting/closing
    signals.hasGreeting = GREETING_PATTERNS.some(p => p.test(text));
    signals.hasClosing = CLOSING_PATTERNS.some(p => p.test(text));
    signals.exclamationCount = (text.match(/!/g) || []).length;

    // Check terse — whole message or individual sentences
    const trimmed = text.trim();
    signals.isTerse = TERSE_PHRASES.some(p => p.test(trimmed));

    if (signals.isTerse) {
      findings.push({
        text: trimmed,
        start: 0,
        end: trimmed.length,
        intent: "being efficient",
        reads: "dismissive",
        severity: 0.6,
        category: "terse"
      });
    } else if (signals.wordCount <= 10 && signals.sentenceCount <= 3) {
      for (const s of sentences) {
        if (TERSE_PHRASES.some(p => p.test(s.trim()))) {
          const idx = text.indexOf(s);
          findings.push({
            text: s.trim(),
            start: idx,
            end: idx + s.length,
            intent: "being efficient",
            reads: "dismissive",
            severity: 0.5,
            category: "terse"
          });
        }
      }
    }

    // Run pattern matching
    for (const pattern of PATTERNS) {
      const regex = new RegExp(pattern.regex.source, pattern.regex.flags);
      let match;
      while ((match = regex.exec(text)) !== null) {
        const matchText = match[0];

        if (pattern.filter && !pattern.filter(matchText)) continue;
        if (pattern.category === 'shouting' && matchText.length < 3) continue;

        findings.push({
          text: matchText,
          start: match.index,
          end: match.index + matchText.length,
          intent: pattern.intent,
          reads: pattern.reads,
          severity: pattern.severity,
          category: pattern.category
        });
      }
    }

    // Structural checks
    if (!signals.hasGreeting && signals.wordCount > 10) {
      findings.push({
        text: sentences[0] || text.substring(0, 40),
        start: 0,
        end: (sentences[0] || text.substring(0, 40)).length,
        intent: "getting to the point",
        reads: "curt — no greeting",
        severity: 0.25,
        category: "structural"
      });
    }

    if (!signals.hasClosing && signals.wordCount > 20) {
      const lastSentence = sentences[sentences.length - 1] || '';
      findings.push({
        text: lastSentence,
        start: text.lastIndexOf(lastSentence),
        end: text.lastIndexOf(lastSentence) + lastSentence.length,
        intent: "being concise",
        reads: "abrupt ending",
        severity: 0.2,
        category: "structural"
      });
    }

    // Excessive exclamation
    if (signals.exclamationCount > 3) {
      findings.push({
        text: "Multiple exclamation marks",
        start: -1,
        end: -1,
        intent: "showing enthusiasm",
        reads: "over-eager or sarcastic",
        severity: 0.4,
        category: "structural"
      });
    }

    // Hedging stack: too many softeners in short text
    const minimizerCount = findings.filter(f => f.category === 'minimizer').length;
    if (minimizerCount >= 2 && signals.sentenceCount <= 4) {
      findings.push({
        text: "Multiple hedges in a short message",
        start: -1,
        end: -1,
        intent: "being cautious",
        reads: "lacking confidence",
        severity: 0.5,
        category: "structural"
      });
    }

    // Deduplicate overlapping findings
    const deduped = deduplicateFindings(findings);

    // Compute overall
    const overall = computeOverall(deduped, signals);

    return { findings: deduped, overall, signals };
  }

  function splitSentences(text) {
    return text.split(/(?<=[.!?])\s+/).filter(s => s.trim().length > 0);
  }

  function deduplicateFindings(findings) {
    const sorted = [...findings].sort((a, b) => b.severity - a.severity);
    const kept = [];
    for (const f of sorted) {
      const overlaps = kept.some(k =>
        k.start >= 0 && f.start >= 0 &&
        k.start < f.end && f.start < k.end &&
        k.category === f.category
      );
      if (!overlaps) kept.push(f);
    }
    return kept.sort((a, b) => a.start - b.start);
  }

  function computeOverall(findings, signals) {
    if (findings.length === 0) {
      return { label: "Looks clear", score: 0, color: "clear" };
    }

    const maxSev = Math.max(...findings.map(f => f.severity));
    const avgSev = findings.reduce((s, f) => s + f.severity, 0) / findings.length;
    const score = Math.min(1, (maxSev * 0.6 + avgSev * 0.4) + (findings.length > 3 ? 0.1 : 0));

    if (score >= 0.7) return { label: "Likely to land wrong", score, color: "hot" };
    if (score >= 0.45) return { label: "Some signals worth checking", score, color: "warm" };
    if (score >= 0.2) return { label: "Minor signals", score, color: "mild" };
    return { label: "Looks clear", score, color: "clear" };
  }

  return { analyze };
})();
