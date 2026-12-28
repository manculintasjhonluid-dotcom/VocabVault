function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const exportJSON=()=>download('vocabvault.json',JSON.stringify({words:db.words,categories:db.categories},null,2),'application/json');
function exportCSV(){const cell=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
const rows=[['word','definition','example','partOfSpeech','synonyms','category','notes','status'],...db.words.map(w=>[w.word,w.definition,w.example,w.partOfSpeech,w.synonyms.join('; '),catName(w.categoryId),w.notes,w.status])];
download('vocabvault.csv','\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n'),'text/csv')}
async function importJSON(file){try{const d=JSON.parse(await file.text()),str=v=>typeof v==='string',text=v=>str(v)?v:'';
if(!Array.isArray(d.words)||!Array.isArray(d.categories)||!d.categories.every(c=>c&&str(c.id)&&str(c.name))||!d.words.every(w=>w&&str(w.word)&&w.word.trim()&&str(w.definition)&&w.definition.trim()))throw 0;
for(const c of d.categories)if(!db.categories.some(x=>x.id===c.id))db.categories.push({id:c.id,name:c.name});
let added=0;for(const w of d.words){if(db.words.some(x=>x.id===w.id||(x.word===w.word&&x.definition===w.definition)))continue;added++;
db.words.push({id:str(w.id)?w.id:uid(),word:w.word,definition:w.definition,example:text(w.example),partOfSpeech:text(w.partOfSpeech),notes:text(w.notes),synonyms:Array.isArray(w.synonyms)?w.synonyms.filter(str):[],
categoryId:db.categories.some(c=>c.id===w.categoryId)?w.categoryId:db.categories[0].id,status:['known','needs-practice'].includes(w.status)?w.status:'new'})}
save();dashboard();say(added+' words imported.')}catch(e){say('That file is not a valid VocabVault JSON export. Nothing was imported.')}}
