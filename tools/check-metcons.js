// Validates metcons.json with the app's own checker. Usage: node tools/check-metcons.js   (exit 1 on any problem)
// "node tools/check-metcons.js --list" prints library exercise keys and the metcons already in rotation.
const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');const h=fs.readFileSync(path.join(root,'index.html'),'utf8');
const cut=(a,b)=>{const i=h.indexOf(a);if(i<0)throw new Error('not found: '+a);const j=h.indexOf(b,i);return h.slice(i,j)};
const LIBSRC=cut('const LIB={','\n};')+'\n};';const M=cut('const METCONS=[','\n];')+'\n];';const C=cut('function mcCheck(j){','\nlet MC_WEB');
const {LIB,METCONS,mcCheck}=new Function(LIBSRC+'\n'+M+'\n'+C+'\nreturn{LIB,METCONS,mcCheck}')();
const j=JSON.parse(fs.readFileSync(path.join(root,'metcons.json'),'utf8'));const r=mcCheck(j);
if(process.argv.includes('--list')){console.log('LIBRARY KEYS (key: name)');for(const [k,v] of Object.entries(LIB))if(!v.dup&&!['custom','finisher','sauna','ramp'].includes(k))console.log(k+': '+v.n);console.log('\nMETCONS IN ROTATION');[...METCONS,...r.metcons].forEach(m=>console.log(m.id+': '+m.n+' ['+m.fmt+'] '+m.moves.map(v=>v[1]+' '+v[0]).join(' + ')+(m.url?' '+m.url:'')))}
console.log(`\n${r.metcons.length} metcons and ${Object.keys(r.exercises).length} exercises valid; ${r.errors.length} problems`);r.errors.forEach(e=>console.log(' - '+e));process.exit(r.errors.length?1:0);
