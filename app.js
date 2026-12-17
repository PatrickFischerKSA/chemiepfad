const $=id=>document.getElementById(id),app=$('app'),modal=$('modal')
const colors=['#d6efe6','#e6e0fa','#ffe6bf','#dceafc','#f6dbd3'],icons=['⚛','⁙','⬡','⌬','⚑']
let state={done:[],again:[]},unit=0,index=0,queue=[],pos=0,mode='',q,answer,failed
try{state=JSON.parse(localStorage.chemHS26)||state}catch{}
function save(){try{localStorage.chemHS26=JSON.stringify(state)}catch{}stats()}
function stats(){$('review').textContent='Wiederholen · '+state.again.length}
const ids=i=>[3*i,3*i+1,3*i+2],done=i=>state.done.includes(i),complete=i=>ids(i).every(done)
function hill(){
let trees=''
for(let i=0;i<36;i++){let x=i*21,y=317-65*Math.cos(x/99)-x*.08,s=.28+(i*37%17)/21;trees+='<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 -74L-13 -43H-7L-20 -20H-12L-26 5H26L12 -20H20L7 -43H13Z"/>'}
return `<svg viewBox="0 0 720 310" aria-hidden="true"><defs><linearGradient id="fade"><stop stop-color="#123f3b"/><stop offset=".44" stop-color="#123f3b" stop-opacity="0"/></linearGradient><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#69bfb0"/><stop offset="1" stop-color="#f2f4b7"/></linearGradient></defs>
<path fill="url(#sky)" d="M0 0H720V310H0Z"/><circle cx="566" cy="91" r="55" fill="#fff1a3"/>
<path fill="#e8f7d6" d="M255 73q22-15 50-9q30-36 64 0q15-2 33 9ZM590 116q18-15 46-11q40-47 74 0l35 11Z"/>
<path fill="#539b91" d="M0 150L204 68 307 155 419 94 572 180 693 76 760 143V310H0Z"/>
<path fill="#29796e" d="M0 220L215 112 300 178 368 143 471 43 655 227 740 180V310H0Z"/>
<path fill="#125b54" d="M471 43L450 122 484 148 450 201 350 250 671 250Z"/>
<path fill="#ecf7e0" d="M393 119L471 43 552 124 497 93 507 110 470 87 439 119 446 98Z"/>
<path stroke="#163936" stroke-width="3" d="M471 45V9"/><path fill="#ff905d" d="M472 9l37 9-37 10Z"/>
<path fill="#67b688" d="M0 156Q240 252 377 190T720 189V310H0Z"/><path fill="#258365" d="M0 169Q360 299 545 211T720 193V310H0Z"/>
<path fill="none" stroke="#f9efa4" stroke-width="4" stroke-dasharray="6 8" stroke-linecap="round" d="M235 320Q189 268 407 250T432 204Q341 198 458 161T471 110"/>
<g fill="#103f39">${trees}<path d="M0 220Q220 355 430 310Q600 280 720 200V310H0Z"/></g>
<path fill="url(#fade)" d="M0 0H720V310H0Z"/></svg>`}
function goTop(){window.scrollTo(0,0)}
function regions(){
let boxes=''
for(let r=1;r<=7;r++)for(let c=1;c<=18;c++){
if(r===1&&c!==1&&c!==18||r>1&&r<4&&c>2&&c<13)continue
const semi=['2-13','3-14','4-14','4-15','5-15','5-16'].includes(r+'-'+c)
const col=semi?'#edaa42':r===1||c>=[0,18,14,15,16,17,17,17][r]?'#8cafe5':'#60b598'
boxes+='<rect x="'+(c-1)*20+'" y="'+(r-1)*20+'" width="18" height="18" fill="'+col+'"/>'
}
return '<svg viewBox="0 0 360 145" width="420">'+boxes+'<text x="3" y="15">H</text></svg><small>Grün · Metalle &nbsp; Orange · Halbmetalle &nbsp; Blau · Nichtmetalle. Grobe Orientierung, besonders bei schweren Elementen.</small>'
}
function goalMenu(){
show('<h2>36 Lernziele im Überblick</h2><p>Tippe ein Ziel an, um die zugehörigen Aufgaben zu üben. Der Zähler zeigt bereits gelöste Aufgaben. Einige Aufgaben gehören zu mehreren Zielen.</p>'+goals.map((group,u)=>
'<details '+(u===(unit===4?0:unit)?'open':'')+'><summary>'+refs[u]+' · '+modules[u]+' ('+group.length+')</summary>'+group.map(([label,...list],j)=>
'<button class="goal" onclick="practice('+u+','+j+')"><span>'+label+'</span><b>'+list.filter(done).length+'/'+list.length+' ›</b></button>').join('')+'</details>').join(''))
modal.scrollTop=0
}
function practice(u,j){
modal.close();unit=u;queue=goals[u][j].slice(1);pos=0;mode='Lernziel '+refs[u]+' · '+(j+1);run()
}
function home(u=unit){
if(exam.active())return exam.open()
unit=u;stats()
let next=route.find(i=>!complete(i))??-1,n=stages.filter((_,i)=>complete(i)).length
app.innerHTML=`<section class="hero">${hill()}<div class="tag">Chemieprüfung · 22. Dezember 2026</div><h1>Vom Atom<br>zum Molekül</h1><button class="primary" onclick="start(${next<0?16:next})">${next<0?'Prüfungscheck wiederholen':state.done.length?'Weiter mit Etappe '+(numberOf(next)):'Erste Etappe starten'} &nbsp; →</button></section>
<div class="bar"><b>${n} / ${route.length} Etappen</b><progress max="${route.length*3}" value="${state.done.length}"></progress><span>${state.done.length} / ${route.length*3} Aufgaben</span></div>
<div class="goalbar"><button class="examLink" onclick="exam.open()">${exam.label()}</button><button onclick="goalMenu()">Alle 36 Lernziele ansehen und üben →</button></div><div class="grid"><aside class="tabs">${modules.map((m,i)=>`<button class="${i===u?'active':''}" onclick="home(${i})"><span class="badge" style="--bg:${colors[i]}">${icons[i]}</span>${m}<span class="spacer"></span><small>${chapters[i].filter(complete).length}/${chapters[i].length}</small></button>`).join('')}</aside>
<section><div class="tag">${u===4?'Transfer':'Kapitel '+refs[u]} · ${['Orientieren','Modellieren','Unterscheiden','Konstruieren','Kombinieren'][u]}</div><h2>${modules[u]}</h2>
${chapters[u].map(i=>`<button class="step" onclick="start(${i})"><span class="badge" style="--bg:${colors[u]}">${complete(i)?'✓':String(numberOf(i)).padStart(2,0)}</span><span>${stages[i].name}<small>${stages[i].tasks.map(t=>t.type).join(' · ')}</small></span><span class="spacer"></span><small>${ids(i).filter(done).length}/3</small><span class="arrow">›</span></button>`).join('')}</section></div>
<p class="note">Jede Etappe hat drei Aufgaben. Dein Fortschritt bleibt in diesem Browser.</p>`
document.querySelector('.tabs').scrollLeft=Math.max(0,document.querySelector('.active').offsetLeft-28)
goTop()}
function start(i){unit=chapterOf(i);queue=complete(i)?ids(i):ids(i).filter(id=>!done(id));pos=0;mode='';run()}
function review(){if(!state.again.length){show('<h2>Alles im grünen Bereich</h2>Nach einem Fehlversuch oder einer unsicheren Selbsteinschätzung landet die Aufgabe hier. Löse sie nochmals ohne Hilfe, um sie abzuhaken.');return}
queue=[...state.again];pos=0;mode='Wiederholen';run()}
function show(html){modal.innerHTML='<div class="row"><div class="spacer"></div><button onclick="modal.close()">Schliessen ×</button></div>'+html;modal.showModal()}
function table(select=false){
const rows=['H He','Li Be B C N O F Ne','Na Mg Al Si P S Cl Ar','K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr','Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe','Cs Ba * Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn','Fr Ra * Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og','La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu','Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr']
let content=''
rows.forEach((line,r)=>line.split(' ').forEach((s,c)=>{
let z=[1,3,11,19,37,55,87,57,89][r]+c+(r>=5&&r<7&&c>2?14:0),x=r>6?c+3:r===0&&c?18:r<3&&c>1?c+11:c+1
if(s!=='*')content+=`<button class="${r>6?'lower':x<3||x>12?'edge':''}" style="grid-area:${r+1}/${x}" onclick="${select?"answer='"+s+"';$('element').textContent=answer;modal.close()":"$('info').textContent='"+s+" · Ordnungszahl "+z+" · Periode "+(r>6?r-1:r+1)+(r>6?r===7?' · Lanthanoide':' · Actinoide':x<3||x>12?' · Hauptgruppe '+(x>12?x-10:x):' · Nebengruppe')+"'"}"><small>${z}</small>${s}</button>`
}))
if(exam.active()){
show('<h2>Periodensystem</h2><div class="scroll"><div class="pse">'+content.replace(/onclick="[^"]*"/g,'tabindex="-1"').replace(/class="(edge|lower)"/g,'')+'</div></div>')
return
}
show('<h2>Periodensystem</h2><p id="info">'+(select?q.q:'Tippe ein Element für seine Position an.')+'</p><div class="scroll"><div class="pse">'+content+'</div></div><small>Türkis · Hauptgruppen &nbsp; Grau · Nebengruppen &nbsp; Gelb · ausgelagerte Reihen</small>')}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function run(){
index=queue[pos];let i=Math.floor(index/3),s=stages[i];q=s.tasks[index%3];failed=false;answer=null
app.innerHTML=`<section class="panel"><div class="bar"><button onclick="home()">← Übersicht</button><progress max="${queue.length}" value="${pos+1}"></progress>${pos+1} / ${queue.length}</div><div class="tag">${mode||'Etappe '+numberOf(i)} · ${q.type}</div><small>${s.name} · ${chapterOf(i)<4?'Skript '+refs[chapterOf(i)]+' · S. ':'Kap. '}${s.page}</small><h2>${q.q}</h2><div id="work" class="stack"></div><div id="msg" role="status"></div><div id="actions" class="row"><button class="primary" onclick="check()">${['Erklärung','Skizze'].includes(q.type)?'Mit Lösung vergleichen':'Prüfen'}</button><button onclick="hint()">Tipp</button><button onclick="reveal()">Auflösen</button></div></section>`
let w=$('work'),a=q.a
switch(q.type){
case 'Erklärung':case 'Skizze':
if(q.extra==='text'){w.innerHTML='<textarea rows="5" placeholder="Deine Erklärung …" aria-label="Deine Erklärung"></textarea>';break}
w.innerHTML='<canvas width="1200" height="570" aria-label="Zeichenfläche"></canvas><div><button onclick="undo()">↶ Zurück</button><button onclick="clearPad()">Neu zeichnen</button><small>Oder auf Papier zeichnen und anschliessend vergleichen.</small></div>';pad();break
case 'Elementsuche':w.innerHTML='<button class="opt" onclick="table(true)">Im PSE auswählen →</button><h2 id="element"></h2>';break
case 'Formeleingabe':w.innerHTML='<input aria-label="Summenformel" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Formel eingeben"><small>Normale und tiefgestellte Ziffern sind möglich. Achte auf Gross- und Kleinschreibung.</small>';break
case 'Zahlenrätsel':w.innerHTML='<input aria-label="Zahl" type="number" inputmode="numeric" placeholder="Deine Zahl">';break
case 'Zuordnung':let choices=shuffle(a.map(t=>t.split('|')[1]));w.innerHTML=a.map(t=>'<label class="pair">'+t.split('|')[0]+'<select><option value="">Wähle …</option>'+choices.map(c=>'<option>'+c+'</option>').join('')+'</select></label>').join('');break
case 'Kugelwolken':case 'Bindungsbau':answer=Array(q.type==='Kugelwolken'?4:a.length).fill(0);builder();break
case 'Reihenfolge':answer=[];q.options=shuffle(a);if(q.options.join()==a.join())q.options.reverse();order();break
default:answer=[];w.innerHTML=(q.extra?'<small>Wähle alle passenden Aussagen.</small>':'')+shuffle([...a,...q.extra||[]]).map(t=>'<button class="opt" aria-pressed="false" onclick="choose(this)">'+t+'</button>').join('')
}goTop()}
function choose(b){if(!q.extra)answer=[];let t=b.textContent;answer=answer.includes(t)?answer.filter(x=>x!==t):answer.concat(t)
document.querySelectorAll('.opt').forEach(x=>{let v=answer.includes(x.textContent);x.classList.toggle('chosen',v);x.setAttribute('aria-pressed',v)})}
function order(){$('work').innerHTML='<small>Tippe in der richtigen Reihenfolge. Erneutes Tippen entfernt einen Schritt.</small>'+[...answer,...q.options.filter(x=>!answer.includes(x))].map(t=>`<button class="opt ${answer.includes(t)?'chosen':''}" onclick="toggleOrder(${q.options.indexOf(t)})">${answer.includes(t)?(answer.indexOf(t)+1)+'. ':'＋ '}${t}</button>`).join('')}
function toggleOrder(i){let t=q.options[i];answer=answer.includes(t)?answer.filter(x=>x!==t):answer.concat(t);order()}
function cycle(i,n){answer[i]=(answer[i]+1)%n;builder()}
function builder(){
let x=q.extra
if(q.type==='Bindungsbau')$('work').innerHTML='<small>Tippe zwischen die Atome, um die Bindungsordnung zu ändern.</small><div class="row center">'+x.map((s,i)=>s+(i<answer.length?`<button aria-label="Bindung ${i+1}, Ordnung ${answer[i]}" onclick="cycle(${i},4)">${['?','–','=','≡'][answer[i]]}</button>`:'')).join('')+'</div>'
else $('work').innerHTML='<small>Tippe auf die vier Plätze. Leer → ein Elektron → Paar → leer. Schematische Ansicht.</small><div class="cloud"><b>'+x.replace(':','')+'</b>'+answer.map((n,i)=>`<button aria-label="Platz ${i+1}, ${n} Elektronen" style="grid-area:${['1/2','2/3','3/2','2/1'][i]};${n?'border-style:solid;background:#def2e8':''}" onclick="cycle(${i},3)">${['＋','•',x.endsWith(':')?i%2?'│':'━':'••'][n]}</button>`).join('')+'</div><small style="text-align:center">'+answer.reduce((x,y)=>x+y)+' Elektronen</small>'}
let undo,clearPad
function pad(){
const c=document.querySelector('canvas'),ctx=c.getContext('2d'),history=[]
let down=false
function point(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]}
function remember(){history.push(ctx.getImageData(0,0,c.width,c.height));if(history.length>15)history.shift()}
undo=()=>{if(history.length)ctx.putImageData(history.pop(),0,0)}
clearPad=()=>{remember();ctx.clearRect(0,0,c.width,c.height)}
ctx.lineWidth=5;ctx.lineCap='round';ctx.strokeStyle='#15483f'
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);remember();down=true;let [x,y]=point(e);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+.1,y);ctx.stroke()}
c.onpointermove=e=>{if(down){ctx.lineTo(...point(e));ctx.stroke()}}
c.onlostpointercapture=c.onpointerup=()=>down=false}
function diagram(k){
let forms={s:'  ━\n• S •\n  ━',cl2:' ━  ━ \n│Cl–Cl│\n ━  ━ ',ch4:'  H\n  │\nH–C–H\n  │\n  H',ch2o:'  H ━\n  │  \nH–C=O\n    ━',eth:'H   H\n│   │\nC = C\n│   │\nH   H'}
if(k==='symbols')return '<pre>                      ━  \nLi•    •Be•    He│   │Kr│\n                      ━  </pre>'
if(k==='regions')return regions()
if(forms[k])return '<pre>'+forms[k].split('\n').map(l=>l.padEnd(Math.max(...forms[k].split('\n').map(t=>t.length)))).join('\n')+'</pre>'
if(k==='text')return ''
let svg='',circle=(x,y,r,f)=>svg+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#175849" stroke-width="2"/>`,orbit=(n,r,off=0)=>Array.from({length:n},(_,i)=>[130+r*Math.sin(i*2*Math.PI/n+off),110-r*Math.cos(i*2*Math.PI/n+off)])
if(k==='kalium'){
circle(130,110,78,'#cce7d8')
;[2,8,8,1].forEach((n,i)=>{const r=27+i*23;circle(130,110,r,'none');orbit(n,r,i*.4).forEach(p=>circle(...p,4,'#175849'))})
svg+='<text x="130" y="115" text-anchor="middle">+19</text>'
}
else if(k==='be'||k==='bor'){
orbit(k==='be'?2:3,54,k==='be'?Math.PI/2:0).forEach(p=>circle(...p,37,'white'))
circle(130,110,17,'#1e4942');circle(130,110,5,'black')
}
else if(k==='mg'||k==='phosphor'){circle(130,110,66,'#cce7d8');[2,8,k==='mg'?2:5].forEach((n,i)=>{let r=30+i*32;circle(130,110,r,'none');orbit(n,r,i).forEach(p=>circle(...p,5,'#175849'))});svg+='<text x="130" y="115" text-anchor="middle">+'+(k==='mg'?12:15)+'</text>'}
else if(k==='cl'||k==='oxygen'){orbit(4,53,.4).forEach((p,i)=>circle(...p,37,i>=(k==='cl'?1:2)?'#67bda7':'white'));circle(130,110,20,'#1e4942');circle(130,110,5,'black')}
else{let p=k==='s8'?orbit(8,90,.39):[...orbit(3,100),[130,110]];p.forEach(([x,y],i)=>p.forEach(([a,b],j)=>{if(k==='p4'?j>i:j===(i+1)%8)svg+=`<path d="M${x} ${y}L${a} ${b}" stroke="#15483f" stroke-width="3"/>`}));p.forEach(([x,y])=>{circle(x,y,15,'white');svg+=`<text x="${x}" y="${y+6}" text-anchor="middle">${k==='p4'?'P':'S'}</text>`})}
return '<svg width="260" viewBox="0 -10 260 235">'+svg+'</svg>'}
function feedback(t,warm=true){$('msg').innerHTML='<div class="feedback '+(warm?'warm':'')+'">'+t+'</div>'}
function mark(){failed=true;if(!state.again.includes(index))state.again.push(index);save()}
function hint(){mark();feedback('Tipp · '+q.h)}
function check(){
let a=q.a,ok=false,missing=false
switch(q.type){
case 'Erklärung':case 'Skizze':return reveal(true)
case 'Elementsuche':missing=!answer;ok=answer===a;break
case 'Formeleingabe':{
const raw=document.querySelector('input').value.trim()
missing=!raw
ok=raw.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c))===a;break}
case 'Zahlenrätsel':let v=document.querySelector('input').value;missing=!v;ok=Number(v)===a;break
case 'Zuordnung':let inputs=[...document.querySelectorAll('select')];missing=inputs.some(x=>!x.value);ok=inputs.every((x,i)=>x.value===a[i].split('|')[1]);if(!missing)inputs.forEach((x,i)=>x.style.borderColor=x.value===a[i].split('|')[1]?'#098362':'#c87125');break
case 'Kugelwolken':ok=answer.filter(Boolean).length===Math.min(4,a)&&answer.reduce((s,n)=>s+n)===a;break
case 'Mehrfachwahl':missing=!answer.length;ok=a.length===answer.length&&answer.every(t=>a.includes(t));break
case 'Auswahl':missing=!answer.length;ok=answer[0]===a[0];break
default:missing=answer.length<a.length||answer.includes(0);ok=answer.join('|')===a.join('|')
}
if(missing)return feedback('Ergänze noch die fehlende Eingabe.')
if(ok)return finish(true)
mark();feedback('<b>Noch ein Versuch.</b> '+q.h)}
function reveal(self=false){
if(!self)mark()
let a=q.a,sol=q.type==='Auswahl'?a[0]:q.type==='Bindungsbau'?q.extra.map((x,i)=>x+(['','–','=','≡'][a[i]]||'')).join(''):q.type==='Kugelwolken'?Math.max(0,a-4)+' doppelt, '+Math.min(a,8-a)+' einfach besetzt':Array.isArray(a)?a.map(x=>x.replace('|',' → ')).join(q.type==='Reihenfolge'?' → ':'<br>'):a
$('work').inert=true
feedback('<b>'+sol+'</b>'+(q.type==='Skizze'?diagram(q.extra):'')+'<p>'+q.e+'</p>',false)
$('actions').innerHTML=self?'<button class="primary" onclick="finish(true)">Stimmt überein</button><button onclick="finish(false)">Noch unsicher</button>':'<button class="primary" onclick="finish(false)">Für später merken →</button>'}
function finish(ok){
if(ok&&!done(index))state.done.push(index)
if(!ok)mark()
if(ok&&!failed)state.again=state.again.filter(i=>i!==index)
save();$('work').inert=true
feedback('<b>'+(ok?'✓ Gut gelöst!':'Zum Wiederholen gespeichert.')+'</b> '+q.e+(ok&&failed?'<small>Zur Festigung bleibt diese Aufgabe in der Wiederholung.</small>':''),!ok)
$('actions').innerHTML='<button class="primary" onclick="advance()">'+(pos+1<queue.length?'Weiter':'Auswertung')+' →</button>'}
function advance(){
if(++pos<queue.length)return run()
let i=Math.floor(index/3),left=queue.filter(id=>state.again.includes(id)).length
app.innerHTML=`<section class="panel"><div class="tag">${mode||'Etappe '+numberOf(i)}</div><h2>${left?'Runde beendet':i===19&&!mode?'Gipfel erreicht!':'Alles sicher gelöst!'}</h2><p>${queue.length-left} von ${queue.length} Aufgaben ohne Hilfe gelöst. ${left?left+' zur Wiederholung vorgemerkt.':'Stark gemacht.'}</p><div class="bar"><progress value="${state.done.length}" max="${route.length*3}"></progress>${state.done.length} / ${route.length*3}</div><div class="row">${!mode&&numberOf(i)<route.length?'<button class="primary" onclick="start('+route[numberOf(i)]+')">Etappe '+(numberOf(i)+1)+' starten →</button>':''}${state.again.length?'<button onclick="review()">Wiederholen</button>':''} ${mode.startsWith('Lernziel')?'<button onclick="goalMenu()">Weitere Lernziele</button>':''}<button onclick="home()">Übersicht</button></div></section>`;goTop()}
home()
