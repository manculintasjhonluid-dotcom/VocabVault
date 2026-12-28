let deck=[],at=0,shown=false;
function flashcards(){deck=db.words.map(w=>w.id);at=0;shown=false;card()}
function card(){const w=db.words.find(w=>w.id===deck[at]);if(!w)return view('<h1>Flashcards</h1><p>Add a word to start studying.</p><a class="btn" href="#add">Add word</a>');
view(`<h1>Flashcards</h1><p>Card ${at+1} of ${deck.length}. ${db.words.filter(w=>w.status==='known').length} known.</p><progress max="${deck.length}" value="${at+1}"></progress>
<div class="card"><div class="word">${esc(w.word)}</div>${shown?`<p>${esc(w.definition)}</p><p class="soft">${esc(w.example)}</p>`:''}</div>
<div class="row"><button id="p">Previous</button><button id="r" class="main">${shown?'Hide':'Reveal'} definition</button><button id="n">Next</button><button id="s">Shuffle</button></div>
<div class="row"><button id="k">Known</button><button id="u">Needs practice</button><span class="soft">Marked: ${w.status.replace('-',' ')}</span></div>`);
const go=d=>{at=(at+d+deck.length)%deck.length;shown=false;card()};
$('#p').onclick=()=>go(-1);$('#n').onclick=()=>go(1);$('#r').onclick=()=>{shown=!shown;card()};$('#s').onclick=()=>{deck=shuffle(deck);at=0;shown=false;card()};
const mark=s=>{w.status=s;save();go(1)};$('#k').onclick=()=>mark('known');$('#u').onclick=()=>mark('needs-practice')}
