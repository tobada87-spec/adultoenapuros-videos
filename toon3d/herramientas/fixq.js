const fs=require('fs'),f=process.argv[2];const j=JSON.parse(fs.readFileSync(f,'utf8'));
const i=j.words.findIndex(w=>w.text==='quiebra,');const fix={casi:45.95,ni:46.32,lo:46.88,'notas.':47.12};
for(let k=i+1;k<i+5;k++){j.words[k].start=fix[j.words[k].text];}
let y=i+5; j.words[y].start=48.22; for(let k=y+1;k<j.words.length&&j.words[k].start<=j.words[k-1].start+.05;k++) j.words[k].start=+(j.words[k-1].start+.12).toFixed(3);
fs.writeFileSync(f,JSON.stringify(j));console.log(j.words.slice(i,i+7).map(w=>w.start+' '+w.text).join(' | '));
