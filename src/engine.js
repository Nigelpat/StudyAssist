// Pure, deterministic NLP helpers. No DOM or network access.
const stop = new Set('a an the and or but of to in on at by for from with as is are was were be been being it its this that these those they their them we our you your he she his her which who what when where how why can could should would may might must will not no do does did have has had more most also than then into through during such each other some all about because between both only very over under'.split(' '));
export function words(text) {
  return (text.toLowerCase().match(/[a-z][a-z'-]*/g) || []).filter(w => w.length > 2 && !stop.has(w));
}
export function sentences(text) {
  return [...new Set(text.split(/\n+|(?<=[.!?])\s+/).map(s => s.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()).filter(s => words(s).length >= 3))];
}
export function validate(text) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('Paste some course notes or load the example first.');
  if (text.length > 20000) throw new Error('Please keep notes under 20,000 characters.');
  if (sentences(text).length < 2) throw new Error('Add at least two distinct sentences with meaningful details.');
}
export function rankTerms(items) {
  const counts = new Map();
  for (const sentence of items) for (const word of new Set(words(sentence))) counts.set(word, (counts.get(word) || 0) + 1);
  return [...counts].sort((a,b) => b[1]-a[1] || a[0].localeCompare(b[0]));
}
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
