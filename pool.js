// Jede Zeile hat eine stabile Position. Alte Versionen verwenden Variante 0.
function createExamPool(base,field,types,families,blocks){
const bank=base.map(p=>[p])
function add(i,title,fields,prompt,criteria,solution,figure=''){
  bank[i].push({...base[i],title,fields,prompt,criteria,solution,figure})
}
const num=(label,n)=>field(label,String(n))
const list=(names)=>names.split(' ')
const elements=list('– H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca')
const roman=list('– I II III IV V VI VII VIII')
const rotate=(a,n)=>a.slice(n%a.length).concat(a.slice(0,n%a.length))

// Schalenmodelle
;[6,9,11,12,13,14,16,17,20].forEach((z,i)=>{
 const shells=z<=10?[2,z-2]:z<=18?[2,8,z-10]:[2,8,8,2]
 const v=shells.at(-1),s=elements[z],r=shells.length
 const clue=[z+' Protonen',z+' Elektronen im neutralen Atom','Kernladung +'+z][i%3]
 add(0,'Atomsteckbrief · '+clue,[
 field('Elementsymbol',s),i%2?num('Zahl der inneren Elektronen',z-v):num('Zahl der Valenzelektronen',v),field('Rumpfladung mit Vorzeichen','+'+v)],
 'Skizziere das neutrale Atom auf Papier und markiere den Rumpf. Gib die Elektronenverteilung und die Zahl der Valenzelektronen an. Erkläre das Ordnungsprinzip des PSE und leite Periode und Hauptgruppe ab.',
 ['Schalenbelegung '+shells.join(' | ')+' gezeichnet, Rumpf markiert und '+v+' Valenzelektronen angegeben','Protonenzahl als Ordnungsprinzip genannt und Periode '+r+' sowie Hauptgruppe '+roman[v]+' begründet'],
 'Die Ordnungszahl entspricht der Protonenzahl. Beim neutralen Atom ist auch die Elektronenzahl gleich gross. Zu '+z+' gehört '+s+'. Die Verteilung von innen nach aussen ist '+shells.join(' | ')+'. Die '+(z-v)+' inneren Elektronen schirmen einen Teil der Kernladung ab. Die Rumpfladung ist +'+z+' − '+(z-v)+' = +'+v+'. Die '+r+' besetzten Schalen ergeben Periode '+r+', die '+v+' äusseren Elektronen Hauptgruppe '+roman[v]+'.',{shells,z})
})

// Fünf Klassen in wechselnden Proben
const samples=[
 list('He Ne Kr Xe Ar He Ne Kr Xe'),
 list('Cu Al Fe Ag Mg Au Sn Ni Pt'),
 list('NaCl KBr MgO NaF CaCl₂ LiF MgCl₂ NaBr K₂O'),
 list('H₂O CO₂ N₂ NH₃ O₂ Cl₂ H₂ HCl F₂'),
 ['Diamant','Siliciumcarbid (SiC)','Quarz (SiO₂)','Diamant','Quarz (SiO₂)','Siliciumcarbid (SiC)','Quarz (SiO₂)','Diamant','Siliciumcarbid (SiC)']
]
const classes=['Edelgas','Metall','Salz','Molekularer Stoff','Atomgitterstoff']
const combinations=classes.map((c,j)=>c+' · '+types[[3,0,1,2,2][j]])
const names=['Lager A','Mineraliensammlung','Probenkoffer','Stoffarchiv','Unbeschriftete Flaschen','Laborinventar','Schauvitrine','Stoffkartei','Materialtest']
names.forEach((name,i)=>{
 const rows=samples.map(a=>a[i]),order=rotate([2,4,0,3,1],i)
 const labels=rows.map((s,j)=>s+(i%2?' · Klasse und Bindung':j===3?' · Bindung im Molekül':' · Bindung im Verband'))
 add(1,name,order.map(j=>i%2?field(labels[j],combinations[j],combinations):field(labels[j],types[[3,0,1,2,2][j]],types)),
 'Ordne jeder Probe die geforderte Bindungsart und gegebenenfalls die Stoffklasse zu. Betrachte die reinen Stoffe und die Bindungen innerhalb der Teilchen bzw. Gitter.',[],
 rows[0]+' ist ein Edelgas und liegt als Einzelatome vor. Im Metall '+rows[1]+' sorgen bewegliche Elektronen für die Metallbindung. '+rows[2]+' ist ein Salz aus entgegengesetzt geladenen Ionen. Sie bilden ein Ionengitter. '+rows[3]+' besteht aus abgegrenzten Molekülen mit Elektronenpaarbindungen. In '+rows[4]+' setzen sich Elektronenpaarbindungen dagegen in einem ausgedehnten Atomgitter fort.')
})

// Jede Aufgabe verknüpft beide Experimente mit einer anderen Deutungsfrage.
const experiments=[
 ['Ein Elektron nach dem anderen','Jemand behauptet, die Streifen entstünden nur durch Zusammenstösse verschiedener Elektronen. Beurteile dies.','Auch bei einzeln ausgesandten Elektronen entsteht mit der Zeit Interferenz. Zusammenstösse verschiedener Elektronen sind dafür nicht nötig.'],
 ['Eine schwächere Quelle','Was ändert sich bei geringerer Strahlintensität und unveränderter Energie am Doppelspalt?','Pro Sekunde kommen weniger Treffer an. Bei unveränderter Anordnung bleibt die Verteilung nach genügend Treffern gleich.'],
 ['Ein Spalt wird abgedeckt','Vergleiche das Bild bei einem und bei zwei offenen Spalten.','Bei nur einem offenen Spalt ist weiterhin Beugung möglich, aber das Interferenzmuster der beiden Wege entfällt.'],
 ['Eine Kamera am Spalt','Eine Messung verrät zuverlässig den gewählten Spalt. Welche Änderung erwartest du?','Mit vollständiger Weginformation verschwindet die Interferenz zwischen den beiden Wegen.'],
 ['Dunkle Streifen','Erkläre, warum ein Bereich trotz zweier offener Spalte fast keine Treffer zeigen kann.','An einem Minimum können sich die beiden Wahrscheinlichkeitsamplituden weitgehend gegenseitig aufheben.'],
 ['Ein einzelner Lichtpunkt','Eine Aufnahme zeigt nur einen Auftreffpunkt. Belegt sie bereits einen bestimmten Weg durch einen Spalt?','Ein lokaler Treffer zeigt den Nachweisort. Aus diesem allein ergibt sich kein bestimmter Weg.'],
 ['Zwei Lücken, zwei Linien?','Ein Schüler zeichnet hinter dem Doppelspalt genau zwei schmale Linien. Was übersieht er?','Ein rein geradliniges Flugbahnmodell vernachlässigt Beugung und Überlagerung. Viele Maxima und Minima sind möglich.'],
 ['Eine geteilte Ladung?','Eine Schülerin vermutet, dass jedes Elektron als zwei halbe Ladungen auf dem Schirm ankommt. Prüfe das.','Ein einzelner Nachweis betrifft ein ganzes Elektron. Die Überlagerung betrifft Wahrscheinlichkeitsamplituden.'],
 ['Der Nachweisfilm','Ein Film zeigt nach zehn Treffern noch keine erkennbaren Streifen. Widerspricht das der Wellenbeschreibung?','Wenige zufällige Treffer lassen noch keine zuverlässige Verteilung erkennen. Erst viele Treffer machen die Struktur sichtbar.']
]
experiments.forEach(([title,problem,reason])=>add(2,title,[],
 problem+' Beschreibe den Doppelspalt ohne Wegmessung bei einzelnen und vielen Treffern. Stelle ihm das Flügelrad in der Kathodenstrahlröhre gegenüber und definiere den Welle-Teilchen-Dualismus.',
 ['Drehung des Flügelrads durch Impulsübertragung im Teilchenbild gedeutet','Lokalisierte Treffer und Streifenmuster nach vielen Nachweisen unterschieden','Interferenz im Wellenbild erklärt','Dualismus und Grenzen der klassischen Modelle erläutert',reason],
 reason+' Ohne Wegmessung sieht man einzelne lokale Treffer. Viele Treffer ergeben dichte und dünne Streifen, weil sich die Amplituden der beiden Wege je nach Ort verstärken oder abschwächen. Beim rotierenden Flügelrad kann man im Skriptmodell die mechanische Wirkung durch Impulsübertragung bewegter Elektronen deuten. Die Rotation allein ist kein eindeutiger Beweis. Dualismus bedeutet, dass Elektronen je nach Versuch wellenartige oder teilchenartige Eigenschaften zeigen. Kein einzelnes klassisches Bild erklärt beide Versuche vollständig.'))

// PSE
const positions=[list('Th Am Cm Np Pa Bk Cf Es Fm'),list('Ca Si F Al K N Li O Mg'),list('Pr Nd Sm Eu Gd Tb Dy Er Yb'),list('Fe Cr Co Cu V Ti Mn Ag W')]
const landmarks=list('Si B Ge As Si Ge B Si As')
landmarks.forEach((el,i)=>{
 const groupLabels=['VIII','II','VII','I (ohne H)']
 const indices=rotate([1,3,0,2],i)
 const fields=indices.map(j=>field('Familie der Hauptgruppe '+groupLabels[j],families[j],families,.5))
 const loc=rotate([3,1,2,0],i+1).map(j=>field('Position von '+positions[j][i],blocks[j],blocks,.5))
 add(3,'PSE-Karte rund um '+el,i%2?[...fields,...loc]:[...loc,...fields],
 'Skizziere die Bereiche von Metallen, Halbmetallen und Nichtmetallen im PSE. Markiere '+el+' und H und ordne sie ein.',
 ['Metallbereich, Übergangstreppe mit '+el+' und Nichtmetalle einschliesslich H richtig markiert'],
 'I ohne H umfasst Alkalimetalle, II Erdalkalimetalle, VII Halogene und VIII Edelgase. '+positions[1][i]+' liegt in einer Hauptgruppe, '+positions[3][i]+' im mittleren Block. '+positions[2][i]+' gehört zu den Lanthanoiden der oberen, '+positions[0][i]+' zu den Actinoiden der unteren ausgelagerten Reihe. Links und mittig liegen überwiegend Metalle. '+el+' ist ein Halbmetall an der Treppe zu den Nichtmetallen rechts oben. Auch H links oben ist ein Nichtmetall.','regions')
})

// Wolkenmodelle
;[['Be',2],['B',3],['C',4],['N',5],['F',7],['Ne',8],['Si',4],['P',5],['S',6]].forEach(([s,v],i)=>{
 const n=Math.min(4,v),pairs=v-n,single=n-pairs
 const shape=n===2?'einander gegenüber (180°)':n===3?'in einer Ebene mit 120° Abstand':'zu den vier Ecken eines Tetraeders'
 const issue=['Eine Wolke sei eine feste Kreisbahn.','Dunklere Bereiche einer Dichtekarte enthielten immer mehrere Elektronen.','Ein Wolkenbild zeige den exakten Ort eines Elektrons.'][i%3]
 add(4,'Wolkenmodell von '+s,[],
 'Beurteile diese Aussage über ein einzelnes Elektron. „'+issue+'“ Erkläre die Elektronenwolke. Zeichne die Valenzwolken von '+s+' und begründe Besetzung und räumliche Anordnung mit Pauli, Hund und Abstossung.',
 ['Aussage korrigiert und räumliche Ladungsverteilung als Wahrscheinlichkeitsbild erklärt',n+' Wolken mit '+single+' Einzelbesetzungen und '+pairs+' Paaren gezeichnet','Pauli mit höchstens zwei Elektronen pro Wolke erklärt','Hund auf die Verteilung angewandt','Gegenseitige Abstossung und Geometrie erklärt'],
 'Die Aussage ist falsch. Die Dichtekarte eines Elektrons beschreibt seine räumlich verteilte Ladung und die Wahrscheinlichkeit eines Nachweises, keine Bahn und keinen festen Ort. Auch ein einziges Elektron hat Bereiche höherer Dichte. '+s+' besitzt '+v+' Valenzelektronen. Nach Hund werden gleichwertige Plätze zuerst einzeln besetzt. Nach Pauli passen höchstens zwei Elektronen in eine Wolke. Es bleiben '+single+' einfach und '+pairs+' doppelt besetzte Wolken. Um die Abstossung zu minimieren, richten sich die besetzten Wolken möglichst weit voneinander entfernt aus, hier '+shape+'. Die Skizze ist eine Projektion. Gefüllte Kreise stehen für Paare.',{n,pairs})
})

// Radius und Metallcharakter
;[['Li','F','Na'],['Be','O','Mg'],['Mg','S','Ca'],['Na','Si','K'],['Li','C','K'],['Be','N','Ca'],['Mg','Cl','Ca'],['Na','Al','K'],['Li','B','Na']].forEach(([a,b,c],i)=>{
 const val=x=>{let z=elements.indexOf(x);return z-(z<=10?2:10)}
 add(5,'Dreiervergleich · '+a+', '+b+', '+c,[
 field(i%2?'Kleinerer Radius':'Grösserer Radius',i%2?b:a,rotate([a,b],Math.floor(i/2))),
 field(i%3?'Stärkerer Metallcharakter':'Schwächerer Metallcharakter',i%3?c:a,rotate([a,c],i))],
 'Erkläre beide Vergleiche mit Schalen und Rumpfladung. Definiere Atomrumpf, Valenzschale und Valenzelektronen. Warum reagieren '+a+' und '+c+' oft ähnlich?',
 ['Alle drei Begriffe richtig definiert','In der Periode die Rumpfladungen verglichen und den Radius erklärt','In der Gruppe Abstand, Metallcharakter und ähnliches Verhalten begründet'],
 'Der Atomrumpf umfasst den Kern und die inneren Elektronen. Die äusserste besetzte Schale heisst Valenzschale, ihre Elektronen sind die Valenzelektronen. Bei gleicher Schalenzahl steigt die Rumpfladung von +'+val(a)+' bei '+a+' auf +'+val(b)+' bei '+b+'. Dadurch zieht '+b+' seine äusseren Elektronen stärker an und ist kleiner. '+a+' und '+c+' haben dieselbe Zahl an Valenzelektronen und reagieren daher oft ähnlich. Bei gleicher Rumpfladung besitzt '+c+' mehr Schalen, gibt seine äusseren Elektronen leichter ab und ist metallischer.')
})

// Energie und Bindung
;[['HF','F',1,3],['H₂O','O',2,2],['NH₃','N',3,1],['CH₄','C',4,0],['HBr','Br',1,3],['H₂S','S',2,2],['PH₃','P',3,1],['SiH₄','Si',4,0],['HI','I',1,3]].forEach(([formula,s,b,l],i)=>{
 add(6,'Energiebilanz von '+formula,[
 num(i%2?'Zahl der bindenden Elektronen im ganzen Molekül':'Zahl der bindenden Paare im ganzen Molekül',i%2?2*b:b),
 num('Zahl der freien Paare am Atom '+s,l)],
 'Definiere chemische Bindung und beschreibe die Bildung von '+formula+' aus einzelnen Atomen im Kugelwolkenmodell. Prüfe die Edelgaskonfiguration für beide Atomsorten. '+(i%2?'Warum kostet die vollständige Zerlegung in Atome Energie?':'Warum ist der gebundene Zustand energetisch günstig?'),
 ['Bindung definiert und Überlappung einfach besetzter Wolken beschrieben','Duett an H und Oktett an '+s+' korrekt abgezählt','Energiegewinn bei der Bildung und Energiebedarf beim Trennen erklärt'],
 'Eine chemische Bindung ist die Wechselwirkung, die den Verband zusammenhält. '+s+' hat '+b+' einfach besetzte Valenzwolken. Jede überlappt mit der eines H-Atoms. Die beiden Partner liefern je ein Elektron. Insgesamt entstehen '+b+' gemeinsame Paare mit '+2*b+' bindenden Elektronen. Jedes H zählt zwei Elektronen. Am Atom '+s+' ergeben '+b+' gemeinsame und '+l+' freie Paare ein Oktett. Die Kerne ziehen die gemeinsame Elektronendichte an. Am stabilen Abstand liegt die Energie tiefer als bei getrennten Atomen. Bei der Bildung wird Energie frei, beim vollständigen Trennen muss man sie wieder zuführen.')
})

// Lewis
const valences={Li:1,Na:1,K:1,Be:2,Mg:2,Ca:2,B:3,Al:3,C:4,Si:4,N:5,P:5,O:6,S:6,F:7,Cl:7,Br:7,He:2,Ne:8,Ar:8,Kr:8}
;['Li C O Ne','Be N Cl He','Na Si S Ar','Mg B F Kr','K Al P Ne','Ca C Br Ar','Li Si N He','Na B S Kr','Be Al O Ne'].forEach((set,i)=>{
 const atoms=list(set).map(s=>({s,v:valences[s]}))
 const criteria=atoms.map(({s,v})=>{const pairs=s==='He'?1:Math.max(0,v-4);return s+' · Punkte '+(v-2*pairs)+', Striche '+pairs})
 add(7,'Kurzschrift · '+set,[],
 'Zeichne die Lewis-Symbole für '+list(set).join(', ')+'. Erläutere die Übersetzung aus dem Kugelwolkenmodell. '+(i%2?'Warum kann ein Strich am einzelnen Atom keine Bindung zu einem Nachbarn bedeuten?':'Welche räumliche Information geht verloren?'),
 [...criteria,'Rumpf, Punkt, Strich und Zusatzfrage richtig erklärt'],
 'Das Elementsymbol steht für den Rumpf. Jede einfach besetzte Wolke wird durch einen Punkt dargestellt, jede doppelt besetzte durch einen Strich. Am isolierten Atom ist der Strich ein eigenes Elektronenpaar. Eine Bindung wird zwischen zwei Symbolen eingezeichnet. Die Kurzschrift zeigt keine räumlichen Winkel. Erst einzeln verteilen, danach paaren. Bei He gibt es nur einen Platz für ein Paar. Gedrehte Symbole sind gleichwertig. Valenzelektronen im Vergleich · '+atoms.map(a=>a.s+' '+a.v).join(', ')+'.',{atoms})
})

// Formeln
;[['C','F','O','H'],['P','Cl','C','H'],['O','F','N','H'],['Si','Cl','S','H'],['N','Cl','C','F'],['S','H','P','F'],['C','Br','N','F'],['P','H','Si','F'],['Si','H','O','F']].forEach(([a,x,b,y])=>{
 const count=s=>8-valences[s]
 const formula=(s,t)=>s+t+count(s)
 add(8,'Formelwerkstatt · '+a+' und '+b,[
 num('Üblicher Bindungswert von '+a+' nach der Oktettregel',count(a)),
 field('Ein '+a+' mit genügend '+x+' · '+a+' zuerst',formula(a,x)),
 field('Ein '+b+' mit genügend '+y+' · '+b+' zuerst',formula(b,y))],
 'Verwende nur Einfachbindungen. Leite die Formeln aus den einfach besetzten Wolken ab. Vergleiche '+x+'₂ mit dem ersten Produkt und definiere Elementarstoff und Verbindung.',
 ['Für beide Produkte Bindungswerte aus der Wolkenbelegung und Zahlenverhältnisse begründet','Elementarstoff und Verbindung definiert und beide Proben richtig eingeordnet'],
 a+' besitzt '+count(a)+' einfach besetzte Wolken, '+b+' besitzt '+count(b)+'. Die Partner '+x+' und '+y+' sind jeweils einbindig. Man braucht daher '+count(a)+' Atome '+x+' bzw. '+count(b)+' Atome '+y+'. Gemeinsame Paare ergänzen die Aussenschalen zum Oktett bzw. bei H zum Duett. '+x+'₂ enthält nur eine Atomsorte und ist damit ein Elementarstoff. '+formula(a,x)+' enthält chemisch gebundene Atome verschiedener Sorten und ist eine Verbindung.')
})

// Transfer von O₂ und N₂ auf Gerüste
;[
 ['CO₂','O=C=O','C–O',2,4,4,'Beide O brauchen zwei Bindungen, C vier. Zwei Doppelbindungen erfüllen beides. Jedes O behält zwei freie Paare.'],
 ['HCN','H–C≡N','C–N',3,4,1,'H deckt eine Bindung am C ab. Die drei übrigen teilt C mit N. N behält ein Paar.'],
 ['C₂H₄','H₂C=CH₂','C–C',2,6,0,'Zwei H je C belegen zwei seiner vier Bindungen. Die C-Atome teilen die restlichen zwei Paare miteinander.'],
 ['C₂H₂','H–C≡C–H','C–C',3,5,0,'Pro C ist eine Bindung zu H vorhanden. Drei Bindungen pro C bleiben für das jeweils andere C.'],
 ['CH₂O','H₂C=O','C–O',2,4,2,'Zwei H binden an C. Zwei weitere Paare teilt C mit O. Am O bleiben zwei freie Paare.'],
 ['CH₃CN','H₃C–C≡N','C–N',3,7,1,'Das erste C bindet drei H und ein C. Dem zweiten C fehlen drei Bindungen zum N. Dieses behält ein freies Paar.'],
 ['C₂H₄O (Ethanal)','H₃C–CH=O','C–O',2,7,2,'Das zweite C bindet ein C und ein H. Zwei Paare teilt es mit O, das noch zwei freie Paare besitzt.'],
 ['C₃H₄ (Propin)','H₃C–C≡C–H','zweite C–C',3,8,0,'Das mittlere C bindet links einfach und rechts dreifach. Am letzten C ergänzt H die vierte Bindung.'],
 ['C₃H₆ (Propen)','H₃C–CH=CH₂','zweite C–C',2,9,0,'Das mittlere C ist schon mit dem ersten C und einem H verbunden. Die beiden restlichen Paare werden mit der CH₂-Gruppe geteilt.']
].forEach(([name,structure,label,order,bonded,free,reason])=>{
 const skeleton=structure.replace(/[=≡]/,'?')
 add(9,'Unvollständiges Gerüst · '+name,[
 num('Bindungsordnung am Fragezeichen in '+skeleton,order),
 num('Bindende Paare im gesamten Molekül',bonded),num('Freie Paare im gesamten Molekül',free)],
 'Begründe die fehlende '+label+'-Bindung mit den Bindungswerten und prüfe die Oktette. Vergleiche die Entstehung von Doppel- und Dreifachbindungen an O₂ und N₂.',
 ['Fehlende Bindung über die Bindungswerte beider Nachbarn und ihre Oktette begründet','O₂ und N₂ aus zwei bzw. drei einfach besetzten Wolken je Atom erklärt'],
 structure+' erfüllt die Oktettregel. '+reason+' Zählt man jeden Bindungsstrich einmal, ergeben sich '+bonded+' gemeinsame Paare. Frei bleiben insgesamt '+free+'. Bei O₂ teilen zwei O je zwei einzelne Elektronen miteinander, bei N₂ zwei N je drei. Zwei bzw. drei gemeinsame Paare ergänzen mit den freien Paaren das jeweilige Oktett.')
})

// Modellgrenzen
;[
 ['Kohlenstoff','C','Si','Si','C','Si'],
 ['Stickstoff','N','P','P','N','P'],
 ['Sauerstoff','O','S','S','O','S'],
 ['Cyanwasserstoff','N','As','N','As','As'],
 ['Kohlendioxid','O','Se','Se','O','Se'],
 ['Ethin','C','Ge','C','Ge','Ge'],
 ['Formaldehyd','O','Te','O','Te','Te'],
 ['Ethen','C','Sn','Sn','C','Sn'],
 ['Acetonitril','N','Sb','Sb','N','Sb']
].forEach(([title,a,b,x,y],i)=>{
 const spec=['C=C in Ethen','N≡N','O=O','C≡N in HCN','C=O in CO₂','C≡C in Ethin','C=O in CH₂O','C=C in Ethen','C≡N in CH₃CN'][i]
 add(10,'Modellprüfung · '+title,[field('Welches Atom bildet nach der Faustregel eher Mehrfachbindungen?',a,[x,y])],
 'Erkläre am Beispiel '+spec+' die Rolle der zweiten Periode im Vergleich zu '+b+'. Ist S=C=S ein Gegenbeispiel zu einer ausnahmslosen Regel? Begründe zudem mit zwei Tetraedern, weshalb im Skriptmodell keine vierfache C–C-Bindung entsteht.',
 ['Kleine Atome der zweiten Periode mit guter Mehrfachüberlappung verknüpft','S aus Periode 3 als Ausnahme erkannt','Drei zugewandte Ecken und vierte abgewandte Ecke beschrieben','Zu geringe Kernabstände und starke Abstossung erklärt'],
 a+' liegt in der zweiten Periode oberhalb von '+b+'. Seine kompakteren Valenzwolken ermöglichen bei kurzem Abstand die gleichzeitige Überlappung für '+spec+'. S in CS₂ gehört zur dritten Periode. Die Regel ist daher eine Näherung. Bei zugewandten Tetraederflächen zeigen drei Ecken zum Partner, die vierte zeigt weg. Für vier gleichzeitige Überlappungen müssten sich die Kerne im Modell zu nahe kommen. Die Abstossung wäre zu stark.')
})

// P₄ und S₈
;[
 ['Freie Elektronenpaare pro P',1,'Freie Elektronenpaare pro S',2],
 ['Bindende Elektronen in P₄',12,'Bindende Elektronen in S₈',16],
 ['Alle Valenzelektronen in P₄',20,'Alle Valenzelektronen in S₈',48],
 ['Freie Paare im gesamten P₄',4,'Freie Paare im gesamten S₈',16],
 ['P–P-Bindungen in zwei P₄',12,'S–S-Bindungen in drei S₈',24],
 ['Direkte Nachbarn eines P in P₄',3,'Direkte Nachbarn eines S in S₈',2],
 ['Alle Elektronenpaare in P₄ (nur Valenzschale)',10,'Alle Elektronenpaare in S₈ (nur Valenzschale)',24],
 ['Nichtbindende Valenzelektronen in P₄',8,'Nichtbindende Valenzelektronen in S₈',32],
 ['P-Atome in drei P₄',12,'S-Atome in zwei S₈',16]
].forEach(([l,m,r,n],i)=>{
 const issue=['Widerlege die Annahme, beide Moleküle seien flache Ringe.','Weshalb genügt für S₈ keine offene Kette?','Warum genügt ein Viereck ohne Diagonalen nicht für P₄?'][i%3]
 add(11,'Molekülbilanz · '+(i+1),[num(l,m),num(r,n)],
 'Zeichne P₄ und S₈ auf Papier, beschreibe ihre Raumform und leite die Bindungszahlen aus der Zahl der Nachbarn ab. '+issue,
 ['P₄ mit sechs Kanten als Tetraeder gezeichnet','S₈ als geschlossenen Achterring in Kronenform beschrieben und gezeichnet','Nachbarzahlen, Doppelzählung und Einwand erklärt'],
 'P hat fünf Valenzelektronen, drei Bindungspartner und ein freies Paar. Ein Viereck mit nur zwei Nachbarn je P reicht nicht. Alle vier P sind im Tetraeder miteinander verbunden. Das ergibt 4 × 3 ÷ 2 = 6 Bindungen und vier freie Paare. S hat sechs Valenzelektronen, zwei Bindungspartner und zwei freie Paare. Eine offene Kette hätte ungesättigte Enden. Der gewellte Achterring in Kronenform hat 8 × 2 ÷ 2 = 8 Bindungen und 16 freie Paare. Jede Bindung wird an beiden Enden mitgezählt. Ein Paar enthält zwei Elektronen. '+['Pro P bleiben (5 − 3) ÷ 2 = 1 freies Paar und pro S (6 − 2) ÷ 2 = 2 freie Paare.','6 × 2 = 12 und 8 × 2 = 16 bindende Elektronen.','4 × 5 = 20 und 8 × 6 = 48 Valenzelektronen.','4 × 1 = 4 und 8 × 2 = 16 freie Paare.','2 × 6 = 12 und 3 × 8 = 24 Bindungen.','Drei Nachbarn je P, zwei je S.','6 + 4 = 10 bzw. 8 + 16 = 24 Paare.','4 × 2 = 8 und 16 × 2 = 32 freie Elektronen.','3 × 4 = 12 und 2 × 8 = 16 Atome.'][i],'both')
})
return bank
}

// Pro Bereich eine Variante ziehen. Beim Zykluswechsel die letzte Variante ausschliessen.
function drawExam(bank,previous,shuffle){
 const used=bank.map((group,i)=>{
   const history=previous?.used[i]||[]
   const seen=history.length>=group.length?[]:history
   const available=group.map((p,j)=>j).filter(j=>!seen.includes(j)&&j!==history.at(-1))
   return [...seen,shuffle(available)[0]]
 })
 return {used,order:shuffle(bank.map((_,i)=>i)),attempt:(previous?.attempt||0)+1}
}
function selectedExam(bank,selection){
 return selection.order.map(i=>bank[i][selection.used[i].at(-1)])
}
function examDiagram(k){
 if(k.atoms){
   return '<svg viewBox="0 0 320 88" width="360">'+k.atoms.map(({s,v},i)=>{
     const parts=Array.from({length:4},(_,j)=>{
       const size=s==='He'?(j===0?2:0):Number(j<v)+Number(j+4<v)
       if(!size)return ''
       return '<g transform="rotate('+90*j+')">'+(size===2?'<path d="M-10 -24H10" stroke="#163f38" stroke-width="3"/>':'<circle cy="-24" r="3" fill="#163f38"/>')+'</g>'
     }).join('')
     return '<g transform="translate('+(40+80*i)+' 44)"><text text-anchor="middle" y="7" font-size="20">'+s+'</text>'+parts+'</g>'
   }).join('')+'</svg>'
 }
 const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="#164f45" stroke-width="2"/>'
 const ring=(n,r,render)=>Array.from({length:n},(_,i)=>render(110+r*Math.cos(i*2*Math.PI/n),110+r*Math.sin(i*2*Math.PI/n),i)).join('')
 let content=''
 if(k.shells){
   const step=78/k.shells.length
   content=circle(110,110,100-step/2,'#cbe7db')
   k.shells.forEach((n,i)=>{
     const radius=100-(k.shells.length-1-i)*step
     content+=circle(110,110,radius,'none')+ring(n,radius,(x,y)=>circle(x,y,4,'#164f45'))
   })
   content+='<text x="110" y="116" text-anchor="middle">+'+k.z+'</text>'
 }else{
   content=ring(k.n,58,(x,y,i)=>circle(x,y,39,i<k.pairs?'#64b6a4':'white'))+circle(110,110,18,'#163f38')+circle(110,110,4,'black')
 }
 return '<svg viewBox="0 0 220 220" width="240">'+content+'</svg>'
}
