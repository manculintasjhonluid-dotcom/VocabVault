let quizState;
const blankRe=w=>new RegExp('(?<![\\p{L}\\p{N}])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\p{N}])','giu');
function quiz(){view(`<h1>Practice quiz</h1><label>Format<select id="type"><option value="def">Word to definition</option><option value="word">Definition to word</option><option value="blank">Fill in the blank</option></select></label>
<p class="soft">Needs at least 4 words with different definitions. Fill in the blank uses example sentences containing the exact word.</p><button id="go" class="main">Start quiz</button>`);
$('#go').onclick=()=>start($('#type').value)}
function start(type){const key=type==='def'?'definition':'word';const unique=[...new Set(db.words.map(w=>w[key]))];
let pool=db.words;if(type==='blank')pool=pool.filter(w=>blankRe(w.word).test(w.example));
if(unique.length<4||new Set(db.words.map(w=>w.definition)).size<4||!pool.length)return say('Not enough words for this format yet.');
const qs=shuffle(pool).slice(0,10).map(w=>{const ok=w[key];
const wrong=shuffle(unique.filter(v=>v!==ok&&!db.words.some(x=>x[key]===v&&(x.word.toLowerCase()===w.word.toLowerCase()||x.definition===w.definition)))).slice(0,3);
return{ask:type==='def'?w.word:type==='word'?w.definition:w.example.replace(blankRe(w.word),'_____'),ok,opts:shuffle([ok,...wrong])}});
quizState={type,qs,i:0,miss:[]};question()}
function question(){const{qs,i}=quizState,q=qs[i];view(`<h1>Question ${i+1} of ${qs.length}</h1><progress max="${qs.length}" value="${i}"></progress><form><div class="card"><p class="word">${esc(q.ask)}</p>
${q.opts.map((o,n)=>`<p><input type="radio" name="a" id="a${n}" value="${n}" required> <span onclick="document.getElementById('a${n}').click()">${esc(o)}</span></p>`).join('')}</div><p id="fb" role="status"></p><button class="main">Submit answer</button></form>`);
let done=false;$('form').onsubmit=e=>{e.preventDefault();if(done){++quizState.i<qs.length?question():results();return}
done=true;const pick=q.opts[new FormData(e.target).get('a')];if(pick!==q.ok)quizState.miss.push({...q,pick});
$('#fb').textContent=pick===q.ok?'Correct.':'Incorrect. The answer is: '+q.ok;document.querySelectorAll('[name=a]').forEach(r=>r.disabled=true);$('form button').textContent=i+1<qs.length?'Next question':'See results'}}
function results(){const{qs,miss,type}=quizState,right=qs.length-miss.length;db.sessions++;save();
view(`<h1>Results: ${Math.round(right/qs.length*100)}%</h1><p>${qs.length} questions, ${right} correct, ${miss.length} incorrect.</p>
${miss.map(m=>`<div class="entry"><b>${esc(m.ask)}</b><div>Your answer: ${esc(m.pick)}</div><div>Correct answer: ${esc(m.ok)}</div></div>`).join('')}<div class="row"><button id="again" class="main">Retry</button></div>`);
$('#again').onclick=()=>start(type)}
