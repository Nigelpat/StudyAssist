// Pure, deterministic NLP helpers. No DOM or network access.
const stop = new Set('a an the and or but of to in on at by for from with as is are was were be been being it its this that these those they their them we our you your he she his her which who what when where how why can could should would may might must will not no do does did have has had more most also than then into through during such each other some all about because between both only very over under'.split(' '));
export function words(text) {
  return (text.toLowerCase().match(/[a-z][a-z'-]*/g) || []).filter(w => w.length > 2 && !stop.has(w));
}
export function sentences(text) {
  const seen = new Set();
  return text.split(/\n+|(?<=[.!?])\s+/).map(s => s.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()).filter(s => {
    const key = s.toLowerCase().replace(/\s+/g, ' ');
    if (words(s).length < 3 || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
export function validate(text) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('Paste some course notes or load the example first.');
  if (text.length > 20000) throw new Error('Please keep notes under 20,000 characters.');
  if (sentences(text).length < 2) throw new Error('Add at least two distinct sentences with meaningful details.');
}
// Count each term once per sentence; alphabetical ties make results deterministic.
export function rankTerms(items) {
  const counts = new Map();
  for (const sentence of items) for (const word of new Set(words(sentence))) counts.set(word, (counts.get(word) || 0) + 1);
  return [...counts].sort((a,b) => b[1]-a[1] || a[0].localeCompare(b[0]));
}
// Normalize scores by sentence length, then restore the source order.
export function studyGuide(items, limit) {
  const terms = rankTerms(items);
  const weights = new Map(terms);
  const ranked = items.map((sentence, index) => {
    const tokens = [...new Set(words(sentence))];
    const score = tokens.reduce((sum, w) => sum + (weights.get(w) || 0), 0) / Math.sqrt(tokens.length);
    return {sentence, index, score};
  }).sort((a,b) => b.score-a.score || a.index-b.index).slice(0, limit).sort((a,b) => a.index-b.index);
  return { summary: ranked.map(x => x.sentence), keywords: terms.slice(0, 8).map(x => x[0]) };
}

// Prefer explicit definitions; otherwise blank out a meaningful source term.
export function makeQuestions(items, limit) {
  const rank = new Map(rankTerms(items));
  const used = new Set();
  const questions = [];
  for (const sentence of items) {
    const definition = sentence.match(/^([A-Za-z][A-Za-z -]{1,55}?)\s+(?:is|are|refers to|means)\s+(.+)/i);
    const subject = sentence.match(/^(?:The\s+)?([A-Za-z][A-Za-z -]{1,55}?)\s+(?:uses?|produces?|releases?|absorbs?|contains?|converts?|regulates?|stores?|provides?|requires?|occurs?|consists of)\s+/i);
    const candidate = (definition?.[1] || subject?.[1])?.trim();
    const fallback = [...new Set(words(sentence))].sort((a,b) => (rank.get(b)-rank.get(a)) || b.length-a.length);
    // A candidate must occur exactly once, so each question has one blank.
    const patternFor = term => new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    const answer = [candidate, ...fallback].find(w => w && words(w).length && !used.has(w.toLowerCase()) && [...sentence.matchAll(patternFor(w))].length === 1);
    if (!answer) continue;
    const pattern = patternFor(answer);
    const prompt = sentence.replace(pattern, '_____');
    if (prompt === sentence || (prompt.match(/_____/g) || []).length !== 1) continue;
    used.add(answer.toLowerCase());
    questions.push({prompt, answer, context: sentence});
    if (questions.length >= limit) break;
  }
  return questions;
}
export function generate(text, limit = 5) {
  validate(text);
  if (!Number.isInteger(limit) || limit < 3 || limit > 8) throw new Error('Choose between 3 and 8 items.');
  const items = sentences(text);
  return {...studyGuide(items, limit), questions: makeQuestions(items, limit)};
}

// Keep decimal points and numeric minus signs; normalize word hyphens and incidental punctuation.
const normalize = value => String(value ?? '').toLowerCase().trim()
  .replace(/[‐‑‒–—]/g, '-')
  .replace(/([a-z])-(?=[a-z])/g, '$1 ')
  .replace(/[^a-z0-9\s.\-]/g, '')
  .replace(/(?<!\d)\.|\.(?!\d)/g, '')
  .replace(/-(?!\d)/g, '')
  .replace(/\s+/g, ' ').trim();
export function grade(questions, answers) {
  const results = questions.map((q, i) => ({...q, correct: Boolean(normalize(answers?.[i])) && normalize(answers?.[i]) === normalize(q.answer)}));
  const correct = results.filter(r => r.correct).length;
  return {results, correct, total: results.length, percent: results.length ? Math.round(100*correct/results.length) : 0,
    review: results.filter(r => !r.correct).map(r => r.answer)};
}
export function exportText(data) {
  return ['STUDYASSIST — REVIEW MATERIAL', '', 'STUDY GUIDE', ...data.summary.map(s => '- '+s), '', 'KEYWORDS', data.keywords.join(', '), '', 'FLASHCARDS', ...data.questions.flatMap((q,i) => [`${i+1}. ${q.prompt}`, `   Answer: ${q.answer}`])].join('\n');
}
