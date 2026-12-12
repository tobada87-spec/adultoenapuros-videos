const fs=require('fs'),{spawnSync}=require('child_process');const [mp3,segsF,out]=process.argv.slice(2);
const r=spawnSync('ffmpeg',['-hide_banner','-nostats','-i',mp3,'-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],{encoding:'utf8'});
const sil=[];let cur=null;for(const l of r.stderr.split('\n')){let k;if((k=l.match(/silence_start: ([\d.]+)/)))cur=+k[1];if((k=l.match(/silence_end: ([\d.]+)/))&&cur!=null){sil.push([cur,+k[1]]);cur=null;}}
const words=[];for(const s of JSON.parse(fs.readFileSync(segsF,'utf8'))){let st=s.off;const ss=sil.find(([a,b])=>st>=a-.01&&st<=b);if(ss)st=ss[1];for(const [t,w] of s.words)words.push({text:w,type:'word',start:+(st+t).toFixed(3)});}
fs.writeFileSync(out,JSON.stringify({words}));
