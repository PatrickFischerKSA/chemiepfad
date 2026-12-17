const modules=['Periodensystem','Kugelwolken','Bindungsarten','Moleküle','Prüfungscheck']
const refs=['6.3','6.4','7.1','7.2','Mix']
const stages=[]
function stage(name,page,...tasks){stages.push({name,page,tasks})}
const task=type=>(q,a,h,e,extra)=>({type:extra==="text"?"Erklärung":type,q,a,h,e,extra})
const pick=task('Auswahl'),sort=task('Reihenfolge'),num=task('Zahlenrätsel'),draw=task('Skizze'),cloud=task('Kugelwolken'),bond=task('Bindungsbau'),pse=task('Elementsuche'),match=task('Zuordnung'),multi=task('Mehrfachwahl')
stage('Dem Atom auf der Spur','27–28, 32',
pick('Was legt die Reihenfolge im modernen Periodensystem fest?',['Zahl der Protonen','Zahl der Neutronen','Atommasse'],'Isotope stehen am selben Platz.','Die Ordnungszahl zählt die Protonen. Bei einem neutralen Atom entspricht sie auch der Elektronenzahl.'),
match('Was gehört zusammen?',['Valenzschale|Äusserste besetzte Schale','Valenzelektronen|Elektronen der äussersten Schale','Atomrumpf|Kern und innere Elektronen'],'Denk dir die äusserste Schale weg.','Die Valenzelektronen bestimmen wesentlich das chemische Verhalten.'),
num('Natrium hat 11 Protonen. Auf den inneren Schalen sitzen 2 und 8 Elektronen. Wie gross ist die Rumpfladung in positiven Elementarladungen?',1,'Ziehe die inneren Elektronen von der Protonenzahl ab.','11 − (2 + 8) = 1. Der Rumpf trägt +1, das ganze Atom ist neutral.'))
stage('Schalen entschlüsseln','27–29',
pse('Finde das neutrale Atom mit der Schalenbelegung 2 | 8 | 6.','S','Addiere die Elektronen oder suche Periode 3 und Hauptgruppe VI.','Schwefel hat 16 Protonen und sechs Valenzelektronen.'),
num('Welches ist die Rumpfladung von Brom (2 | 8 | 18 | 7) in positiven Elementarladungen?',7,'Nur die äusserste Schale gehört nicht zum Rumpf.','35 − 28 = 7. Beim neutralen Atom gleicht die positive Rumpfladung die Ladung der Valenzelektronen aus.'),
draw('Zeichne die Schalen von Mg (Z = 12). Markiere den Rumpf und notiere die Konfiguration.', 'Mg · 2 | 8 | 2 · Rumpf +2','Beginne innen mit zwei Elektronen.','Zähle drei Schalen. Kern und die ersten beiden Schalen bilden den Rumpf. Zwei Elektronen liegen aussen.','mg'))
stage('Familien und Regionen','29–31',
match('Ordne die vier Hauptgruppen zu.',['I (ohne H)|Alkalimetalle','II|Erdalkalimetalle','VII|Halogene','VIII|Edelgase'],'Chlor ist ein Halogen, Neon ein Edelgas.','Atome in derselben Hauptgruppe haben meist gleich viele Valenzelektronen. Helium hat nur zwei, seine K-Schale ist voll.'),
match('Wo liegen diese Bereiche im langen PSE mit zwei ausgelagerten Reihen?',['Hauptgruppen|Linker und rechter Randblock','Nebengruppen|Mittlerer Block','Lanthanoide|Obere ausgelagerte Reihe','Actinoide|Untere ausgelagerte Reihe'],'Die Übergangsmetalle liegen zwischen den Hauptgruppen.','Die beiden ausgelagerten Reihen gehören zu den Perioden 6 und 7.'),
match('Bestimme den Charakter der Elemente.',['Na|Metall','Si|Halbmetall','Cl|Nichtmetall'],'Gehe in der dritten Periode von links nach rechts.','Metalle liegen vor allem links und in der Mitte, Nichtmetalle rechts oben sowie bei H. Dazwischen verläuft eine Treppe mit Halbmetallen.'))
stage('Trends vorhersagen','31–33',
sort('Ordne nach wachsendem Atomradius.',['Cl','Si','Mg','Na'],'Alle vier haben gleich viele besetzte Schalen.','Nach rechts steigt die Rumpfladung. Die stärkere Anziehung macht die Atome in dieser Periode kleiner.'),
sort('Ordne nach zunehmendem Metallcharakter.',['Li','Na','K'],'Wo ist das Aussenelektron am weitesten vom Kern entfernt?','Nach unten kommen Schalen hinzu. Bei gleicher Rumpfladung nimmt der Radius zu und das äussere Elektron lässt sich leichter abgeben.'),
multi('Von Na zu Cl innerhalb der dritten Periode – was trifft zu?',['Die Rumpfladung wächst.','Der Metallcharakter nimmt ab.'],'Achte auf die Anziehung der Aussenelektronen.','Die Rumpfladung steigt von +1 auf +7. Die Valenzelektronen werden stärker gehalten.',['Eine Schale kommt hinzu.','Der Atomradius wächst.']))
stage('Zwei Experimente, ein Elektron','34–35',
pick('Das Flügelrad in der Kathodenstrahlröhre dreht sich. Welche Deutung nutzt das Teilchenmodell im Skript?',['Elektronen können Impuls übertragen.','Elektronen sind ungeladen.','Die Flügel erzeugen Interferenz.'],'Was kann ein bewegtes Teilchen beim Auftreffen übertragen?','Im Modell stossen Elektronen die Flügel an. Das Experiment allein ist kein eindeutiger Beweis für diese Erklärung.'),
pick('Einzelne Elektronen durchqueren einen Doppelspalt ohne Wegmessung. Was zeigt sich nach vielen Treffern?',['Abwechselnd dichte und dünne Streifen','Genau zwei scharf begrenzte Linien','Eine gleichmässig gefüllte Fläche'],'Denk an die Überlagerung zweier Wellen.','Einzelne Treffer sind lokalisiert. Ihre Verteilung bildet ein Interferenzmuster, das sich mit Welleneigenschaften erklären lässt.'),
draw('Erkläre den Welle-Teilchen-Dualismus in zwei eigenen Sätzen.','Beim Nachweis erscheinen einzelne Treffer. Das Muster vieler Treffer am Doppelspalt zeigt Interferenz.','Nenne für jede Modellvorstellung eine Beobachtung.','Je nach Versuch helfen Teilchen- oder Wellenvorstellungen. Keines der beiden klassischen Bilder allein beschreibt alle Beobachtungen.','text'))
stage('Wolken besetzen','36–37',
pick('Was bedeutet ein dichter Bereich einer Elektronenwolke?',['Hohe Wahrscheinlichkeit, dort ein Elektron nachzuweisen','Viele Elektronen auf einer Kreisbahn','Ein Elektron ruht dort dauerhaft'],'Stell dir viele überlagerte Momentaufnahmen vor.','Die Wolke stellt die räumliche Verteilung dar. Im Modell erscheint die Ladung verschmiert, eine feste Bahn gibt es nicht.'),
cloud('Verteile die vier Valenzelektronen von Kohlenstoff.',4,'Hund – erst jede Wolke einfach besetzen.','Vier einfach besetzte Wolken ermöglichen vier Bindungen.','C'),
cloud('Baue die Valenzschale von Sauerstoff mit sechs Elektronen.',6,'Pauli – höchstens zwei Elektronen pro Wolke.','Nach vier einzelnen Elektronen bilden die zwei weiteren je ein Paar. Zwei Wolken bleiben einfach besetzt.','O'))
stage('Vom Modell zum Bild','37–38',
pick('Welche räumliche Anordnung haben vier gleichwertige Kugelwolken?',['Tetraeder','Quadrat','Gerade'],'Die negativen Wolken stossen sich ab. Nutze alle drei Dimensionen.','Die vier Ecken eines Tetraeders bieten grösstmöglichen gegenseitigen Abstand.'),
num('Wie viele Kugelwolken hat die voll besetzte Valenzschale von Helium?',1,'Nur die K-Schale ist besetzt.','Beide Elektronen sitzen in derselben Wolke. Auch H hat nur eine Wolke.'),
draw('Skizziere das Kugelwolkenmodell von Chlor. Schraffiere doppelt besetzte Wolken.','Cl · sieben Valenzelektronen','Zeichne den Rumpf klein und dunkel.','Drei gefüllte Wolken und eine einfach besetzte Wolke umgeben den Rumpf tetraedrisch. Die Skizze ist eine Projektion.','cl'))
stage('Lewis in Punkt und Strich','39–40',
match('Übersetze die Lewis-Zeichen eines einzelnen Atoms.',['Elementsymbol|Atomrumpf','Punkt|Ein Elektron','Strich|Ein Elektronenpaar'],'Ein Strich ersetzt zwei Punkte.','Die Kurzschrift zeigt nur die Valenzelektronen ausdrücklich.'),
cloud('Setze die Lewis-Zeichen für Stickstoff (Hauptgruppe V).',5,'Verteile fünf Elektronen nach Hund.','Ein Strich und drei Punkte ergeben fünf Valenzelektronen. Die Ausrichtung ist frei.','N:'),
draw('Zeichne die Lewis-Formel eines einzelnen Schwefelatoms.','S · zwei Striche und zwei Punkte','Schwefel und Sauerstoff stehen untereinander.','Zwei Paare und zwei einzelne Elektronen ergeben sechs. Auch gedrehte oder anders verteilte Anordnungen gelten.','s'))
stage('Stoffe unter der Lupe','2',
pick('Welcher Stoff besteht unter üblichen Bedingungen aus einzelnen, ungebundenen Atomen?',['Neon','Chlor','Kupfer'],'Suche eine volle Valenzschale beim isolierten Atom.','Neon ist ein Edelgas. Chlor bildet Cl₂, Kupfer ein Metallgitter.'),
multi('Welche Proben sind Elementarstoffe?',['O₂','Cu','S₈'],'Zähle verschiedene Atomsorten, nicht die Atome.','Ein Elementarstoff enthält eine Atomsorte. Eine Verbindung enthält mindestens zwei chemisch verbundene Atomsorten.',['H₂O','NaCl']),
pick('Was bezeichnet eine chemische Bindung?',['Eine Wechselwirkung, die Teilchen im Verband zusammenhält','Die Bahn eines Elektrons','Die Zahl der Schalen'],'Denke an die Kräfte in einem Molekül oder Gitter.','Bindungen halten Atome oder Ionen zusammen. Die meisten Elemente kommen in gebundenen Verbänden vor.'))
stage('Fünf Stoffklassen','2–3',
match('Welche Teilchen oder Strukturen kennzeichnen die Stoffklassen?',['Edelgase|Einzelatome','Molekulare Stoffe|Abgegrenzte Moleküle','Salze|Ionengitter','Metalle|Metallgitter','Atomgitterstoffe|Kovalentes Netzwerk'],'Diamant ist ein durchgehendes Netzwerk.','Eine Elektronenpaarbindung kann sowohl ein Molekül als auch ein ganzes Atomgitter zusammenhalten.'),
match('Welche Bindung hält den Verband zusammen?',['Kupfer|Metallbindung','Kochsalz|Ionenbindung','Diamant|Elektronenpaarbindung'],'Betrachte die Bausteine der Gitter.','Metallrümpfe und bewegliche Elektronen, entgegengesetzt geladene Ionen oder gemeinsam genutzte Elektronenpaare halten die drei Gitter zusammen.'),
multi('Wo findest du Elektronenpaarbindungen?',['Im Wassermolekül','Im Diamantgitter'],'Suche verbundene Nichtmetallatome.','H und O teilen Elektronenpaare. Auch die C-Atome im Diamant teilen sie.',['Im reinen Kupfer','Zwischen Na⁺ und Cl⁻ im Kochsalz']))
stage('Formeln sortieren','3',
match('Ordne den Bindungstyp zu.',['Sn|Metallbindung','NaBr|Ionenbindung','HCOOH|Elektronenpaarbindung'],'Sn ist Zinn. Na ist ein Metall, Br ein Nichtmetall.','Zinn bildet ein Metallgitter. Natriumbromid enthält Ionen. Ameisensäure besteht aus Molekülen.'),
multi('Welche Formeln stehen hier für Salze?',['MgCl₂','KBr','CaO'],'Suche in diesen Beispielen Metall und Nichtmetall.','Die Formeln geben das kleinste ganzzahlige Zahlenverhältnis der Ionen im Gitter an.',['CO₂','S₈','Al']),
pick('CuAl₂ besteht aus Kupfer und Aluminium. Welche Bindung erwartet das einfache Stoffklassenmodell?',['Metallbindung','Ionenbindung','Elektronenpaarbindung'],'Beide Elemente liegen im Metallbereich.','Im Zuordnungsschema des Skripts führen zwei Metalle zur Metallbindung.'))
stage('Der Fall Magnesiumsulfat','3',
pick('MgSO₄ enthält Mg²⁺ und SO₄²⁻. Was hält das Gitter zusammen?',['Ionenbindung','Metallbindung','Nur Elektronenpaarbindungen'],'Vergleiche die Ladungen.','Positive Magnesiumionen ziehen negative Sulfationen an.'),
pick('Welche Bindungen gibt es innerhalb des Sulfations zwischen S und O?',['Elektronenpaarbindungen','Metallbindungen','Keine Bindungen'],'S und O sind Nichtmetalle.','Das mehratomige Ion wird intern durch geteilte Elektronenpaare zusammengehalten.'),
draw('Jemand sagt „Jeder Stoff mit einem Gitter ist ein Salz.“ Widerlege das mit zwei Beispielen.','Kupfer hat ein Metallgitter mit Metallbindung. Diamant hat ein Atomgitter mit Elektronenpaarbindungen.','Vergleiche die Bausteine und die Bindung.','Nur ein Ionengitter kennzeichnet hier ein Salz. Prüfe, ob du zwei andere Gitter samt Bindung genannt hast.','text'))
stage('Wenn zwei Atome teilen','4–7',
sort('Bringe die Modellschritte für H₂ in eine sinnvolle Reihenfolge.',['Zwei getrennte H-Atome mit je einem Elektron','Die einfach besetzten Wolken nähern sich und überlappen','Ein gemeinsames Paar zählt für beide H-Atome'],'Starte mit den Einzelatomen.','Bei günstigem Abstand zieht die Elektronendichte zwischen den Kernen beide Kerne an. Die Energie sinkt, Energie wird frei.'),
bond('Stelle die Bindung in H₂ ein.',[1],'H braucht insgesamt zwei Elektronen.','Eine gemeinsame Wolke enthält zwei Elektronen. Beide H erreichen damit das Duett von He.',['H','H']),
draw('Zeichne Cl₂ in Lewis-Schreibweise mit allen freien Elektronenpaaren.','Cl–Cl','Jedem Cl fehlt ein Elektron zum Oktett.','Ein gemeinsames Paar und je drei freie Paare ergeben acht Elektronen um jedes Cl. Insgesamt sind es 14 Elektronen.','cl2'))
stage('Formeln herleiten','7–8',
match('Wie viele Bindungen bilden diese Atome normalerweise in neutralen einfachen Molekülen?',['C|4','N|3','O|2','F|1'],'Zähle die einfach besetzten Wolken.','Für das Oktett fehlen C vier, N drei, O zwei und F ein Elektron.'),
num('Wie viele H-Atome braucht ein N-Atom, wenn nur N–H-Einfachbindungen entstehen?',3,'Ein H deckt eine Bindung ab.','NH₃ hat drei N–H-Bindungen und am N bleibt ein freies Paar.'),
draw('Leite aus den Bindungswerten die Formel für ein C-Atom mit möglichst vielen H-Atomen ab. Zeichne das Molekül.','CH₄ · Methan','Kohlenstoff hat vier einzelne Valenzelektronen.','Vier C–H-Einfachbindungen geben jedem H ein Duett und C ein Oktett.','ch4'))
stage('Doppelt und dreifach','9–10',
bond('Wie teilen zwei O-Atome die Elektronen in O₂?',[2],'Jedes O hat zwei einfach besetzte Wolken.','Zwei gemeinsame Paare ergeben O=O. Jedes O behält zwei freie Paare.',['O','O']),
bond('Baue die Bindung in N₂.',[3],'Jedes N braucht drei weitere Elektronen.','N≡N enthält drei gemeinsame Paare. Pro N bleibt ein freies Paar.',['N','N']),
pick('Warum lässt das Tetraedermodell für zwei C-Atome keine Vierfachbindung zu?',['Die vierte Wolke zeigt vom Partner weg.','Kohlenstoff hat nur drei Valenzelektronen.','Pauli erlaubt nur drei Paare pro Atom.'],'Stelle zwei Tetraeder mit einer Fläche gegeneinander.','Drei Ecken können zum Partner zeigen. Für vier Überlappungen müssten die Kerne zu nahe kommen. Diese Grenze gilt für das betrachtete Modell.'))
stage('Ring oder Tetraeder?','10–11',
multi('Welche Atomsorten bilden in den üblichen Beispielen des Skripts häufig Mehrfachbindungen?',['C','N','O'],'Suche kleine Atome der zweiten Periode.','Kleine Atome können sich für gute Überlappung stark annähern. Die Faustregel hat Ausnahmen wie CS₂.',['Na','Cl','S']),
draw('Zeichne den geschlossenen Verband S₈ mit Einfachbindungen. Wie viele Nachbarn hat jedes S?','Achterring · zwei Nachbarn pro S','Schliesse eine Kette aus acht Atomen.','Der Ring ist räumlich gewellt wie eine Krone. In der Aufsicht zählt man acht Kanten. Jedes S besitzt zusätzlich zwei freie Paare.','s8'),
draw('Verbinde vier P-Atome so, dass jedes drei direkte Nachbarn hat. Wie viele Bindungen hat P₄?','Tetraeder · sechs Kanten','Verbinde jede Ecke mit allen anderen.','Viermal drei Nachbarn zählt jede Bindung doppelt. 4 × 3 ÷ 2 = 6. Jedes P hat noch ein freies Paar.','p4'))
stage('Unbekanntes Element','6.3–6.4',
pse('Ein neutrales Atom hat drei besetzte Schalen und die Rumpfladung +7. Finde es.','Cl','Die Rumpfladung verrät die Hauptgruppe.','Periode 3 und Hauptgruppe VII ergeben Chlor, 2 | 8 | 7.'),
cloud('Zeichne das Lewis-Symbol für das Element mit Z = 17.',7,'Ziehe die zehn inneren Elektronen ab.','Drei Paare und ein Punkt. Das einzelne Elektron erklärt den Bindungswert 1.','Cl:'),
draw('Vergleiche Cl mit F. Welches Atom ist grösser und warum reagieren die beiden oft ähnlich?','Cl ist grösser, da es eine Schale mehr hat. Beide haben sieben Valenzelektronen.','Vergleiche Periode und Hauptgruppe.','Beide sind Halogene. Für den Radius zählt hier die zusätzliche Schale, für das ähnliche Verhalten die gleiche äussere Belegung.','text'))
stage('Fehler im Laborbuch','6.4–7.2',
multi('Welche Einträge musst du korrigieren?',['Ein O-Atom hat drei doppelt besetzte und eine leere Valenzwolke.','Ein H-Atom braucht ein Oktett.'],'Prüfe Hund und die Kapazität der K-Schale.','O hat zwei Paare und zwei einzelne Elektronen. H erreicht mit zwei Elektronen die volle K-Schale.',['Ein Lewis-Strich steht für zwei Elektronen.','Neon hat eine volle Valenzschale.']),
pick('„O₂ ist eine Verbindung, weil es zwei Atome hat.“ Welche Korrektur stimmt?',['O₂ ist ein molekularer Elementarstoff.','O₂ besteht aus isolierten Einzelatomen.','O₂ ist ein Salz.'],'Zähle Atomsorten.','O₂ enthält nur Sauerstoff. Die beiden Atome sind durch eine Doppelbindung verbunden.'),
draw('„NaCl ist ein Molekül wie HCl.“ Erkläre den Unterschied anhand von Bindung und Bau.','NaCl bildet ein Ionengitter mit Na⁺ und Cl⁻ im Verhältnis 1 zu 1. HCl bildet Moleküle mit einem gemeinsamen Elektronenpaar.','Betrachte die reinen Stoffe.','Prüfe beide Ebenen – Ionenbindung im ausgedehnten Gitter und Elektronenpaarbindung im einzelnen HCl-Molekül.','text'))
stage('Das Kohlenstoffrätsel','7.2 · S. 8–13',
bond('Vervollständige das Gerüst von CO₂ ohne Formalladungen.',[2,2],'Beide O sind zweibindig, C ist vierbindig.','O=C=O. Jeder Doppelstrich zählt am C als zwei Bindungen.',['O','C','O']),
num('Wie viele freie Elektronenpaare hat CO₂ im ganzen Molekül?',4,'Ziehe die bindenden Paare von allen Valenzpaaren ab.','4 + 2 × 6 = 16 Elektronen, also acht Paare. Vier sind bindend, vier bleiben frei.'),
draw('Übertrage die Idee auf CH₂O. Zeichne alle Bindungen und freien Paare.','Formaldehyd · H₂C=O','Beide H sitzen am C.','Zwei C–H-Bindungen und eine C=O-Doppelbindung erfüllen alle Bindungswerte. O hat zwei freie Paare.','ch2o'))
stage('Gipfelfinale','7.2 · S. 9–13',
bond('Baue HCN. Jeder Strich muss zum Bindungswert beider Nachbarn passen.',[1,3],'Beginne bei H, ergänze dann C auf vier Bindungen.','H–C≡N. Ein freies Paar am N vervollständigt sein Oktett.',['H','C','N']),
draw('Konstruiere Ethen (C₂H₄). Zeige, wo die Mehrfachbindung liegt.','H₂C=CH₂','Verteile die H gleichmässig. Was fehlt jedem C noch?','Beide C tragen zwei H. Zwei gemeinsame Paare zwischen den C vervollständigen beide Oktette.','eth'),
draw('Warum bilden N und P trotz gleicher Hauptgruppe in den behandelten Beispielen N₂ und P₄? Begründe mit Bindungswert, Überlappung und Gestalt.','N und P sind dreibindig. Die kleinen N-Atome teilen drei Paare miteinander. Im P₄ bildet jedes grössere P drei Einfachbindungen zu drei verschiedenen Nachbarn.','Vergleiche die Möglichkeit, mehrere Wolken gleichzeitig zu überlappen.','Bei P ist die Mehrfachüberlappung ungünstiger. Vier P bilden einen Tetraeder mit sechs Kanten. Prüfe, ob deine Erklärung beide Strukturen erfasst.','text'))

// Neue Etappen werden angehängt, damit gespeicherte Aufgaben-IDs gültig bleiben.
const explain=(q,a,h,e)=>draw(q,a,h,e,'text')
const formula=task('Formeleingabe')
stage('Schalen ohne Vorlage','27–32',
explain('Erkläre Valenzschale, Valenzelektronen und Atomrumpf am Beispiel von Aluminium (Z = 13). Gib auch die Schalenbelegung an.','Al hat die Belegung 2 | 8 | 3. Die äusserste besetzte Schale ist die Valenzschale. Ihre drei Elektronen heissen Valenzelektronen.','Teile die Elektronen in innere und äussere auf.','Der Atomrumpf umfasst den Kern und zehn innere Elektronen. Seine Ladung beträgt +3. Prüfe alle drei Definitionen.'),
draw('Zeichne das Schalenmodell von Kalium (Z = 19). Notiere Konfiguration, Valenzelektronenzahl und Rumpfladung.','K · 2 | 8 | 8 | 1 · ein Valenzelektron · Rumpf +1','Kalium eröffnet die vierte Periode.','Die vierte Schale beginnt bei K, obwohl die dritte noch nicht maximal gefüllt ist. 19 − 18 = 1.','kalium'),
num('Helium steht in Hauptgruppe VIII. Wie gross ist seine Rumpfladung in positiven Elementarladungen?',2,'Welche inneren Schalen hat He?','Bei He gibt es keine inneren Elektronen. Der Rumpf ist der Kern mit zwei Protonen.'))
stage('Die Karte lesen','28–31',
explain('Ein Atom hat die Belegung 2 | 8 | 18 | 4. Begründe seine Position im PSE und nenne das Element.','Vier besetzte Schalen ergeben Periode 4. Vier Valenzelektronen ergeben Hauptgruppe IV. Es ist Germanium (Ge).','Bestimme auch die Ordnungszahl als Gegenprobe.','Die Summe ist 32. Im PSE entspricht die vierte Hauptgruppe der Gruppe 14.'),
match('Nutze das PSE oben. In welchem Bereich findest du jedes Element?',['Ca|Hauptgruppen','Fe|Nebengruppen','Eu|Lanthanoide','U|Actinoide'],'Achte bei den ausgelagerten Reihen auf oben und unten.','Ca liegt links, Fe im mittleren Block. Eu gehört zur sechsten, U zur siebten Periode.'),
draw('Skizziere den Umriss des PSE. Markiere grob die Bereiche der Metalle, Halbmetalle und Nichtmetalle. Wo liegt H?','Metalle links und in der Mitte, Nichtmetalle rechts oben sowie H links oben.','Denke an die Folge Al, Si, P.','Die Halbmetalle liegen im treppenartigen Übergang, etwa B, Si und Ge. Die Grenzen sind fliessend. Beide ausgelagerten Reihen sind metallisch.','regions'))
stage('Trends begründen','31–33',
explain('Warum ist ein Mg-Atom kleiner als ein Na-Atom, obwohl es ein Elektron mehr hat? Begründe mit der Rumpfladung.','Beide haben drei besetzte Schalen und zehn innere Elektronen. Von Na zu Mg steigt die Protonenzahl von 11 auf 12, die Rumpfladung von +1 auf +2.','Vergleiche Kern und innere Elektronen getrennt.','Der stärker positive Rumpf zieht die Elektronen derselben Valenzschale stärker an. Der Radius sinkt.'),
explain('Vergleiche Li und K. Erkläre Rumpfladung, Radius und Metallcharakter beim Gang nach unten.','Beide Rümpfe tragen +1, weil beide Atome ein Valenzelektron haben. K hat vier statt zwei Schalen und ist grösser.','Was ändert sich trotz gleicher Hauptgruppe?','Das äussere Elektron von K ist weiter entfernt und besser abgeschirmt. Es lässt sich leichter abgeben. K hat den stärkeren Metallcharakter.'),
explain('Warum ähnelt Mg chemisch eher Ca als Al, obwohl Al im PSE direkt neben Mg steht?','Mg und Ca haben je zwei Valenzelektronen, Al hat drei.','Welche Elektronen nehmen an Bindungen teil?','Die äussere Belegung bestimmt wesentlich das chemische Verhalten. Mg und Ca geben häufig zwei Elektronen ab.'))
stage('Im Versuchslabor','34–36',
explain('Die Kathodenstrahlröhre enthält ein bewegliches Flügelrad. Beschreibe Beobachtung und Deutung im Teilchenmodell getrennt.','Beobachtung – im Strahl dreht sich das Rad. Deutung im Skript – bewegte Elektronen können beim Auftreffen Impuls auf die Flügel übertragen.','Woran erkennst du eine mechanische Wirkung?','Die Impulsübertragung passt zum Teilchenbild. Die Drehung allein beweist den Mechanismus nicht eindeutig.'),
explain('Beim Doppelspalt wird der Weg nicht gemessen. Erkläre, wie aus einzelnen Treffern Streifen entstehen und weshalb das Wellenbild hilft.','Jeder Treffer ist lokalisiert. Die Wahrscheinlichkeitsamplituden beider Wege überlagern sich und verstärken oder schwächen sich je nach Ort.','Vergleiche einen Treffer mit dem Bild nach vielen Treffern.','Viele Treffer ergeben dichte und dünne Streifen. Diese Interferenz ist ein Kennzeichen von Wellen.'),
explain('Erkläre einem jüngeren Schüler das Wort Orbital im Wolkenmodell. Was bedeutet eine dunklere Stelle? Ist die Ladung in kleine Teilchen zerlegt?','Die Elektronenwolke zeigt, wo man ein Elektron mit welcher Wahrscheinlichkeit nachweisen kann. Dunkler bedeutet hier wahrscheinlicher.','Denke an viele wiederholte Messungen am gleich präparierten Atom.','Im Modell ist die Ladung räumlich verteilt. Es gibt keine feste Kreisbahn. Bei einem einzelnen Nachweis findet man ein ganzes Elektron.'))
stage('Wolken in drei Dimensionen','37–38',
pick('Eine Schülerin setzt drei Elektronen in dieselbe Kugelwolke. Welche Regel verletzt sie unmittelbar?',['Pauli – höchstens zwei pro Wolke','Hund – höchstens zwei pro Schale','Oktettregel – acht pro Wolke'],'Unterscheide Schale und Wolke.','Eine Wolke fasst höchstens zwei Elektronen. Hund regelt, wann die Paarbildung beginnt.'),
draw('Zeichne das Kugelwolkenmodell von Be (2 | 2). Begründe Abstand und Besetzung.','Zwei einfach besetzte Wolken liegen einander gegenüber.','Unbesetzte Wolken lässt du weg.','Nach Hund sitzen die beiden Elektronen in verschiedenen Wolken. Wegen der Abstossung liegen diese im Winkel von 180° zum Rumpf.','be'),
draw('Zeichne Bor (2 | 3) im Kugelwolkenmodell. Gib an, weshalb die drei Wolken ein Dreieck bilden.','Drei einfach besetzte Wolken liegen in einer Ebene.','Verteile drei Punkte mit möglichst grossem Abstand um die Mitte.','Mit ungefähr 120° zwischen den Richtungen sind die drei Wolken möglichst weit voneinander entfernt. Das minimiert ihre Abstossung.','bor'))
stage('Eine Schrift für alle Gruppen','38–39',
explain('Warum gilt Lewis als Kurzschrift des Kugelwolkenmodells? Übersetze Rumpf, einfache und doppelte Besetzung. Was geht verloren?','Das Symbol steht für den Rumpf, ein Punkt für eine einfach besetzte Wolke, ein Strich für eine doppelt besetzte.','Vergleiche eine räumliche Skizze mit dem Symbol auf Papier.','Die Belegung bleibt lesbar. Räumliche Ausrichtung und Grösse der Wolken werden nicht direkt dargestellt.'),
cloud('Setze das Lewis-Symbol von Bor. Nutze das PSE.',3,'Verteile erst einzeln. Ein Platz bleibt frei.','Drei Punkte stehen für drei einfach besetzte Wolken.','B:'),
draw('Zeichne die Lewis-Symbole für Li, Be, He und Kr. Wie unterscheiden sich die beiden Edelgase?','Li · ein Punkt. Be · zwei einzelne Punkte. He · ein Strich. Kr · vier Striche.','Bei He ist bereits die K-Schale voll.','He hat nur eine volle Wolke. Kr hat vier volle Valenzwolken. Bei Be sind die beiden Punkte getrennt.','symbols'))
stage('Stoffklassen im Vergleich','2–3',
explain('Erkläre mit O₂ und CO₂ die Begriffe Elementarstoff und Verbindung. Warum genügt die Zahl der Atome nicht?','Ein Elementarstoff enthält eine einzige Atomsorte wie O₂. Eine Verbindung enthält mindestens zwei chemisch verbundene Atomsorten wie C und O in CO₂.','Zähle die unterschiedlichen Elementsymbole.','Mehrere Atome derselben Sorte bilden noch keine Verbindung.'),
explain('Was ist eine chemische Bindung? Begründe, weshalb man in einer Probe meistens Atomverbände findet. Nenne eine Ausnahme.','Eine chemische Bindung ist die anziehende Wechselwirkung, die Atome oder Ionen im Verband zusammenhält.','Vergleiche den Energiezustand freier und gebundener Teilchen.','Stabile Verbände haben eine niedrigere Energie als die getrennten Bestandteile. Edelgase wie Ne liegen unter üblichen Bedingungen als einzelne Atome vor.'),
match('Ordne alle fünf Stoffklassen zu. Unterscheide auch die beiden Formen der Elektronenpaarbindung.',['Metalle|Metallbindung','Salze|Ionenbindung','Edelgase|Einzelatome ohne Bindung untereinander','Molekulare Stoffe|Elektronenpaarbindung im Molekül','Atomgitterstoffe|Elektronenpaarbindung im Netzwerk'],'Prüfe zuerst, ob ein Verband vorliegt.','Drei Bindungsarten genügen. Moleküle und Atomgitter teilen denselben Bindungstyp. Edelgasatome bilden hier keinen gebundenen Verband.'))
stage('Warum hält die Bindung?','4–7',
pick('Zwei H-Atome nähern sich. Welcher Abstand ist für das stabile Molekül besonders günstig?',['Der Abstand mit der niedrigsten Gesamtenergie','Der kleinstmögliche Kernabstand','Ein unendlich grosser Abstand'],'Bei zu kleinem Abstand wächst die Abstossung stark.','Am Energieminimum gleichen sich anziehende und abstossende Kräfte aus.'),
explain('Erkläre die Bildung von H₂ aus zwei H-Atomen mit Wolken, Ladungen und Energie. Welche Edelgaskonfiguration entsteht?','Zwei einfach besetzte Wolken überlappen. Das gemeinsame Paar zwischen den Kernen zieht beide positiven Kerne an. Es zählt für beide H, die so das Duett von He erreichen.','Vergleiche den gebundenen Zustand mit zwei weit getrennten H-Atomen.','Beim Übergang in den stabilen Zustand wird Energie frei. Um die Bindung wieder zu trennen, muss man Energie zuführen.'),
explain('Ein H-Atom trifft auf ein F-Atom. Erkläre, wie beide durch ein einziges gemeinsames Paar eine volle Aussenschale erhalten.','H und F steuern je ein Elektron bei. Das Paar zählt für beide. H erreicht zwei Elektronen wie He, F mit drei weiteren freien Paaren acht wie Ne.','Prüfe die Zahl der freien Paare am F.','Das gemeinsame Paar entspricht dem Strich in H–F. Die Bindung senkt die Energie gegenüber den getrennten Atomen.'))
stage('Aus Wolken werden Formeln','7–9',
num('Ein unbekanntes Atom besitzt eine doppelt und drei einfach besetzte Valenzwolken. Wie viele Bindungen erwartest du im Normalfall?',3,'Welche Wolken können mit einem einzelnen Elektron des Partners ein Paar bilden?','Drei einzelne Elektronen ermöglichen drei gemeinsame Paare. Das freie Paar bleibt am Atom.'),
formula('Leite die Summenformel aus einem O und so vielen H wie nötig ab. Schreibe H zuerst.','H2O','O hat zwei einfach besetzte Wolken, H eine.','Zwei H liefern je einen Bindungspartner für O. Jedes H erreicht zwei, O acht Elektronen.'),
formula('Ein C-Atom soll ausschliesslich mit Cl-Atomen Einfachbindungen bilden. Leite die Summenformel ab. Beginne mit C.','CCl4','Bestimme für C und Cl die Anzahl einzelner Punkte im Lewis-Symbol.','Vier einzelne Elektronen am C und eins je Cl ergeben vier C–Cl-Bindungen. Achte auf das kleine l in Cl.'))
stage('Wie viele Paare passen?','9–11',
explain('Vergleiche O₂ und N₂. Begründe aus der Zahl einzelner Elektronen, wie und warum unterschiedliche Bindungsordnungen entstehen.','Jedes O hat zwei einzelne Elektronen, jedes N drei. Bei O₂ überlappen zwei Wolkenpaare, bei N₂ drei.','Zähle für jedes Atom die freien und die gemeinsamen Paare.','O=O hat je zwei freie und zwei gemeinsame Paare. N≡N hat je ein freies und drei gemeinsame Paare. So erreichen alle Atome ein Oktett.'),
explain('Zwei C-Atome haben je vier einzelne Elektronen. Warum gelingt im Tetraedermodell trotzdem keine Vierfachbindung?','Bei einander zugewandten Tetraederflächen können höchstens drei Wolken zum Partner zeigen. Die vierte weist nach hinten.','Stelle dir zwei Tetraeder vor, deren Spitzen in entgegengesetzte Richtungen zeigen.','Für eine vierte Überlappung müssten die Kerne zu nahe kommen. Die Abstossung wäre zu gross. Die Aussage ist auf dieses Modell begrenzt.'),
explain('„Mehrfachbindungen sind nur in Periode 2 möglich.“ Korrigiere die Aussage mithilfe von CS₂ und erkläre die Faustregel.','Im Skript bilden vor allem die kleinen Atome C, N und O aus Periode 2 Mehrfachbindungen. S=C=S enthält Schwefel aus Periode 3.','Welche räumliche Voraussetzung braucht die gleichzeitige Überlappung?','Kleine Atome können sich weit genug annähern, damit mehrere Wolken wirksam überlappen. Die Regel lässt Ausnahmen zu.'))

// Reihenfolge auf dem Lernpfad, unabhängig von den gespeicherten IDs.
const chapters=[[0,1,20,2,21,3,22],[4,23,5,6,24,7,25],[8,9,26,10,11],[12,27,13,28,14,29,15],[16,17,18,19]]
const route=chapters.flat()
const chapterOf=i=>chapters.findIndex(ch=>ch.includes(i))
const numberOf=i=>route.indexOf(i)+1
const goals=[
[
['Valenzschale, Valenzelektronen, Atomrumpf, Elementarstoff und Verbindung definieren',60,78],
['Rumpfladungen von Hauptgruppenatomen ermitteln',2,4,62],
['Chemisches Verhalten mit Valenzelektronen erklären',68,50],
['Schalen zeichnen, Konfiguration und Valenzelektronen angeben',5,61],
['Ordnungsprinzip des PSE kennen',0],
['PSE-Position aus dem Atombau erklären',3,63],
['Hauptgruppen I, II, VII und VIII benennen',6],
['Haupt- und Nebengruppen, Lanthanoide und Actinoide verorten',7,64],
['Metalle, Halbmetalle und Nichtmetalle im PSE abgrenzen',8,65],
['Radius, Metallcharakter und Rumpfladung vorhersagen und begründen',9,10,11,66,67]
],[
['Flügelrad mit dem Teilchenmodell erklären',12,69],
['Doppelspalt und Interferenz beschreiben',13,70],
['Welle-Teilchen-Dualismus definieren',14],
['Die Modellwahl je nach Experiment begründen',69,70,14],
['Elektronenwolke in eigenen Worten erklären',71],
['Ladungsverteilung und Aufenthaltswahrscheinlichkeit deuten',15,71],
['Pauli-Prinzip anwenden',72],
['Hundsche Regel anwenden',16,17,51],
['Abstand der Wolken mit Abstossung begründen',18,73,74],
['Kugelwolkenmodelle zeichnen',73,74,20],
['Lewis als Kurzschrift des Wolkenmodells erklären',75],
['Symbol, Punkt und Strich deuten',21,75],
['Lewis-Symbole für Hauptgruppenatome zeichnen',76,22,23,49,77]
],[
['Atomverbände und einzelne Atome unterscheiden',24,79],
['Chemische Bindung definieren',26,79],
['Drei Bindungsarten den fünf Stoffklassen zuordnen',27,28,80],
['Stoffe und Formeln nach Bindungsart einordnen',30,31,32,33,34]
],[
['Energiegewinn und Edelgaskonfiguration erklären',81,82],
['Entstehung einer Elektronenpaarbindung erklären',36,82,83],
['Duett- und Oktettregel anwenden',37,38,83],
['Bindungswert aus einfach besetzten Wolken ableiten',39,84],
['Summenformeln herleiten',40,41,85,86],
['Doppel- und Dreifachbindungen begründen',42,43,87],
['Räumliche Grenze der Vierfachbindung im Modell erklären',44,88],
['Mehrfachbindungen der zweiten Periode und Ausnahmen kennen',45,89],
['S₈-Ring und P₄-Tetraeder zeichnen',46,47,59]
]]
