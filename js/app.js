function dashboard(){const n=db.words.length,k=db.words.filter(w=>w.status==='known').length,p=db.words.filter(w=>w.status==='needs-practice').length;
view(`<h1>A stronger vocabulary starts with one word.</h1><p>Welcome to your word journal.</p><div class="row"><a class="btn main" href="#add">Add word</a><a class="btn" href="#flashcards">Study flashcards</a><a class="btn" href="#quiz">Take a quiz</a></div>
<div class="stats"><span><b>${n}</b>Total words</span><span><b>${k}</b>Known</span><span><b>${p}</b>Need practice</span><span><b>${db.sessions}</b>Quizzes completed</span></div>
<p>Learning progress: ${n?Math.round(k/n*100):0}% known</p><progress max="${n||1}" value="${k}"></progress>
<h2>Recently added</h2>${db.words.slice(-5).reverse().map(w=>`<div class="entry"><span class="word">${esc(w.word)}</span><div>${esc(w.definition)}</div></div>`).join('')||'<p>No words yet. Add your first one.</p>'}
<h2>Categories</h2>${db.categories.map(c=>`<div class="entry">${esc(c.name)}: ${db.words.filter(w=>w.categoryId===c.id).length}</div>`).join('')}
<h2>Backup</h2><p class="soft">Words are stored only in this browser and do not sync across devices.</p><div class="row"><button id="ej">Export JSON</button><button id="ec">Export CSV</button></div><label>Import JSON<input id="im" type="file" accept=".json,application/json"></label>`);
$('#ej').onclick=exportJSON;$('#ec').onclick=exportCSV;$('#im').onchange=e=>e.target.files[0]&&importJSON(e.target.files[0])}
function route(){const[page,id]=location.hash.slice(1).split('/');say(locked?'Saved data could not be read. It has been left untouched.':'');
({library,add:()=>editor(id),flashcards,quiz}[page]||dashboard)();
document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+(page||'dashboard')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
addEventListener('hashchange',route);route();
