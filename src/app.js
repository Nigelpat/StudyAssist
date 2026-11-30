import { generate, grade, exportText } from './engine.js';
const $ = id => document.getElementById(id);
const example = `Photosynthesis is the process by which plants convert light energy into chemical energy. Chlorophyll is a green pigment that absorbs sunlight. Chloroplasts are organelles where photosynthesis takes place. The light-dependent reactions produce ATP and NADPH using sunlight and water. The Calvin cycle uses carbon dioxide to produce sugars. Cellular respiration releases energy from glucose to produce ATP. Stomata are small openings that regulate gas exchange in leaves.`;
let data = null;
let cardIndex = 0;
function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}
function updateCount() { $('count').textContent = `${$('notes').value.length.toLocaleString()} / 20,000`; }
function showView(name) {
  for (const button of document.querySelectorAll('[data-view]')) button.setAttribute('aria-pressed', String(button.dataset.view === name));
  for (const id of ['guide','cards','quiz']) $(id).hidden = id !== name;
}
// Render only UI state; the engine owns analysis and scoring.
function renderCard() {
  const question = data?.questions[cardIndex];
  $('reveal').setAttribute('aria-expanded', 'false');
  if (!question) {
    $('card-count').textContent = 'NO CARDS';
    $('card-prompt').textContent = 'No suitable single-blank questions. Try clearer notes.';
    $('card-answer').textContent = '';
    $('card-answer').hidden = true;
    for (const id of ['reveal', 'previous', 'next']) $(id).disabled = true;
    return;
  }
  $('reveal').disabled = false;
  $('card-count').textContent = `CARD ${cardIndex+1} OF ${data.questions.length}`;
  $('card-prompt').textContent = question.prompt;
  $('card-answer').textContent = question.answer;
  $('card-answer').hidden = true;
  $('reveal').textContent = 'Reveal answer';
  $('previous').disabled = cardIndex === 0;
  $('next').disabled = cardIndex === data.questions.length-1;
}
function renderQuiz() {
  $('questions').replaceChildren();
  $('feedback').hidden = true;
  $('feedback').replaceChildren();
  $('check-answers').disabled = !data.questions.length;
  if (!data.questions.length) $('questions').append(element('p', 'No suitable quiz questions. Try clearer notes.'));
  data.questions.forEach((question,index) => {
    const box = element('div','','question');
    const label = element('label', `${index+1}. ${question.prompt}`);
    label.htmlFor = `answer-${index}`;
    const input = document.createElement('input');
    input.id = label.htmlFor; input.type = 'text'; input.autocomplete = 'off'; input.placeholder = 'Type your answer';
    box.append(label,input); $('questions').append(box);
  });
}
function renderResults() {
  $('summary').replaceChildren(...data.summary.map(s => element('li',s)));
  $('keywords').replaceChildren(...data.keywords.map(s => element('span',s,'chip')));
  cardIndex=0; renderCard(); renderQuiz(); showView('guide');
  $('empty').hidden=true; $('results').hidden=false; $('export').disabled=false;
  $('status').textContent = `Generated ${data.summary.length} guide items and ${data.questions.length} practice questions.`;
}
$('notes').addEventListener('input',updateCount);
$('example').addEventListener('click',()=>{ $('notes').value=example; updateCount(); $('error').hidden=true; $('status').textContent='Example notes loaded.'; });
$('generate').addEventListener('click',()=>{
  try { data=generate($('notes').value,Number($('limit').value)); $('error').hidden=true; renderResults(); }
  catch(error) { $('status').textContent=''; $('error').textContent=error.message; $('error').hidden=false; }
});
$('reset').addEventListener('click',()=>{
  data=null; cardIndex=0; $('notes').value=''; $('limit').value='5'; updateCount();
  $('results').hidden=true; $('empty').hidden=false; $('error').hidden=true; $('export').disabled=true;
  $('summary').replaceChildren(); $('keywords').replaceChildren(); $('questions').replaceChildren(); $('feedback').replaceChildren();
  $('card-prompt').textContent=''; $('card-answer').textContent=''; $('card-count').textContent=''; $('reveal').setAttribute('aria-expanded','false'); $('status').textContent='Session cleared. Downloaded files remain on your device.'; $('notes').focus();
});
for(const button of document.querySelectorAll('[data-view]')) button.addEventListener('click',()=>showView(button.dataset.view));
$('previous').addEventListener('click',()=>{ if(cardIndex>0){cardIndex--;renderCard();} });
$('next').addEventListener('click',()=>{ if(data && cardIndex<data.questions.length-1){cardIndex++;renderCard();} });
$('reveal').addEventListener('click',()=>{ if(!data?.questions[cardIndex])return; $('card-answer').hidden=!$('card-answer').hidden; $('reveal').setAttribute('aria-expanded',String(!$('card-answer').hidden)); $('reveal').textContent=$('card-answer').hidden?'Reveal answer':'Hide answer'; });
$('quiz-form').addEventListener('submit',event=>{
  event.preventDefault();
  if(!data?.questions.length)return;
  const answers=data.questions.map((_,i)=>$(`answer-${i}`).value);
  const result=grade(data.questions,answers);
  const feedback=$('feedback'); feedback.replaceChildren(element('h3',`Score: ${result.correct}/${result.total} (${result.percent}%)`));
  feedback.append(element('p',result.review.length ? `Review these concepts: ${result.review.join(', ')}. Revisit the flashcards and try again.` : 'Great work! Try a new set of notes or revisit the material tomorrow.'));
  result.results.forEach((q,i)=>feedback.append(element('p',`${i+1}. ${q.correct?'Correct':'Review'} — ${q.answer}`,q.correct?'good':'bad')));
  feedback.hidden=false;
});
$('export').addEventListener('click',()=>{
  if(!data)return;
  const url=URL.createObjectURL(new Blob([exportText(data)],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='studyassist-review.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
