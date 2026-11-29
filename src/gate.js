// The Evidence Gate: the deterministic, fail-closed heart of ClaimCheck.
//
// The AI model proposes sub-claims, verdicts and evidence quotes. The model
// is never trusted on its own word. This gate re-verifies every proposed
// quote against the actual evidence text the user supplied:
//
//   - A sub-claim marked "supported" only stays supported if its quote is
//     found verbatim (whitespace-normalized) inside the evidence.
//   - A sub-claim marked "contradicted" only stays contradicted if its
//     quote is found verbatim inside the evidence.
//   - Anything else becomes "unverified". Missing or unprovable proof can
//     never produce a pass. The gate fails closed, always.
//
// Overall verdict:
//   - CONTRADICTED  if at least one sub-claim is gate-verified contradicted
//   - SUPPORTED     if every sub-claim is gate-verified supported
//   - UNVERIFIED    otherwise (including empty or unparseable model output)

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

export function quoteExists(quote, evidence) {
  const q = normalize(quote);
  if (q.length < 3) return false;
  return normalize(evidence).includes(q);
}

export function applyGate(modelResult, evidence) {
  const rawSubs =
    modelResult && Array.isArray(modelResult.subclaims) ? modelResult.subclaims : [];

  const subclaims = rawSubs
    .filter((s) => s && typeof s.text === 'string' && s.text.trim().length > 0)
    .map((s) => {
      const proposed = String(s.verdict || 'insufficient').toLowerCase();
      const quote = typeof s.quote === 'string' ? s.quote : '';
      const verified = quoteExists(quote, evidence);
      let verdict = 'unverified';
      if (proposed === 'supported' && verified) verdict = 'supported';
      else if (proposed === 'contradicted' && verified) verdict = 'contradicted';
      return {
        text: s.text.trim(),
        proposed,
        quote,
        quoteVerified: verified,
        verdict,
      };
    });

  let overall = 'UNVERIFIED';
  if (subclaims.length > 0) {
    if (subclaims.some((s) => s.verdict === 'contradicted')) overall = 'CONTRADICTED';
    else if (subclaims.every((s) => s.verdict === 'supported')) overall = 'SUPPORTED';
  }

  return { overall, subclaims };
}

// Parse the model's reply into a result object. Tolerant of code fences and
// surrounding prose; returns null when no JSON object can be recovered, so
// the caller can fail closed instead of guessing.
export function parseModelJson(text) {
  if (!text) return null;
  const cleaned = String(text).replace(/```(?:json)?/gi, '');
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end <= start) return null;
  try {
    const obj = JSON.parse(cleaned.slice(start, end + 1));
    if (!obj || !Array.isArray(obj.subclaims)) return null;
    return obj;
  } catch {
    return null;
  }
}
