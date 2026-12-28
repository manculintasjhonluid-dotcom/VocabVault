const KEY='vocabvault';
const DEFAULTS=[['english','English'],['academic','Academic Words'],['programming','Programming'],['science','Science'],['personal','Personal Collection']].map(([id,name])=>({id,name}));
let db={words:[],categories:DEFAULTS,sessions:0}, locked=false;
try{const s=localStorage.getItem(KEY);if(s){const d=JSON.parse(s);if(!Array.isArray(d.words)||!Array.isArray(d.categories))throw 0;db=d}}catch(e){locked=true}
function say(t){document.getElementById('msg').textContent=t}
function save(){if(locked){say('Saved data could not be read, so changes are not being saved.');return}
try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){say('Could not save. Browser storage is full or blocked.')}}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const $=s=>document.querySelector(s);
const view=h=>{$('#view').innerHTML=h};
const catName=id=>db.categories.find(c=>c.id===id)?.name||'Uncategorized';
const options=sel=>db.categories.map(c=>`<option value="${esc(c.id)}" ${c.id===sel?'selected':''}>${esc(c.name)}</option>`).join('');
