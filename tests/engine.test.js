import { test } from 'node:test';
import assert from 'node:assert/strict';
import { words, sentences, validate, rankTerms, makeQuestions, studyGuide, generate, grade, exportText } from '../src/engine.js';
const sample='Photosynthesis is the conversion of light energy into chemical energy. Chlorophyll is a pigment that absorbs sunlight. Chloroplasts are organelles that perform photosynthesis. Cellular respiration releases energy from glucose.';
test('tokenizer drops stopwords and normalizes case',()=>assert.deepEqual(words('The ENERGY and sunlight'),['energy','sunlight']));
test('sentence splitting supports bullets and deduplicates',()=>assert.deepEqual(sentences('- Plants absorb sunlight.\n- Plants absorb sunlight.\n- Cells store chemical energy.'),['Plants absorb sunlight.','Cells store chemical energy.']));
test('rejects blank input',()=>assert.throws(()=>validate('  '),/Paste/));
test('rejects oversize input',()=>assert.throws(()=>validate('a'.repeat(20001)),/20,000/));
test('rejects insufficient notes',()=>assert.throws(()=>validate('The cat is here.'),/two distinct/));
test('rejects invalid item count',()=>assert.throws(()=>generate(sample,2),/3 and 8/));
test('ranks repeated terms higher',()=>assert.equal(rankTerms(['cells use energy','cells store nutrients'])[0][0],'cells'));
test('generation is deterministic and respects limit',()=>{const a=generate(sample,3);assert.equal(a.summary.length,3);assert.equal(a.questions.length,3);assert.deepEqual(a,generate(sample,3));});
test('extracts definitions and retains source context',()=>{const q=generate(sample).questions[0];assert.equal(q.answer,'Photosynthesis');assert.match(q.prompt,/^_____/);assert.ok(sample.includes(q.context));});
test('grades normalized correct and incorrect answers',()=>{const q=generate(sample,3).questions;const r=grade(q,[' PHOTOSYNTHESIS! ','wrong','']);assert.equal(r.correct,1);assert.equal(r.percent,33);assert.equal(r.review.length,2);});
test('grades perfect scores',()=>{const q=generate(sample,3).questions;assert.equal(grade(q,q.map(x=>x.answer)).percent,100);});
test('export contains actual source material and answers',()=>{const t=exportText(generate(sample));assert.match(t,/STUDY GUIDE/);assert.match(t,/Answer: Photosynthesis/);});
test('prefers concept subjects over generic verbs in process notes',()=>{const q=generate('The Calvin cycle uses carbon dioxide to produce sugars. Cellular respiration releases energy from glucose.').questions;assert.deepEqual(q.map(x=>x.answer),['Calvin cycle','Cellular respiration']);});
test('case-insensitive duplicate detection preserves first spelling',()=>{
  assert.deepEqual(sentences('Plants absorb sunlight.\nPLANTS ABSORB SUNLIGHT.\nCells store chemical energy.'),['Plants absorb sunlight.','Cells store chemical energy.']);
  assert.throws(()=>validate('Plants absorb sunlight.\nPLANTS ABSORB SUNLIGHT.'),/two distinct/);
});
test('accepts meaningful notes at the character limit',()=>{
  const notes='Plants absorb sunlight. Cells store chemical energy.';
  assert.doesNotThrow(()=>validate(notes.padEnd(20000,' ')));
});
test('rank ties use alphabetical order and repeated words count once',()=>{
  assert.deepEqual(rankTerms(['zebra zebra apple','banana']),[['apple',1],['banana',1],['zebra',1]]);
  assert.deepEqual(studyGuide(['zebra apple banana','cells store energy'],1).summary,['zebra apple banana']);
});
test('generates exactly one blank per question',()=>{
  const q=makeQuestions(['Energy is transferred when energy moves between systems.'],1);
  assert.equal(q.length,1); assert.equal(q[0].prompt.match(/_____/g).length,1);
  assert.notEqual(q[0].answer.toLowerCase(),'energy');
});
test('skips sentences without a unique candidate',()=>assert.deepEqual(makeQuestions(['Energy energy energy.'],1),[]));
test('accepts word hyphens and whitespace variants',()=>{
  assert.equal(grade([{answer:'light-dependent'}],[' Light dependent! ']).correct,1);
});
test('preserves decimal points and negative signs',()=>{
  const q=[{answer:'1.5'},{answer:'-3'}];
  assert.equal(grade(q,['15','3']).correct,0);
  assert.equal(grade(q,['1.5.','-3']).correct,2);
});
test('handles missing answers and empty question sets',()=>{
  assert.equal(grade([{answer:'energy'}],[]).correct,0);
  assert.equal(grade([],[]).percent,0);
});
