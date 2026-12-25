{
const $=(s,e=document)=>e.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mesaj=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const BOJE={roma:'#b63f22',firenze:'#a3264a',milano:'#4a3f8c',venezia:'#0b7373',napoli:'#1f6f9e',palermo:'#1f6f9e'};
const ZV='<path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z"/>';
const zvezde=n=>`<span class="zv" role="img" aria-label="${n} od 3 zvezdice">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${i<=n?'ima':''}">${ZV}</svg>`).join('')}</span>`;
const ZVUK='<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9zm13-1.5v9a5 5 0 0 0 0-9zM16 3v2.3a7 7 0 0 1 0 13.4V21a9.2 9.2 0 0 0 0-18z"/></svg>';
const dan=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const hes=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};

/* ---------- brojevi i sati ---------- */
const J=['','uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci','undici','dodici','tredici','quattordici','quindici','sedici','diciassette','diciotto','diciannove'],D=['','','venti','trenta','quaranta','cinquanta','sessanta','settanta','ottanta','novanta'];
function broj(n){
 if(n<20)return J[n];
 if(n<100){const j=n%10;let d=D[n/10|0];if(j==1||j==8)d=d.slice(0,-1);return d+(j==3?'tré':J[j])}
 if(n<1000){const s=n/100|0;return (s>1?J[s]:'')+'cento'+(n%100?broj(n%100):'')}
 if(n<1e6){const t=n/1000|0;return (t==1?'mille':broj(t).replace(/é$/,'e')+'mila')+(n%1000?broj(n%1000):'')}
 return n==1e6?'un milione':String(n)}
function sat([h,m]){
 const sa=x=>x==12?'mezzogiorno':x==1?"l'una":'le '+broj(x),gl=x=>x==12||x==1?'È ':'Sono ',r=[];
 const kraj=m==0?['']:m==15?[' e un quarto',' e quindici']:m==30?[' e mezzo',' e mezza',' e trenta']:[' e '+broj(m)];
 for(const k of kraj)r.push(gl(h)+sa(h)+k);
 if(h==12){r.push('Sono le dodici'+(kraj.at(-1)))}
 if(m>30){const n=h%12+1,o=60-m;r.push(gl(n)+sa(n)+' meno '+(o==15?'un quarto':broj(o)))}
 return r}

/* ---------- stavke iz sadržaja ---------- */
const clan=(im)=>{const m=im.match(/^(il|lo|la|i|gli|le) |^l'/);return m?m[0].trim():''};
const zasto=(j,mn)=>{const c=clan(j);if(!c)return'';const r=j.replace(/^(il|lo|la) |^l'/,''),mc=mn?clan(mn):'',m=mn?mn.replace(/^(i|gli|le) /,''):'',muski=c=='il'||c=='lo'||(c=="l'"&&mc=='gli'),zen=c=='la'||(c=="l'"&&mc=='le'),k=r.slice(-1),t=[];
 t.push(c=='il'?'Il ide uz imenice muškog roda koje počinju običnim suglasnikom (il libro, il gatto).':c=='lo'?'Lo ide uz muški rod ispred s + suglasnik, z, ps, gn i y (lo studente, lo zaino).':c=='la'?'La ide uz imenice ženskog roda koje počinju suglasnikom (la casa, la chiave).':"L' ide ispred samoglasnika umesto lo ili la, za oba roda"+(mc?`; ${r} je ${mc=='gli'?'muškog':'ženskog'} roda`:'')+'.');
 if(k=='o'&&zen)t.push('Iako se završava na -o, '+r+' je ženskog roda.');else if(k=='a'&&muski)t.push('Iako se završava na -a, '+r+' je muškog roda.');else if(k=='e')t.push('Reči na -e mogu biti i muškog i ženskog roda, pa rod treba zapamtiti zajedno sa rečju.');else if(k=='o')t.push('Reči na -o su obično muškog roda.');else if(k=='a')t.push('Reči na -a su obično ženskog roda.');
 if(mn){t.push('U množini se menja i član: '+(muski?(c=='il'?'il → i':(c=='lo'?'lo':"l'")+' → gli'):(c=='la'?'la':"l'")+' → le')+'. Za muški rod množine: i, a gli ispred samoglasnika i s + suglasnik, z, ps, gn, y. Za ženski rod množine uvek le.');
  if(m==r)t.push('Sama reč se ne menja jer je strana, skraćena ili ima akcenat na kraju.');
  else{let i=0;while(i<r.length&&r[i]==m[i])i++;if(i&&(i>=m.length||m[i]=='h'||i>=r.length))i--;const a=r.slice(i),b=m.slice(i);t.push(`Nastavak: -${a} → -${b}. Osnovno pravilo: -o → -i, -a → -e, -e → -i (za oba roda)`+(k=='a'&&muski?', a muške reči na -a dobijaju -i':'')+'.');
   if(/h/.test(b))t.push('Slovo h čuva tvrd izgovor k ili g.');else if(/^c/.test(a)&&/^ci/.test(b))t.push('Ovde nema h, pa se ci čita kao či.')}}
 return t.join(' ')};
const STAVKE={}; // ključ -> stavka
function napravi(g,si){const s=g.stanice[si],L=[],put=(k,o)=>{const x={k:g.id+'.'+si+'.'+k,g:g.id,si,...o};STAVKE[x.k]=x;L.push(x)};
 if(s.t=='reci')g.reci.split('\n').forEach(r=>{const[it,sr]=r.split('|');put('w'+hes(it),{v:'rec',it,sr})});
 if(s.imenice)s.imenice.split('\n').forEach(r=>{const[a,b,sr]=r.split('|');put('n'+hes(a),{v:'imenica',it:a,mn:b,sr})});
 (s.glagoli||[]).forEach(inf=>{const[sr,...f]=GLAGOLI[inf];f.forEach((o,i)=>put('c'+inf+i,{v:'glagol',inf,sr,i,it:o}))});
 if(s.t=='predlozi')for(const p in PRED)PRED[p].forEach((a,i)=>put('p'+p+i,{v:'predlog',p,c:CLAN[i],it:a}));
 (s.izbor||[]).forEach(q=>put('g'+hes(q[0]+q[1]),{v:'izbor',q:q[0],it:q[1],los:q[2],sr:q[3],zasto:q[4]}));
 (s.red||[]).forEach(q=>put('r'+hes(q[0]),{v:'red',it:q[0],sr:q[1]}));
 (s.brojevi||[]).forEach(n=>put('b'+n,{v:'broj',n,it:broj(n)}));
 (s.sati||[]).forEach(t=>put('t'+t.join('_'),{v:'sat',t,it:sat(t)[0]}));
 return L}
const OTV=GRADOVI.filter(g=>!g.uskoro);OTV.forEach(g=>g.liste=g.stanice.map((s,i)=>napravi(g,i)));
const grad=id=>GRADOVI.find(g=>g.id==id);

/* ---------- napredak: samo u pregledaču ---------- */
const DAN=864e5,ROK=[0,DAN,3*DAN,7*DAN,21*DAN];
let S={v:1,items:{},stops:{},days:{}};
try{const a=JSON.parse(localStorage.getItem('viaggio-kurs')||'null');if(a?.items)S=a}catch{}
// items[k]=[kutija 0-4, rok, tačno, netačno, vreme]
let cuva=true;
function sacuvaj(){try{localStorage.setItem('viaggio-kurs',JSON.stringify(S))}catch{cuva=false}}
try{localStorage.setItem('viaggio-proba','1');localStorage.removeItem('viaggio-proba')}catch{cuva=false}
function zabelezi(k,ok){const t=Date.now(),x=S.items[k]||[-1,0,0,0,0],b=x[0]<0?(ok?2:0):ok?Math.min(4,x[0]+1):0;S.items[k]=[b,ok?t+ROK[b]:t,x[2]+(ok?1:0),x[3]+(ok?0:1),t];if(ok){const d=dan();S.days[d]=(S.days[d]||0)+10}sacuvaj()}
const zaPonavljanje=()=>{const t=Date.now();return Object.keys(S.items).filter(k=>STAVKE[k]&&S.items[k][1]<=t).sort((a,b)=>S.items[a][0]-S.items[b][0]||S.items[a][1]-S.items[b][1])};
const niz=()=>{let n=0;const d=new Date();if(!S.days[dan(d)])d.setDate(d.getDate()-1);while(S.days[dan(d)]){n++;d.setDate(d.getDate()-1)}return n};
const poeni=()=>Object.values(S.days).reduce((a,b)=>a+b,0);
const zna=l=>l.filter(x=>(S.items[x.k]?.[0]??-1)>=2).length;
const gradZna=g=>{const l=g.liste.flat();return Math.round(100*zna(l)/l.length)};

/* ---------- izgovor: glas samog pregledača, ako ima italijanski ---------- */
let glas=null;const sg=window.speechSynthesis;
const nadjiGlas=()=>{try{glas=sg?.getVoices().find(v=>/^it/i.test(v.lang))||null}catch{glas=null}};
nadjiGlas();sg?.addEventListener?.('voiceschanged',()=>{const pre=!!glas;nadjiGlas();if(pre!=!!glas&&!R)crtaj()});
function reci(t){if(!glas)return;try{sg.cancel();const u=new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g,''));u.voice=glas;u.lang='it-IT';u.rate=.85;sg.speak(u)}catch{}}
const zvucnik=t=>glas?`<button type="button" class="zvuk" data-reci="${esc(t)}" aria-label="Poslušaj izgovor">${ZVUK}</button>`:'';

/* ---------- pravljenje pitanja ---------- */
const drugi=(l,x,f,n)=>{const v=f(x),o=[...new Set(l.map(f))].filter(y=>y!==v);return mesaj(o).slice(0,n)};
function pitanje(x,oblik){ // stavka -> pitanje u čistom JSON-u
 const b=S.items[x.k]?.[0]??-1,l=grad(x.g).liste[x.si],o={k:x.k,g:x.g};
 const izb=(up,q,a,los,d={})=>({...o,t:'izbor',up,q,a,op:mesaj([a,...los]),...d}),upis=(up,q,a,d={})=>({...o,t:'upis',up,q,a,...d});
 if(x.v=='rec'){
  if(oblik=='kartica')return{...o,t:'kartica',it:x.it,sr:x.sr};
  const r=oblik||(b>=3?'pisi':Math.random()<.5?'it':'sr'),kraj={kaz:x.it,resenje:x.it+' = '+x.sr,zasto:zasto(x.it)};
  if(r=='it')return izb('Šta znači?',x.it,x.sr,drugi(l,x,y=>y.sr,3),{...kraj,glas:x.it,opSr:1});
  if(r=='sr')return izb('Kako se kaže na italijanskom?',x.sr,x.it,drugi(l,x,y=>y.it,3),kraj);
  return upis('Napiši na italijanskom, sa članom ako ga ima',x.sr,x.it,{...kraj,clan:clan(x.it)})}
 if(x.v=='imenica'){const go=x.it.replace(/^(il|lo|la) |^l'/,''),kraj={kaz:x.it+', '+x.mn,resenje:x.it+', '+x.mn,zasto:zasto(x.it,x.mn)};
  if(b<0||(b<3&&Math.random()<.4))return izb('Koji član ide uz ovu reč?','___ '+go,clan(x.it),drugi([{c:'il'},{c:'lo'},{c:'la'},{c:"l'"}],{c:clan(x.it)},y=>y.c,3),{...kraj,sr:x.sr});
  return upis('Napiši u množini, sa članom',x.it,x.mn,{...kraj,sr:x.sr})}
 if(x.v=='glagol'){const f=GLAGOLI[x.inf].slice(1),kraj={kaz:x.it,resenje:LICA[x.i]+' '+x.it,sr:x.inf+' = '+x.sr,zasto:'Ceo prezent glagola '+x.inf+': '+f.map((o,i)=>LICA[i]+' '+o).join(', ')+'.'};
  if(b<0||(b<2&&Math.random()<.5))return izb('Izaberi pravi oblik glagola '+x.inf,LICA[x.i]+' ___',x.it,mesaj([...new Set(f)].filter(y=>y!=x.it)).slice(0,3),kraj);
  return upis('Upiši glagol '+x.inf+' u prezentu',LICA[x.i]+' ___',x.it,kraj)}
 if(x.v=='predlog'){const kraj={kaz:x.it,resenje:x.p+' + '+x.c+' = '+x.it,zasto:'Predlog '+x.p+' se spaja sa određenim članom u jednu reč. Svi oblici: '+PRED[x.p].map((a,i)=>CLAN[i]+' → '+a).join(', ')+'.'};
  if(b<2)return izb('Spoji predlog i član',x.p+' + '+x.c,x.it,drugi(PRED[x.p].map(c=>({c})),{c:x.it},y=>y.c,3),kraj);
  return upis('Spoji predlog i član',x.p+' + '+x.c,x.it,kraj)}
 if(x.v=='izbor'){const pun=x.q.includes('___')?x.q.replace('___',x.it).replace("un' ","un'"):x.it;return izb(x.q.includes('___')?'Dopuni':'Izaberi',x.q,x.it,x.los,{sr:x.sr,zasto:x.zasto,resenje:pun,kaz:pun})}
 if(x.v=='red'){const w=x.it.split(' ');let m=mesaj(w.map((_,i)=>i));return{...o,t:'red',up:'Složi rečenicu',q:x.sr,a:x.it,w,m,resenje:x.it,kaz:x.it}}
 if(x.v=='broj')return upis('Napiši broj slovima',x.n.toLocaleString('de-DE'),x.it,{kaz:x.it,resenje:x.it,razmaci:1})
 if(x.v=='sat')return upis('Che ore sono? Napiši celu rečenicu',x.t[0]+':'+String(x.t[1]).padStart(2,'0'),x.it,{alt:sat(x.t).slice(1),kaz:x.it,resenje:sat(x.t).slice(0,1).concat(x.t[1]>30?sat(x.t).slice(-1):[]).join(' / '),zasto:x.t[0]==1||x.t[0]==12&&x.t[1]<31?"Uz l'una i mezzogiorno ide È, uz ostale sate Sono le.":''})
}
function izaberi(l,n){const t=Date.now(),r=x=>{const s=S.items[x.k];return (!s?1:s[1]<=t?0:2+s[0])+Math.random()*1.2};return l.map(x=>[r(x),x]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1])}

/* ---------- stanje prikaza ---------- */
let V={ek:'mapa'},R=null; // R runda
function pocni(gid,si){const g=grad(gid),s=g.stanice[si];V={ek:'grad',g:gid};
 if(s.t=='dijalog'){R={g:gid,si,vrsta:'dijalog',i:0,ok:0,uk:s.koraci.length,red:s.koraci.map(k=>mesaj([0,1,2])),gr:[],od:null};return crtaj()}
 const l=g.liste[si];let q=[];
 if(s.t=='reci'){const x=izaberi(l,8),nove=x.filter(y=>!S.items[y.k]);
  for(let i=0;i<nove.length;i+=4){const d=nove.slice(i,i+4);q.push(...d.map(y=>pitanje(y,'kartica')),...mesaj(d).map(y=>pitanje(y,Math.random()<.5?'it':'sr')))}
  q.push(...x.filter(y=>S.items[y.k]).map(y=>pitanje(y)));
  const p=mesaj(x).slice(0,5);q.push({t:'parovi',up:'Spoji parove',p:p.map(y=>[y.it,y.sr,y.k]),l:mesaj([0,1,2,3,4]),d:mesaj([0,1,2,3,4]),got:[],g:gid})}
 else{const vrste={};l.forEach(x=>(vrste[x.v]??=[]).push(x));const v=Object.values(vrste),n=12;v.forEach(a=>q.push(...izaberi(a,Math.round(n/v.length))));q=mesaj(q).map(y=>pitanje(y))}
 start(q,gid,si)}
function ponovi(){const l=zaPonavljanje().slice(0,15).map(k=>pitanje(STAVKE[k]));if(l.length)start(mesaj(l),null,null)}
function start(q,g,si){R={g,si,vrsta:'runda',q,i:0,prvi:{},vr:{},gr:[],od:null,sl:[]};crtaj()}
const boja=()=>BOJE[R?.q?.[R.i]?.g||R?.g||V.g]||'#0b5f8c';

const norm=s=>s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.!?,]/g,'').replace(/\s+/g,' ').replace(/' /g,"'").trim(),bez=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function oceni(q,u){const a=[q.a,...(q.alt||[])].map(norm);u=norm(u);if(q.razmaci){u=u.replace(/ /g,'');if(a.map(x=>x.replace(/ /g,'')).includes(u))return[1]; if(a.map(x=>bez(x.replace(/ /g,''))).includes(bez(u)))return[1,'Pazi na akcenat.'];return[0]}
 if(a.includes(u))return[1];if(a.map(bez).includes(bez(u)))return[1,'Pazi na akcenat.'];
 if(q.clan&&a[0].replace(/^(il|lo|la|i|gli|le) |^l'/,'')==u)return[1,'Zapamti i član.'];return[0]}
function odgovor(ok,nap,iz){const q=R.q[R.i];R.od={ok:!!ok,nap,iz};if(!(q.k in R.prvi)){R.prvi[q.k]=ok?1:0;zabelezi(q.k,ok);if(!ok)R.gr.push(q.resenje)}
 if(!ok&&(R.vr[q.k]||0)<2){R.vr[q.k]=(R.vr[q.k]||0)+1;const n={...q};if(n.op)n.op=mesaj(n.op);if(n.m)n.m=mesaj(n.m);R.q.splice(Math.min(R.q.length,R.i+4),0,n)}
 crtaj()}
function dalje(){R.od=null;R.sl=[];R.par=null;R.otk=false;R.i++;if(R.i>=(R.q?.length??R.uk))kraj();crtaj()}
function kraj(){const n=R.vrsta=='dijalog'?R.uk:Object.keys(R.prvi).length,ok=R.vrsta=='dijalog'?R.ok:Object.values(R.prvi).filter(Boolean).length,p=n?ok/n:1;R.kraj={n,ok,zv:p>=.9?3:p>=.7?2:1};
 if(R.g&&R.si!=null){const k=R.g+'.'+R.si;S.stops[k]=Math.max(S.stops[k]||0,R.kraj.zv)}if(R.vrsta=='dijalog'){const d=dan();S.days[d]=(S.days[d]||0)+ok*10}sacuvaj()}

/* ---------- crtanje ---------- */
const slika=(id)=>`<svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SLIKE[id]?.()||''}</svg>`;
function mapa(){const c=MAPA.grad,pt=i=>c[i].join(' ');const im={roma:[-24,30,'end'],firenze:[-24,9,'end'],milano:[-20,-20,'middle'],venezia:[24,-12,'start'],napoli:[24,20,'start'],palermo:[0,42,'middle']};
 return `<div class="mapa"><svg viewBox="0 0 600 690" preserveAspectRatio="xMidYMid slice" role="group" aria-label="Mapa Italije sa gradovima"><path class="sused" d="${MAPA.susedi}"/><path class="senka" transform="translate(7 9)" d="${MAPA.italija}"/><path class="italija" d="${MAPA.italija}"/>
 <path class="pruga" d="M${pt('roma')}Q250 310 ${pt('firenze')}Q180 210 ${pt('milano')}Q220 110 ${pt('venezia')}"/><path class="pruga dalje" d="M${pt('venezia')}Q330 280 ${pt('napoli')}Q400 520 ${pt('palermo')}"/>
 ${GRADOVI.map(g=>{const[x,y]=c[g.id],t=im[g.id];return `<g class="pin ${g.uskoro?'uskoro':''}" transform="translate(${x} ${y})" ${g.uskoro?'':`role="button" tabindex="0" data-grad="${g.id}" aria-label="${g.ime}, ${g.lekcija}"`}><circle r="30" fill="transparent"/><circle class="krug" r="${g.uskoro?9:15}" fill="${g.uskoro?'#5b7788':'#d8361f'}"/>${!g.uskoro&&gradZna(g)>=80?'<path d="M-6 0l4 5 8-9" fill="none" stroke="#fff" stroke-width="4"/>':''}<text x="${t[0]}" y="${t[1]}" text-anchor="${t[2]}">${g.ime}</text></g>`}).join('')}</svg></div>`}
function pocetna(){const p=zaPonavljanje().length,sl=OTV.find(g=>g.stanice.some((s,i)=>!S.stops[g.id+'.'+i])),si=sl?.stanice.findIndex((s,i)=>!S.stops[sl.id+'.'+i]);
 return `<div class="pocetna">${mapa()}<div class="desno"><h1>Viaggio in Italia</h1><p class="uvod">Putuješ sa mačkom Neroneom. Svaki grad je jedna lekcija iz knjige, a runda traje nekoliko minuta. Ono što pogrešiš vraća se češće.</p>
 <div class="stanje"><span><b>${poeni()}</b>poena</span><span><b>${niz()}</b>dana zaredom</span><span><b>${zna(OTV.flatMap(g=>g.liste.flat()))}</b>naučenih stavki</span></div>
 <div class="akcije">${sl?`<button class="dugme" data-stanica="${sl.id}.${si}">${Object.keys(S.stops).length?'Nastavi':'Kreni'}: ${esc(sl.stanice[si].ime)}</button>`:''}<button class="dugme ${sl?'bledo':''}" data-ponovi ${p?'':'disabled'}>${p?'Ponovi: '+p:'Nema ničeg za ponavljanje'}</button></div>
 <div class="karte">${OTV.map(g=>`<button class="karta" data-grad="${g.id}" style="--b:${BOJE[g.id]}">${slika(g.id)}<div><h2>${g.ime}</h2><p>${g.lekcija}: ${esc(g.naslov)}</p><p>${gradZna(g)}% naučeno, ${g.stanice.filter((s,i)=>S.stops[g.id+'.'+i]).length} od ${g.stanice.length} stanica</p><div class="traka"><i style="width:${gradZna(g)}%"></i></div></div></button>`).join('')}</div>
 <p class="uskoroRed" style="margin-top:14px">Napoli i Palermo se otvaraju kad stigne materijal za 4. i 5. lekciju.</p>
 <p class="nota">${cuva?'Napredak se čuva u ovom pregledaču, na ovom uređaju.':'Ovaj pregledač ne dozvoljava čuvanje, pa napredak važi dok ne zatvoriš stranicu.'}</p></div></div>`}
function gradEk(){const g=grad(V.g);return `<div class="grad" style="--g:${BOJE[g.id]}"><div class="prizor"><button class="nazad" data-mapa>Mapa</button>${slika(g.id)}${macak()}</div><div class="telo"><h1>${g.ime}</h1><p>${g.lekcija}: ${esc(g.naslov)}${/!$/.test(g.naslov)?'':'.'} ${esc(g.opis)}</p><ol class="stanice">${g.stanice.map((s,i)=>`<li><button data-stanica="${g.id}.${i}"><span><h3>${esc(s.ime)}</h3><small>${esc(s.opis)}${g.liste[i].length?`, naučeno ${zna(g.liste[i])} od ${g.liste[i].length}`:', dijalog'}</small></span>${zvezde(S.stops[g.id+'.'+i]||0)}</button></li>`).join('')}
</ol></div></div>`}
const okvir=(g,r,t,sad)=>`<div class="grad" style="--g:${boja()}"><div class="prizor nizak"><button class="nazad" data-izadji>Izađi</button>${slika(g)}${macak(r)}</div><div class="runda">${sad==null?'':`<div class="traka" role="progressbar" aria-valuenow="${Math.round(sad*100)}" aria-label="Napredak u rundi"><i style="width:${sad*100}%"></i></div>`}${t}</div></div>`;
const praznina=s=>esc(s).replace('___','<u>&nbsp;</u>');
const objasni=q=>{if(q.zasto)return q.zasto;const x=STAVKE[q.k];if(!x)return'';
 if(x.v=='rec'){const z=zasto(x.it);if(z)return z;const w=x.it;if(/(are|ere|ire)$/.test(w))return 'Glagol u infinitivu na -'+w.slice(-3)+'. Po tom nastavku znaš kako se menja u prezentu.';if(/o$/.test(w))return 'Reč bez člana. Ako je pridev (kao alto, nuovo), menja se: -o, -a, -i, -e. Prilozi (kao purtroppo, sotto) se ne menjaju.';if(/e$/.test(w))return 'Reč bez člana. Pridevi na -e su isti za oba roda, a u množini dobijaju -i.';return 'Reč bez člana: ne menja se po rodu i broju.'}
 if(x.v=='imenica')return zasto(x.it,x.mn);
 if(x.v=='glagol'){const f=GLAGOLI[x.inf].slice(1);return 'Ceo prezent glagola '+x.inf+': '+f.map((o,i)=>LICA[i]+' '+o).join(', ')+'.'}
 if(x.v=='predlog')return 'Predlog '+x.p+' se spaja sa određenim članom u jednu reč. Svi oblici: '+PRED[x.p].map((a,i)=>CLAN[i]+' → '+a).join(', ')+'.';
 if(x.v=='izbor')return x.sr?'Cela rečenica znači: '+x.sr:'';
 if(x.v=='red')return 'Prevod: '+x.sr+' U italijanskom pridev obično stoji iza imenice, a lična zamenica često može da izostane.';
 if(x.v=='broj')return x.n<100?'Desetice i jedinice se pišu spojeno. Ispred uno i otto desetica gubi poslednji samoglasnik (ventuno, ventotto), a tre na kraju dobija akcenat (ventitré).':'Ceo broj se piše kao jedna reč: cento, duecento, mille, duemila. Množina od mille je mila, a ispred cento i mille ne ide uno.';
 if(x.v=='sat')return "Odgovor na Che ore sono? je Sono le + sat, a uz 1 i 12: È l'una, È mezzogiorno. Četvrt je e un quarto, pola e mezzo, a posle pola može i meno (Sono le otto meno dieci).";
 return''};
const dObj=k=>{const t=k[2].find(x=>x[1]),r=k[2].filter(x=>!x[1]&&x[2]);return (t[2]?`<p>${esc(t[2])}</p>`:'')+(r.length?`<p>Zašto su ostali odgovori pogrešni:</p><ul>${r.map(x=>`<li><i>${esc(x[0])}</i> ${esc(x[2])}</li>`).join('')}</ul>`:'')};
const traka=(q)=>{const o=R.od;return o?`<div class="odg ${o.ok?'da':'ne'}" role="status"><b>${o.ok?'Bravo!':'Nije to.'}</b>${o.nap?` ${esc(o.nap)}`:''}<p>${esc(q.resenje)} ${zvucnik(q.kaz)}</p>${objasni(q)?`<p>${esc(objasni(q))}</p>`:''}</div><div class="dalje"><button class="dugme" id="dalje">Dalje</button></div>`:''};
function rundaEk(){
 if(R.kraj){const k=R.kraj;return okvir(R.g||'roma','da',`<div class="list kraj">${macak('da')}<h1>${k.zv==3?'Perfetto!':k.zv==2?'Molto bene!':'Ben fatto!'}</h1><p>${zvezde(k.zv)}</p><p>Iz prve tačno: ${k.ok} od ${k.n}</p>${R.gr.length?`<ul>${[...new Set(R.gr)].slice(0,8).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="uput">${R.vrsta=='dijalog'?'Ovo su tačni odgovori za ono što nije uspelo iz prve.':'Ovo te čeka u ponavljanju.'}</p>`:''}<div class="dalje">${R.g?`<button class="dugme" data-stanica="${R.g}.${R.si}">Još jednom</button>`:zaPonavljanje().length?'<button class="dugme" data-ponovi>Ponovi još</button>':''}<button class="dugme bledo" data-izadji>${R.g?'Nazad u grad':'Na mapu'}</button></div></div>`)}
 if(R.vrsta=='dijalog'){const s=grad(R.g).stanice[R.si],k=s.koraci[R.i],o=R.od;return okvir(R.g,o?(o.ok?'da':'ne'):'mirno',`<div class="list"><p class="uput">U igri si Ana iz Beograda. Sagovornik: ${esc(s.osoba)}</p>${R.i?`<div class="mehur ja">${esc(s.koraci[R.i-1][2].find(x=>x[1])[0])}</div>`:''}<div class="mehur">${esc(k[0])} ${zvucnik(k[0])}<small>${esc(k[1])}</small></div><div class="opcije">${R.red[R.i].map((j,n)=>`<button data-rep="${j}" ${o&&(o.ok||o.los?.includes(j))?'disabled':''} class="${o?.ok&&k[2][j][1]?'tacno':o?.los?.includes(j)?'netacno':''}">${esc(k[2][j][0])}</button>`).join('')}</div>${o?`<div class="odg ${o.ok?'da':'ne'}" role="status"><b>${o.ok?'Bravo!':'Probaj ponovo.'}</b>${o.nap?`<p>${esc(o.nap)}</p>`:''}${o.ok?dObj(k):''}</div>`:''}${o?.ok?'<div class="dalje"><button class="dugme" id="dalje">Dalje</button></div>':''}</div>`,R.i/R.uk)}
 const q=R.q[R.i],o=R.od;let t='';
 const glava=()=>`<p class="uput">${esc(q.up)}</p><h2 class="pitanje"${q.glas&&glas?` data-izg="${esc(q.glas)}"`:''}>${praznina(q.q)} ${q.glas?zvucnik(q.glas):''}</h2>${q.sr?`<p class="prevod">${esc(q.sr)}</p>`:''}`;
 if(q.t=='kartica')t=`<div class="kartica"><p class="uput">Nova reč</p><h2 class="pitanje"${glas?` data-izg="${esc(q.it)}"`:''}>${esc(q.it)} ${zvucnik(q.it)}</h2><p class="prevod">${R.otk?esc(q.sr):''}</p>${R.otk&&objasni(q)?`<p class="uput" style="max-width:32em;margin:8px auto 0">${esc(objasni(q))}</p>`:''}<div class="dalje" style="justify-content:center">${R.otk?'<button class="dugme" id="dalje">Dalje</button>':'<button class="dugme" id="okreni">Okreni karticu</button>'}</div></div>`;
 if(q.t=='izbor')t=glava()+`<div class="opcije">${q.op.map((x,i)=>`<button data-op="${i}" ${o?'disabled':''} class="${o&&x==q.a?'tacno':o&&o.iz==x?'netacno':''}">${esc(x)}</button>`).join('')}</div>`+traka(q);
 if(q.t=='upis')t=glava()+`<form id="forma"><input id="unos" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" lang="it" aria-label="Tvoj odgovor" ${o?'disabled':''} value="${esc(o?o.iz:R.unos||'')}">${o?'':'<button class="dugme">Proveri</button>'}</form>${o?'':`<div class="akc">${["à","è","é","ì","ò","ù","'"].map(a=>`<button type="button" data-akc="${a}" aria-label="Upiši ${a}">${a}</button>`).join('')}</div>`}`+traka(q);
 if(q.t=='red')t=glava()+`<div class="plocice gore" aria-label="Tvoja rečenica">${R.sl.map((j,n)=>`<button data-skini="${n}" ${o?'disabled':''}>${esc(q.w[j])}</button>`).join('')}</div>${o?'':`<div class="plocice">${q.m.filter(j=>!R.sl.includes(j)).map(j=>`<button data-stavi="${j}">${esc(q.w[j])}</button>`).join('')}</div><div class="dalje"><button class="dugme" id="proveri" ${R.sl.length==q.w.length?'':'disabled'}>Proveri</button></div>`}`+traka(q);
 if(q.t=='parovi'){const c=(s,j)=>`<button class="par ${q.got.includes(j)?'tacno':R.par?.s==s&&R.par.j==j?'izabran':R.par?.los?.includes(s+j)?'netacno':''}" data-par="${s}${j}" ${q.got.includes(j)?'disabled':''}>${esc(q.p[j][s])}</button>`;t=`<p class="uput">${q.up}</p><div class="parovi">${q.l.map((x,i)=>c(0,x)+c(1,q.d[i])).join('')}</div>${q.got.length==q.p.length?'<div class="dalje"><button class="dugme" id="dalje">Dalje</button></div>':''}`}
 return okvir(q.g,o?(o.ok?'da':'ne'):'mirno',`<div class="list">${t}</div>`,R.i/R.q.length)}

/* ---------- glavno crtanje i događaji ---------- */
let zadnji='';
function crtaj(){const f=document.activeElement?.id;const ek=R?'runda':V.ek+V.g;
 app.innerHTML=R?rundaEk():V.ek=='grad'?gradEk():pocetna();
 if(ek!=zadnji){scrollTo(0,0);zadnji=ek}
 if(R){const d=$('#dalje')||$('#okreni');if(d){d.focus({preventScroll:true});d.scrollIntoView({block:'nearest'})}else $('#unos')?.focus({preventScroll:true})}
 else if(f)document.getElementById(f)?.focus()}
function idi(h){if(location.hash.slice(1)!=h)location.hash=h;ruta()}
function ruta(){const h=location.hash.slice(1),g=OTV.find(x=>x.id==h);if(R){if((R.g||'')==h)return;R=null}V=g?{ek:'grad',g:h}:{ek:'mapa'};crtaj()}
addEventListener('hashchange',ruta);
app.addEventListener('click',e=>{const zi=e.target.closest('[data-izg]');if(zi&&!e.target.closest('button'))return void reci(zi.dataset.izg);const b=e.target.closest('button,[data-grad]');if(!b||b.disabled)return;const d=b.dataset;
 if(d.reci)return void reci(d.reci);
 {const q=R?.q?.[R.i];let t='';try{if(d.op&&q&&!q.opSr&&!R.od)t=q.op[+d.op];else if(d.stavi&&q)t=q.w[+d.stavi];else if(d.skini&&q)t=q.w[R.sl[+d.skini]];else if(d.par&&d.par[0]=='0'&&q)t=q.p[+d.par[1]][0];else if(d.rep&&R?.g)t=grad(R.g).stanice[R.si].koraci[R.i][2][+d.rep][0]}catch{}if(t)reci(t)}
 if(d.grad)return idi(d.grad);if('mapa'in d)return idi('');
 if('izadji'in d){const g=R?.g;sg?.cancel();R=null;V=g?{ek:'grad',g}:{ek:'mapa'};return crtaj()}
 if('ponovi'in d)return ponovi();
 if(d.stanica){const[g,i]=d.stanica.split('.');R=null;if(location.hash.slice(1)!=g){history.replaceState(null,'','#'+g)}return pocni(g,+i)}
 if(b.id=='dalje'){R.unos='';return dalje()}if(b.id=='okreni'){R.otk=true;return crtaj()}
 const q=R?.q?.[R.i];
 if(d.op)return odgovor(q.op[d.op]==q.a,'',q.op[d.op]);
 if(d.akc){const i=$('#unos'),s=i.selectionStart,z=i.selectionEnd;i.setRangeText(d.akc,s,z,'end');R.unos=i.value;return i.focus()}
 if(d.stavi){R.sl.push(+d.stavi);return crtaj()}if(d.skini){R.sl.splice(+d.skini,1);return crtaj()}
 if(b.id=='proveri')return odgovor(R.sl.map(j=>q.w[j]).join(' ')==q.a,'','');
 if(d.par){const s=+d.par[0],j=+d.par[1],p=R.par;if(p&&p.s!=null&&p.s!=s){if(p.j==j){q.got.push(j);R.par=null}else R.par={los:[p.s+''+p.j,s+''+j]}}else R.par={s,j};return crtaj()}
 if(d.rep){const j=+d.rep,k=grad(R.g).stanice[R.si].koraci[R.i][2],x=k[j];if(x[1]){if(!R.od)R.ok++;R.od={ok:true,los:R.od?.los||[]}}else{if(!R.od)R.gr.push(k.find(y=>y[1])[0]);R.od={ok:false,nap:x[2],los:[...(R.od?.los||[]),j]}}return crtaj()}
});
app.addEventListener('input',e=>{if(e.target.id=='unos')R.unos=e.target.value;});
app.addEventListener('submit',e=>{e.preventDefault();if(e.target.id=='forma'){const u=$('#unos').value;if(!u.trim()||R.od)return;const[ok,n]=oceni(R.q[R.i],u);odgovor(ok,n,u)}});
addEventListener('keydown',e=>{const p=e.target.closest?.('.pin[data-grad]');if(p&&(e.key=='Enter'||e.key==' ')){e.preventDefault();return idi(p.dataset.grad)}
 if(R&&/^[1-4]$/.test(e.key)&&e.target.tagName!='INPUT')document.querySelectorAll('.opcije button')[e.key-1]?.click()});
const hot=window.claude?.hot;hot?.snapshot?.(()=>JSON.parse(JSON.stringify({V,R})));
const kreni=d=>{if(d?.V&&d.R){V=d.V;R=d.R;crtaj()}else ruta()};
hot?.ready?hot.ready(kreni):kreni(hot?.data);
}
