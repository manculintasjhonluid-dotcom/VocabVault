let filter={q:'',cat:''};
function library(){view(`<h1>Vocabulary library</h1><div class="row"><input id="q" type="search" placeholder="Search words and definitions" aria-label="Search" value="${esc(filter.q)}">
<select id="cat" aria-label="Category"><option value="">All categories</option>${options(filter.cat)}</select></div>
<div class="row"><button id="cn">New category</button><button id="cr">Rename selected</button><button id="cd">Delete selected</button></div><div id="list"></div>`);
$('#q').oninput=e=>{filter.q=e.target.value;list()};$('#cat').onchange=e=>{filter.cat=e.target.value;list()};
$('#cn').onclick=()=>{const n=prompt('Category name')?.trim();if(n){db.categories.push({id:uid(),name:n});save();library()}};
$('#cr').onclick=()=>{const c=db.categories.find(c=>c.id===filter.cat);if(!c)return say('Select a category first.');const n=prompt('New name',c.name)?.trim();if(n){c.name=n;save();library()}};
$('#cd').onclick=()=>{const id=filter.cat;if(!id)return say('Select a category first.');if(db.categories.length<2)return say('Keep at least one category.');
if(!confirm('Delete this category? Its words move to another category.'))return;db.categories=db.categories.filter(c=>c.id!==id);
db.words.forEach(w=>{if(w.categoryId===id)w.categoryId=db.categories[0].id});filter.cat='';save();library()};list()}
function list(){const q=filter.q.toLowerCase();const a=db.words.filter(w=>(!filter.cat||w.categoryId===filter.cat)&&(w.word+' '+w.definition).toLowerCase().includes(q));
$('#list').innerHTML=a.map(w=>`<article class="entry"><span class="word">${esc(w.word)}</span> <i class="soft">${esc(w.partOfSpeech)}</i><div>${esc(w.definition)}</div>
${w.example?`<div class="soft">“${esc(w.example)}”</div>`:''}${w.synonyms.length?`<div>Synonyms: ${esc(w.synonyms.join(', '))}</div>`:''}${w.notes?`<div>Notes: ${esc(w.notes)}</div>`:''}
<div class="row"><span class="soft">${esc(catName(w.categoryId))}</span><a class="btn" href="#add/${esc(w.id)}">Edit</a><button data-del="${esc(w.id)}">Delete</button></div></article>`).join('')||'<p>No words to show. Add one or change your search.</p>';
document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(confirm('Delete this word?')){db.words=db.words.filter(w=>w.id!==b.dataset.del);save();list()}})}
function editor(id){const w=db.words.find(w=>w.id===id)||{};const f=(n,l,v,r='')=>`<label>${l}<input name="${n}" value="${esc(v)}" ${r}></label>`;
view(`<h1>${w.id?'Edit word':'Add a word'}</h1><form>${f('word','Word or phrase',w.word,'required')}<label>Definition<textarea name="definition" required>${esc(w.definition)}</textarea></label>
<label>Example sentence<textarea name="example">${esc(w.example)}</textarea></label>${f('partOfSpeech','Part of speech',w.partOfSpeech)}${f('synonyms','Synonyms (separate with commas)',w.synonyms?.join(', '))}
<label>Category<select name="categoryId">${options(w.categoryId)}</select></label><label>Personal notes<textarea name="notes">${esc(w.notes)}</textarea></label><button class="main">Save word</button></form>`);
$('form').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));for(const k in d)d[k]=d[k].trim();
if(!d.word||!d.definition)return say('Enter a word and a definition.');d.synonyms=d.synonyms.split(',').map(s=>s.trim()).filter(Boolean);
if(w.id)Object.assign(w,d);else db.words.push({id:uid(),status:'new',...d});save();location.hash='library'}}
