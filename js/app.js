(function(){
'use strict';

/* =====================================================================
   1. EL MAZO
   ===================================================================== */
const SUITS = {
  bastos: {name:'Bastos', en:'Wands', img:'wands', el:'Fuego', signs:'Aries, Leo, Sagitario', area:'pasión, creatividad, acción, ambición'},
  copas:  {name:'Copas', en:'Cups', img:'cups', el:'Agua', signs:'Cáncer, Escorpio, Piscis', area:'emociones, amor, relaciones, intuición'},
  espadas:{name:'Espadas', en:'Swords', img:'swords', el:'Aire', signs:'Libra, Acuario, Géminis', area:'mente, comunicación, verdad, conflicto'},
  oros:   {name:'Oros', en:'Pentacles', img:'pents', el:'Tierra', signs:'Capricornio, Tauro, Virgo', area:'dinero, trabajo, cuerpo, lo material'}
};
const NUM_ES = ['As','Dos','Tres','Cuatro','Cinco','Seis','Siete','Ocho','Nueve','Diez','Sota','Caballero','Reina','Rey'];
const NUM_EN = ['Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Page','Knight','Queen','King'];
const NUM_MEAN = ['la semilla, el potencial puro del elemento','dualidad, elección, unión','crecimiento, expresión, primeros frutos','estabilidad, estructura, pausa','conflicto, crisis, cambio','armonía, recuperación, reciprocidad','evaluación, desafío, introspección','movimiento, maestría, poder','casi la culminación, intensidad máxima','final del ciclo, plenitud o exceso'];
const DECANS = {
  bastos:['Marte en Aries','Sol en Aries','Venus en Aries','Saturno en Leo','Júpiter en Leo','Marte en Leo','Mercurio en Sagitario','Luna en Sagitario','Saturno en Sagitario'],
  copas:['Venus en Cáncer','Mercurio en Cáncer','Luna en Cáncer','Marte en Escorpio','Sol en Escorpio','Venus en Escorpio','Saturno en Piscis','Júpiter en Piscis','Marte en Piscis'],
  espadas:['Luna en Libra','Saturno en Libra','Júpiter en Libra','Venus en Acuario','Mercurio en Acuario','Luna en Acuario','Júpiter en Géminis','Marte en Géminis','Sol en Géminis'],
  oros:['Júpiter en Capricornio','Marte en Capricornio','Sol en Capricornio','Mercurio en Tauro','Luna en Tauro','Saturno en Tauro','Sol en Virgo','Venus en Virgo','Mercurio en Virgo']
};
const COURT = [
  {rank:'Sota', el:'Tierra', role:'aprendiz, mensajero; curiosidad y comienzo. Como persona: alguien joven o que empieza.'},
  {rank:'Caballero', el:'Fuego', role:'acción y búsqueda; la energía del palo en movimiento, a veces en exceso.'},
  {rank:'Reina', el:'Agua', role:'dominio interior; la energía del palo vivida con madurez y receptividad.'},
  {rank:'Rey', el:'Aire', role:'dominio exterior; autoridad y liderazgo en el ámbito del palo.'}
];
// Inclinación de cada carta al derecho en una tirada de sí o no: 1 sí, 0 quizá, -1 no
const YN = {
  mayor:  [1,1,0,1,1,1,1,1,1,0,1,0,0,-1,1,-1,-1,1,0,1,1,1],
  bastos: [1,1,1,1,-1,1,1,1,0,-1,1,1,1,1],
  copas:  [1,1,1,0,-1,1,0,-1,1,1,1,1,1,1],
  espadas:[1,0,-1,0,-1,1,-1,-1,-1,-1,0,1,0,1],
  oros:   [1,0,1,0,-1,1,0,1,1,1,1,1,1,1]
};
const ELC = {Fuego:'fire', Agua:'water', Aire:'air', Tierra:'earth'};

function roman(n){ if(n===0) return '0'; const r=[['XX',20],['X',10],['IX',9],['V',5],['IV',4],['I',1]]; let s=''; for(const [k,v] of r){ while(n>=v){ s+=k; n-=v; } } return s; }
const CARDS = [];
window.MAYORES.forEach(m=>{
  const nn = String(m.n).padStart(2,'0');
  CARDS.push(Object.assign({}, m, {
    id:'m'+nn, arcana:'mayor', suit:'mayor', img:'img/m'+nn+'.jpg', court:false, order:m.n,
    sub:'Arcano mayor '+roman(m.n), num:String(m.num||'').replace(' — ',': '), hebrew:String(m.hebrew||'').replace(' — ',', '), yn:YN.mayor[m.n]
  }));
});
Object.keys(SUITS).forEach((sk,si)=>{
  const SU = SUITS[sk];
  window.MENORES[sk].forEach((c,i)=>{
    const n=i+1, nn=String(n).padStart(2,'0'), isCourt=n>10;
    const card = Object.assign({}, c, {
      id:sk+nn, arcana:'menor', suit:sk, n, court:isCourt, yn:YN[sk][i],
      name:NUM_ES[i]+' de '+SU.name, en:NUM_EN[i]+' of '+SU.en,
      img:'img/'+SU.img+nn+'.jpg', element:SU.el, order:22+si*14+i, sub:'Arcano menor de '+SU.name
    });
    if(n===1){ card.astro='Raíz del '+SU.el+' (signos de '+SU.el+': '+SU.signs+')'; card.num='1: '+NUM_MEAN[0]; }
    else if(!isCourt){ card.astro=DECANS[sk][n-2]; card.num=n+': '+NUM_MEAN[n-1]; }
    else { const co=COURT[n-11]; card.astro='Signos de '+SU.el+': '+SU.signs; card.num=co.rank+': '+co.role; card.courtEl=co.el+' de '+SU.el; }
    CARDS.push(card);
  });
});
const BY_ID = Object.fromEntries(CARDS.map(c=>[c.id,c]));
// Textos ampliados de js/data-detalle.js: contexto, significado largo, aspectos y pregunta. Sin ellos se usan los cortos.
CARDS.forEach(c=>{ const d=(window.DETALLE||{})[c.id]; c.det=d&&Array.isArray(d.derecho)?d:null; });

/* =====================================================================
   2. UTILIDADES
   ===================================================================== */
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const esc = s=>String(s==null?'':s).replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const norm = s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const cap = s=>s.charAt(0).toUpperCase()+s.slice(1);
const clamp = (v,a,b)=>Math.min(b,Math.max(a,v));
function rand(){ const a=new Uint32Array(1); crypto.getRandomValues(a); return a[0]/4294967296; }
function shuffleArr(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(rand()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
const RM = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
const wait = ms=>new Promise(r=>setTimeout(r, RM.matches?0:ms));
// localStorage puede no existir (p. ej. dentro de un marco aislado): la memoria hace de respaldo
const mem = {};
const store = {
  get(k,d){ if(k in mem) return mem[k]; try{ const v=localStorage.getItem('tarot.'+k); if(v!=null) return (mem[k]=JSON.parse(v)); }catch(e){} return d; },
  set(k,v){ mem[k]=v; try{ localStorage.setItem('tarot.'+k, JSON.stringify(v)); }catch(e){} }
};
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove('show'),2200); }
function icon(n){ return '<svg class="ico" aria-hidden="true"><use href="#i-'+n+'"/></svg>'; }
function elKey(el){ const s=String(el); for(const k in ELC) if(s.indexOf(k)===0) return ELC[k]; return 'air'; }
function elTag(el){ const k=elKey(el); return '<span class="elt '+k+'"><i class="dot '+k+'"></i>'+esc(el)+'</span>'; }
function orientTag(r){ return r?'<span class="tag rev">Invertida</span>':'<span class="tag up">Al derecho</span>'; }
function kwHTML(list){ return '<div class="kws">'+list.map(k=>'<span>'+esc(k)+'</span>').join('')+'</div>'; }
function todayKey(){ const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); }
const plural = (n,one,many)=>n+' '+(n===1?one:many);

/* ---------- Sí o no ---------- */
function ynInfo(c,rev){
  const l=c.yn;
  if(!rev) return l>0?{s:1,t:'yes',short:'Sí',long:'Sí'} : l<0?{s:-1,t:'no',short:'No',long:'No'} : {s:0,t:'maybe',short:'Quizá',long:'Quizá: depende de ti o de algo que aún no se ve'};
  return l>0?{s:0,t:'maybe',short:'Aún no',long:'Sí, pero no todavía o con obstáculos'} : l<0?{s:-1,t:'no',short:'No',long:'No'} : {s:-.5,t:'no',short:'Más bien no',long:'Más bien no'};
}
function ynTag(c,rev){ const y=ynInfo(c,rev); return '<span class="tag '+y.t+'">'+esc(y.short)+'</span>'; }
function verdict(list){ // list: [{c, rev}]
  const inf=list.map(x=>ynInfo(x.c,x.rev));
  const s=inf.reduce((a,b)=>a+b.s,0)/inf.length;
  if(inf.length===1) return {s, t:inf[0].t, label:inf[0].short};
  const v = s>=.6?['Sí','yes'] : s>=.2?['Probablemente sí','yes'] : s>-.2?['Incierto','maybe'] : s>-.6?['Probablemente no','no'] : ['No','no'];
  return {s, t:v[1], label:v[0]};
}

/* =====================================================================
   3. TIRADAS (posiciones en celdas: x columnas, y filas)
   ===================================================================== */
const SPREADS = {
  una:{name:'Una carta', desc:'Una respuesta rápida, un consejo o la energía del momento.', pos:[
    {x:0,y:0,l:'La carta',d:'El mensaje central o la energía del momento.'}]},
  tres:{name:'Pasado, presente y futuro', short:'Tres cartas', desc:'La tirada clásica para ver cómo evoluciona una situación.', pos:[
    {x:0,y:0,l:'Pasado',d:'Lo que ha llevado a la situación actual.'},
    {x:1,y:0,l:'Presente',d:'La situación tal como está ahora.'},
    {x:2,y:0,l:'Futuro',d:'Hacia dónde se dirige si nada cambia.'}]},
  sao:{name:'Situación, obstáculo y consejo', short:'Situación y consejo', desc:'Tres cartas orientadas a la acción.', pos:[
    {x:0,y:0,l:'Situación',d:'Qué está pasando realmente.'},
    {x:1,y:0,l:'Obstáculo',d:'Lo que se interpone o hay que tener en cuenta.'},
    {x:2,y:0,l:'Consejo',d:'Qué actitud o acción conviene tomar.'}]},
  sino:{name:'Sí o no', desc:'De una a cuatro opciones, con una o tres cartas cada una. Al derecho la carta empuja hacia el sí; invertida, hacia el no.', dyn:true},
  relacion:{name:'Relación', desc:'Cinco cartas para entender lo que pasa entre dos personas.', pos:[
    {x:0,y:0,l:'Tú',d:'Lo que tú aportas y sientes.'},
    {x:2,y:0,l:'La otra persona',d:'Lo que la otra persona aporta y siente.'},
    {x:1,y:.5,l:'La relación',d:'La dinámica entre ambos.'},
    {x:.5,y:1.5,l:'Desafío',d:'Lo que hay que trabajar.'},
    {x:1.5,y:1.5,l:'Potencial',d:'Hacia dónde puede ir.'}]},
  herradura:{name:'Herradura', desc:'Siete cartas en arco para recorrer el camino completo de una situación.', pos:[
    {x:0,y:0,l:'Pasado',d:'Las influencias pasadas.'},
    {x:1,y:.55,l:'Presente',d:'La situación actual.'},
    {x:2,y:1,l:'Futuro próximo',d:'Lo que viene pronto.'},
    {x:3,y:1.15,l:'Consejo',d:'La mejor actitud a tomar.'},
    {x:4,y:1,l:'Entorno',d:'Cómo influyen los demás.'},
    {x:5,y:.55,l:'Obstáculos',d:'Lo que hay que superar.'},
    {x:6,y:0,l:'Resultado',d:'El desenlace probable.'}],
    pp:[{x:0,y:0},{x:0,y:1},{x:0,y:2},{x:1,y:2.35},{x:2,y:2},{x:2,y:1},{x:2,y:0}]},
  cruz:{name:'Cruz celta', desc:'Diez cartas: la tirada más completa para analizar una situación en profundidad.', pos:[
    {x:1,y:1.5,l:'Presente',d:'El corazón del asunto, la situación actual.'},
    {x:1,y:1.5,l:'Desafío',d:'Lo que se cruza: el obstáculo o la fuerza que influye. Se lee siempre en su sentido.',cross:true},
    {x:1,y:2.5,l:'Base',d:'La raíz de la situación: el pasado lejano o lo inconsciente.'},
    {x:-.25,y:1.5,l:'Pasado',d:'Lo que está quedando atrás, el pasado reciente.'},
    {x:1,y:.5,l:'Meta',d:'Lo consciente: lo que se desea o el mejor resultado posible.'},
    {x:2.25,y:1.5,l:'Futuro próximo',d:'Lo que está por llegar en breve.'},
    {x:3.7,y:3,l:'Tú',d:'Tu actitud y cómo te ves en la situación.'},
    {x:3.7,y:2,l:'Entorno',d:'Las influencias externas: otras personas, el ambiente.'},
    {x:3.7,y:1,l:'Esperanzas y miedos',d:'Lo que esperas o temes (a menudo, las dos cosas).'},
    {x:3.7,y:0,l:'Resultado',d:'El desenlace probable si sigues el camino actual.'}]},
  libre:{name:'Mesa libre', desc:'Sin posiciones: saca cartas y colócalas donde quieras.', pos:[]}
};
const SPREAD_ORDER = ['una','tres','sao','sino','relacion','herradura','cruz','libre'];
const LETTERS = 'ABCD';
function ynDefault(){ return {n:1, k:3, names:['','','','']}; }
function cleanYN(y){
  const o=ynDefault();
  if(y&&typeof y==='object'){
    const n=Math.round(+y.n); if(n>=1&&n<=4) o.n=n;
    o.k = (+y.k===1) ? 1 : 3;
    if(Array.isArray(y.names)) o.names=[0,1,2,3].map(i=>String(y.names[i]==null?'':y.names[i]).slice(0,60));
  }
  return o;
}
function optName(yn,i){ const s=String(yn.names[i]||'').trim(); return s || (yn.n===1?'Tu pregunta':'Opción '+LETTERS[i]); }
function spreadCount(key,yn){ return key==='sino' ? yn.n*yn.k : SPREADS[key].pos.length; }
function spreadLabelFor(key,yn){ return key==='sino' ? 'Sí o no'+(yn.n>1?', '+yn.n+' opciones':'') : (SPREADS[key].short||SPREADS[key].name); }
function slotInfo(key,yn,i){ // nombre y descripción de la posición i
  if(key==='sino'){
    const o=Math.floor(i/yn.k), j=i%yn.k, nm=optName(yn,o);
    return {l:(yn.n>1?nm:'Respuesta')+(yn.k>1?', carta '+(j+1):''), d:(yn.n>1?'Cuenta para «'+nm+'». ':'Cuenta para tu respuesta. ')+'Al derecho empuja hacia el sí; invertida, hacia el no.', opt:o};
  }
  const p=SPREADS[key].pos[i]; return p?{l:p.l,d:p.d}:{l:'',d:''};
}
function bbox(P){
  const xs=P.map(p=>p.x), ys=P.map(p=>p.y), minX=Math.min(...xs), minY=Math.min(...ys);
  return {minX, minY, nx:Math.max(...xs)-minX+1, ny:Math.max(...ys)-minY+1};
}
function ynCells(yn,fit){
  let best=null;
  for(let cols=1; cols<=yn.n; cols++){
    const P=[];
    for(let o=0;o<yn.n;o++){
      const r=Math.floor(o/cols), inRow=Math.min(cols, yn.n-r*cols), c=o%cols, off=(cols-inRow)*(yn.k+.4)/2;
      for(let j=0;j<yn.k;j++) P.push({x:off+c*(yn.k+.4)+j, y:r, opt:o, j});
    }
    const b=bbox(P), f=fit(b.nx,b.ny);
    if(!best || f>best.f+.5) best={f,P};
  }
  return best.P;
}
function cellsFor(key,yn,fit){
  if(key==='sino') return ynCells(yn,fit).map((p,i)=>Object.assign(p, slotInfo(key,yn,i)));
  const sp=SPREADS[key]; if(!sp.pos.length) return [];
  let P=sp.pos;
  if(sp.pp){ const a=bbox(sp.pos), b=bbox(sp.pp); if(fit(b.nx,b.ny)>fit(a.nx,a.ny)) P=sp.pp.map((p,i)=>Object.assign({},sp.pos[i],{x:p.x,y:p.y})); }
  return P.map(p=>Object.assign({},p));
}
function diagramSVG(key,yn){
  let P;
  if(key==='libre') P=[{x:0,y:.1,a:-14},{x:1.05,y:-.1,a:8},{x:.55,y:.75,a:-3}];
  else if(key==='sino') P=ynCells(yn,(nx,ny)=>Math.min(3.2/nx, 2.2/ny));
  else P=SPREADS[key].pos;
  const sx=1.2, sy=key==='sino'?1.85:1.75, w=1, h=1.6;
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9, r='';
  P.forEach(p=>{
    const cx=p.x*sx, cy=p.y*sy, hw=p.cross?h/2:w/2, hh=p.cross?w/2:h/2;
    x0=Math.min(x0,cx-hw); x1=Math.max(x1,cx+hw); y0=Math.min(y0,cy-hh); y1=Math.max(y1,cy+hh);
    const rot=p.cross?90:(p.a||0);
    r+='<rect x="'+(cx-w/2).toFixed(2)+'" y="'+(cy-h/2).toFixed(2)+'" width="'+w+'" height="'+h+'" rx=".14" fill="currentColor" opacity="'+(p.cross?.55:.92)+'"'+(rot?' transform="rotate('+rot+' '+cx.toFixed(2)+' '+cy.toFixed(2)+')"':'')+'/>';
  });
  const pad=.15;
  return '<svg viewBox="'+(x0-pad).toFixed(2)+' '+(y0-pad).toFixed(2)+' '+(x1-x0+2*pad).toFixed(2)+' '+(y1-y0+2*pad).toFixed(2)+'" aria-hidden="true">'+r+'</svg>';
}

/* =====================================================================
   3b. DATOS DEL USUARIO: progreso, historial y carta del día
   Siempre se guardan en este navegador. En la página publicada en
   claude.ai, además, se sincronizan con tu cuenta (capacidad db).
   ===================================================================== */
const ID_RE=/^[A-Za-z0-9_-]{1,64}$/;
function cleanProgress(o){ const P={}; if(o&&typeof o==='object') for(const k of Object.keys(o)){ const v=Math.round(+o[k]); if(BY_ID.hasOwnProperty(k)&&v>=0&&v<=3) P[k]=v; } return P; }
function cleanDaily(d){ return d&&typeof d==='object'&&BY_ID.hasOwnProperty(d.id)&&typeof d.date==='string' ? {date:d.date,id:d.id,rev:!!d.rev} : null; }
function cleanEntry(e){
  if(!e||typeof e!=='object') return null;
  const id=String(e.id==null?'':e.id); if(!ID_RE.test(id)) return null;
  const sp=SPREADS.hasOwnProperty(e.spread)?e.spread:'libre';
  const yn=sp==='sino'?cleanYN(e.yn):null, n=spreadCount(sp,yn);
  const f=x=>{ x=+x; return isFinite(x)?Math.min(.98,Math.max(.02,x)):.5; };
  const seen=new Set();
  const cards=(Array.isArray(e.cards)?e.cards:[]).filter(c=>c&&BY_ID.hasOwnProperty(c.id)&&!seen.has(c.id)&&seen.add(c.id)).slice(0,78)
    .map(c=>({id:c.id, rev:!!c.rev, slot:Number.isInteger(c.slot)&&c.slot>=0&&c.slot<n?c.slot:null, fx:f(c.fx), fy:f(c.fy)}));
  if(!cards.length) return null;
  const t=new Date(e.date);
  const out={id, date:isNaN(t)?new Date().toISOString():t.toISOString(), spread:sp, q:String(e.q||'').slice(0,500), notes:String(e.notes||'').slice(0,20000), cards};
  if(yn) out.yn=yn;
  if(e._p) out._p=1; // aún no subida a la cuenta
  return out;
}
const byDate=(a,b)=>a.date<b.date?1:a.date>b.date?-1:0;
function cleanHistory(a){ return (Array.isArray(a)?a:[]).map(cleanEntry).filter(Boolean).sort(byDate); }

const Data={ progress:cleanProgress(store.get('progress',{})), history:cleanHistory(store.get('history',[])), daily:cleanDaily(store.get('daily',null)), cloud:null };
function progress(){ return Data.progress; }
function saveProgress(){
  store.set('progress',Data.progress); store.set('progressDirty',1);
  cloudQueue('progress', async()=>{ await Data.cloud.progress.set({levels:Object.assign({},Data.progress)}); if(!Q.progress.next) store.set('progressDirty',0); });
}
function setDaily(d){ Data.daily=d; store.set('daily',d); cloudQueue('daily', ()=>Data.cloud.daily.set(Object.assign({},d))); }
async function putEntry(e){
  const body=Object.assign({},e); delete body._p;
  await Data.cloud.hist.doc(e.id).set(body);
  const x=Data.history.find(h=>h.id===e.id); if(x){ delete x._p; store.set('history',Data.history); }
}
function addHistory(e){ e._p=1; Data.history.unshift(e); store.set('history',Data.history); cloudQueue('h:'+e.id, ()=>putEntry(e)); }
function deleteHistory(id){
  Data.history=Data.history.filter(h=>h.id!==id); store.set('history',Data.history);
  cloudQueue('h:'+id, ()=>Data.cloud.hist.doc(id).delete());
}

/* ---------- Escritura en la cuenta: una a la vez por documento ---------- */
const Q={};
function cloudQueue(key, run){
  if(!Data.cloud) return;
  const s=Q[key]||(Q[key]={busy:false,next:null});
  s.next=run;
  if(!s.busy) cloudFlush(s);
}
async function cloudFlush(s){
  s.busy=true;
  while(s.next && Data.cloud){
    const run=s.next; s.next=null;
    let err=null;
    try{ await run(); }catch(e){ err=e; }
    if(err && err.code==='unavailable'){ await new Promise(r=>setTimeout(r,400+rand()*800)); try{ await run(); err=null; }catch(e){ err=e; } }
    if(err) cloudError(err);
  }
  s.busy=false;
}
function cloudError(e){
  const c=e&&e.code;
  if(c==='quota_exceeded'){ toast('Tu espacio de datos está lleno: borra tiradas antiguas'); return; }
  if(c==='resource_exhausted'){ toast('Demasiados cambios seguidos; vuelve a intentarlo en un momento'); return; }
  Data.cloud=null; setSync(c==='unavailable'?'offline':'local');
}
const SYNC={
  local:['Guardado en este navegador','Tu progreso y tu historial se guardan solo en este navegador.'],
  connecting:['Conectando…','Conectando con tu cuenta de Claude…'],
  cloud:['Sincronizado','Tu progreso y tu historial se guardan en tu cuenta: los verás en cualquier dispositivo.'],
  slow:['Sin conexión todavía','Aún no se puede conectar con tu cuenta; los datos pueden no estar al día.'],
  offline:['Sin conexión','No se pudo guardar en tu cuenta; los cambios quedan en este navegador y se subirán la próxima vez.']
};
function setSync(s){
  const el=$('#syncStatus'); if(el){ $('.st',el).textContent=SYNC[s][0]; el.title=SYNC[s][1]; el.dataset.s=s; }
  const n=$('#histNote'); if(n) n.textContent=SYNC[s][1];
}
async function initCloud(){
  const C=window.claude;
  if(!C||typeof C.use!=='function'){ setSync('local'); return; }
  setSync('connecting');
  let refs=null;
  try{
    const db=await C.use('db'), user=await C.use('user');
    const uid=user?await user.id():null;
    if(db&&uid){ const me=db.collection('data/users/'+uid); refs={progress:me.doc('progress'), daily:me.doc('daily'), hist:me.doc('history').collection('entries')}; }
  }catch(e){ refs=null; }
  if(!refs){ setSync('local'); return; }
  const histQ=refs.hist.orderBy('date','desc').limit(1000);
  const slow=setTimeout(()=>setSync('slow'),10000);
  let pS,dS,hS;
  try{ [pS,dS,hS]=await Promise.all([refs.progress.get(), refs.daily.get(), histQ.get()]); }
  catch(e){ clearTimeout(slow); setSync(e&&e.code==='unavailable'?'offline':'local'); return; }
  clearTimeout(slow);
  Data.cloud=refs;
  // Progreso: manda la cuenta, salvo cambios hechos aquí que no llegaron a subirse
  const P0=pS.exists?cleanProgress((pS.data()||{}).levels):null;
  if(P0 && !store.get('progressDirty',0)){ Data.progress=P0; store.set('progress',P0); }
  else if(P0 || Object.keys(Data.progress).length) saveProgress();
  // Carta del día: la de la cuenta si es de hoy (así coincide en todos tus dispositivos)
  const D0=dS.exists?cleanDaily(dS.data()):null;
  if(D0 && D0.date===todayKey()){ Data.daily=D0; store.set('daily',D0); }
  else if(Data.daily && Data.daily.date===todayKey()) setDaily(Data.daily);
  // Historial: el de la cuenta más lo guardado aquí que aún no se subió
  applyCloudHistory(hS.docs);
  const pend=Data.history.filter(h=>h._p);
  if(pend.length) cloudQueue('hist-sync', async()=>{ for(const e of pend) if(Data.history.includes(e)) await putEntry(e); });
  setSync('cloud');
  renderDaily(); refreshLearnViews(); renderHistory();
  // Cambios hechos desde otros dispositivos, en vivo (una sola suscripción por consulta)
  refs.progress.onSnapshot(s=>{
    if(s.metadata.fromCache||s.metadata.hasPendingWrites||!s.exists||(Q.progress&&Q.progress.busy)) return;
    Data.progress=cleanProgress((s.data()||{}).levels); store.set('progress',Data.progress); refreshLearnViews();
  }, onSubError);
  histQ.onSnapshot(qs=>{
    if(qs.metadata.fromCache||qs.metadata.hasPendingWrites) return;
    applyCloudHistory(qs.docs); renderHistory();
  }, onSubError);
}
function applyCloudHistory(docs){
  const list=docs.map(d=>cleanEntry(Object.assign({},d.data(),{id:d.id}))).filter(Boolean);
  const ids=new Set(list.map(h=>h.id));
  Data.history=list.concat(Data.history.filter(h=>h._p&&!ids.has(h.id))).sort(byDate);
  store.set('history',Data.history);
}
function onSubError(e){ const c=e&&e.code; if(c==='revoked'||c==='invalid_argument'){ Data.cloud=null; setSync('local'); } else setSync('slow'); }

/* =====================================================================
   4. LA MESA: estado
   ===================================================================== */
const stage=$('#stage'), panel=$('#panel'), panelInner=$('#panelInner'), hint=$('#hint');
let S=null, selected=null, busy=false, panelCtx=null, introDone=false;
const cardEls=new Map(), fanEls=new Map();
let W=0, H=0, CW=90, CH=153, FW=70, FH=119, BAND=110, SLOTS=[];

function freshState(){ return {deck:shuffleArr(CARDS.map(c=>({id:c.id, rev:rand()<.5}))), cards:[], spread:'tres', yn:ynDefault(), q:'', uid:1, z:100}; }
function loadTable(){
  const T=store.get('table',null);
  if(!T||typeof T!=='object'||!Array.isArray(T.deck)||!Array.isArray(T.cards)) return null;
  const ids=new Set(), num=x=>{ x=+x; return isFinite(x)?clamp(x,.02,.98):.5; };
  const deck=T.deck.filter(d=>d&&BY_ID.hasOwnProperty(d.id)&&!ids.has(d.id)&&ids.add(d.id)).map(d=>({id:d.id, rev:!!d.rev}));
  const cards=T.cards.filter(c=>c&&BY_ID.hasOwnProperty(c.id)&&!ids.has(c.id)&&ids.add(c.id))
    .map((c,i)=>({uid:i+1, id:c.id, rev:!!c.rev, up:!!c.up, z:101+i, slot:Number.isInteger(c.slot)&&c.slot>=0?c.slot:null, fx:num(c.fx), fy:num(c.fy)}));
  if(ids.size!==78) return null;
  const spread=SPREADS.hasOwnProperty(T.spread)?T.spread:'tres', yn=cleanYN(T.yn), n=spreadCount(spread,yn), used=new Set();
  cards.forEach(c=>{ if(c.slot!=null&&(c.slot>=n||used.has(c.slot))) c.slot=null; if(c.slot!=null) used.add(c.slot); });
  return {deck, cards, spread, yn, q:String(T.q||'').slice(0,300), uid:cards.length+1, z:101+cards.length};
}
let saveT=0;
function save(){ clearTimeout(saveT); saveT=setTimeout(()=>store.set('table',S),120); }
const byUid=uid=>S.cards.find(c=>c.uid===uid);
const bySlot=(a,b)=>(a.slot==null?99:a.slot)-(b.slot==null?99:b.slot) || a.uid-b.uid;

/* ---------- Medidas y posiciones ---------- */
function layout(){
  const w=stage.clientWidth, h=stage.clientHeight;
  if(!w||!h) return;
  W=w; H=h;
  const many = S.spread==='cruz' || (S.spread==='sino' && S.yn.n*S.yn.k>6);
  FW=Math.round(clamp(Math.min(W*.13, H*.11, many?66:84), 44, 84)); FH=Math.round(FW*1.7);
  BAND=Math.round(FH*.8)+6;
  const area={x:16, y:14, w:W-32, h:H-14-BAND-34};
  const sino=S.spread==='sino', head=sino?(S.yn.n>1?66:44):0, lab=sino?26:30;
  const fit=(nx,ny)=>Math.min(area.w/(nx*1.22), (area.h/ny-lab-head)/1.7, 150);
  const P=cellsFor(S.spread,S.yn,fit);
  if(!P.length) CW=Math.round(clamp(Math.min(W*.085,(H-BAND)*.16),52,118));
  else {
    const b=bbox(P);
    CW=Math.max(38, Math.floor(fit(b.nx,b.ny)));
    const ch=Math.round(CW*1.7), cw=CW*1.22, rowH=ch+lab+head;
    const ox=area.x+(area.w-b.nx*cw)/2, oy=area.y+Math.max(0,(area.h-b.ny*rowH)/2);
    P.forEach(p=>{ p.px=ox+(p.x-b.minX+.5)*cw; p.py=oy+(p.y-b.minY)*rowH+head+ch/2; });
  }
  CH=Math.round(CW*1.7); SLOTS=P;
  stage.style.setProperty('--cw',CW+'px'); stage.style.setProperty('--ch',CH+'px');
  stage.style.setProperty('--fw',FW+'px'); stage.style.setProperty('--fh',FH+'px'); stage.style.setProperty('--band',BAND+'px');
  renderSlots();
  S.cards.forEach(updateCard);
  if(!introDone){ introDone=true; renderFan({fromPile:true, stagger:8}); setTimeout(clearStagger, 8*78+700); }
  else renderFan();
  positionTools(); renderHint();
}
let layoutQ=0;
new ResizeObserver(()=>{ cancelAnimationFrame(layoutQ); layoutQ=requestAnimationFrame(layout); }).observe(stage);

function nextSlot(){ for(let i=0;i<SLOTS.length;i++) if(!S.cards.some(c=>c.slot===i)) return i; return null; }
function slotXY(i){ const p=SLOTS[i]; return p?{x:p.px,y:p.py}:null; }
function cardXY(tc){ const p=tc.slot!=null?slotXY(tc.slot):null; return p||{x:tc.fx*W, y:tc.fy*H}; }
function cardRot(tc){ const p=tc.slot!=null?SLOTS[tc.slot]:null; return (p&&p.cross?90:0)+(tc.rev?180:0); }
function syncFrac(tc){ const p=cardXY(tc); if(W&&H){ tc.fx=clamp(p.x/W,.02,.98); tc.fy=clamp(p.y/H,.02,.98); } }
function freeSpot(){
  const k=S.cards.filter(c=>c.slot==null).length, gx=CW*1.2, cols=Math.max(1,Math.floor((W-32)/gx));
  const rows=Math.max(1,Math.floor((H-BAND-40)/(CH*1.1)));
  const i=k%(cols*rows), x0=(W-cols*gx)/2;
  return {x:x0+gx*(i%cols+.5)+(Math.floor(k/(cols*rows))*14), y:14+CH/2+Math.floor(i/cols)*CH*1.1+(Math.floor(k/(cols*rows))*14)};
}

/* ---------- Abanico ---------- */
function fanPos(i,n){
  const span=Math.min(W-32-FW, 1040, Math.max(0,n-1)*FW*.4), R=Math.max(span*2,1);
  const th=n>1?Math.asin(Math.min(1,span/2/R)):0, t=n>1?-th+2*th*i/(n-1):0;
  return {x:W/2+R*Math.sin(t), y:H-FH*.3+R*(1-Math.cos(t)), a:t*180/Math.PI};
}
const fanT=p=>'translate('+p.x.toFixed(1)+'px,'+p.y.toFixed(1)+'px) rotate('+p.a.toFixed(2)+'deg)';
function renderFan(o={}){
  const n=S.deck.length, ids=new Set(S.deck.map(d=>d.id));
  fanEls.forEach((el,id)=>{ if(!ids.has(id)){ el.remove(); fanEls.delete(id); } });
  S.deck.forEach((d,i)=>{
    let el=fanEls.get(d.id);
    if(!el){
      el=document.createElement('div'); el.className='fc'; el.dataset.id=d.id;
      stage.appendChild(el); fanEls.set(d.id,el);
      if(o.fromPile){ el.style.transition='none'; el.style.setProperty('--t',fanT({x:W/2,y:H+FH,a:0})); }
    }
    el.style.zIndex=10+i;
    if(o.stagger!=null) el.style.transitionDelay=(i*o.stagger)+'ms';
    el.style.setProperty('--t',fanT(fanPos(i,n)));
  });
  if(o.fromPile){ void stage.offsetWidth; fanEls.forEach(el=>el.style.transition=''); }
  stage.classList.toggle('deck-empty',!n);
  renderBand();
}
function renderBand(){
  const b=$('#mBand'); if(!b||!S) return;
  const k=S.spread, yn=S.yn, P=k==='sino'?null:SPREADS[k].pos, n=S.deck.length;
  const parts=[spreadLabelFor(k,yn)];
  if(k==='libre') parts.push('Sin posiciones');
  else if(k==='sino') parts.push(plural(yn.k,'carta','cartas')+(yn.n>1?' por opción':''));
  else if(P.length>3) parts.push(plural(P.length,'carta','cartas'));
  else if(P.length>1) parts.push(P.map(p=>p.l).join(', '));
  let h=parts.map(t=>'<span>'+esc(t)+'</span>').join('');
  h+='<span class="bx">Cada carta puede salir invertida</span><span class="bq">'+(n?'Quedan '+n+' en el mazo':'El mazo está vacío')+'</span>';
  if(b._h!==h){ b.innerHTML=h; b._h=h; }
}
function clearStagger(){ fanEls.forEach(el=>el.style.transitionDelay=''); }
function removeFanEl(id){ const el=fanEls.get(id); if(el){ el.remove(); fanEls.delete(id); } }

/* ---------- Posiciones de la tirada ---------- */
function renderSlots(){
  $$('.slot,.opt',stage).forEach(e=>e.remove());
  const sino=S.spread==='sino';
  SLOTS.forEach((p,i)=>{
    const d=document.createElement('div');
    d.className='slot'+(p.cross?' cross':'');
    d.style.left=p.px+'px'; d.style.top=p.py+'px';
    const mark = sino ? (S.yn.k>1 ? String(p.j+1) : (S.yn.n>1 ? LETTERS[p.opt] : '?')) : String(i+1);
    d.innerHTML='<span class="n">'+mark+'</span><span class="lab"></span>';
    stage.insertBefore(d, hint);
    p.el=d;
  });
  if(sino){
    for(let o=0;o<S.yn.n;o++){
      const ps=SLOTS.filter(p=>p.opt===o); if(!ps.length) continue;
      const b=document.createElement('button');
      b.className='opt'; b.dataset.o=o; b.type='button';
      b.style.left=(ps.reduce((a,p)=>a+p.px,0)/ps.length)+'px';
      b.style.top=(Math.min(...ps.map(p=>p.py))-CH/2-2)+'px';
      b.style.setProperty('--ow',(S.yn.k*CW*1.22+20)+'px');
      b.setAttribute('aria-label','Cambiar el nombre de las opciones');
      stage.insertBefore(b, hint);
    }
  }
  updateSlots();
}
function ynResults(){
  const yn=S.yn, res=[];
  for(let o=0;o<yn.n;o++){
    const cs=[]; for(let j=0;j<yn.k;j++){ const c=S.cards.find(x=>x.slot===o*yn.k+j); if(c) cs.push(c); }
    const ready=cs.length===yn.k && cs.every(c=>c.up);
    res.push({o, name:optName(yn,o), ready, cards:cs, v:ready?verdict(cs.map(c=>({c:BY_ID[c.id],rev:c.rev}))):null});
  }
  if(yn.n>1 && res.every(r=>r.ready)){
    const mx=Math.max(...res.map(r=>r.v.s)), tops=res.filter(r=>r.v.s===mx);
    if(tops.length===1) tops[0].best=true; else res.tie=tops.map(r=>r.name);
  }
  return res;
}
function updateSlots(){
  const nxt=nextSlot(), sino=S.spread==='sino';
  SLOTS.forEach((p,i)=>{
    if(!p.el) return;
    p.el.classList.toggle('next', i===nxt && !busy && S.deck.length>0);
    const lab=$('.lab',p.el), tc=S.cards.find(c=>c.slot===i);
    if(sino){
      if(tc&&tc.up){ const y=ynInfo(BY_ID[tc.id],tc.rev); lab.textContent=y.short; lab.className='lab '+y.t; }
      else { lab.textContent=''; lab.className='lab'; }
    } else lab.textContent=p.l;
  });
  if(sino){
    const res=ynResults();
    $$('.opt',stage).forEach(b=>{
      const r=res[+b.dataset.o]; if(!r) return;
      let top=(S.yn.n>1?'<span class="nm">'+esc(r.name)+'</span>':'')+(r.best?'<span class="best">Más favorable</span>':'');
      let h=top?'<span class="ol">'+top+'</span>':'';
      if(r.ready) h+='<span class="vd '+r.v.t+'">'+esc(r.v.label)+'</span>';
      if(b._h!==h){ b.innerHTML=h; b._h=h; }
    });
  }
}

/* ---------- Cartas de la mesa ---------- */
function cardEl(tc){
  let el=cardEls.get(tc.uid);
  if(!el){
    const c=BY_ID[tc.id];
    el=document.createElement('div'); el.className='card'; el.dataset.uid=tc.uid; el.tabIndex=0; el.setAttribute('role','button');
    el.innerHTML='<div class="inner"><div class="face back"></div><div class="face front"><img src="'+c.img+'" alt="" draggable="false"></div></div>';
    stage.appendChild(el); cardEls.set(tc.uid,el);
  }
  return el;
}
function updateCard(tc){
  const el=cardEl(tc), p=cardXY(tc), c=BY_ID[tc.id], sl=tc.slot!=null?SLOTS[tc.slot]:null;
  el.style.left=p.x+'px'; el.style.top=p.y+'px'; el.style.zIndex=tc.z;
  const rot=cardRot(tc)%360;
  el.style.setProperty('--rot',rot+'deg'); el.dataset.rot=rot;
  el.classList.toggle('up',!!tc.up);
  el.classList.toggle('sel',selected===tc.uid);
  el.setAttribute('aria-label',(tc.up?c.name+(tc.rev?', invertida':', al derecho'):'Carta boca abajo')+(sl&&sl.l?'. '+sl.l:''));
  let pos=$('.pos',el);
  if(sl && S.spread!=='sino' && SLOTS.length>1){ if(!pos){ pos=document.createElement('div'); pos.className='pos'; el.appendChild(pos); } pos.textContent=tc.slot+1; }
  else if(pos) pos.remove();
}
function removeCardEl(uid){ const el=cardEls.get(uid); if(el){ el.remove(); cardEls.delete(uid); } }

/* ---------- Acciones ---------- */
function deal(idx, o={}){
  if(busy) return null;
  if(!S.deck.length){ toast('No quedan cartas en el mazo'); return null; }
  if(idx==null) idx=S.deck.length-1;
  const from=fanPos(idx,S.deck.length), entry=S.deck.splice(idx,1)[0];
  removeFanEl(entry.id);
  const tc={uid:S.uid++, id:entry.id, rev:entry.rev, up:!!o.up, z:++S.z, slot:null, fx:.5, fy:.5};
  if(o.at){ tc.fx=clamp(o.at.x/W,.02,.98); tc.fy=clamp(o.at.y/H,.02,.98); }
  else { const s=nextSlot(); if(s!=null){ tc.slot=s; syncFrac(tc); } else { const f=freeSpot(); tc.fx=clamp(f.x/W,.02,.98); tc.fy=clamp(f.y/H,.02,.98); } }
  S.cards.push(tc);
  const el=cardEl(tc);
  el.style.transition='none'; el.style.left=from.x+'px'; el.style.top=from.y+'px'; el.style.zIndex=tc.z;
  el.style.setProperty('--rot',from.a+'deg'); el.style.scale=(FW/CW).toFixed(3);
  void el.offsetWidth;
  el.style.transition=''; el.style.scale='';
  if(!o.at) updateCard(tc);
  renderFan(); updateSlots(); renderHint(); save();
  return tc;
}
function flip(tc, up){
  if(up===undefined) up=!tc.up;
  if(tc.up===up) return;
  tc.up=up;
  const el=cardEl(tc); el.classList.add('lift');
  clearTimeout(el._lt); el._lt=setTimeout(()=>el.classList.remove('lift'), RM.matches?0:340);
  updateCard(tc); updateSlots(); renderHint(); save();
  if(panelCtx&&panelCtx.type==='summary') showSummary();
  if(up && S.cards.length && S.cards.every(c=>c.up) && (!SLOTS.length || nextSlot()==null)){
    const b=$('#bRead'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse');
  }
}
async function revealAll(){
  const hidden=S.cards.filter(c=>!c.up).sort(bySlot);
  if(!hidden.length){ toast('Todas las cartas ya están boca arriba'); return; }
  for(const c of hidden){ if(!S.cards.includes(c)) continue; flip(c,true); await wait(230); }
}
function returnToDeck(tc){
  const el=cardEl(tc), n=S.deck.length+1, at=Math.floor(rand()*n), p=fanPos(at,n);
  S.cards=S.cards.filter(c=>c!==tc);
  if(selected===tc.uid) select(null);
  if(panelCtx&&panelCtx.uid===tc.uid) closePanel();
  el.classList.remove('up','sel'); el.style.left=p.x+'px'; el.style.top=p.y+'px';
  el.style.setProperty('--rot',p.a+'deg'); el.style.scale=(FW/CW).toFixed(3); el.style.zIndex=95;
  setTimeout(()=>{ removeCardEl(tc.uid); S.deck.splice(at,0,{id:tc.id, rev:tc.rev}); renderFan(); updateSlots(); renderHint(); }, RM.matches?0:520);
  save();
}
async function shuffleDeck(){
  if(busy) return;
  busy=true; stage.classList.add('busy'); updateSlots();
  const n=S.deck.length;
  if(!RM.matches && n>1){
    const cx=W/2, cy=H-FH*.55;
    S.deck.forEach(d=>{ const el=fanEls.get(d.id); el.style.transitionDelay=''; el.style.setProperty('--t',fanT({x:cx+(rand()-.5)*8, y:cy+(rand()-.5)*5, a:(rand()-.5)*7})); });
    await wait(480);
    S.deck.forEach((d,i)=>fanEls.get(d.id).classList.add(i%2?'riffle-r':'riffle-l'));
    await wait(720);
    S.deck.forEach(d=>fanEls.get(d.id).classList.remove('riffle-l','riffle-r'));
  }
  S.deck.forEach(d=>d.rev=rand()<.5); shuffleArr(S.deck);
  renderFan({stagger:RM.matches?0:6});
  await wait(520+n*6);
  clearStagger();
  busy=false; stage.classList.remove('busy'); updateSlots(); save();
  toast('Mazo barajado');
}
function cutDeck(){
  if(busy) return;
  if(S.deck.length<4){ toast('Quedan muy pocas cartas para cortar'); return; }
  const n=S.deck.length, k=Math.floor(n*.3+rand()*n*.4), moved=S.deck.slice(0,k);
  S.deck=S.deck.slice(k).concat(moved);
  moved.forEach(d=>{ const el=fanEls.get(d.id); if(!el) return; el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); });
  renderFan(); save(); toast('Mazo cortado');
  setTimeout(()=>moved.forEach(d=>{ const el=fanEls.get(d.id); if(el) el.classList.remove('hop'); }), 650);
}
async function collect(){
  if(busy) return;
  if(!S.cards.length){ shuffleDeck(); return; }
  busy=true; select(null); closePanel();
  const n=S.deck.length+S.cards.length, p=fanPos(Math.floor(n/2),n);
  S.cards.forEach((tc,i)=>{ const el=cardEl(tc); el.classList.remove('up','sel'); el.style.transitionDelay=(i*30)+'ms'; el.style.left=p.x+'px'; el.style.top=(p.y-FH*.2)+'px'; el.style.setProperty('--rot','0deg'); el.style.scale=(FW/CW).toFixed(3); });
  await wait(560+S.cards.length*30);
  S.deck=S.deck.concat(S.cards.map(c=>({id:c.id, rev:c.rev}))); S.cards=[];
  cardEls.forEach(el=>el.remove()); cardEls.clear();
  renderFan(); busy=false; updateSlots(); renderHint();
  await shuffleDeck();
}
function trySnap(tc){
  if(!SLOTS.length){ tc.slot=null; return; }
  const p=cardXY(tc); let best=null, bd=1e9;
  SLOTS.forEach((s,i)=>{ if(S.cards.some(c=>c!==tc&&c.slot===i)) return; const d=Math.hypot(s.px-p.x, s.py-p.y); if(d<bd){ bd=d; best=i; } });
  if(best!=null && bd<CW*.8){ tc.slot=best; syncFrac(tc); } else tc.slot=null;
}

/* ---------- Seleccionar y herramientas ---------- */
const tools=document.createElement('div');
tools.id='cardTools';
tools.innerHTML=[['read','book','Leer el significado'],['rev','rotate','Girar: al derecho o invertida'],['turn','flip','Poner boca abajo'],['back','return','Devolver al mazo']]
  .map(b=>'<button type="button" data-a="'+b[0]+'" title="'+b[2]+'" aria-label="'+b[2]+'">'+icon(b[1])+'</button>').join('');
stage.appendChild(tools);
tools.addEventListener('pointerdown',e=>e.stopPropagation());
tools.addEventListener('click',e=>{
  const b=e.target.closest('button'), tc=byUid(selected); if(!b||!tc) return;
  const a=b.dataset.a;
  if(a==='read') showCardPanel(tc);
  if(a==='rev'){ tc.rev=!tc.rev; updateCard(tc); updateSlots(); save(); if(panelCtx&&panelCtx.uid===tc.uid) showCardPanel(tc); else if(panelCtx&&panelCtx.type==='summary') showSummary(); }
  if(a==='turn'){ flip(tc,false); if(panelCtx&&panelCtx.uid===tc.uid) closePanel(); select(null); }
  if(a==='back') returnToDeck(tc);
  positionTools();
});
function select(uid){
  const prev=selected; selected=uid;
  [prev,uid].forEach(u=>{ const tc=u!=null?byUid(u):null; if(tc) updateCard(tc); });
  positionTools();
}
function positionTools(){
  const tc=selected!=null?byUid(selected):null;
  if(!tc||!tc.up||drag){ tools.style.display='none'; return; }
  const p=cardXY(tc), side=cardRot(tc)%180!==0, half=(side?CW:CH)/2;
  let y=p.y-half-10; if(y<58) y=p.y+half+62;
  tools.style.display='flex';
  tools.style.left=clamp(p.x,100,W-100)+'px'; tools.style.top=y+'px';
}

/* ---------- Puntero: abanico, arrastrar, tocar ---------- */
let press=null, drag=null;
function capture(e){ try{ stage.setPointerCapture(e.pointerId); }catch(_){} }
stage.addEventListener('pointerdown',e=>{
  if(e.button!==0) return;
  const fc=e.target.closest('.fc'), card=e.target.closest('.card'), opt=e.target.closest('.opt');
  if(opt) return;
  if(busy){ e.preventDefault(); return; }
  if(fc){ press={id:fc.dataset.id, x:e.clientX, y:e.clientY}; capture(e); e.preventDefault(); return; }
  if(card){ const tc=byUid(+card.dataset.uid); if(tc){ startDrag(tc,e,false); capture(e); } return; }
  select(null);
  if(panel.classList.contains('open') && matchMedia('(max-width:1000px)').matches) closePanel();
});
function startDrag(tc,e,fromFan){
  const r=stage.getBoundingClientRect(), p=cardXY(tc);
  drag={tc, sx:e.clientX, sy:e.clientY, ox:p.x-(e.clientX-r.left), oy:p.y-(e.clientY-r.top), moved:fromFan, fromFan};
  tc.z=++S.z; const el=cardEl(tc); el.style.zIndex=tc.z;
  if(fromFan){ el.classList.add('dragging'); positionTools(); }
}
stage.addEventListener('pointermove',e=>{
  if(press){
    if(Math.hypot(e.clientX-press.x,e.clientY-press.y)>8){
      const idx=S.deck.findIndex(d=>d.id===press.id); press=null; if(idx<0) return;
      const r=stage.getBoundingClientRect();
      const tc=deal(idx,{at:{x:e.clientX-r.left, y:e.clientY-r.top}});
      if(tc){ const el=cardEl(tc); el.style.transition='none'; updateCard(tc); void el.offsetWidth; el.style.transition=''; startDrag(tc,e,true); }
    }
    return;
  }
  if(!drag) return;
  if(!drag.moved && Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<6) return;
  const el=cardEl(drag.tc);
  if(!drag.moved){ drag.moved=true; el.classList.add('dragging'); el.classList.remove('tilt'); positionTools(); }
  const r=stage.getBoundingClientRect();
  const x=clamp(e.clientX-r.left+drag.ox,8,W-8), y=clamp(e.clientY-r.top+drag.oy,8,H-8);
  drag.tc.slot=null; drag.tc.fx=x/W; drag.tc.fy=y/H;
  el.style.left=x+'px'; el.style.top=y+'px'; el.style.setProperty('--rot',cardRot(drag.tc)+'deg');
});
function endPointer(cancel){
  if(press){ const p=press; press=null; if(!cancel){ const idx=S.deck.findIndex(d=>d.id===p.id); if(idx>=0) deal(idx); } return; }
  if(!drag) return;
  const {tc,moved}=drag; drag=null;
  const el=cardEl(tc); el.classList.remove('dragging');
  if(moved){ trySnap(tc); updateCard(tc); updateSlots(); renderHint(); save(); if(tc.up) select(tc.uid); else positionTools(); }
  else if(!cancel) tapCard(tc);
}
stage.addEventListener('pointerup',()=>endPointer(false));
stage.addEventListener('pointercancel',()=>endPointer(true));
stage.addEventListener('contextmenu',e=>e.preventDefault());
function tapCard(tc){
  if(!tc.up){ flip(tc,true); return; }
  select(tc.uid); showCardPanel(tc);
}
stage.addEventListener('keydown',e=>{
  const card=e.target.closest&&e.target.closest('.card');
  if(card && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); const tc=byUid(+card.dataset.uid); if(tc) tapCard(tc); }
});
// Inclinación 3D al pasar el ratón por una carta boca arriba
stage.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||drag||press) return;
  const card=e.target.closest('.card');
  if(stage._tilt && stage._tilt!==card){ resetTilt(stage._tilt); stage._tilt=null; }
  if(!card||!card.classList.contains('up')||RM.matches) return;
  const tc=byUid(+card.dataset.uid); if(!tc) return;
  const rot=cardRot(tc)%360; if(rot%180!==0) return;
  const r=card.getBoundingClientRect();
  let dx=(e.clientX-r.left)/r.width-.5, dy=(e.clientY-r.top)/r.height-.5;
  if(rot===180){ dx=-dx; dy=-dy; }
  card.classList.add('tilt'); stage._tilt=card;
  card.style.setProperty('--tx',(dx*16).toFixed(2)+'deg'); card.style.setProperty('--ty',(-dy*14).toFixed(2)+'deg');
  card.style.setProperty('--gx',((dx+.5)*100).toFixed(1)+'%'); card.style.setProperty('--gy',((dy+.5)*100).toFixed(1)+'%');
});
stage.addEventListener('pointerleave',()=>{ if(stage._tilt){ resetTilt(stage._tilt); stage._tilt=null; } });
function resetTilt(el){ el.classList.remove('tilt'); el.style.removeProperty('--tx'); el.style.removeProperty('--ty'); }
stage.addEventListener('click',e=>{ const o=e.target.closest('.opt'); if(o) openSpreadPicker(); });

/* ---------- Pista ---------- */
function renderHint(){
  const total=SLOTS.length, placed=S.cards.filter(c=>c.slot!=null).length, down=S.cards.filter(c=>!c.up).length;
  let t;
  if(total && placed<total){
    const f=total-placed;
    t = !S.deck.length ? 'No quedan cartas en el mazo' : placed===0 ? (f===1?'Elige una carta del abanico':'Elige '+f+' cartas del abanico') : (f===1?'Falta una carta':'Faltan '+f+' cartas');
  }
  else if(down) t = down===1 ? 'Toca la carta para darle la vuelta' : 'Toca cada carta para darle la vuelta';
  else if(S.cards.length) t = total ? 'Toca una carta para leerla, o lee la tirada completa' : 'Toca una carta para leerla';
  else t = 'Toca el abanico para sacar una carta o arrástrala a la mesa';
  if(hint._t!==t){
    hint._t=t; hint.classList.add('fade');
    clearTimeout(hint._x); hint._x=setTimeout(()=>{ hint.textContent=t; hint.classList.remove('fade'); }, RM.matches?0:160);
  }
  stage.classList.toggle('rest', !!total && placed>=total);
  $('#bReveal').disabled=$('#mReveal').disabled=!down;
}

/* =====================================================================
   5. TIRADAS: elegir y configurar
   ===================================================================== */
function updateSpreadBtn(){
  $('#spreadName').textContent=spreadLabelFor(S.spread,S.yn);
  $('#spreadIco').innerHTML=diagramSVG(S.spread,S.yn);
  renderBand();
}
function setSpread(key, yn){
  S.spread=key; if(yn) S.yn=cleanYN(yn);
  const n=spreadCount(S.spread,S.yn);
  S.cards.forEach(c=>{ if(c.slot!=null && c.slot>=n){ c.slot=null; } });
  select(null); updateSpreadBtn(); layout(); save();
  if(panelCtx&&panelCtx.type==='summary') showSummary();
}
function countText(k,yn){ return k==='libre'?'Sin posiciones':k==='sino'?'De 1 a 4 opciones':plural(SPREADS[k].pos.length,'carta','cartas'); }
function openSpreadPicker(){
  let cfg=cleanYN(S.yn);
  const ph=['Por ejemplo: aceptar la oferta','Por ejemplo: quedarme donde estoy','Otra opción','Otra opción'];
  let h='<h2>Elige una tirada</h2><p class="intro">Si ya hay cartas en la mesa, se quedan en las posiciones que sigan existiendo.</p>';
  h+='<div class="sp-grid">'+SPREAD_ORDER.map(k=>'<button type="button" class="sp-card" data-k="'+k+'" aria-pressed="'+(k===S.spread)+'" title="'+esc(SPREADS[k].desc)+'"><span class="dg">'+diagramSVG(k,k==='sino'?cfg:null)+'</span><span><b>'+esc(SPREADS[k].name)+'</b><small>'+countText(k)+'</small></span></button>').join('')+'</div>';
  h+='<div class="yn-cfg" id="ynCfg"'+(S.spread==='sino'?'':' hidden')+'><h3>Sí o no</h3><p class="small">Cada opción recibe su propio veredicto. Con tres cartas por opción la respuesta tiene más matices.</p>';
  h+='<div class="cfg-row"><span>Opciones</span><div class="seg" id="ynN">'+[1,2,3,4].map(n=>'<button type="button" data-n="'+n+'" aria-pressed="'+(cfg.n===n)+'">'+n+'</button>').join('')+'</div></div>';
  h+='<div class="cfg-row"><span>Cartas por opción</span><div class="seg" id="ynK">'+[1,3].map(k=>'<button type="button" data-k="'+k+'" aria-pressed="'+(cfg.k===k)+'">'+k+'</button>').join('')+'</div></div>';
  h+='<div class="yn-names" id="ynNames"></div><div class="row"><button type="button" class="btn primary" id="ynApply">Usar esta tirada</button><span class="small" id="ynSum"></span></div></div>';
  openModal(h,'md');
  const names=()=>{
    const box=$('#ynNames');
    if(cfg.n===1){ box.innerHTML='<p class="small" style="grid-column:1/-1;margin:0">Escribe la pregunta en la barra de la mesa: la respuesta saldrá encima de las cartas.</p>'; }
    else box.innerHTML=Array.from({length:cfg.n},(_,i)=>'<div><label class="lbl" for="ynName'+i+'">Opción '+LETTERS[i]+'</label><input class="field" id="ynName'+i+'" maxlength="60" value="'+esc(cfg.names[i])+'" placeholder="'+ph[i]+'"></div>').join('');
    $$('#ynNames input').forEach((inp,i)=>inp.oninput=()=>{ cfg.names[i]=inp.value; });
    $('#ynSum').textContent=plural(cfg.n*cfg.k,'carta','cartas')+' en total';
    const sp=$('.sp-card[data-k="sino"] .dg'); if(sp) sp.innerHTML=diagramSVG('sino',cfg);
  };
  names();
  $$('.sp-card').forEach(b=>b.onclick=()=>{
    const k=b.dataset.k;
    if(k==='sino'){ $$('.sp-card').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); $('#ynCfg').hidden=false; $('#ynApply').focus({preventScroll:true}); $('#ynCfg').scrollIntoView({block:'nearest',behavior:RM.matches?'auto':'smooth'}); return; }
    closeModal(); setSpread(k); toast(SPREADS[k].name);
  });
  $$('#ynN button').forEach(b=>b.onclick=()=>{ cfg.n=+b.dataset.n; $$('#ynN button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); names(); });
  $$('#ynK button').forEach(b=>b.onclick=()=>{ cfg.k=+b.dataset.k; $$('#ynK button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); names(); });
  $('#ynApply').onclick=()=>{ closeModal(); setSpread('sino',cfg); toast(spreadLabelFor('sino',S.yn)); };
}

/* =====================================================================
   6. PANEL DE LECTURA
   ===================================================================== */
function openPanel(html, ctx){
  panelInner.innerHTML=html; panelInner.scrollTop=0; panelCtx=ctx||null;
  panel.classList.add('open'); panel.setAttribute('aria-hidden','false');
}
function closePanel(){ if(!panel.classList.contains('open')) return; panel.classList.remove('open'); panel.setAttribute('aria-hidden','true'); panelCtx=null; }
$('#pClose').onclick=()=>{ closePanel(); select(null); };
function factsHTML(c){
  let h='<dl class="facts">';
  h+='<dt>Arcano</dt><dd>'+(c.arcana==='mayor'?'Mayor, número '+esc(roman(c.n)):'Menor, palo de '+SUITS[c.suit].name)+'</dd>';
  h+='<dt>Elemento</dt><dd>'+elTag(c.element)+(c.courtEl?' <span class="muted">('+esc(c.courtEl)+')</span>':'')+'</dd>';
  h+='<dt>Astrología</dt><dd>'+esc(c.astro)+'</dd>';
  if(c.hebrew) h+='<dt>Letra hebrea</dt><dd>'+esc(c.hebrew)+'</dd>';
  h+='<dt>Número</dt><dd>'+esc(c.num)+'</dd>';
  h+='<dt>Sí o no</dt><dd>'+ynTag(c,false)+'</dd>';
  return h+'</dl>';
}
const ASPECTS=[['general','General'],['love','Amor'],['work','Trabajo'],['spirit','Espiritual']];
const DET_KEY={love:'amor',work:'trabajo',spirit:'espiritual'};
// Párrafos de un aspecto de la carta: el texto ampliado si lo hay; si no, el corto.
function aspectText(c,r,a){ const d=c.det; return a==='general' ? (d?(r?d.invertida:d.derecho):[r?c.rev:c.up]) : [d?d[DET_KEY[a]][r]:c[a][r]]; }
function paras(list){ return list.map(p=>'<p>'+esc(p)+'</p>').join(''); }
function askHTML(c){ return c.det?'<div class="ask"><b>Para pensar</b>'+esc(c.det.pregunta)+'</div>':''; }
function bigNum(c){ return c.arcana==='mayor' ? roman(c.n) : c.n===1 ? 'As' : c.n<=10 ? roman(c.n) : NUM_ES[c.n-1]; }
function showCardPanel(tc){
  const c=BY_ID[tc.id], r=tc.rev?1:0, sl=tc.slot!=null?SLOTS[tc.slot]:null;
  const num=bigNum(c), fs=Math.round(Math.min(230, 520/(num.length*.47)));
  let h='<div class="rd-top"><span class="rd-num" aria-hidden="true" style="--fs:'+fs+'px">'+esc(num)+'</span><img class="'+(r?'rev':'')+'" src="'+c.img+'" alt="'+esc(c.name)+'"></div>';
  h+='<p class="rd-pos">'+esc(sl?(S.spread==='sino'?sl.l:'Posición '+(tc.slot+1)+': '+sl.l):'Carta libre')+'</p>';
  h+='<h2>'+esc(c.name)+'</h2><p class="rd-sub">'+esc(c.en)+'</p><div class="rd-tags">'+orientTag(r)+(S.spread==='sino'&&sl?ynTag(c,!!r):'')+'</div>';
  if(sl&&sl.d) h+='<p class="posd">'+esc(sl.d)+'</p>';
  h+=kwHTML(r?c.kwr:c.kw);
  h+='<div class="seg" role="tablist" aria-label="Aspecto">'+ASPECTS.map((a,i)=>'<button type="button" role="tab" data-a="'+a[0]+'" aria-selected="'+(i===0)+'">'+a[1]+'</button>').join('')+'</div>';
  h+='<div class="rd-text" id="rdText">'+paras(aspectText(c,r,'general'))+'</div>';
  h+='<div class="advice"><b>Consejo</b>'+esc(c.advice)+'</div>'+askHTML(c);
  h+=factsHTML(c);
  h+='<button type="button" class="btn" id="pFicha">Ver la ficha completa</button>';
  openPanel(h,{type:'card',uid:tc.uid});
  $$('#panelInner .seg button').forEach(b=>b.onclick=()=>{ $$('#panelInner .seg button').forEach(x=>x.setAttribute('aria-selected',String(x===b))); $('#rdText').innerHTML=paras(aspectText(c,r,b.dataset.a)); });
  $('#pFicha').onclick=()=>openFicha(c.id,!!r);
}
function ynResultsHTML(res){
  let h='<div class="yn-res">';
  res.forEach(x=>{
    h+='<div class="yn-row"><div class="t"><span class="nm">'+esc(x.name)+(x.best?' <span class="tag best">Más favorable</span>':'')+'</span>'+(x.ready?'<span class="vd '+x.v.t+'">'+esc(x.v.label)+'</span>':'<span class="small">Faltan cartas por revelar</span>')+'</div>';
    if(x.ready){ const lv=Math.round((x.v.s+1)/2*10); h+='<div class="meter '+x.v.t+'" aria-hidden="true">'+Array.from({length:11},(_,j)=>'<i'+(j<=lv?' class="on"':'')+'></i>').join('')+'</div><div class="meter-l"><span>No</span><span>Sí</span></div>'; }
    h+='</div>';
  });
  if(res.tie) h+='<p class="small">Empate entre '+res.tie.map(esc).join(' y ')+': mira el significado de sus cartas para decidir.</p>';
  return h+'</div>';
}
function showSummary(){
  const up=S.cards.filter(c=>c.up).sort(bySlot);
  let h='<p class="rd-pos">'+esc(spreadLabelFor(S.spread,S.yn))+'</p><h2 style="margin:0 52px 8px 0">'+esc(S.q||'Tu tirada')+'</h2>';
  if(!up.length){
    h+='<p class="empty">Todavía no hay cartas boca arriba. Saca cartas del abanico y tócalas para darles la vuelta, o pulsa Revelar.</p>';
    openPanel(h,{type:'summary'}); return;
  }
  const down=S.cards.length-up.length;
  h+='<p class="rd-sub">'+plural(up.length,'carta boca arriba','cartas boca arriba')+(down?', '+down+' boca abajo':'')+'</p>';
  if(S.spread==='sino') h+=ynResultsHTML(ynResults());
  const cnt={mayor:0,fire:0,water:0,air:0,earth:0}; let revs=0;
  up.forEach(t=>{ const c=BY_ID[t.id]; if(c.arcana==='mayor') cnt.mayor++; else cnt[elKey(c.element)]++; if(t.rev) revs++; });
  const LBL={mayor:'Arcanos mayores',fire:'Fuego',water:'Agua',air:'Aire',earth:'Tierra'};
  h+='<h3 class="sec">El conjunto</h3><div class="balance" role="img" aria-label="Reparto por arcanos y elementos">'+Object.keys(cnt).filter(k=>cnt[k]).map(k=>'<i class="'+k+'" style="width:'+(cnt[k]/up.length*100).toFixed(1)+'%"></i>').join('')+'</div>';
  h+='<div class="legend">'+Object.keys(cnt).filter(k=>cnt[k]).map(k=>'<span><i class="dot '+k+'"></i>'+LBL[k]+' '+cnt[k]+'</span>').join('')+'<span>Invertidas '+revs+' de '+up.length+'</span></div>';
  const n=up.length, tips=[];
  if(cnt.mayor/n>=.5) tips.push('Muchos arcanos mayores: la situación tiene peso, son lecciones de vida más que asuntos del día a día.');
  const EL={fire:'el Fuego: acción, pasión y voluntad',water:'el Agua: emociones y vínculos',air:'el Aire: la mente, las palabras y los conflictos',earth:'la Tierra: lo material, el cuerpo y el trabajo'};
  Object.keys(EL).forEach(k=>{ if(n>=3 && cnt[k]/n>=.4) tips.push('Predomina '+EL[k]+'.'); });
  if(n>=3 && revs/n>=.6) tips.push('Muchas invertidas: energía bloqueada o un proceso que ocurre por dentro.');
  if(n>=3 && revs===0) tips.push('Ninguna invertida: las energías fluyen hacia fuera, sin bloqueos.');
  if(tips.length) h+='<p class="tips">'+tips.join(' ')+'</p>';
  h+='<h3 class="sec">Carta por carta</h3><div class="list">'+up.map(t=>{
    const c=BY_ID[t.id], sl=t.slot!=null?SLOTS[t.slot]:null;
    return '<button type="button" class="li" data-uid="'+t.uid+'"><img class="'+(t.rev?'rev':'')+'" src="'+c.img+'" alt=""><span><span class="p">'+esc(sl?sl.l:'Carta libre')+'</span><span class="n">'+esc(c.name)+'</span><span class="k">'+esc((t.rev?c.kwr:c.kw).slice(0,3).join(', '))+'</span></span>'+(S.spread==='sino'?ynTag(c,t.rev):orientTag(t.rev))+'</button>';
  }).join('')+'</div>';
  h+='<button type="button" class="btn primary" id="sSave">'+icon('save')+'Guardar en el historial</button>';
  openPanel(h,{type:'summary'});
  $$('#panelInner .li').forEach(b=>b.onclick=()=>{ const tc=byUid(+b.dataset.uid); if(tc){ select(tc.uid); showCardPanel(tc); } });
  $('#sSave').onclick=openSave;
}

/* =====================================================================
   7. VENTANAS: ficha, confirmar, elegir carta, guardar
   ===================================================================== */
const modal=$('#modal'), modalBox=$('#modalBox');
let fichaCtx=null, lastFocus=null;
function openModal(html, size, keepFicha){
  if(!keepFicha) fichaCtx=null;
  if(!modal.classList.contains('open')) lastFocus=document.activeElement;
  modalBox.className='box'+(size?' '+size:'');
  modalBox.innerHTML='<button type="button" class="sheet-x x" id="mClose" aria-label="Cerrar">'+icon('x')+'</button>'+html;
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
  $('#mClose').onclick=closeModal;
  if(!keepFicha){ modalBox.scrollTop=0; setTimeout(()=>{ const f=$('input,textarea',modalBox)||$('#mClose'); if(f&&matchMedia('(pointer:fine)').matches) f.focus({preventScroll:true}); },50); }
}
function closeModal(){
  if(!modal.classList.contains('open')) return;
  modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); fichaCtx=null;
  if(lastFocus&&lastFocus.focus) try{ lastFocus.focus({preventScroll:true}); }catch(e){}
}
modal.addEventListener('click',e=>{ if(e.target===modal) closeModal(); });
// Diálogo de confirmación propio (confirm() no funciona dentro del visor de claude.ai)
function askConfirm(msg, okLabel, onYes){
  openModal('<h2>'+esc(msg)+'</h2><p class="intro">No se puede deshacer.</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" id="cfNo">Cancelar</button><button type="button" class="btn primary" id="cfYes">'+esc(okLabel)+'</button></div>','sm');
  $('#cfNo').onclick=closeModal; $('#cfYes').onclick=()=>{ closeModal(); onYes(); };
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(modal.classList.contains('open')) closeModal();
    else if(!$('#moreMenu').hidden) closeMenu();
    else if(panel.classList.contains('open')){ closePanel(); select(null); }
  }
  if(modal.classList.contains('open') && fichaCtx && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)){
    if(e.key==='ArrowRight') fichaNav(1);
    if(e.key==='ArrowLeft') fichaNav(-1);
  }
});
// Deslizar en la ficha para pasar de carta
let swipe=null;
modalBox.addEventListener('pointerdown',e=>{ if(fichaCtx&&e.pointerType!=='mouse') swipe={x:e.clientX,y:e.clientY}; });
modalBox.addEventListener('pointerup',e=>{ if(!swipe||!fichaCtx) return; const dx=e.clientX-swipe.x, dy=e.clientY-swipe.y; swipe=null; if(Math.abs(dx)>70&&Math.abs(dy)<60) fichaNav(dx<0?1:-1); });

const LEVELS=['nueva','vista','casi','aprendida'];
function openFicha(id, rev=false, list){
  fichaCtx={id, rev, list:list||(fichaCtx&&fichaCtx.list)||CARDS.map(c=>c.id)};
  if(!fichaCtx.list.includes(id)) fichaCtx.list=CARDS.map(c=>c.id);
  renderFicha();
}
function fichaNav(d){ const L=fichaCtx.list, i=L.indexOf(fichaCtx.id); fichaCtx.id=L[(i+d+L.length)%L.length]; fichaCtx.rev=false; renderFicha(); modalBox.scrollTop=0; }
function fichaBody(){
  const c=BY_ID[fichaCtx.id], r=fichaCtx.rev?1:0, lvl=progress()[c.id]||0;
  let h='<p class="rd-pos">'+esc(c.sub)+'</p><h2>'+esc(c.name)+'</h2><p class="rd-sub">'+esc(c.en)+'</p>';
  h+='<div class="seg" role="group" aria-label="Orientación"><button type="button" data-r="0" aria-pressed="'+!r+'">Al derecho</button><button type="button" data-r="1" aria-pressed="'+!!r+'">Invertida</button></div>';
  h+=kwHTML(r?c.kwr:c.kw);
  h+='<p style="font-size:17px">'+esc(r?c.rev:c.up)+'</p>';
  const d=c.det;
  if(d) h+='<h3>La carta en contexto</h3><p>'+esc(d.escena)+'</p><h3>'+(r?'Qué significa invertida':'Qué significa al derecho')+'</h3>'+paras(r?d.invertida:d.derecho);
  h+='<div class="tri'+(d?' long':'')+'">'+[['Amor','love'],['Trabajo y dinero','work'],['Espiritual','spirit']].map(([t,a])=>'<div><b>'+t+'</b>'+esc(aspectText(c,r,a)[0])+'</div>').join('')+'</div>';
  h+='<div class="advice"><b>Consejo</b>'+esc(c.advice)+'</div>'+askHTML(c);
  h+='<p><b>En una tirada de sí o no:</b> '+esc(ynInfo(c,!!r).long)+'.</p>';
  h+='<h3>Simbolismo de la imagen</h3><ul class="symbols">'+c.symbols.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>';
  if(c.arcana==='menor'){
    const SU=SUITS[c.suit];
    h+='<h3>Claves para recordarla</h3><p>Palo de <b>'+SU.name+'</b> ('+elTag(SU.el)+'): '+SU.area+'. '+(c.court?'Carta de la corte: '+esc(c.courtEl)+'.':'Número '+esc(c.num)+'.')+'</p>';
  }
  h+='<div class="row" style="margin-top:22px"><button type="button" class="btn'+(lvl>=3?'':' primary')+'" id="fLearn">'+(lvl>=3?icon('check')+'Aprendida':'Marcar como aprendida')+'</button><span class="small">Nivel de estudio: '+LEVELS[lvl]+'</span></div>';
  return h;
}
function bindFicha(){
  const c=BY_ID[fichaCtx.id], lvl=progress()[c.id]||0;
  $$('#fBody .seg button').forEach(b=>b.onclick=()=>{ fichaCtx.rev=b.dataset.r==='1'; $('#fImg').classList.toggle('rev',fichaCtx.rev); $('#fBody').innerHTML=fichaBody(); bindFicha(); });
  $('#fLearn').onclick=()=>{ Data.progress[c.id]=(lvl>=3)?0:3; saveProgress(); $('#fBody').innerHTML=fichaBody(); bindFicha(); refreshLearnViews(); };
}
function renderFicha(){
  const c=BY_ID[fichaCtx.id], r=fichaCtx.rev?1:0;
  const h='<div class="ficha"><div class="img"><img id="fImg" class="'+(r?'rev':'')+'" src="'+c.img+'" alt="'+esc(c.name)+'"><div class="navs"><button type="button" class="btn sm" id="fPrev">'+icon('left')+'Anterior</button><button type="button" class="btn sm" id="fNext">Siguiente'+icon('right')+'</button></div>'+factsHTML(c)+'</div><div id="fBody">'+fichaBody()+'</div></div>';
  openModal(h,'',true);
  $('#fPrev').onclick=()=>fichaNav(-1); $('#fNext').onclick=()=>fichaNav(1);
  bindFicha();
}
function openPick(){
  if(!S.deck.length){ toast('No quedan cartas en el mazo'); return; }
  let mode='random';
  const inDeck=new Set(S.deck.map(d=>d.id));
  let h='<h2>Elegir una carta concreta</h2><p class="intro">Para estudiar una carta en su posición o copiar una tirada hecha con un mazo físico. Las que ya están en la mesa aparecen apagadas.</p>';
  h+='<div class="pick-tools"><input class="field" id="pkSearch" type="search" autocomplete="off" placeholder="Buscar carta"><div class="seg" id="pkMode" role="group" aria-label="Orientación"><button type="button" data-m="random" aria-pressed="true">Al azar</button><button type="button" data-m="up" aria-pressed="false">Al derecho</button><button type="button" data-m="rev" aria-pressed="false">Invertida</button></div></div>';
  h+='<div class="pick-grid" id="pkGrid">'+CARDS.map(c=>'<button type="button" data-id="'+c.id+'" data-s="'+esc(norm(c.name+' '+c.en))+'"'+(inDeck.has(c.id)?'':' disabled')+'><img src="'+c.img+'" alt="" loading="lazy">'+esc(c.name)+'</button>').join('')+'</div>';
  openModal(h);
  $$('#pkMode button').forEach(b=>b.onclick=()=>{ mode=b.dataset.m; $$('#pkMode button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); });
  $('#pkSearch').oninput=e=>{ const q=norm(e.target.value.trim()); $$('#pkGrid button').forEach(g=>g.style.display=g.dataset.s.includes(q)?'':'none'); };
  $$('#pkGrid button').forEach(g=>g.onclick=()=>{
    const i=S.deck.findIndex(d=>d.id===g.dataset.id); if(i<0) return;
    S.deck[i].rev = mode==='rev' ? true : mode==='up' ? false : rand()<.5;
    closeModal();
    const tc=deal(i,{up:true}); if(tc){ select(tc.uid); setTimeout(()=>showCardPanel(tc), RM.matches?0:380); }
  });
}
function openSave(){
  if(!S.cards.length){ toast('Saca alguna carta antes de guardar'); return; }
  openModal('<h2>Guardar en el historial</h2><p class="intro">'+esc(spreadLabelFor(S.spread,S.yn))+', '+plural(S.cards.length,'carta','cartas')+'. Las cartas boca abajo se guardan reveladas.</p><label class="lbl" for="svQ">Pregunta</label><input class="field" id="svQ" maxlength="300" value="'+esc(S.q)+'" placeholder="¿Qué necesito saber sobre…?"><div style="height:16px"></div><label class="lbl" for="svN">Notas e interpretación</label><textarea id="svN" maxlength="20000" placeholder="Lo que te dicen las cartas, cómo se conectan, qué sentiste al verlas"></textarea><div class="row" style="justify-content:flex-end;margin-top:18px"><button type="button" class="btn ghost" id="svNo">Cancelar</button><button type="button" class="btn primary" id="svOk">'+icon('save')+'Guardar</button></div>','sm');
  $('#svNo').onclick=closeModal;
  $('#svOk').onclick=()=>{
    const q=$('#svQ').value.trim();
    const e=cleanEntry({id:String(Date.now()), date:new Date().toISOString(), spread:S.spread, yn:S.yn, q, notes:$('#svN').value.trim(),
      cards:S.cards.slice().sort(bySlot).map(c=>{ syncFrac(c); return {id:c.id, rev:c.rev, slot:c.slot, fx:c.fx, fy:c.fy}; })});
    if(!e){ toast('No se pudo guardar la tirada'); return; }
    if(q!==S.q){ S.q=q; $('#question').value=q; save(); }
    addHistory(e); closeModal(); toast('Tirada guardada en el historial'); renderHistory();
  };
}

/* =====================================================================
   8. BARRA DE LA MESA
   ===================================================================== */
const menu=$('#moreMenu'), bMore=$('#bMore');
function closeMenu(){ menu.hidden=true; bMore.setAttribute('aria-expanded','false'); }
bMore.onclick=e=>{ e.stopPropagation(); const open=menu.hidden; menu.hidden=!open; bMore.setAttribute('aria-expanded',String(open)); if(open){ const f=$('button:not([hidden])',menu); if(f&&matchMedia('(pointer:fine)').matches) f.focus(); } };
document.addEventListener('pointerdown',e=>{ if(!menu.hidden && !e.target.closest('.more')) closeMenu(); });
menu.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return; closeMenu();
  ({cut:cutDeck, deal:()=>deal(), reveal:revealAll, pick:openPick, collect:collect, save:openSave})[b.dataset.a]();
});
$('#spreadBtn').onclick=openSpreadPicker;
$('#bShuffle').onclick=shuffleDeck;
$('#bCut').onclick=cutDeck;
$('#bDeal').onclick=()=>deal();
$('#bReveal').onclick=revealAll;
$('#bRead').onclick=()=>{ $('#bRead').classList.remove('pulse'); showSummary(); };
const qIn=$('#question');
qIn.addEventListener('input',()=>{ S.q=qIn.value.slice(0,300); save(); if(panelCtx&&panelCtx.type==='summary'){ const h=$('#panelInner h2'); if(h) h.textContent=S.q||'Tu tirada'; } });

/* =====================================================================
   9. BIBLIOTECA
   ===================================================================== */
let libFilter='all';
function renderLibrary(){
  const q=norm(($('#libSearch').value||'').trim()), P=progress();
  const L=CARDS.filter(c=>{
    if(libFilter==='mayor' && c.arcana!=='mayor') return false;
    if(SUITS[libFilter] && c.suit!==libFilter) return false;
    if(libFilter==='corte' && !c.court) return false;
    if(q && !norm(c.name+' '+c.en+' '+c.kw.join(' ')+' '+c.kwr.join(' ')+' '+c.element+' '+c.astro).includes(q)) return false;
    return true;
  });
  let h='', last=null;
  L.forEach(c=>{
    const g=c.suit;
    if(g!==last){
      last=g;
      const n=L.filter(x=>x.suit===g).length;
      h+= g==='mayor' ? '<h2 class="gt"><span><i class="dot mayor"></i>Arcanos mayores</span><small>'+plural(n,'carta','cartas')+'</small></h2>'
                      : '<h2 class="gt"><span><i class="dot '+elKey(SUITS[g].el)+'"></i>'+SUITS[g].name+'</span><small>'+SUITS[g].el+', '+plural(n,'carta','cartas')+'</small></h2>';
    }
    const meta = c.arcana==='mayor' ? c.element+' / '+c.astro.replace(/ \(.*\)/,'') : c.court ? c.courtEl : c.n===1 ? 'Raíz del '+c.element : c.astro;
    h+='<button type="button" class="tile" data-id="'+c.id+'">'+((P[c.id]||0)>=3?'<span class="star" title="Aprendida">'+icon('star')+'</span>':'')+'<img src="'+c.img+'" loading="lazy" alt=""><span class="nm">'+(c.arcana==='mayor'?'<span class="num">'+roman(c.n)+'</span>':'')+'<span>'+esc(c.name)+'</span></span><span class="meta"><i class="dot '+elKey(c.element)+'"></i>'+esc(meta)+'</span></button>';
  });
  $('#libGrid').innerHTML=h||'<div class="empty-box" style="grid-column:1/-1"><h3>Ninguna carta coincide</h3><p class="muted">Prueba con otra palabra, por ejemplo «amor», «Fuego» o «Luna».</p></div>';
  const ids=L.map(c=>c.id);
  $$('#libGrid .tile').forEach(g=>g.onclick=()=>openFicha(g.dataset.id,false,ids));
}
$$('#libFilters button').forEach(b=>b.onclick=()=>{ libFilter=b.dataset.f; $$('#libFilters button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); renderLibrary(); });
$('#libSearch').oninput=renderLibrary;

/* =====================================================================
   10. APRENDER
   ===================================================================== */
function renderDaily(){
  let d=Data.daily;
  if(!d||d.date!==todayKey()){ const c=CARDS[Math.floor(rand()*78)]; d={date:todayKey(), id:c.id, rev:rand()<.5}; setDaily(d); }
  const c=BY_ID[d.id], r=d.rev?1:0, seen=store.get('dailySeen','')===d.date;
  const fecha=cap(new Date().toLocaleDateString('es',{weekday:'long', day:'numeric', month:'long'}));
  let h='<button type="button" class="flip3d'+(seen?' up':'')+'" id="dCard" style="--w:clamp(150px,20vw,210px)" aria-label="'+(seen?esc(c.name)+', ver la ficha':'Dar la vuelta a la carta del día')+'"><span class="inner"><span class="face cardback"></span><span class="face b"><img class="'+(r?'rev':'')+'" src="'+c.img+'" alt=""></span></span></button>';
  h+='<div class="dtext"><p class="muted" style="margin:0 0 8px">'+esc(fecha)+'</p><h2>Carta del día</h2>';
  if(seen){
    h+='<h3>'+esc(c.name)+'</h3><div class="rd-tags">'+orientTag(r)+'</div>'+kwHTML((r?c.kwr:c.kw).slice(0,4));
    h+='<p class="m">'+esc(c.det?aspectText(c,r,'general')[0]:(r?c.rev:c.up))+'</p><div class="advice"><b>Consejo</b>'+esc(c.advice)+'</div>'+askHTML(c)+'<button type="button" class="btn" id="dFicha">Ver la ficha completa</button>';
  } else h+='<p class="m" style="margin-top:14px">Piensa en el día que tienes por delante y dale la vuelta a la carta.</p><button type="button" class="btn sun" id="dTurn">'+icon('flip')+'Dar la vuelta</button>';
  $('#dailyBox').innerHTML=h+'</div>';
  const turn=()=>{ store.set('dailySeen',d.date); $('#dCard').classList.add('up'); setTimeout(renderDaily, RM.matches?0:780); };
  $('#dCard').onclick=seen?()=>openFicha(c.id,!!r):turn;
  if($('#dTurn')) $('#dTurn').onclick=turn;
  if($('#dFicha')) $('#dFicha').onclick=()=>openFicha(c.id,!!r);
}
function renderProgress(){
  const P=progress(), done=CARDS.filter(c=>(P[c.id]||0)>=3).length;
  const groups=[['Mayores',c=>c.arcana==='mayor'],['Bastos',c=>c.suit==='bastos'],['Copas',c=>c.suit==='copas'],['Espadas',c=>c.suit==='espadas'],['Oros',c=>c.suit==='oros']];
  let h='<h2>Tu progreso</h2><p class="big"><b>'+done+'</b> de 78 cartas aprendidas</p><div class="bar-p"><i style="width:'+(done/78*100).toFixed(1)+'%"></i></div><div class="groups">';
  groups.forEach(([n,f])=>{ const L=CARDS.filter(f), k=L.filter(c=>(P[c.id]||0)>=3).length; h+='<div class="grp"><span>'+n+'</span><div class="bar-p"><i style="width:'+(k/L.length*100).toFixed(1)+'%"></i></div><span class="v">'+k+'/'+L.length+'</span></div>'; });
  h+='</div><div class="dots">'+CARDS.map(c=>'<button type="button" class="l'+(P[c.id]||0)+'" data-id="'+c.id+'" title="'+esc(c.name)+': '+LEVELS[P[c.id]||0]+'" aria-label="'+esc(c.name)+': '+LEVELS[P[c.id]||0]+'"></button>').join('')+'</div>';
  h+='<p class="small">Cada cuadro es una carta y se ilumina cuando la aciertas en las tarjetas de estudio. Con tres aciertos queda aprendida.</p><button type="button" class="btn ghost sm" id="pReset">Reiniciar progreso</button>';
  $('#progressBox').innerHTML=h;
  $$('#progressBox .dots button').forEach(s=>s.onclick=()=>openFicha(s.dataset.id));
  $('#pReset').onclick=()=>askConfirm('¿Borrar todo tu progreso de estudio?','Borrar progreso',()=>{ Data.progress={}; saveProgress(); refreshLearnViews(); });
}
/* --- Tarjetas de estudio (las invertidas salen la mitad de las veces) --- */
let flash={set:'all', card:null, rev:false, shown:false};
const SETS={all:'Todas',mayor:'Mayores',bastos:'Bastos',copas:'Copas',espadas:'Espadas',oros:'Oros',corte:'Corte'};
function inSet(c,s){ return s==='all'||(s==='mayor'&&c.arcana==='mayor')||(s==='corte'&&c.court)||c.suit===s; }
function nextFlash(){
  const P=progress(), pool=CARDS.filter(c=>inSet(c,flash.set));
  const weights=pool.map(c=>[8,4,2,1][P[c.id]||0]);
  let pick=pool[0];
  for(let tries=0;tries<5;tries++){
    let t=rand()*weights.reduce((a,b)=>a+b,0);
    for(let i=0;i<pool.length;i++){ t-=weights[i]; if(t<=0){ pick=pool[i]; break; } }
    if(!flash.card||pick.id!==flash.card.id||pool.length<2) break;
  }
  flash.card=pick; flash.rev=rand()<.5; flash.shown=false; renderFlash();
}
function renderFlash(){
  const c=flash.card, r=flash.rev?1:0;
  let h='<h2>Tarjetas de estudio</h2><p class="small">Piensa qué significa la carta y dale la vuelta. Las que no sabes vuelven a salir más a menudo.</p>';
  h+='<div class="chips" role="group" aria-label="Grupo de cartas">'+Object.entries(SETS).map(([k,v])=>'<button type="button" data-set="'+k+'" aria-pressed="'+(k===flash.set)+'">'+v+'</button>').join('')+'</div>';
  h+='<div class="flash"><button type="button" class="flip3d'+(flash.shown?' up':'')+'" id="flCard" aria-label="Dar la vuelta a la tarjeta"><span class="inner"><span class="face"><img class="'+(r?'rev':'')+'" src="'+c.img+'" alt="Carta de estudio"></span><span class="face b txt"><b>'+esc(c.name)+'</b><span>'+orientTag(r)+'</span><p>'+esc((r?c.kwr:c.kw).slice(0,4).join(', '))+'</p><p>'+esc(r?c.rev:c.up)+'</p></span></span></button>';
  h+='<p class="q" id="flQ"></p><div class="row" id="flRow"></div></div>';
  $('#flashBox').innerHTML=h;
  $$('#flashBox .chips button').forEach(b=>b.onclick=()=>{ flash.set=b.dataset.set; nextFlash(); });
  $('#flCard').onclick=()=>{ if(!flash.shown) showFlash(); };
  flashRow();
}
function showFlash(){ flash.shown=true; $('#flCard').classList.add('up'); flashRow(); }
function flashRow(){
  const c=flash.card;
  $('#flQ').textContent=flash.shown?'¿La sabías?':'¿Qué significa esta carta'+(flash.rev?' invertida':'')+'?';
  $('#flRow').innerHTML=flash.shown
    ? '<button type="button" class="btn" id="flNo">No la sabía</button><button type="button" class="btn primary" id="flYes">'+icon('check')+'La sabía</button>'
    : '<button type="button" class="btn primary" id="flShow">'+icon('flip')+'Dar la vuelta</button><button type="button" class="btn ghost" id="flSkip">Saltar</button>';
  if(flash.shown){
    const rate=d=>{ const P=Data.progress; P[c.id]=clamp((P[c.id]||0)+d,0,3); saveProgress(); refreshLearnViews(); nextFlash(); };
    $('#flYes').onclick=()=>rate(1); $('#flNo').onclick=()=>rate(-1);
  } else { $('#flShow').onclick=showFlash; $('#flSkip').onclick=nextFlash; }
}
/* --- Quiz --- */
let quiz={ok:0, total:0, streak:0, q:null, answered:false};
function sample(arr,n,exclude){ return shuffleArr(arr.filter(x=>!exclude.includes(x))).slice(0,n); }
function newQuestion(){
  const types=['kw','img','element','rev','astro','yn'];
  const type=types[Math.floor(rand()*types.length)];
  let c=CARDS[Math.floor(rand()*78)];
  if(type==='astro'&&c.arcana!=='mayor') c=CARDS[Math.floor(rand()*22)];
  const q={type, card:c};
  if(type==='kw'){ q.text='¿Qué palabras clave corresponden a esta carta al derecho?'; q.showImg=true; q.opts=shuffleArr([c].concat(sample(CARDS,3,[c]))).map(x=>({id:x.id,label:x.kw.slice(0,3).join(', ')})); }
  if(type==='rev'){ q.text='Esta carta sale invertida. ¿Qué significa?'; q.showImg=true; q.imgRev=true; q.opts=shuffleArr([c].concat(sample(CARDS,3,[c]))).map(x=>({id:x.id,label:x.kwr.slice(0,3).join(', ')})); }
  if(type==='img'){ q.text='¿Qué carta se asocia con «'+c.kw.slice(0,3).join(', ')+'»?'; q.imgOpts=true; q.opts=shuffleArr([c].concat(sample(CARDS,3,[c]))).map(x=>({id:x.id,img:x.img})); }
  if(type==='element'){ q.text='¿Qué elemento corresponde a '+c.name+'?'; q.showImg=true; q.opts=shuffleArr(['Fuego','Agua','Aire','Tierra']).map(e=>({id:e,label:e,correct:e===c.element})); }
  if(type==='astro'){ q.text='¿Qué correspondencia astrológica tiene '+c.name+'?'; q.showImg=true; q.opts=shuffleArr([c].concat(sample(CARDS.slice(0,22),3,[c]))).map(x=>({id:x.id,label:x.astro.replace(/ \(.*\)/,'')})); }
  if(type==='yn'){ q.text='En una tirada de sí o no, ¿qué dice '+c.name+' al derecho?'; q.showImg=true; q.opts=[['Sí',1],['Quizá',0],['No',-1]].map(([l,v])=>({id:l,label:l,correct:v===c.yn})); }
  q.opts.forEach(o=>{ if(o.correct===undefined) o.correct=(o.id===c.id); });
  quiz.q=q; quiz.answered=false; renderQuiz();
}
function renderQuiz(){
  const q=quiz.q, c=q.card;
  let h='<h2>Quiz</h2><div class="score"><span>Aciertos <b>'+quiz.ok+'</b> de '+quiz.total+'</span><span>Racha <b>'+quiz.streak+'</b></span></div>';
  if(q.showImg) h+='<img class="quiz-img'+(q.imgRev?' rev':'')+'" src="'+c.img+'" alt="'+(q.type==='kw'||q.type==='rev'?'Carta misteriosa':esc(c.name))+'">';
  h+='<p class="quiz-q">'+esc(q.text)+'</p><div class="qopts'+(q.imgOpts?' imgs':'')+'">';
  q.opts.forEach((o,i)=>{ h+='<button type="button" data-i="'+i+'">'+(o.img?'<img src="'+o.img+'" alt="Opción '+(i+1)+'">':esc(o.label))+'</button>'; });
  h+='</div><div class="feed" id="qzFeed" aria-live="polite"></div>';
  $('#quizBox').innerHTML=h;
  $$('#quizBox .qopts button').forEach(b=>b.onclick=()=>{
    if(quiz.answered) return; quiz.answered=true;
    const o=q.opts[+b.dataset.i]; quiz.total++; if(o.correct){ quiz.ok++; quiz.streak++; } else quiz.streak=0;
    $$('#quizBox .qopts button').forEach((x,i)=>{ if(q.opts[i].correct) x.classList.add('ok'); else if(x===b) x.classList.add('bad'); });
    $('#quizBox .score').innerHTML='<span>Aciertos <b>'+quiz.ok+'</b> de '+quiz.total+'</span><span>Racha <b>'+quiz.streak+'</b></span>';
    $('#qzFeed').innerHTML='<p>'+(o.correct?'<b class="fb ok">Correcto.</b> ':'<b class="fb bad">No era esa.</b> ')+'Es <b>'+esc(c.name)+'</b>: '+elTag(c.element)+', '+esc(c.astro.replace(/ \(.*\)/,''))+'.</p><div class="row"><button type="button" class="btn primary" id="qzNext">Siguiente pregunta</button><button type="button" class="btn" id="qzF">Ver la ficha</button></div>';
    $('#qzNext').onclick=newQuestion; $('#qzF').onclick=()=>openFicha(c.id,!!q.imgRev);
  });
}
function refreshLearnViews(){ renderProgress(); renderLibrary(); }

/* =====================================================================
   11. HISTORIAL
   ===================================================================== */
function renderHistory(){
  const L=Data.history, box=$('#histList');
  if(!L.length){
    box.innerHTML='<div class="empty-box"><h3>Todavía no hay tiradas guardadas</h3><p class="muted">Cuando termines una lectura en la mesa, pulsa Leer tirada y después Guardar en el historial. Aquí quedarán la pregunta, las cartas y tus notas.</p><button type="button" class="btn primary" id="hGo">Ir a la mesa</button></div>';
    $('#hGo').onclick=()=>showView('mesa'); return;
  }
  box.innerHTML=L.map(e=>{
    const yn=e.spread==='sino'?cleanYN(e.yn):null, d=new Date(e.date);
    const when=cap(d.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+', '+d.toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'});
    let yh='';
    if(yn){
      const parts=[];
      for(let o=0;o<yn.n;o++){
        const cs=e.cards.filter(c=>c.slot!=null&&Math.floor(c.slot/yn.k)===o);
        if(cs.length===yn.k){ const v=verdict(cs.map(c=>({c:BY_ID[c.id],rev:c.rev}))); parts.push('<span class="tag '+v.t+'">'+(yn.n>1?esc(optName(yn,o))+': ':'')+esc(v.label)+'</span>'); }
      }
      if(parts.length) yh='<div class="hyn">'+parts.join('')+'</div>';
    }
    return '<article class="hitem" data-id="'+esc(e.id)+'"><div class="hhead"><div><h3>'+esc(e.q||spreadLabelFor(e.spread,yn||ynDefault()))+'</h3><p class="hmeta">'+esc(when)+'. '+esc(spreadLabelFor(e.spread,yn||ynDefault()))+', '+plural(e.cards.length,'carta','cartas')+'.</p></div><div class="row"><button type="button" class="btn sm" data-a="load">Abrir en la mesa</button><button type="button" class="btn sm ghost" data-a="del" aria-label="Borrar esta tirada" title="Borrar">'+icon('trash')+'</button></div></div>'+yh+
      '<div class="hcards">'+e.cards.map(c=>{ const k=BY_ID[c.id], p=c.slot!=null?slotInfo(e.spread,yn||ynDefault(),c.slot).l:''; return '<button type="button" data-c="'+c.id+'" data-r="'+(c.rev?1:0)+'"><img class="'+(c.rev?'rev':'')+'" src="'+k.img+'" alt="" loading="lazy">'+(p?esc(p)+'<br>':'')+'<b>'+esc(k.name)+'</b>'+(c.rev?'invertida':'')+'</button>'; }).join('')+'</div>'+
      (e.notes?'<p class="hnotes">'+esc(e.notes)+'</p>':'')+'</article>';
  }).join('');
  $$('#histList .hcards button').forEach(f=>f.onclick=()=>openFicha(f.dataset.c, f.dataset.r==='1'));
  $$('#histList .hhead button').forEach(b=>b.onclick=()=>{
    const id=b.closest('.hitem').dataset.id, e=Data.history.find(x=>x.id===id); if(!e) return;
    if(b.dataset.a==='del') askConfirm('¿Borrar esta tirada del historial?','Borrar',()=>{ deleteHistory(id); renderHistory(); });
    if(b.dataset.a==='load') loadEntry(e);
  });
}
function loadEntry(e){
  if(busy) return;
  S.spread=SPREADS[e.spread]?e.spread:'libre'; S.yn=cleanYN(e.yn); S.q=e.q||''; qIn.value=S.q;
  const ids=new Set(e.cards.map(c=>c.id));
  cardEls.forEach(el=>el.remove()); cardEls.clear();
  S.cards=e.cards.map(c=>({uid:S.uid++, id:c.id, rev:c.rev, up:true, z:++S.z, slot:c.slot, fx:c.fx==null?.5:c.fx, fy:c.fy==null?.5:c.fy}));
  S.deck=shuffleArr(CARDS.filter(c=>!ids.has(c.id)).map(c=>({id:c.id, rev:rand()<.5})));
  select(null); closePanel(); save(); updateSpreadBtn(); showView('mesa');
  requestAnimationFrame(()=>{ layout(); showSummary(); });
}

/* =====================================================================
   12. GUÍAS
   ===================================================================== */
function renderGuides(){
  $('#spreadDocs').innerHTML=SPREAD_ORDER.filter(k=>k!=='libre').map(k=>{
    const s=SPREADS[k];
    const list = k==='sino'
      ? '<ol><li><b>Una opción:</b> una o tres cartas responden a tu pregunta.</li><li><b>Varias opciones:</b> cada camino recibe sus cartas y su veredicto; la mesa marca el más favorable.</li></ol>'
      : '<ol>'+s.pos.map(p=>'<li><b>'+esc(p.l)+':</b> '+esc(p.d)+'</li>').join('')+'</ol>';
    return '<div class="sdoc"><div class="dg">'+diagramSVG(k,{n:2,k:3,names:[]})+'</div><div><h3>'+esc(s.name)+'</h3><p class="muted" style="margin:0">'+esc(s.desc)+'</p>'+list+'</div></div>';
  }).join('');
  const g={1:[],0:[],'-1':[]};
  CARDS.forEach(c=>g[c.yn].push(c.name));
  $('#ynDocs').innerHTML=[['Suelen decir sí',1],['Suelen decir quizá',0],['Suelen decir no',-1]].map(([t,k])=>'<div><h3>'+t+'</h3>'+g[k].map(esc).join(', ')+'.</div>').join('');
  $$('#toc button').forEach(b=>b.onclick=()=>{ const el=document.getElementById(b.dataset.go); if(el) el.scrollIntoView({behavior:RM.matches?'auto':'smooth', block:'start'}); });
}

/* =====================================================================
   13. NAVEGACIÓN E INICIO
   ===================================================================== */
function showView(v){
  $$('nav.tabs button').forEach(b=>{ const on=b.dataset.view===v; b.classList.toggle('active',on); if(on) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current'); });
  $$('.view').forEach(s=>s.classList.toggle('active',s.id==='view-'+v));
  document.body.dataset.view=v;
  $('#main').scrollTop=0;
  if(v==='mesa') requestAnimationFrame(layout);
  if(v==='historial') renderHistory();
  if(v==='aprender'){ renderDaily(); renderProgress(); }
}
$$('button[data-view]').forEach(b=>b.onclick=()=>showView(b.dataset.view));
window.showView=showView;

function start(data){
  try{ if(data&&data.table) mem.table=data.table; }catch(e){}
  S=loadTable()||freshState();
  qIn.value=S.q;
  updateSpreadBtn(); renderGuides(); renderLibrary(); renderDaily(); renderProgress(); nextFlash(); newQuestion(); renderHistory();
  layout();
  initCloud();
}
const HOT=window.claude&&window.claude.hot;
if(HOT&&typeof HOT.snapshot==='function') HOT.snapshot(()=>S?{table:JSON.parse(JSON.stringify(S))}:{});
if(HOT&&typeof HOT.ready==='function') HOT.ready(start); else start((HOT&&HOT.data)||{});
})();
