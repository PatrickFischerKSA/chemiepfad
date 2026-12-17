// Die Nummern beziehen sich auf die 36 Lernziele in der Reihenfolge des Lernzielblatts.
const exam = (() => {
const field=(label,key,options=[],points=1)=>({label,key,options,points})
const part=(title,targets,fields,prompt,criteria,solution,figure='')=>({title,targets,fields,prompt,criteria,solution,figure})
const types=['Metallbindung','Ionenbindung','Elektronenpaarbindung','Kein gebundener Verband']
const families=['Edelgase','Erdalkalimetalle','Halogene','Alkalimetalle']
const blocks=['Actinoide','Hauptgruppen','Lanthanoide','Nebengruppen']
const originalPaper=[
part('Ein unbekanntes Atom',[1,2,4,5,6],[
field('Elementsymbol bei 15 Protonen','P'),
field('Zahl der Valenzelektronen','5'),
field('Rumpfladung in Elementarladungen mit Vorzeichen','+5')],
'Zeichne das neutrale Atom im Schalenmodell auf Papier. Notiere die Schalenbelegung und begründe seine Position im PSE einschliesslich des Ordnungsprinzips.',
['Drei Schalen mit 2 | 8 | 5 Elektronen korrekt gezeichnet und beschriftet','Protonenzahl als Ordnungsprinzip sowie Periode 3 und Hauptgruppe V aus der Belegung begründet'],
'Das PSE ist nach steigender Protonenzahl geordnet. Ordnungszahl 15 gehört zu Phosphor. Das neutrale Atom hat 15 Elektronen. Innen sitzen 2 + 8 = 10, aussen bleiben 5. Der Rumpf trägt daher +15 − 10 = +5. Drei besetzte Schalen ergeben Periode 3 und fünf Valenzelektronen Hauptgruppe V (Gruppe 15).','phosphor'),
part('Fünf Stoffproben',[24,26,27],[
field('Argon (Ar)',types[3],types),field('Zink (Zn)',types[0],types),field('Calciumfluorid (CaF₂)',types[1],types),field('Methan (CH₄), innerhalb eines Teilchens',types[2],types),field('Diamant (C)',types[2],types)],
'Wähle für jede Probe die Bindungsart innerhalb der kleinsten Teilchen beziehungsweise im Gitter.',[],
'Argon liegt als Edelgas in einzelnen Atomen vor. Im Metall Zink halten bewegliche Elektronen die positiven Atomrümpfe zusammen. Im Salz CaF₂ ziehen sich Ca²⁺ und F⁻ im Verhältnis 1 : 2 an. In Methan teilen C und H Elektronenpaare in abgegrenzten Molekülen. Diamant hat ebenfalls Elektronenpaarbindungen, aber seine C-Atome bilden ein durchgehendes Atomgitter.'),
part('Zwei Versuche mit Elektronen',[11,12,13,14],[],
'In einer Kathodenstrahlröhre dreht sich ein Flügelrad. In einem zweiten Versuch treffen Elektronen einzeln hinter einem Doppelspalt auf einen Schirm. Ihr Weg wird nicht gemessen. Deute die Drehung im Skriptmodell, beschreibe Einzelereignis und Gesamtbild und erkläre den Welle-Teilchen-Dualismus.',
['Drehung mit Impulsübertragung bewegter Elektronen gedeutet','Einen einzelnen lokalisierten Treffer beschrieben','Streifen mit vielen und wenigen Treffern beschrieben','Interferenz durch Überlagerung im Wellenmodell erklärt','Dualismus definiert und die Grenze jeweils eines klassischen Modells benannt'],
'Im Teilchenbild können auftreffende Elektronen Impuls auf die Flügel übertragen. Die Drehung allein beweist diese Deutung nicht eindeutig. Am Schirm erscheint jedes Elektron als einzelner Treffer. Nach vielen Treffern zeigen sich abwechselnd dichte und dünne Streifen. Die Wahrscheinlichkeitsamplituden der beiden Wege verstärken oder schwächen sich je nach Ort. Diese Interferenz erfordert das Wellenbild. Welle-Teilchen-Dualismus bedeutet, dass Elektronen je nach Versuch Eigenschaften beider klassischen Bilder zeigen. Keines allein beschreibt alle Beobachtungen.'),
part('Orientierung im PSE',[7,8,9],[
...['I (ohne H)','II','VII','VIII'].map((g,i)=>field('Hauptgruppe '+g,families[[3,1,2,0][i]],families,.5)),
...['Ni','Ce','Br','Pu'].map((g,i)=>field('Bereich von '+g,blocks[[3,2,1,0][i]],blocks,.5))],
'Skizziere auf Papier, wo Metalle, Halbmetalle und Nichtmetalle liegen. Markiere auch die Sonderstellung von H.',
['Metallbereich, Übergangstreppe und Nichtmetallbereich einschliesslich H richtig eingezeichnet'],
'Die Alkalimetalle stehen in I unter H, die Erdalkalimetalle in II. Rechts folgen in VII die Halogene und in VIII die Edelgase. Ni liegt im mittleren Block, Br rechts in den Hauptgruppen. Ce gehört zur oberen ausgelagerten Reihe, Pu zur unteren. Metalle liegen vor allem links und in der Mitte, Halbmetalle wie Si entlang der Übergangstreppe. Nichtmetalle liegen vor allem rechts oben. H ist trotz seiner Position links ein Nichtmetall.','regions'),
part('Vom Orbital zum Modell',[15,16,17,18,19,20],[],
'Erkläre in eigenen Worten die Elektronenwolke und die Bedeutung ihrer Dichte. Zeichne dann die Valenzwolken eines O-Atoms auf Papier. Kennzeichne die Belegung und begründe sie mit Pauli, Hund und der gegenseitigen Abstossung.',
['Nachweiswahrscheinlichkeit und räumliche Ladungsverteilung ohne feste Bahn erklärt','Vier Wolken mit insgesamt sechs Elektronen, davon zwei Paare und zwei einzelne Elektronen gezeichnet','Pauli korrekt genannt und angewendet','Hund korrekt genannt und angewendet','Tetraeder mit maximalem Abstand wegen gegenseitiger Abstossung begründet'],
'Im Wolkenmodell beschreibt die Wolke die räumliche Verteilung der Nachweiswahrscheinlichkeit. In dichteren Bereichen ist ein Nachweis wahrscheinlicher. Die Ladung erscheint verteilt, eine feste Bahn ist nicht vorgegeben. O hat sechs Valenzelektronen. Nach Hund besetzt zunächst je ein Elektron jede der vier Wolken. Die beiden übrigen bilden zwei Paare. Nach Pauli passen höchstens zwei Elektronen in eine Wolke. Die negativen Wolken stossen sich ab und richten sich zu den Ecken eines Tetraeders aus. Die Abbildung ist eine Projektion. Dunkle Wolken stehen hier für Paare.','oxygen'),
part('Vergleich im Periodensystem',[1,3,10],[
field('Grösserer Atomradius in Periode 3','Na',['Cl','Na']),
field('Stärkerer Metallcharakter in Hauptgruppe I','K',['K','Na'])],
'Definiere Atomrumpf, Valenzschale und Valenzelektronen. Begründe beide Vergleiche mit Schalen und Rumpfladung. Weshalb reagieren Na und K ähnlich?',
['Alle drei Begriffe richtig definiert','Na und Cl über gleiche Schalenzahl und steigende Rumpfladung erklärt','Na und K über gleiche Rumpfladung, zusätzlichen Abstand und ein gleichartiges Aussenelektron verglichen'],
'Die äusserste besetzte Schale ist die Valenzschale, ihre Elektronen sind die Valenzelektronen. Kern und innere Elektronen bilden den Atomrumpf. Na und Cl haben drei Schalen. Die Rumpfladung steigt von +1 auf +7. Die stärkere Anziehung macht Cl kleiner. Na und K haben je ein Valenzelektron und reagieren deshalb ähnlich. Bei gleicher Rumpfladung +1 besitzt K eine Schale mehr. Es gibt das weiter entfernte Elektron leichter ab und hat stärkeren Metallcharakter.'),
part('Bindung unter der Lupe',[24,25,28,29,30],[
field('Zahl gemeinsamer Elektronenpaare im HCl-Molekül','1'),
field('Zahl freier Elektronenpaare am gebundenen Cl','3')],
'Definiere chemische Bindung. Erkläre ausgehend von getrennten H- und Cl-Atomen, wie HCl entsteht, welche Schalenbelegung beide Partner erreichen und weshalb stabile Atomverbände häufig sind.',
['Bindung als zusammenhaltende Wechselwirkung definiert und Wolkenüberlappung beschrieben','Paar für beide gezählt und Duett bzw. Oktett zugeordnet','Energieabsenkung gegenüber getrennten Atomen und Energieabgabe erklärt'],
'Eine chemische Bindung ist die Wechselwirkung, die Atome oder Ionen in einem Verband zusammenhält. Die einfach besetzten Wolken von H und Cl überlappen. Jedes Atom steuert ein Elektron bei. Das gemeinsame Paar zählt für H als Duett wie bei He, für Cl zusammen mit drei freien Paaren als Oktett wie bei Ar. Beide Kerne ziehen die gemeinsame Elektronendichte an. Beim Übergang zum stabilen Bindungsabstand sinkt die Gesamtenergie und Energie wird frei. Das begünstigt die Bildung von Verbänden.'),
part('Lewis als Kurzschrift',[21,22,23],[],
'Zeichne auf Papier die Lewis-Symbole der einzelnen Atome B, F, He und Ar. Erkläre, wie man aus einem Kugelwolkenmodell diese Kurzschrift gewinnt und was dabei verloren geht.',
['B mit drei getrennten Punkten','F mit drei Strichen und einem Punkt','He mit genau einem Strich','Ar mit vier Strichen','Rumpf, einfache und doppelte Besetzung übersetzt und fehlende Raumdarstellung genannt'],
'Das Symbol steht für den Atomrumpf. Eine einfach besetzte Wolke wird zum Punkt, eine doppelte zum Strich. Die räumliche Gestalt ist nicht direkt sichtbar. B hat drei einzelne Elektronen, F sieben Elektronen als drei Paare und ein einzelnes. Bei He ist nur die K-Schale mit zwei Elektronen voll. Ar hat acht Aussenelektronen. Gedrehte Darstellungen sind gleichwertig.','lewis'),
part('Formeln aus Bindungswerten',[1,30,31,32],[
field('Bindungswert von N in einfachen neutralen Molekülen','3'),
field('Summenformel aus einem N und genügend F, N zuerst','NF3'),
field('Summenformel aus einem C und genügend H, C zuerst','CH4')],
'Leite beide Summenformeln aus den einfach besetzten Wolken ab. Definiere Elementarstoff und Verbindung anhand von F₂ und deiner Stickstoffverbindung.',
['Für beide Formeln die Zahl einfach besetzter Wolken aller Partner korrekt verwendet','Beide Stoffbegriffe über die Anzahl der Atomsorten definiert und richtig zugeordnet'],
'N hat drei einfach besetzte Wolken, F jeweils eine. Drei F decken die drei Bindungen von N ab, also NF₃. C hat vier einzelne Elektronen, H eines. Vier C–H-Bindungen ergeben CH₄. Das erfüllt die Oktette von N, F und C sowie das Duett von H. F₂ ist ein Elementarstoff mit einer einzigen Atomsorte. NF₃ ist eine Verbindung aus zwei chemisch verbundenen Atomsorten.'),
part('Mehrfachbindungen im Vergleich',[30,33],[
field('Bindungsordnung in O₂','2'),field('Bindungsordnung in N₂','3'),
field('Anzahl freier Elektronenpaare im gesamten N₂-Molekül','2')],
'Erkläre für beide Moleküle, wie aus den einfach besetzten Wolken die jeweilige Bindungsordnung folgt. Kontrolliere die Elektronenzahl um jedes Atom.',
['O₂ mit zwei gemeinsamen und je zwei freien Paaren begründet','N₂ mit drei gemeinsamen und je einem freien Paar begründet'],
'Bei O sind zwei Wolken einfach besetzt. Beide Atome teilen deshalb zwei Paare, es entsteht O=O. Zwei freie und zwei gemeinsame Paare ergeben je acht Elektronen. N hat drei einfach besetzte Wolken. Drei gemeinsame Paare bilden N≡N. Pro N bleibt ein freies Paar, also zwei freie Paare im Molekül. Für das Oktett zählt jedes gemeinsame Paar an beiden Partnern.'),
part('Grenzen einer Modellregel',[34,35],[
field('Periode, deren Atome im Skript typischerweise Mehrfachbindungen bilden','2')],
'Eine Schülerin erwartet bei zwei C-Atomen vier gleichzeitige Bindungen. Widerlege dies im Tetraedermodell. Begründe die Periodenregel und prüfe sie an S=C=S.',
['Drei einander zugewandte Ecken und die abgewandte vierte Ecke beschrieben','Zu starke Kernabstossung bei noch weiterer Annäherung erklärt','Kleine Atome und wirksame gleichzeitige Überlappung verknüpft','Schwefel aus Periode 3 als Ausnahme von der Faustregel erkannt'],
'Bei zwei einander zugewandten Tetraederflächen zeigen drei Ecken zum jeweiligen Partner. Die vierte zeigt weg. Für vier Überlappungen müssten die Kerne im Modell so nahe zusammenrücken, dass ihre gegenseitige Abstossung zu gross wäre. Kleine Atome der zweiten Periode wie C, N und O können mehrere Wolken gut überlappen. In CS₂ geht jedoch S aus Periode 3 eine Doppelbindung ein. Die Periodenregel ist eine Faustregel und die Grenze von drei Bindungen gilt hier im behandelten Modell.'),
part('Zwei räumliche Rätsel',[31,36],[
field('Zahl aller P–P-Bindungen in einem P₄-Molekül','6'),
field('Zahl aller S–S-Bindungen in einem S₈-Molekül','8')],
'Zeichne die Gerüste von weissem Phosphor P₄ und Ringschwefel S₈ auf Papier. Beschreibe die räumliche Gestalt und leite die Bindungszahlen über die Nachbarn ab.',
['P₄ als Tetraeder mit allen sechs Kanten gezeichnet','S₈ als geschlossenen Achterring gezeichnet und räumliche Kronenform genannt','Beide Bindungszahlen über Nachbarzahlen ohne Doppelzählung berechnet'],
'Jedes der vier P-Atome ist dreibindig und mit allen drei anderen verbunden. Die sechs Kanten bilden einen Tetraeder. 4 × 3 ÷ 2 = 6. Jedes S ist zweibindig. Acht S bilden einen geschlossenen, räumlich gewellten Ring in Kronenform. 8 × 2 ÷ 2 = 8. Jede Bindung wurde an beiden Enden gezählt, daher die Division durch zwei. Die zweite Skizze zeigt die Aufsicht.','both')
]
const bank=createExamPool(originalPaper,field,types,families,blocks)
const poolSize=bank.flat().length
const key='chemieExamV1',historyKey=key+'History'
let data, timer, storageOK=true
try{data=JSON.parse(localStorage.getItem(key))}catch{storageOK=false}
// Bestehende Prüfungen vor Einführung des Pools in Originalreihenfolge übernehmen.
let previous=data?.selection
if(data&&!previous){
 previous={used:bank.map(()=>[0]),order:bank.map((_,i)=>i),attempt:1}
 data.selection=previous
}
if(!previous)try{previous=JSON.parse(localStorage.getItem(historyKey))}catch{storageOK=false}
let papers=data?selectedExam(bank,previous):originalPaper
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pts=v=>String(v).replace('.',',')
const value=(i,j)=>data.answers[i+'-'+j]??''
const correct=(i,j)=>value(i,j).trim().replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c))===papers[i].fields[j].key
const total=p=>p.fields.reduce((n,f)=>n+f.points,0)+p.criteria.length
const max=papers.reduce((n,p)=>n+total(p),0)
const goalCount=new Set(papers.flatMap(p=>p.targets)).size
const active=()=>data&&!data.end
const expired=()=>active()&&data.limit&&Date.now()>=data.limit
const completeAt=i=>papers[i].fields.every((_,j)=>value(i,j).trim())&&(!papers[i].criteria.length||value(i,'text').trim())
function saveExam(){
try{localStorage.setItem(key,JSON.stringify(data))}catch{storageOK=false}
if(!storageOK&&$('storage'))$('storage').textContent='Keine lokale Speicherung möglich. Lass diesen Tab geöffnet.'
}
function header(locked){
$('review').hidden=locked
document.querySelector('.logo').disabled=locked
document.body.classList.toggle('testing',locked)
}
function open(){
if(data){if(data.end)results();else render();return}
show(`<div class="tag">Probeklausur · HS26</div><h2>Bereit für die Prüfung?</h2>
<p>Versuch ${(previous?.attempt||0)+1} · 12 aus ${poolSize} Aufgabenvarianten · ${max} Punkte · ${goalCount} Lernziele. Pro Themenbereich erhältst du eine Aufgabe. In diesem Browser werden erst alle zehn Varianten eines Bereichs genutzt, bevor eine wiederkehrt. Plane fünf Minuten pro Aufgabe ein.</p>
<ul><li>Lege Papier, Stift, Farbstifte und Taschenrechner bereit. Das PSE kannst du oben öffnen.</li><li>Bearbeite die Aufgaben in beliebiger Reihenfolge. Schreibe Zahlen ohne Einheit und Formeln mit korrekter Gross- und Kleinschreibung.</li><li>Erst nach Abgabe siehst du die Musterlösungen. 25 Punkte werden automatisch bewertet. Für Texte und Zeichnungen vergibst du bis zu 35 Punkte mit dem Raster.</li></ul>
<p>Der Countdown läuft auch bei geschlossenem Tab. Nach Ablauf wird der gespeicherte Stand beim nächsten Öffnen ausgewertet. Ohne Countdown gibst du selbst ab.</p>
<div class="row examActions"><button class="primary" onclick="exam.begin(true)">60 Minuten starten</button><button class="opt" onclick="exam.begin(false)">Ohne Zeitlimit</button></div>`)
}
function begin(timed){
modal.close()
const now=Date.now()
previous=drawExam(bank,previous,shuffle)
papers=selectedExam(bank,previous)
data={selection:previous,start:now,limit:timed?now+3600000:0,i:0,answers:{},flags:{},grades:{}}
saveExam();render()
}
function updateNav(){
$('questions').innerHTML=papers.map((p,i)=>`<button aria-label="Aufgabe ${i+1} ${completeAt(i)?'ausgefüllt':'offen'}" class="${data.i===i?'current':completeAt(i)?'filled':''}" onclick="exam.jump(${i})">${i+1}${data.flags[i]?' ⚑':''}</button>`).join('')
$('openCount').textContent=papers.filter((_,i)=>!completeAt(i)).length+' offen'
}
function tick(){
if(expired()){submit();return}
if(!$('clock'))return
let s=Math.ceil((data.limit-Date.now())/1000)
$('clock').textContent=data.limit?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'Ohne Zeitlimit'
$('clock').style.color=data.limit&&s<=300?'#a13d27':''
}
function put(j,v){
if(!active())return
if(expired()){submit();return}
data.answers[data.i+'-'+j]=v;saveExam();updateNav()
}
function jump(i){if(!active())return;data.i=i;saveExam();render()}
function flag(){data.flags[data.i]=!data.flags[data.i];saveExam();updateNav();$('flag').textContent=data.flags[data.i]?'⚑ Markiert':'⚐ Markieren'}
function render(){
if(expired()){submit();return}
header(true)
const i=data.i,p=papers[i]
app.innerHTML=`<section class="panel exam"><div class="row"><b class="tag">Prüfung · <span id="openCount"></span></b><div class="spacer"></div><strong id="clock"></strong><button class="opt" onclick="exam.confirmEnd()">Abgeben</button></div>
<div id="questions"></div><small id="storage">Grün = ausgefüllt · Antworten werden in diesem Browser gespeichert.</small>
<div class="row sectionHead"><b>Aufgabe ${i+1} / 12 · 5 Punkte</b><div class="spacer"></div><button id="flag" onclick="exam.flag()">${data.flags[i]?'⚑ Markiert':'⚐ Markieren'}</button></div>
<h2>${p.title}</h2>${!p.criteria.length?'<p>'+p.prompt+'</p>':''}
${p.fields.map((f,j)=>`<label class="examField"><span>${f.label} <small>${pts(f.points)} P.</small></span>${f.options.length?`<select onchange="exam.put(${j},this.value)"><option value="">Wählen …</option>${f.options.map(o=>`<option ${value(i,j)===o?'selected':''}>${o}</option>`).join('')}</select>`:`<input autocomplete="off" autocapitalize="off" spellcheck="false" oninput="exam.put(${j},this.value)" value="${esc(value(i,j))}">`}</label>`).join('')}
${p.criteria.length?`<label class="written">${p.prompt} <b>(${p.criteria.length} P.)</b><textarea rows="6" placeholder="Deine Antwort oder Vermerk für die Zeichnung auf Papier …" oninput="exam.put('text',this.value)">${esc(value(i,'text'))}</textarea></label>`:''}
<div class="row"><button ${i?'':'disabled'} onclick="exam.jump(${i-1})">← Zurück</button><div class="spacer"></div><button class="primary" onclick="${i===11?'exam.confirmEnd()':'exam.jump('+(i+1)+')'}">${i===11?'Abgabe prüfen':'Weiter →'}</button></div></section>`
clearInterval(timer);updateNav();saveExam();timer=setInterval(tick,500);tick();goTop()
}
function confirmEnd(){
const missing=papers.flatMap((_,i)=>completeAt(i)?[]:[i+1])
const flags=papers.flatMap((_,i)=>data.flags[i]?[i+1]:[])
show(`<h2>Prüfung abgeben?</h2><p>${missing.length?'Noch unvollständig · '+missing.join(', '):'Alle Felder sind ausgefüllt.'}</p><p>${flags.length?'Markiert · '+flags.join(', '):''}</p><p>Danach kannst du deine Antworten nicht mehr ändern. Halte deine Skizzen für die Korrektur bereit.</p><div class="row examActions"><button class="opt" onclick="modal.close()">Weiterarbeiten</button><button class="primary" onclick="exam.submit()">Endgültig abgeben</button></div>`)
}
function submit(){
if(!active())return
data.end=expired()?data.limit:Date.now()
clearInterval(timer);modal.close();saveExam();results()
}
function figure(k){
if(!k)return ''
if(typeof k==='object')return examDiagram(k)
if(k==='both')return diagram('p4')+diagram('s8')
if(k==='lewis')return '<pre>  •      ━              ━  \n• B •   │F •   He│     │Ar│\n         ━              ━  </pre>'
return diagram(k)
}
function score(i){
const p=papers[i],auto=p.fields.reduce((n,f,j)=>n+(correct(i,j)?f.points:0),0)
const manual=p.criteria.reduce((n,_,j)=>n+(data.grades[i+'-'+j]===1?1:0),0)
const open=p.criteria.filter((_,j)=>data.grades[i+'-'+j]===undefined).length
return {auto,manual,open}
}
function recalc(){
let earned=0,pending=0,automatic=0
papers.forEach((p,i)=>{
let {auto,manual,open}=score(i)
earned+=auto+manual;pending+=open;automatic+=auto
$('points'+i).textContent=pts(auto+manual)+' / 5'+(open?' · '+open+' offen':'')
})
$('result').innerHTML=`<b>${pending?'Zwischenstand':'Endergebnis'} · ${pts(earned)} / ${max} Punkte</b><progress max="${max}" value="${earned}"></progress><small>${pts(automatic)} automatisch + ${pts(earned-automatic)} selbst vergeben · ${pending?pending+' Kriterien offen':pts(Math.round(earned/max*1000)/10)+' %'}</small>`
$('pending').hidden=!pending
}
function grade(k,v){data.grades[k]=Number(v);saveExam();recalc()}
function nextPending(){
const node=[...document.querySelectorAll('.criterion')].find(x=>!x.querySelector(':checked'))
if(node){node.closest('details').open=true;node.scrollIntoView({block:'center'})}
}
function results(){
clearInterval(timer);header(false)
app.innerHTML=`<section class="panel exam"><div class="tag">Versuch ${data.selection.attempt} · Abgegeben · ${Math.ceil((data.end-data.start)/60000)} Min. ${data.limit&&data.end===data.limit?'· Zeit abgelaufen':''}</div>
<h2>Auswertung und Lösungen</h2><div id="result"></div>
<p>Vergleiche deine Antworten und Skizzen mit der Lösung. Wähle für jedes Kriterium 1 Punkt, wenn es vollständig erfüllt ist, sonst 0. Gleichwertige Formulierungen zählen. Fehlende Antworten erhalten 0 Punkte.</p>
<div class="row examActions"><button id="pending" class="primary" onclick="exam.nextPending()">Zum offenen Kriterium ↓</button><button onclick="window.print()">Alle Lösungen drucken</button></div>
${papers.map((p,i)=>`<details class="solution" ${i===0?'open':''}><summary>${i+1}. ${p.title} <small id="points${i}"></small></summary>
${p.fields.map((f,j)=>`<div class="marked"><b>${f.label}</b><br>${correct(i,j)?'✓':'✗'} Deine Antwort · ${esc(value(i,j))||'–'} · ${correct(i,j)?pts(f.points):0} / ${pts(f.points)} P.<br>Richtig · ${f.key}</div>`).join('')}
<p>${p.prompt}</p>${p.criteria.length?`<div class="own"><b>Deine Antwort</b><div>${esc(value(i,'text'))||'Keine Texteingabe'}</div></div>`:''}
<div class="feedback"><h3>Musterlösung</h3>${figure(p.figure)}<p>${p.solution}</p></div>
${p.criteria.map((c,j)=>{const k=i+'-'+j;return `<fieldset class="criterion"><legend>${c}</legend>${[0,1].map(v=>`<label><input type="radio" name="grade${k}" ${data.grades[k]===v?'checked':''} onchange="exam.grade('${k}',${v})"> ${v} P.</label>`).join('')}</fieldset>`}).join('')}
<small>Lernziele aus dem Lernzielblatt · ${p.targets.join(', ')}</small></details>`).join('')}
<div class="row examActions"><button class="primary" onclick="home()">Zum Lernpfad</button><button onclick="exam.reset()">Erneut antreten</button></div></section>`
recalc();goTop()
}
function reset(){
show('<h2>Neuen Versuch vorbereiten?</h2>Die bisherige Prüfung und die Bewertung werden gelöscht. Der Lernpfad bleibt erhalten. Du erhältst zwölf andere Aufgaben zu denselben Lernzielen.<div class="row examActions"><button onclick="modal.close()">Abbrechen</button><button class="primary" onclick="exam.clear()">Neu zusammenstellen</button></div>')
}
function clear(){
 if(active())return
 data=null
 try{localStorage.setItem(historyKey,JSON.stringify(previous));localStorage.removeItem(key)}catch{storageOK=false}
 modal.close();home();open()
}
window.addEventListener('beforeprint',()=>document.querySelectorAll('.solution').forEach(el=>{el.dataset.open=el.open;el.open=true}))
window.addEventListener('afterprint',()=>document.querySelectorAll('.solution').forEach(el=>el.open=el.dataset.open==='true'))
return {open,begin,put,jump,flag,confirmEnd,submit,grade,nextPending,reset,clear,active,
label:()=>data?data.end?'Prüfungsauswertung öffnen':'Prüfung fortsetzen':'Prüfungssimulation · 60 Min. →'}
})()
