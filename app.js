const navItems = [['path','My Future Path','path'],['worlds','Competency Worlds','worlds'],['decisions','Decision Lab','decisions'],['knowledge','Knowledge Hub','knowledge'],['practice','Practice Studio','practice'],['teaching','Teaching Studio','teaching']];
const staticMode = document.documentElement.dataset.staticPreview === 'true';
const gameModelAnswers = {
  "GAME-001": "Ich prüfe, ob ein Bonus angesichts der erhöhten Fluktuation gerechtfertigt ist. In sechs Monaten gingen 12 von durchschnittlich 80 Personen: 15 %. In der Vergleichsabteilung waren es 5 von 70: rund 7,1 %. Der Unterschied von rund 7,9 Prozentpunkten zeigt Handlungsbedarf. Da sich Schichtplan und Führung zugleich änderten, prüfe ich beide Ursachen vor einer Bonusentscheidung.",
  "GAME-002": "Ich starte mit einer kurzen Diagnose: Abgänge nach Team und Schicht prüfen und Austrittsgründe erheben. Häufen sich Probleme bei der Planbarkeit, teste ich zuerst eine Prozessänderung. Einen Bonuspilot starte ich erst bei Hinweisen auf Vergütung als wesentlichen Treiber.",
  "GAME-003": "Die stärkste Gegenposition ist, dass ein sofortiger Bonus weitere Abgänge verhindern könnte, während eine Diagnose Zeit kostet. Dafür müssten Vergütungsvergleiche oder Austrittsgespräche zeigen, dass Bezahlung der Hauptgrund ist.",
  "GAME-004": "Recruiting → Stellenanzeige entwerfen → KI-Schreibassistent → Eine erfundene Anforderung kann geeignete Bewerbende von einer Bewerbung abhalten. Personalservice → Frage zum Urlaubsanspruch beantworten → interner KI-Chatbot → Eine zu niedrige Angabe kann dazu führen, dass Beschäftigte Urlaubstage ungenutzt lassen.",
  "GAME-005": "Recruiting übt, KI-Entwürfe auf diskriminierende Kriterien zu prüfen. HR Operations übt, personenbezogene Daten vor der Eingabe zu erkennen. Verantwortliche geben Ergebnisse vor Veröffentlichung oder Nutzung in Personalentscheidungen frei.",
  "GAME-006": "Eine hohe Abschlussquote kann durch Pflichtteilnahme entstehen. Ich prüfe barrierearmen Zugang, Zeit und Sprache und vergleiche anhand gleicher Arbeitsproben, ob Mitarbeitende Fehler erkennen und korrigieren können.",
  "GAME-007": "Ich liste offene Aufgaben, Rückstände und benötigte Fertigkeiten auf. Als knapp gilt ein Skill, wenn mehrere Teams ihn für priorisierte Aufgaben brauchen und nachweislich zu wenig einsatzbereite Kapazität vorhanden ist.",
  "GAME-008": "Ich starte einen Pilot mit wenigen Aufgaben und überprüfbaren Skill-Nachweisen. Eine größere Taxonomie folgt bei wiederkehrendem Bedarf. Externe Suche eignet sich für kurzfristige Engpässe ohne intern verfügbare Kapazität.",
  "GAME-009": "Sichtbare Projekte können bereits gut vernetzte Personen bevorzugen. Ich prüfe Zugang und Auswahlquoten nach Gruppen. Ein scheinbarer Skill-Mangel kann auch durch fehlende Freistellung entstehen.",
  "GAME-010": "Die Altersstruktur ist ein Stichtagsbefund. Austrittszeitpunkte und Personalbedarf sind Annahmen. Ich halte sie getrennt und rechne mit unterschiedlichen Austritts- und Nachfrageverläufen.",
  "GAME-011": "Bei raschem Personalabgang und bei langsamem Wandel helfen Vertretungen und dokumentierte Übergaben. Zusätzliche Einstellungen löse ich erst aus, wenn Kapazitätsdaten eine konkrete Lücke erwarten lassen.",
  "GAME-012": "Meine Prognose einer Kapazitätslücke kippt, wenn bestätigte Austrittstermine später liegen und der Auftragsbestand über mehrere Perioden fällt. Ich prüfe beide Signale regelmäßig.",
  "GAME-013": "Ich entscheide, ob das System im definierten Prozess eingesetzt werden darf. Ich dokumentiere Eingaben, Ausgaben, menschliche Freigabe und betroffene Personen einschließlich derjenigen, die durch Fehler Nachteile erfahren.",
  "GAME-014": "Ich genehmige höchstens einen befristeten Test mit klarer Aufgabe, freigegebenen Daten und menschlicher Kontrolle. Bei sensiblen Entscheidungen bleiben Ausgaben bis zur Prüfung ohne Wirkung.",
  "GAME-015": "Ich prüfe Fehlerquoten nach relevanten Gruppen, Datenzugriff und Löschfristen. Zusätzlich erhebe ich Beschwerden und übersehene Falltypen, weil die vorhandenen Kennzahlen diese Schäden möglicherweise verbergen.",
  "GAME-016": "Ziel ist ein Gespräch mit klaren nächsten Schritten. Ich prüfe anhand einer Stichprobe, ob Vereinbarungen konkret und später umgesetzt werden. Die Zahl geführter Gespräche misst nur Aktivität.",
  "GAME-017": "Ich teste den Gesprächsleitfaden 90 Tage in einem Team. Ich erhebe davor und danach die Qualität der Vereinbarungen und den Aufwand. Bei schlechterer Qualität kehrt das Team zum bisherigen Ablauf zurück.",
  "GAME-018": "Ich beende den Pilot, wenn Vereinbarungen trotz höherem Aufwand seltener umgesetzt werden oder Mitarbeitende Nachteile durch die Gesprächsdokumentation melden.",
  "GAME-019": "Führung will verlässliche Kapazität, Mitarbeitende Entwicklung und faire Chancen, Finance planbare Kosten. Ich bespreche, welche Kosten, Risiken und Erfolgsmaße jede Gruppe akzeptiert.",
  "GAME-020": "Ich kläre zuerst Interessen und Einwände, bevor ich ein enges Pilotmandat einhole. Eine Kampagne ergibt Sinn, sobald Zugang, Verantwortlichkeiten und Nutzen geklärt sind.",
  "GAME-021": "Ich prüfe, ob Ablehnungen oder fehlende Freistellung mit verstärkten Austritten einhergehen. Dazu vergleiche ich Zugang und Wechselquoten und spreche vertraulich mit abgelehnten Personen.",
  "GAME-022": "Ich dokumentiere den letzten internen Personalbericht, aktuelle Stellenbesetzungsdaten und eine externe Arbeitsmarktstatistik jeweils mit Datum, Quelle und Aussagegrenze. Drei Signale prüfe ich auf Übereinstimmung und Widersprüche.",
  "GAME-023": "In einem Szenario steigt der Bedarf bei knappen Fachkräften. Im anderen sinkt er durch Prozessvereinfachung. Ich beschreibe je Szenario Aufgaben, Kapazität und Frühindikatoren.",
  "GAME-024": "Sinkt der Bedarf entgegen meiner Erwartung, staffele ich Einstellungen und nutze interne Weiterbildung für übertragbare Aufgaben. Einen bestätigten Rückgang nehme ich als Anlass zur Neubewertung.",
  "GAME-025": "Nach der Übung können Teilnehmende einen KI-Entwurf auf unbelegte Aussagen prüfen und ihre Korrekturen anhand der bereitgestellten Quellen begründen.",
  "GAME-026": "Teilnehmende entwerfen zuerst selbst eine Fallentscheidung. Danach nutzen sie KI für eine Gegenposition, prüfen sie anhand der Daten und dokumentieren, was sie begründet übernehmen.",
  "GAME-027": "Innerhalb von 48 Stunden bearbeiten Teilnehmende einen neuen Fall mit demselben Raster. Ich prüfe, ob sie Belege, Annahmen und Entscheidung nachvollziehbar trennen, und vergleiche mit der Ausgangsprobe.",
  "GAME-028": "Ich entscheide, welcher Prozessschritt geprüft werden soll. Dafür nutze ich aggregierte Fallzahlen, Wartezeiten und Abbrüche je Phase. Personenmerkmale erhebe ich nur für eine begründete zusätzliche Fragestellung.",
  "GAME-029": "Eine Vorhersage priorisiert zu prüfende Fälle. Eine Ursachenanalyse prüft Erklärungen. Zeigen die Daten einen klaren Engpass, teste ich dort eine kleine Prozessänderung und messe die Wirkung.",
  "GAME-030": "Ich beschränke Datenzugriff und Aufbewahrung und prüfe, ob Datenlücken bestimmte Gruppen systematisch benachteiligen. Ergebnisse nutze ich auf Prozessebene und prüfe Beschwerden.",
  "GAME-031": "Die Taxonomie soll interne Besetzungen und Lernplanung unterstützen. Ich definiere dafür beobachtbare Fertigkeiten, Niveaus und geeignete Nachweise.",
  "GAME-032": "Ich starte mit je wenigen konkreten Skills für Recruiting, People Analytics und Learning und ergänze gemeinsame Skills wie Datenschutz. Jede Kategorie erhält ein Beispiel für einen Nachweis.",
  "GAME-033": "Ich teste die Taxonomie mit echten Aufgabenbeschreibungen. Wenn etwa Datenanalyse zugleich Reporting, Statistik und Interpretation meint, trenne ich die beobachtbaren Fertigkeiten und ergänze fehlende Rollenperspektiven.",
  "GAME-034": "Ich erfasse, wo Stellen veröffentlicht werden, wer sie sehen und sich bewerben kann und wie viele interne Wechsel je Bereich erfolgen. Freistellungsregeln und Rückmeldungen ergänzen die Zahlen.",
  "GAME-035": "Ich starte mit offenen Projekten und transparenten Anforderungen. Matching kann ergänzend Vorschläge machen. Direkte Ansprache verwende ich gezielt, wenn sie auch bisher wenig sichtbare Personen erreicht.",
  "GAME-036": "Ich vergleiche Sichtbarkeit, Bewerbungen und Auswahl nach relevanten Gruppen. Unterschiedliche Quoten prüfe ich auf Zugangsbarrieren wie Schichtzeiten, Führungsgenehmigung oder informelle Netzwerke.",
  "GAME-037": "Welche Prozessschritte führen auf Teamebene zu langen Wartezeiten? Ich untersuche aggregierte Durchlaufzeiten je Schritt anhand eines vorab definierten Zwecks.",
  "GAME-038": "Befragungen erklären Wahrnehmungen, Beobachtungen zeigen tatsächliche Abläufe und aggregierte Metadaten quantifizieren Wartezeiten. Ich nutze die kleinste geeignete Kombination und hole Rückmeldung zu meiner Interpretation ein.",
  "GAME-039": "Kleine Gruppen und seltene Ereignisse können einzelne Personen erkennbar machen. Ich aggregiere Ergebnisse, begrenze Zugriff und prüfe, ob Führungskräfte aus den Zahlen unzulässige Rückschlüsse ziehen könnten.",
  "GAME-040": "Ich entscheide über einen begrenzten Pilot für das betroffene Team. Die Kosten des Wartens schätze ich anhand von Fallzahl, aktuellem Zeitaufwand und dokumentierten Folgen pro Fall.",
  "GAME-041": "Ich vergleiche den bisherigen Prozess, eine sofortige Umstellung und einen kleinen Pilot nach Kosten, Nutzen, Risiken und Umkehrbarkeit. Den Pilot bevorzuge ich, wenn er die zentrale Annahme günstig überprüft.",
  "GAME-042": "Finance könnte laufende Kosten unterschätzen sehen. Betroffene könnten zusätzliche Arbeit oder ungerechten Zugang befürchten. Ich quantifiziere Aufwand und prüfe mit ihnen, welche Schutzmaßnahmen nötig sind.",
  "GAME-043": "Das gewünschte Verhalten ist etwa, dass Führungskräfte in jedem Gespräch einen konkreten nächsten Schritt vereinbaren. Vor dem Test erhebe ich anhand einer Stichprobe, wie häufig das bereits geschieht.",
  "GAME-044": "Ein Team testet vier Wochen lang eine kurze Gesprächsvorlage. Ich vergleiche die Zahl konkreter Vereinbarungen und den Aufwand mit der Ausgangslage und kann die Vorlage wieder entfernen.",
  "GAME-045": "Ich frage auch Personen mit wenig Einfluss oder eingeschränktem Zugang. Ich beobachte, ob das neue Verhalten zu Mehrarbeit, Umgehungen oder schlechterer Ergebnisqualität führt.",
  "GAME-046": "Ich dokumentiere, wer Budget, Freigabe und Umsetzung formal verantwortet. Daneben erfasse ich, wessen Unterstützung im Alltag über Teilnahme und Ressourcen entscheidet.",
  "GAME-047": "Ich spreche zuerst mit der Person, die Ressourcen freigibt, und einer Vertretung der betroffenen Mitarbeitenden. Ich kläre Bedingungen für einen Pilot und konkrete Bedenken, bevor ich kommuniziere.",
  "GAME-048": "Ich prüfe, wer mehr Arbeit, weniger Gestaltungsspielraum oder schlechteren Zugang hat. Betroffene beschreiben die Auswirkungen aus ihrer Sicht, und ich priorisiere Maßnahmen nach Schwere und Häufigkeit.",
  "GAME-049": "Ich leite Anforderungen aus typischen Arbeitsaufgaben ab. Für jede Anforderung lege ich einen beobachtbaren Nachweis fest, etwa eine kurze, für alle identische Arbeitsprobe.",
  "GAME-050": "Ich nutze dieselben tätigkeitsbezogenen Fragen und Nachfragen für alle Bewerbenden. Das Raster beschreibt vorab konkrete Verhaltensanker je Bewertungsstufe. Bewertende urteilen zunächst unabhängig.",
  "GAME-051": "Unterschiede können durch ungeeignete Anforderungen, Übungsmöglichkeiten oder Zugangsbarrieren erklärt werden. Ich prüfe Bewertungen anhand der Arbeitsprobe und biete angemessene Anpassungen an.",
  "GAME-052": "Bei welcher Zielgruppe verbessert welche Maßnahme im Vergleich zu welcher Alternative welches beobachtbare Ergebnis in welchem Zeitraum? Ich lege diese Bestandteile vor der Recherche fest.",
  "GAME-053": "Ich übernehme nur die Aussage, für die Population, Maßnahme und Zielgröße zum lokalen Fall passen. Bei Abweichungen formuliere ich eine Hypothese und prüfe sie in einem begrenzten Pilot.",
  "GAME-054": "Ich vergleiche Publikationszeitraum, Stichprobe, Methode und Kontext beider Quellen. Dann halte ich fest, welche Aussage jeweils innerhalb dieser Grenzen gilt und wo die Übertragung unsicher bleibt.",
  "GAME-055": "Ich halte Zeitpunkt, Optionen, damalige Daten, erwartete Wirkung und Annahmen fest. Später hinzugekommene Befunde dokumentiere ich getrennt vom ursprünglichen Entscheidungsstand.",
  "GAME-056": "Ich vereinbare vorab eine messbare Schwelle und einen Reviewtermin. Wenn der Pilot die vereinbarte Mindestwirkung verfehlt oder ein festgelegter Schaden eintritt, stoppe oder ändere ich ihn.",
  "GAME-057": "Bereits ausgegebenes Geld begründet keine Fortsetzung. Ich vergleiche künftige Kosten und Nutzen und kläre, welche Folgen Stoppen oder Fortsetzen für Betroffene hat.",
  "GAME-058": "Die zuständige HR-Leitung entscheidet für die betroffenen Teams, ob ein befristeter Test freigegeben wird und unter welchen Bedingungen er weiterläuft.",
  "GAME-059": "Ich gewichte Wirkung, Fairness, Aufwand und Umkehrbarkeit vor dem Vergleich. Ich bewerte alle Optionen mit derselben Skala und prüfe, ob andere plausible Gewichte die Empfehlung ändern.",
  "GAME-060": "Ich formuliere den stärksten Einwand gegen meine Empfehlung und nenne einen beobachtbaren Befund, bei dem er entscheidend wird. Für diesen Fall lege ich eine andere Option und den Reviewtermin fest."
};
const demoStorageKey = 'hr-future-thinkers-demo-v1';
const state = { catalog:null, user:null, csrf:null, learning:[], campuses:[], page:'path', selected:null, phase:0, level:'foundation', choice:null, filter:'all', gameIndex:0, assessmentIndex:0, crisisIndex:0, crisisPhase:0 };
const $ = q => document.querySelector(q);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast = msg => { const el=$('#toast'); el.textContent=msg; el.style.display='block'; setTimeout(()=>el.style.display='none',4000); };
const api = async (path, method='GET', body, extra={}) => { if(staticMode){if(path!=='/content')throw Error('Diese Funktion benötigt den Academy-Server.');const res=await fetch('./content.json',{cache:'no-cache'});if(!res.ok)throw Error('Inhalte konnten nicht geladen werden.');return res.json()}const res=await fetch('/api'+path,{method,credentials:'same-origin',headers:{'Content-Type':'application/json',...(state.csrf?{'X-CSRF-Token':state.csrf}:{}),...extra},body:body?JSON.stringify(body):undefined}); const data=await res.json(); if(!res.ok) throw Error(data.error||'Fehler'); return data; };
const friendly = error => ({unauthorized:'Bitte zuerst anmelden.',forbidden:'Dafür fehlt die Berechtigung.',invalid_input:'Bitte alle Pflichtfelder ausfüllen.',csrf_required:'Sitzung abgelaufen. Bitte neu anmelden.',already_submitted:'Diese Aufgabe wurde bereits eingereicht.',invalid_credentials:'E-Mail oder Passwort stimmt nicht.',transfer_campus_first:'Bitte erst die Campusverwaltung übertragen.'}[error.message]||error.message);
const act = async (path, method='GET', body) => { try{return await api(path,method,body)}catch(e){toast(friendly(e));return null} };
const button = (text, action, cls='primary', attrs='') => `<button class="${cls}" data-action="${action}" ${attrs}>${text}</button>`;
const card = (tag,title,body,action,id,icon='') => {
 const content = `${icon?`<img class="${action==='open-world'?'world-illustration':'world-badge'}" src="./assets/worlds/${esc(icon)}.png" alt="" loading="lazy">`:''}<span class="tag">${esc(tag)}</span><h3>${esc(title)}</h3><p>${esc(body)}</p>${action?'<span class="card-cta" aria-hidden="true">Öffnen →</span>':''}`;
 return action?`<button type="button" class="card card-action" data-action="${esc(action)}" data-id="${esc(id)}" aria-label="${esc(title)} öffnen">${content}</button>`:`<article class="card">${content}</article>`;
};
const pageGuides = {
  "path": [
    "Wie starte ich?",
    "Wähle eine Kompetenzwelt für eine Übung in sechs Schritten, das Decision Lab für Fallstudien oder das Practice Studio für einzelne Aufgaben."
  ],
  "worlds": [
    "So funktionieren die Kompetenzwelten",
    "Eine Kompetenzwelt bündelt verwandte Fähigkeiten. Foundation ist der Einstieg. Executive richtet sich an Personen mit Entscheidungsverantwortung."
  ],
  "decisions": [
    "So bearbeitest du einen Fall",
    "Lies die Ausgangslage, wähle eine Option und begründe sie mit einem Befund. Benenne eine fehlende Information und einen Termin zur Überprüfung."
  ],
  "knowledge": [
    "So liest du die Quellenangaben",
    "Prüfe den Quellenstatus und den Kontext der Untersuchung, bevor du einen Befund auf ein Unternehmen überträgst."
  ],
  "practice": [
    "Welche Übung passt zu mir?",
    "HR Mastermind bietet Fragen mit Musterantworten. In der Standortbestimmung reflektierst du deine Praxis. In der Krisenübung wählst und begründest du eine Handlung. Eine Prompt-Vorlage ist ein kopierbarer Arbeitsauftrag."
  ],
  "teaching": [
    "Was finde ich hier?",
    "Hier findest du Lehrmaterialien und kritische Rückfragen. Bei Grill-me begründest du einen Vorschlag und hinterfragst ihn anhand eines Prüfmaßstabs."
  ],
  "account": [
    "Wo liegen meine Antworten?",
    "Auf der öffentlichen Website speichert die Academy deine Antworten im aktuellen Browser. In der installierten Academy gehören gespeicherte Antworten zu deinem Konto."
  ]
};
const glossary = {
  "Evidenz": "Überprüfbare Informationen, die eine Aussage stützen.",
  "Synthetischer Fall": "Eine erfundene Situation mit Übungsdaten.",
  "Baseline": "Ausgangswert vor einer Maßnahme.",
  "Review": "Termin zur Prüfung des Ergebnisses.",
  "Reversal": "Änderung oder Rücknahme einer Entscheidung.",
  "Pilot": "Kleiner, zeitlich begrenzter Test.",
  "Transfer": "Anwendung des Gelernten im Arbeitsalltag.",
  "Taxonomie": "Geordneter Katalog, etwa für Fähigkeiten und Nachweise.",
  "Matching": "Zuordnung von Personen zu Aufgaben anhand festgelegter Kriterien.",
  "Rubrik": "Raster mit Kriterien zur Bewertung einer Antwort.",
  "Frühindikator": "Frühes, beobachtbares Signal für eine Veränderung.",
  "Outcome": "Ergebnis oder Wirkung für Betroffene oder Arbeitsabläufe.",
  "Owner": "Person oder Rolle, die für Umsetzung oder Prüfung verantwortlich ist.",
  "Trade-off": "Zielkonflikt zwischen einem Vorteil und einem Nachteil.",
  "Re-Identifikation": "Eine Person wird trotz zusammengefasster oder anonymisierter Daten wieder erkennbar."
};
const phaseLabels = {Explore:"Ausgangslage klären",Challenge:"Annahmen prüfen",Decide:"Entscheiden",Apply:"Anwendung planen",Reflect:"Empfehlung prüfen",Demonstrate:"Ergebnis festhalten"};
const help = (title,body) => `<details class="academy-help"><summary>${esc(title)}</summary><div class="academy-help-body">${body}</div></details>`;
const answerHelp = help("Was mache ich, wenn Angaben fehlen?", "<p>Nutze die Falldaten. Fehlt eine Zahl, ein Dokument oder eine Zuständigkeit, benenne die fehlende Angabe und erkläre, wie du sie beschaffen würdest. Du kannst in Stichpunkten antworten.</p>");
function pageHelp(){const [title,text]=pageGuides[state.page];return `<div class="academy-guidance">${help(title,`<p>${esc(text)}</p>`)}${state.page==="path"?"":help("Fachbegriffe nachschlagen",`<dl>${Object.entries(glossary).map(([term,definition])=>`<dt>${esc(term)}</dt><dd>${esc(definition)}</dd>`).join("")}</dl>`)}</div>`;}
const notice = txt => `<div class="notice">${esc(txt)}</div>`;
const saved = (kind,id,phase) => state.learning.some(x=>x.kind===kind&&x.contentId===id&&(phase===undefined||x.phase===phase));
const renderNav = () => { $('#nav').innerHTML=navItems.map(([id,label,icon])=>`<button class="${state.page===id?'active':''}" ${state.page===id?'aria-current="page"':''} data-action="nav" data-id="${id}"><img class="nav-icon" src="./assets/nav/${icon}.svg" alt="" aria-hidden="true">${label}</button>`).join(''); $('#breadcrumb').textContent='ACADEMY / '+(navItems.find(x=>x[0]===state.page)?.[1]||'Konto').toUpperCase(); $('#account').textContent=staticMode?'Demo-Daten':state.user?'Konto':'Anmelden'; $('#user-label').textContent=staticMode?'Lokale Vorschau':state.user?state.user.email:'Gastmodus'; };
const firstCaseKey = 'academy-turnover-case-v1';
const firstCaseOptions = [
  { label:'Bonus testen', followUp:'Würdest du den Bonus weiterhin testen, wenn unplanbare Schichten häufiger als Vergütung genannt wurden?' },
  { label:'Schichten planbarer machen', followUp:'Wie würdest du bessere Planbarkeit testen und gleichzeitig prüfen, ob sie mit den Abgängen zusammenhängt?' },
  { label:'Zuerst weitere Daten erheben', followUp:'Welche Daten brauchst du noch und würdest du parallel schon eine kleine Änderung testen?' },
];
const firstCaseChecks = [
  'Ich habe mindestens eine konkrete Zahl aus dem Fall verwendet.',
  'Ich habe beschrieben, was die neuen Angaben zeigen und was offenbleibt.',
  'Ich habe festgelegt, wann oder anhand welcher Daten ich meine Entscheidung überprüfe.',
  'Ich habe benannt, wem meine Entscheidung hilft und welcher Nachteil dabei entstehen kann.',
];

function loadFirstCase(){
  try {
    const record=JSON.parse(localStorage.getItem(firstCaseKey)||'null');
    if(record?.contacts && (!Array.isArray(record.contacts) || new Set(record.contacts).size!==2 || record.contacts.length!==2 || record.contacts.some(i=>!Number.isInteger(i)||!caseContacts[i]))) delete record.contacts;
    if(record && !record.first && (record.contacts || record.previous)) return record;
    if(record?.first && firstCaseOptions[record.first.option] && typeof record.first.reason==='string' && record.first.reason.trim()){
      if(record.second && (!firstCaseOptions[record.second.option] || typeof record.second.reason!=='string' || !record.second.reason.trim())) delete record.second;
      return record;
    }
  } catch {}
  return {};
}

let firstCase;

function saveFirstCase(){
  try{localStorage.setItem(firstCaseKey,JSON.stringify(firstCase));return true}
  catch{toast('Der Browser konnte den Fall nicht speichern. Du kannst ihn hier abschließen und herunterladen.')}
}

function taskPhoto(shift=false){
  return shift
    ? '<img class="task-photo" src="./assets/tasks/shift.jpg" alt="Beschäftigte besprechen sich bei einer Schichtübergabe." width="768" height="512" loading="lazy">'
    : '<img class="task-photo" src="./assets/tasks/office.jpg" alt="Zwei HR-Fachkräfte besprechen einen Fall am Arbeitsplatz." width="768" height="512" loading="lazy">';
}

const trainingOptions = [
  { label:'Schulung jetzt für alle ausweiten', feedback:'14 Rückmeldungen zeigen, dass einige Teilnehmende eine Veränderung wahrnehmen. Für eine flächendeckende Einführung fehlt ein Nachweis, dass die Schulung die Veränderung verursacht hat.' },
  { label:'Schulung begrenzt weiter testen', feedback:'Ein begrenzter Test passt zur Unsicherheit. Miss vor und nach der Schulung, wie häufig Feedbackgespräche stattfinden. Vergleiche, wenn möglich, mit einem ähnlichen Team ohne Schulung.' },
  { label:'Schulung ganz einstellen', feedback:'Die Rückmeldungen liefern ein Signal für eine mögliche Verbesserung. Aus den fehlenden Antworten lässt sich weder auf Wirkung noch auf Wirkungslosigkeit schließen. Ein begrenzter Vergleich könnte die Entscheidung klären.' },
];

function trainingCasePage(){
  const entry=firstCase.transfer;
  const revision=firstCase.transferDraft;
  return `<section class="first-case"><div class="first-case-heading"><div>
    ${button('← Zurück zum Schichtfall','start-first-case','secondary')}
    <p class="kicker">Anschlussfall · ca. 3 Minuten</p><h1>Führungsschulung ausweiten?</h1>
    <p class="lead">Prüfe, wie weit die Rückmeldungen eine Entscheidung tragen.</p>
    </div>${taskPhoto()}</div>
    <div class="panel first-case-panel">
      <h2 id="case-step" tabindex="-1">${entry?'Deine Rückmeldung':'Deine Empfehlung an die Geschäftsführung'}</h2>
      ${!entry?help("Erinnerst du dich an den Schichtfall?","<p>Welche fehlende Information hat dein Urteil dort begrenzt? Beantworte die Frage aus dem Gedächtnis, bevor du die neuen Zahlen einordnest.</p>"):""}
      <p>Von 24 Teilnehmenden haben 18 geantwortet. 14 der 18 berichten, dass sie seit der Schulung häufiger Feedbackgespräche führen. Sechs Personen haben nicht geantwortet.</p>
      ${entry?`<h3>${esc(trainingOptions[entry.option].label)}</h3>
      <div class="notice"><h3>Was deine Wahl berücksichtigt</h3><p>${esc(trainingOptions[entry.option].feedback)}</p></div>
      <section class="first-case-comparison training-review" aria-label="Feedback zur eigenen Begründung">
        <article><h3>Dein Entwurf</h3><p>${esc(entry.reason)}</p></article>
        <article><h3>Drei Fragen an deinen Entwurf</h3><ol>
          <li><strong>Was wurde beobachtet?</strong> <span>Beispiel: 14 der 18 Antwortenden berichten von mehr Feedbackgesprächen.</span></li>
          <li><strong>Welche Erklärung bleibt offen?</strong> <span>Beispiel: Ohne Vergleichsgruppe und unabhängige Beobachtung bleibt offen, ob die Schulung die Veränderung verursacht hat. Von sechs Personen fehlt die Rückmeldung.</span></li>
          <li><strong>Welche Daten würden deine Entscheidung ändern?</strong> <span>Beispiel: Die Zahl der Feedbackgespräche steigt im geschulten Team, während sie im Vergleichsteam ähnlich bleibt.</span></li>
        </ol>${contextComparison}</article>
      </section>
      <div class="actions">${button('Begründung überarbeiten','training-case-revise')}${button('Zu den Kompetenzwelten','go-worlds','secondary')}${button('Arbeitsprobe herunterladen','first-case-download','secondary')}</div>`:
      `<p>Wähle eine Option. Schreibe in zwei Sätzen, was die Zahlen über die Wirkung sagen und welche Information dir für diese Entscheidung fehlt.</p>
      ${revision?`<div class="notice"><h3>Deinen Entwurf überarbeiten</h3><p>Präzisiere, was beobachtet wurde, welche Erklärung offenbleibt und welche Daten deine Empfehlung ändern würden.</p></div>`:""}<form id="training-case-form"><fieldset class="first-case-options"><legend>Was empfiehlst du?</legend>
      ${trainingOptions.map(({label},i)=>`<label><input type="radio" name="case-option" value="${i}" ${revision?.option===i?'checked':''} required> ${esc(label)}</label>`).join('')}
      </fieldset><div class="field"><label for="case-reason">Deine Begründung</label><textarea id="case-reason" name="case-reason" maxlength="3000" required>${esc(revision?.reason||'')}</textarea></div>
      <div class="actions"><button class="primary" type="submit">Rückmeldung anzeigen</button></div></form>`}
    </div></section>`;
}

function stakeholderPanel(){
  return '<section class="first-case-stakeholders"><h3>Drei Perspektiven aus dem Betrieb</h3><dl><dt>Beschäftigte</dt><dd>Kurzfristige Änderungen machen es schwer, die Kinderbetreuung zu organisieren.</dd><dt>Betriebsleitung</dt><dd>Bei Auftragsspitzen müssen Schichten kurzfristig nachbesetzt werden können.</dd><dt>Kundenservice</dt><dd>Fehlen Beschäftigte in der Schicht, geraten zugesagte Liefertermine in Gefahr.</dd></dl><p><strong>Dein Auftrag:</strong> Erkläre, wem deine Empfehlung hilft, welchen Nachteil sie haben kann und welche zwei Grenzwerte nach 30 Tagen gelten sollen und was passiert, wenn nur einer erreicht wird. Die Betriebsleitung setzt den Test um. HR wertet ihn aus. Gemeinsam entscheiden sie über die Fortsetzung.</p><p><strong>Ausgangswerte der letzten 30 Tage:</strong> 20 kurzfristige Dienstplanänderungen und 8 verspätete Lieferungen.</p><p><strong>So formulierst du die Regel:</strong> „Wir führen fort, wenn die Änderungen auf höchstens … sinken und die verspäteten Lieferungen bei höchstens … liegen. Erreichen wir nur ein Ziel, dann …“ Ein Monat reicht zur Prüfung von Planbarkeit und Lieferungen. Die Entwicklung der Fluktuation braucht mehr Zeit.</p>'+help('Was sagen sieben Interviews aus?','<p>Die sieben Antworten zeigen, welche Gründe diese Personen nannten. Weshalb die fünf übrigen Personen gingen, bleibt offen. Die Interviews belegen auch nicht, dass eine Änderung der Schichtplanung die Fluktuation senken würde.</p>')+'</section>';
}

const caseContacts = [
  { role:'Samira · Schichtteam', topic:'Wie erleben Beschäftigte die Änderungen?', note:'Letzten Donnerstag kam die neue Schicht um 17 Uhr für den nächsten Morgen. Für mich war es fast unmöglich, so kurzfristig jemanden für die Kinderbetreuung zu finden.' },
  { role:'Martin · Betriebsleitung', topic:'Warum werden Schichten kurzfristig geändert?', note:'Bei Auftragsspitzen fehlen uns oft kurzfristig Leute. Im letzten Monat haben wir 20 Dienste kurzfristig geändert. Acht Lieferungen kamen zu spät. Wenn wir Dienstpläne früher festschreiben, brauchen wir eine Reserve für Spitzen.' },
  { role:'Eva · Finance', topic:'Was kostet ein Bonus, und ist Vergütung das Problem?', note:'Für den vorgeschlagenen Bonus wären 24.000 € fällig. Unser letzter Vergütungsvergleich liegt ein Jahr zurück. Wir wissen noch nicht, ob Beschäftigte für eine bessere Bezahlung gegangen sind.' },
];
const caseOutcomes = [
  'Der Bonus wurde vier Wochen lang erprobt. Die kurzfristigen Dienstplanänderungen blieben bei 20, verspätete Lieferungen bei acht. Einige Beschäftigte begrüßten die Zahlung. Ob sie Kündigungen verhindert, ist nach vier Wochen offen.',
  'Die Betriebsleitung veröffentlichte Schichten früher. Die kurzfristigen Änderungen sanken von 20 auf elf. Bei einer Auftragsspitze fehlte eine Reserve, und verspätete Lieferungen stiegen von acht auf zehn.',
  'HR sammelte zunächst weitere Rückmeldungen. Im Monat blieben Dienstpläne unverändert, die kurzfristigen Änderungen lagen bei 19 und verspätete Lieferungen bei acht. Die Interviews haben die Hinweise auf die Planbarkeit ergänzt.',
];
const caseQuestions = [
  [
    [
      "Was bedeutet eine kurzfristige Änderung für dich?",
      "Letzten Donnerstag kam die neue Schicht um 17 Uhr für den nächsten Morgen. Ich musste in wenigen Stunden Kinderbetreuung organisieren."
    ],
    [
      "Gibt es Abgänge, über deren Gründe du etwas weißt?",
      "Zwei ehemalige Kolleginnen erzählten mir, dass sie in anderen Betrieben verlässlichere Dienstpläne bekommen. Über die Gründe der anderen weiß ich nichts."
    ]
  ],
  [
    [
      "Wie häufig ändert ihr die Schichten kurzfristig?",
      "Im letzten Monat haben wir 20 Dienste kurzfristig geändert. Acht Lieferungen kamen zu spät."
    ],
    [
      "Was müsste passieren, damit Pläne stabil bleiben?",
      "Bei Auftragsspitzen fehlt eine Reserve. Mit zwei eingearbeiteten Springer:innen könnten wir einen früher veröffentlichten Plan testen."
    ]
  ],
  [
    [
      "Was würde der vorgeschlagene Bonus kosten?",
      "Für den vorgeschlagenen Bonus wären 24.000 € fällig."
    ],
    [
      "Woher wissen wir, ob Beschäftigte wegen des Geldes gehen?",
      "Unser Vergütungsvergleich ist ein Jahr alt. Er zeigt nicht, ob Beschäftigte wegen besserer Bezahlung gegangen sind."
    ]
  ]
];

const alternateAnswers = {
  'GAME-002':'Ein begrenzter Test mit früheren Dienstplänen ist vertretbar, wenn Beschäftigte die Änderungen als Belastung nennen und eine Reserve für Auftragsspitzen eingeplant ist. Miss zuerst die Planbarkeit. Ob sich Abgänge verändern, bleibt länger zu prüfen.',
  'GAME-014':'Den Einsatz zurückstellen, wenn weder ein verlässlicher Test noch eine menschliche Prüfung möglich ist. Wenn beides gesichert ist, kann ein Test mit erfundenen Daten zeigen, welche Fehler die menschliche Kontrolle abfangen muss.',
  'GAME-016':'Vier Wochen mit dem bisherigen Ablauf als Ausgangswert beobachten, wenn unklar ist, was gute Gespräche leisten sollen. Erst danach einen neuen Leitfaden im kleinen Rahmen prüfen.',
};
const contextComparison = help('Was ist eine Vergleichsgruppe?', '<p>Ein möglichst ähnliches Team ohne die getestete Maßnahme. Wenn das geschulte Team mehr Feedbackgespräche führt und das andere ähnlich bleibt, ist das ein stärkerer Hinweis als ein Bericht aus nur einem Team.</p>');

function numberExperiment(){
  const entry=firstCase.second;
  return `<details class="academy-help"><summary>Experiment: Eine Zahl kippt den Fall</summary><div class="academy-help-body">
    <p><strong>Original:</strong> Vier Befragte nannten Schichtänderungen, eine Person Vergütung.</p>
    <p><strong>Alternative:</strong> Stell dir vor, nur eine Person hätte Schichtänderungen genannt und vier hätten die Vergütung genannt.</p>
    <blockquote>${esc(entry.reason)}</blockquote>
    <form id="case-experiment-form"><div class="field"><label for="case-experiment">Welchen Satz würdest du ändern? Wenn keiner, erkläre kurz warum.</label><textarea name="experiment" id="case-experiment" maxlength="3000" required>${esc(firstCase.experiment||'')}</textarea></div><button class="secondary" type="submit">Satz speichern und prüfen</button></form>
    <p id="experiment-feedback" role="status">${firstCase.experiment?'Die Nennungen können ändern, welche Erklärung du zuerst prüfst. Die Gründe von fünf Personen bleiben unbekannt.':''}</p>
  </div></details>`;
}

const interviewQuiz = '<details class="academy-help"><summary>Kurztest: Was zeigen sieben Austrittsgespräche?</summary><div class="academy-help-body"><form id="interview-quiz"><fieldset class="first-case-options"><legend>Welche Aussage ist durch die Daten belegt?</legend><label><input type="radio" name="claim" value="observed" required> Vier der sieben Befragten nannten kurzfristige Schichtänderungen.</label><label><input type="radio" name="claim" value="cause" required> Schichtänderungen waren die Hauptursache aller zwölf Abgänge.</label></fieldset><div class="actions"><button class="secondary" type="submit">Aussage prüfen</button></div><p id="interview-quiz-result" role="status"></p></form></div></details>';

function questionBriefing(contacts){
  return `<form id="first-case-questions"><div class="field">
    <label for="case-hypothesis">Was vermutest du vor den Gesprächen?</label>
    <input id="case-hypothesis" name="hypothesis" maxlength="200" placeholder="Ein kurzer Satz oder Stichworte reichen" required></div>
    <details class="academy-help"><summary>Mini-ABC: Welche Gründe fallen dir ein?</summary><div class="academy-help-body"><p>Ein paar Stichwörter reichen. Buchstaben dürfen leer bleiben.</p><div class="mini-abc">${["B","F","K","S","V","W"].map(letter=>`<label>${letter}<input name="abc" maxlength="80" aria-label="Kündigungsgrund mit ${letter}"></label>`).join("")}</div></div></details>
    ${contacts.map(i=>`<fieldset class="first-case-options"><legend>Deine Frage an ${esc(caseContacts[i].role)}</legend>
    ${caseQuestions[i].map(([question],j)=>`<label><input type="radio" name="question-${i}" value="${j}" required> ${esc(question)}</label>`).join('')}</fieldset>`).join('')}
    <div class="actions"><button type="submit" class="primary">Antworten anzeigen</button></div></form>`;
}

function interviewAnswer(i, choice){
  const [question,answer]=caseQuestions[i][choice];
  return `<article class="interview-thread"><p class="interview-question"><strong>Du fragst</strong>${esc(question)}</p><div class="interview-answer"><h3>${esc(caseContacts[i].role)}</h3><p>${esc(answer)}</p></div></article>`;
}

function interviewContrast(contacts,showThreads=false){
  const questions=firstCase.questions;
  if(!questions)return '';
  const discoveries=showThreads?contacts.map(i=>interviewAnswer(i,questions[i])).join(''):
    contacts.map(i=>`<p><strong>${esc(caseContacts[i].role)}</strong><br>${esc(caseQuestions[i][questions[i]][1])}</p>`).join('');
  return `<section class="first-case-comparison interview-contrast" aria-label="Vermutung und neue Informationen">
    <article><h3>Das dachte ich vorher</h3><p>${esc(firstCase.hypothesis)}</p></article>
    <article><h3>Das habe ich erfahren</h3>${discoveries}</article>
  </section>`;
}

function insightMoment(contacts){
  if(!firstCase.questions||!contacts)return '';
  const insight=firstCase.insight;
  const source=insight?.source;
  return `<section class="case-insight"><h3>Was hat dein Urteil verändert oder bestärkt?</h3>
    <form id="case-insight-form"><div class="field"><label for="case-insight-source">Welche Information war entscheidend?</label><select id="case-insight-source" name="source" required><option value="">Bitte wählen</option>
    ${contacts.map(i=>`<option value="${i}" ${source===String(i)?'selected':''}>${esc(caseContacts[i].role)} · ${esc(caseQuestions[i][firstCase.questions[i]][0])}</option>`).join('')}
    <option value="evidence" ${source==='evidence'?'selected':''}>Die Austrittsgespräche nach vier Wochen</option><option value="none" ${source==='none'?'selected':''}>Keine einzelne Information war entscheidend</option></select></div>
    <div class="field"><label for="case-insight-sentence">Welchen Satz aus deiner zweiten Begründung möchtest du festhalten?</label><textarea id="case-insight-sentence" name="sentence" maxlength="3000" rows="2" required>${esc(insight?.sentence||'')}</textarea></div><button class="secondary" type="submit">Erkenntnis speichern</button></form>
    ${insight?`<div class="first-case-comparison"><article><h3>Die entscheidende Information</h3>${source==='evidence'?'<p>Vier von sieben Befragten nannten kurzfristige Schichtänderungen.</p>':source==='none'?'<p>Keine einzelne Information war ausschlaggebend.</p>':interviewAnswer(Number(source),firstCase.questions[source])}</article><article><h3>Mein Satz danach</h3><p>${esc(insight.sentence)}</p></article></div>`:''}
  </section>`;
}

function interviewReview(contacts){
  const questions=firstCase.questions;
  if(!questions)return '';
  return `<section>${interviewContrast(contacts)}${firstCase.abc?.length?`<p><strong>Deine Mini-ABC-Ideen:</strong> ${esc(firstCase.abc.join(", "))}</p>`:""}
    <p>Welche Antwort hat deine Vermutung gestützt oder infrage gestellt?</p>
    <details class="academy-help"><summary>Die zwei Fragen ansehen, die du ausgelassen hast</summary><div class="academy-help-body">
    ${contacts.map(i=>interviewAnswer(i,1-questions[i])).join('')}</div></details></section>`;
}

const evidenceCheck = '<details class="academy-help"><summary>Kurzer Denkcheck: Was lässt sich aus diesen Daten schließen?</summary><div class="academy-help-body"><p>Formuliere einen Satz, der sich direkt auf die Daten stützt, und eine Erklärung, die du erst prüfen müsstest. Vergleiche beides anschließend mit der Musterantwort.</p></div></details>';

const caseDialogue = contact => '<article><h3>'+esc(contact.role)+'</h3><p>'+esc(contact.note)+'</p></article>';

function chooseCaseContacts(intro=true){
  return (intro?'<p>Du hast vor der Sitzung Zeit für zwei Gespräche. Wähle, wessen Informationen du für deine Empfehlung nutzen möchtest.</p>':'')+'<form id="first-case-contacts"><fieldset class="first-case-options"><legend>Wähle genau zwei Personen</legend>'+caseContacts.map((contact,i)=>'<label><input type="checkbox" name="case-contact" value="'+i+'"><span><strong>'+esc(contact.role)+'</strong><br>'+esc(contact.topic)+'</span></label>').join('')+'</fieldset><div class="actions"><button type="submit" class="primary">Fragen auswählen</button></div></form>';
}

function caseConsequences(first, contacts){
  if(!contacts)return '';
  const missed=caseContacts.find((_,i)=>!contacts.includes(i));
  return '<div class="notice first-case-evidence"><h3>Vier Wochen später</h3>'+(first.prediction?'<p><strong>Deine Prognose:</strong> '+esc(first.prediction)+'</p>':'')+'<p>'+esc(caseOutcomes[first.option])+'</p></div><details class="academy-help"><summary>Das ausgelassene Gespräch öffnen · '+esc(missed.role)+'</summary><div class="academy-help-body">'+caseDialogue(missed)+'</div></details>';
}

function firstCasePage(){
  const phase=firstCase.second?3:firstCase.first?2:1;
  const first=firstCase.first;
  const second=firstCase.second;
  const contacts=firstCase.contacts;
  const choosing=!first&&!contacts;
  const questioning=!first&&contacts&&!firstCase.questions;
  const view=choosing?chooseCaseContacts():questioning?questionBriefing(contacts)+help('Bildimpuls: Was kannst du wirklich beobachten?','<p>Das Bild zeigt eine Schichtübergabe. Welche Frage würdest du stellen, um zu erfahren, ob sich Dienstpläne häufig ändern? Das Foto liefert dafür noch keinen Beleg.</p>'):phase===3
    ? '<p>'+ (first.option===second.option?'Du bist bei deiner ersten Entscheidung geblieben.':'Du hast deine Entscheidung geändert.') +'</p><div class="first-case-comparison">'+[[first,'Erste Entscheidung'],[second,'Entscheidung nach dem neuen Befund']].map(([entry,title])=>'<article><h3>'+title+'</h3><strong>'+esc(firstCaseOptions[entry.option].label)+'</strong><p>'+esc(entry.reason)+'</p></article>').join('')+'</div>'
      + insightMoment(contacts) + '<details class="academy-help"><summary>Begründung anhand der Kriterien prüfen</summary><div class="academy-help-body"><h3>Prüfe deine Begründung</h3><fieldset class="first-case-checks"><legend>Markiere, was du schon berücksichtigt hast.</legend>'+firstCaseChecks.map((label,i)=>'<label><input type="checkbox" data-case-check="'+i+'" '+(firstCase.checks?.includes(i)?'checked':'')+'> '+esc(label)+'</label>').join('')+'</fieldset></div></details>'
      + '<details class="academy-help"><summary>Beispiel einer begründeten Empfehlung ansehen</summary><div class="academy-help-body"><p>Ich teste in einem Schichtteam, ob frühere Dienstpläne die Planbarkeit verbessern. Im betroffenen Team gingen 15 % der Beschäftigten, im Vergleichsteam rund 7,1 %. Vier von sieben Befragten nannten kurzfristige Änderungen. Die Interviews zeigen, welches Problem ich zuerst prüfen würde. Die Gründe der fünf übrigen Personen sind offen. Nach 30 Tagen vergleiche ich kurzfristige Änderungen und die Rückmeldungen zur Planbarkeit mit dem Ausgangswert.</p></div></details>'
      + `<form id="case-reflection-form"><div class="field"><label for="case-reflection">Welcher Befund hat dein Urteil verändert oder bestärkt, und warum?</label><textarea id="case-reflection" name="case-reflection" maxlength="3000" rows="2">${esc(firstCase.reflection||"")}</textarea></div><button class="secondary" type="submit">Reflexion speichern</button></form>`
      + numberExperiment()+ '<div class="actions">'+button(firstCase.transfer?'Rückmeldung zum Anschlussfall öffnen':'Teste dein Urteil in einem neuen Fall','start-training-case')+button('Arbeitsprobe herunterladen','first-case-download','secondary')+button('Zweite Entscheidung bearbeiten','first-case-revise','secondary')+button('Mit anderen Gesprächen neu spielen','first-case-replay','secondary')+'</div>'
    : (first?'<p><strong>Was nach den Gesprächen offenblieb:</strong> '+esc(first.openQuestion||'Keine Angabe')+'</p><p><strong>Deine erste Entscheidung:</strong> '+esc(firstCaseOptions[first.option].label)+'. '+esc(firstCaseOptions[first.option].followUp)+'</p>':interviewContrast(contacts,true)+'<p>Die Sitzung beginnt. Welche Maßnahme empfiehlst du? Begründe deine Wahl mit den Falldaten und den Gesprächen.</p>')
      + '<form id="first-case-form"><fieldset class="first-case-options"><legend>Deine Entscheidung</legend>'
      + firstCaseOptions.map(({label},i)=>'<label><input type="radio" name="case-option" value="'+i+'" '+(firstCase.revision?.option===i?'checked':'')+' required> '+esc(label)+'</label>').join('')
      + '</fieldset><div class="field"><label for="case-reason">'+(first?'Begründung mit neuem Befund, Zielkonflikt und 30-Tage-Prüfung':'Begründung in zwei bis vier Sätzen')+'</label><textarea id="case-reason" name="case-reason" maxlength="3000" required>'+esc(firstCase.revision?.reason||'')+'</textarea></div>'
      + (!first?'<div class="field"><label for="case-open-question">Was bleibt nach den Gesprächen offen?</label><input id="case-open-question" name="open-question" maxlength="220" required></div><div class="field"><label for="case-prediction">Was wird sich zuerst ändern?</label><select id="case-prediction" name="prediction" required><option value="">Bitte wählen</option><option>Planbarkeit der Schichten</option><option>Pünktlichkeit der Lieferungen</option><option>Zahl der Kündigungen</option><option>In vier Wochen erwarte ich keine erkennbare Änderung</option></select></div>':'')
      + '<div class="actions"><button class="primary" type="submit">'+(first?'Beide Entscheidungen vergleichen':'Entscheidung festhalten und neuen Befund öffnen')+'</button></div></form>';
  const evidence=first?'<div class="notice first-case-evidence"><h3>Neuer Befund aus Austrittsgesprächen</h3><p>Vier von sieben Befragten nannten kurzfristige Schichtänderungen. Eine Person nannte die Vergütung. Zwei nannten andere Gründe. Fünf der zwölf Personen wurden nicht befragt.</p></div>':'';
  return '<section class="first-case"><div class="first-case-heading"><div><button class="secondary" data-action="nav" data-id="path">← Startseite</button><p class="kicker">Interaktiver Übungsfall · ca. 7 Minuten</p><h1>Bonus gegen Fluktuation?</h1><p class="lead">Montag, 08:40 Uhr. In 20 Minuten beginnt die Geschäftsleitungsrunde. Die Geschäftsführerin will heute einen Bonus für das Schichtteam freigeben. Du bereitest die Empfehlung vor.</p><p class="mini">Deine Entscheidungen bleiben in diesem Browser.</p></div>'+taskPhoto(true)+'</div>'
    + '<ol class="first-case-progress" aria-label="Fortschritt">'+['Entscheiden','Neuen Befund prüfen','Urteil vergleichen'].map((label,i)=>'<li '+(i+1===phase?'aria-current="step"':'')+'>'+(i+1)+'. '+label+'</li>').join('')+'</ol>'
    + '<div class="panel first-case-panel"><h2 tabindex="-1" id="case-step">'+(choosing?'Mit wem sprichst du zuerst?':questioning?'Was willst du herausfinden?':['Erste Entscheidung treffen','Empfehlung überprüfen','Dein Urteil im Vergleich'][phase-1])+'</h2><p><strong>Ausgangslage:</strong> In sechs Monaten verließen 12 von durchschnittlich 80 Beschäftigten das Schichtteam. Im Vergleichsteam gingen 5 von 70. Schichtpläne und Teamleitung änderten sich gleichzeitig.</p>'
    + (first?caseConsequences(first,contacts):'')+evidence+(phase===2?interviewQuiz+stakeholderPanel():"")+(phase===2?interviewReview(contacts):'')+view
    + (phase===3&&firstCase.previous?'<details class="academy-help"><summary>Mit dem vorherigen Durchlauf vergleichen</summary><div class="academy-help-body"><p><strong>Erste Entscheidung im vorherigen Durchlauf:</strong> '+esc(firstCaseOptions[firstCase.previous.option].label)+'</p><p>'+esc(firstCase.previous.reason)+'</p></div></details>':'')+'</div></section>';
}

function updateCaseStep(){
  render();
  $('#case-step')?.focus();
}



function pathPage(){
  if(state.selected?.type==="training-case")return trainingCasePage();
  if(state.selected?.type==="first-case")return firstCasePage();
  const progress=firstCase??loadFirstCase();
  const resume=Boolean(progress.first||progress.contacts);
  return `<section class="case-opening" aria-labelledby="opening-title">
    <img class="opening-photo" src="./assets/tasks/shift.jpg" alt="" width="960" height="640" fetchpriority="high">
    <div class="opening-scene">
      <p class="opening-time">Montag, 08:40 Uhr <span>·</span> Fiktive HR-Simulation</p>
      <h1 id="opening-title">Die Geschäftsleitung will heute einen Bonus freigeben.</h1><p class="opening-message"><strong>Nachricht der Geschäftsführerin:</strong> „Mein Vorschlag ist ein Bonus. Bring bitte eine Empfehlung mit in die Sitzung.“</p>
      <p>In 20 Minuten beginnt die Sitzung. Du leitest HR und hast Zeit für zwei Gespräche, bevor du deine Empfehlung abgibst.</p>
    </div>
    <div class="opening-action">
      ${resume?`<h2>Dein Schichtfall</h2><p>Deine bisherige Arbeit ist in diesem Browser gespeichert.</p>${button('Simulation fortsetzen','start-first-case')}`:`<h2>Wen fragst du vor der Sitzung?</h2>${chooseCaseContacts(false)}<p id="opening-error" role="status"></p>`}
    </div>
  </section><div class="opening-navigation">${button('Kompetenzwelten entdecken','go-worlds','secondary')}${pageHelp()}</div>`;
}

function worldsPage(){const c=state.catalog;if(state.selected?.type==='skills-overview')return `<span class="kicker">20 SKILL-WORKFLOWS</span><h1>Alle Skills</h1><p class="lead">Wähle einen Workflow und bearbeite sechs konkrete Arbeitsschritte.</p><div class="actions">${button('← Alle Welten','back-worlds','secondary')}</div><div class="grid">${c.skills.map(x=>card(x.id,x.title,x.scenario,'open-skill',x.id)).join('')}</div>`;if(state.selected?.type==='world'){const w=c.worlds.find(x=>x.id===state.selected.id), ss=c.skills.filter(x=>x.worldId===w.id);return `<span class="kicker">KOMPETENZWELT ${esc(w.id)}</span><h1>${esc(w.title)}</h1><p class="lead">${esc(w.description)}</p><img class="world-detail-art" src="./assets/worlds/${esc(w.visual)}.png" alt="Illustration zur Kompetenzwelt ${esc(w.title)}" width="540" height="320"><div class="actions">${button('← Alle Welten','back-worlds','secondary')}</div><div class="section-head"><h2>Skill-Workflows</h2></div><div class="grid">${ss.map(x=>card(x.id,x.title,x.scenario,'open-skill',x.id)).join('')}</div><div class="section-head"><h2>Kompetenzraster</h2></div><div class="grid two">${c.competencies.filter(x=>x.worldId===w.id).map(x=>card(x.id,x.title,x.indicator,'open-competency',x.id)).join('')}</div>`}if(state.selected?.type==='skill'){const s=c.skills.find(x=>x.id===state.selected.id);return workflow(s)}if(state.selected?.type==='competency'){const x=c.competencies.find(x=>x.id===state.selected.id);return `<span class="kicker">KOMPETENZRASTER · ${esc(x.id)}</span><h1>${esc(x.title)}</h1><p class="lead">Beobachtbarer Indikator: ${esc(x.indicator)}</p><div class="actions">${button('← Zurück','back-worlds','secondary')}</div><div class="grid">${x.levels.map((t,i)=>card('LEVEL '+(i+1),'Entwicklungsstufe '+(i+1),t)).join('')}</div>`}return `<span class="kicker">SIX WORLDS · ONE FUTURE</span><h1>Competency Worlds</h1><p class="lead">Wähle eine Welt. Jede führt von einer konkreten Frage zu einer überprüfbaren Arbeitsprobe.</p><div class="grid">${c.worlds.map(w=>card(w.id,w.title,w.description,'open-world',w.id,w.visual)).join('')}</div>`}
function workflow(s){const p=state.phase, step=s.workflow?.[p], caseItem=step&&!["SKILL-006","SKILL-008"].includes(s.id)?state.catalog.cases.find(item=>item.id===s.caseId):null;return `<span class="kicker">${esc(s.id)} · ${esc(s.status)}</span><h1>${esc(s.title)}</h1><p class="lead">${esc(s.scenario)}</p>${taskPhoto(s.caseId==="CASE-002")}<div class="actions">${button('← Kompetenzwelt','back-worlds','secondary')}<select class="filter" id="level" aria-label="Niveau"><option value="foundation" ${state.level==='foundation'?'selected':''}>Foundation</option><option value="executive" ${state.level==='executive'?'selected':''}>Executive</option></select></div><div class="steps">${cSteps(s).map((x,i)=>`<button data-action="phase" data-id="${i}" class="${p===i?'active':''} ${saved('skill',s.id,i)?'done':''}">${i+1}. ${esc(phaseLabels[x] || x)}</button>`).join('')}</div><div class="panel"><span class="tag">${esc(phaseLabels[cSteps(s)[p]] || cSteps(s)[p])} · SCHRITT ${p+1}/6</span><h2>${esc(step ? step.title || "Deine Aufgabe" : s.steps[p])}</h2>${step? `<div class="notice"><strong>Falldaten</strong><p>${esc(caseItem?.originalCase?.fields['Synthetische Ausgangsdaten'] || caseItem?.scenario || s.scenario)}</p></div>${step.title?'<h3>Deine Aufgabe</h3>':''}<p>${esc(step.instructions)}</p>${s.id==="SKILL-001"&&p===1?evidenceCheck:""}${s.id==='SKILL-001'&&p===0&&state.level==='foundation'?'<p><strong>Rechenhilfe:</strong> Fluktuationsquote = Abgänge im Zeitraum ÷ durchschnittliche Beschäftigtenzahl im selben Zeitraum × 100.</p>':''}${state.level==='executive'&&step.executive?`<p><strong>Zusatzaufgabe für Executive:</strong> ${esc(step.executive)}</p>`:''}`:`<p>${esc(s.levels[state.level].task)}</p>`}<div class="field"><label for="answer">Deine Antwort</label><textarea id="answer" placeholder="${step?"Schreibe deine Antwort hier …":"Notiere Entscheidung, Begründung und offene Fragen …"}"></textarea></div>${answerHelp}<div class="actions">${button('Arbeitsschritt speichern','save-skill')}${button('Hinweise zur Antwort anzeigen','reveal','secondary')}</div><div id="feedback" hidden class="notice" style="margin-top:18px">${esc(s.levels[state.level].feedback)} ${esc(s.rubric)}</div></div><div class="panel"><h3>Passende Prompt-Vorlagen und Fall</h3><p>Diese Vorlagen stammen aus dem früheren Academy-Stand. Sie sind mit diesem Skill verknüpft und in der Prompt Library einmalig gespeichert.</p><div class="actions">${s.relatedPromptIds.map(id=>{const p=state.catalog.prompts.find(x=>x.id===id);return button('/'+p.slug,'open-prompt','secondary',`data-id="${esc(id)}"`)}).join('')}${button('Verknüpften Übungsfall öffnen →','open-case','secondary',`data-id="${esc(s.caseId)}"`)}</div></div><div class="panel"><h3>Evidenz und Grenzen</h3>${s.evidenceIds.map(id=>sourceLine(id)).join('')}</div>`}
const cSteps=s=>state.catalog.phases;
function sourceLine(id){const x=state.catalog.evidence.find(e=>e.id===id);return x?`<p>${x.status==='unusable'?`<span class="muted">${esc(x.publisher)} · ${esc(x.title)} (kein Beleg)</span>`:`<a class="source" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.publisher)} · ${esc(x.title)} ↗</a>`}<br><small>${esc(x.status)} · ${esc(x.limitations)}</small></p>`:''}
function decisionsPage(){const c=state.catalog;if(state.selected?.type==='case'){const x=c.cases.find(v=>v.id===state.selected.id);return `<span class="kicker">${esc(x.id)} · SYNTHETISCHER FALL ${x.deep?'· DEEP CASE':''}</span><h1>${esc(x.title)}</h1><p class="lead">${esc(x.scenario)}</p>${taskPhoto(x.id==="CASE-002")}${x.originalCase?`<details class="panel content-details"><summary>Ausgearbeitete Original-Fallstudie öffnen</summary><h3>${esc(x.originalCase.originalTitle)}</h3>${Object.entries(x.originalCase.fields).map(([name,value])=>`<p><strong>${esc(name)}:</strong> ${esc(value)}</p>`).join('')}</details>`:''}<div class="actions">${button('← Alle Fälle','back-cases','secondary')}</div><div class="grid two"><div class="panel"><h3>Ausgangsdaten</h3><p>${esc(x.metrics)}</p>${x.deep?`<h3>Perspektiven</h3><p>${esc(x.roles)}</p><h3>Benötigte Evidenz</h3><p>${esc(x.evidenceNeed)}</p>`:''}</div><div class="panel"><h3>Deine Optionen</h3>${x.options.map((v,i)=>`<button class="choice ${state.choice===i?'selected':''}" aria-pressed="${state.choice===i}" data-action="choose" data-id="${i}">${i+1}. ${esc(v)}</button>`).join('')}</div></div><div class="panel"><h3>Deine Entscheidung begründen</h3><p>Wähle oben eine Option. Nenne einen Befund, der für sie spricht, eine offene Frage und die Rolle, die für die Umsetzung verantwortlich ist.</p><div class="field"><label for="answer">Begründung, Annahmen und Verantwortung</label><textarea id="answer" placeholder="Schreibe deine Begründung hier …"></textarea></div>${answerHelp}<div class="actions">${button('Entscheidung speichern','save-case')}${button('Einwand und Bedingungen für einen Kurswechsel anzeigen','reveal','secondary')}</div><div id="feedback" hidden class="notice" style="margin-top:18px">Gegenposition: ${esc(x.counterpoint)}<br>Risiko: ${esc(x.risk)}<br>Messung: ${esc(x.measure)}<br>Kurswechsel: ${esc(x.reversal)}<br>Review nach ${x.reviewDays} Tagen.</div></div>${notice('Alle Fälle und Zahlen sind synthetisch. Sie sind Trainingsmaterial, keine reale Organisationsdiagnose.')}`}return `<span class="kicker">DECISION INTELLIGENCE</span><h1>Decision Lab</h1><p class="lead">25 eigenständige Fälle, davon acht vertieft. Entscheide, dokumentiere Gegenpositionen und lege fest, wann du umsteuerst.</p><div class="row"><label for="filter">Filter</label><select id="filter" class="filter"><option value="all">Alle Fälle</option><option value="deep" ${state.filter==='deep'?'selected':''}>8 Deep Cases</option></select></div><div class="grid" style="margin-top:22px">${c.cases.filter(x=>state.filter!=='deep'||x.deep).map(x=>card(`${x.id} · ${x.deep?'DEEP CASE':'CASE'}`,x.title,x.scenario,'open-case',x.id)).join('')}</div>`}
function knowledgePage(){const c=state.catalog;return `<span class="kicker">RESEARCH & VIDEO LIBRARY</span><h1>Knowledge Hub</h1><p class="lead">Zwölf Perspektiven mit überprüfbaren Herausgeberseiten und sichtbaren Grenzen. Videos werden nicht eingebettet; vorhandene Herausgeberseiten sind verlinkt.</p><div class="grid">${c.perspectives.map(p=>`<article class="card"><span class="tag">${esc(p.id)} · ${esc(p.topic)}</span><h3>${esc(p.person)}</h3><p><strong>Lernfrage:</strong> ${esc(p.learningGoal)}</p><p><strong>Gegenposition:</strong> ${esc(p.counterposition)}</p><p><strong>Synthetische Lernfrage:</strong> ${esc(p.caseQuestion)}</p>${p.sourceIds.map(sourceLine).join('')}<div class="actions">${p.grillId?button('Diese Perspektive im Grill-me prüfen →','open-grill','secondary',`data-id="${esc(p.grillId)}"`):''}${button('Zugehörigen Fall öffnen →','open-case','secondary',`data-id="CASE-${esc(String(p.caseId).replace('fall-','').padStart(3,'0'))}"`)}</div>${p.video?.url?`<a class="source" target="_blank" rel="noopener noreferrer" href="${esc(p.video.url)}">Video öffnen ↗</a>`:`<span class="mini">Kein geprüftes Video hinterlegt</span>`}</article>`).join('')}</div><div class="section-head"><h2>Quellenregister</h2></div><div class="grid two">${c.evidence.map(e=>`<article class="card"><span class="tag">${esc(e.id)} · ${esc(e.status)}</span><h3>${esc(e.title)}</h3><p>${esc(e.verification)}</p><p>${esc(e.limitations)}</p>${e.status==='unusable'?'<span class="muted">Kein belastbarer Quellenlink</span>':`<a class="source" target="_blank" rel="noopener noreferrer" href="${esc(e.url)}">Herausgeberseite ↗</a>`}</article>`).join('')}</div>`}
function practicePage(){const c=state.catalog;const active=state.selected?.type;return `<span class="kicker">LEARN · TEST · TRANSFER</span><h1>Practice Studio</h1><p class="lead">${c.prompts.length} vollständige Prompt-Vorlagen (20 aus dem früheren Academy-Stand und der Lern-Tutor), 60 neu erstellte Spielfragen auf Basis der Skill-Workflows, drei synthetische Krisen und 24 Fragen zur Selbsteinschätzung. Du bearbeitest die Übungen selbst. In dieser Version ist keine KI angebunden.</p>${active?`<div class="actions">${button('← Alle Übungen','back-practice','secondary')}</div>`:''}${active==='prompt'?promptPanel():active==='game'?gamePanel():active==='crisis'?crisisPanel():active==='assessment'?assessmentPanel():active==='workbench'?workbenchPanel():''}<div class="grid">${card(c.prompts.length+' PROMPTS','Prompt Library','/grill-me, /evidence-check, /hr-decision-lab und '+(c.prompts.length-3)+' weitere vollständige Prompts.','show-prompts')}${card('60 FRAGEN · 5 LEVEL','HR Mastermind','Spiele mit konkreten Entscheidungsfragen aus allen 20 Skills.','start-game')}${card('3 KRISEN · 4 PHASEN','Crisis Simulator','Entscheide unter neuen Informationen und prüfe die Folgen.','start-crisis')}${card('24 FRAGEN','Standortbestimmung','Reflektiere deine Stärken anhand konkreter Arbeitsproben.','start-assessment')}${card('REALITY CHECK','Annahmen prüfen','Starte den vollständigen /grill-me-Prompt mit sechs Arbeitsschritten.','open-prompt','PROMPT-01')}${card('PERSÖNLICHER TUTOR','Lern-Tutor: Progressive Overload','Vier Level, immer nur eine Frage: Dein Verständnis wird Schritt für Schritt geprüft.','open-prompt','PROMPT-21')}${card('BUSINESS LAB','Executive Entscheidung','Bearbeite den Budgetfall mit Optionen, Gegenposition und Review.','open-case','CASE-001')}${card('14 FELDER','Workshop-Workbench','Erstelle ein HR-UNLEARN-Protokoll mit 30-Tage-Test.','start-workbench')}${card('12 PERSPEKTIVEN','Grill-me für Lehrende','Öffne die zwölf kritischen Fragen und vollständigen Lehrprompts.','show-grills')}</div><div class="section-head" id="prompt-library"><h2>Prompt Library</h2><p>Die Prompts stammen aus dem vorherigen Academy-Projektstand.</p></div><div class="grid">${c.prompts.map(x=>card('/'+x.slug,x.title,x.output,'open-prompt',x.id)).join('')}</div>`}
function gamePanel(){const x=state.catalog.gameQuestions[state.gameIndex],skill=state.catalog.skills.find(s=>s.id===x.skillId),caseItem=state.catalog.cases.find(c=>c.id===skill.caseId);return `<div class="panel"><span class="tag">SPIEL · LEVEL ${x.level} · ${state.gameIndex+1}/60</span><h2>HR Mastermind</h2>${taskPhoto(caseItem.id==="CASE-002")}<p>Wähle ein Level und begründe deine Antwort anhand des fiktiven Falls. Nach deinem Entwurf kannst du eine Musterantwort zum Vergleichen anzeigen. Beim Speichern erscheint sie automatisch. Es gibt keine automatische Bewertung.</p><div class="steps game-levels">${[1,2,3,4,5].map(n=>`<button type="button" class="${x.level===n?'active':''}" data-action="game-level" data-id="${n}">Level ${n}</button>`).join('')}</div><div class="notice"><strong>Fiktiver Fall:</strong> ${esc(["SKILL-006","SKILL-008"].includes(skill.id)?skill.scenario:caseItem.scenario)}${["SKILL-006","SKILL-008"].includes(skill.id)?"":`<br><strong>Ausgangsdaten:</strong> ${esc(caseItem.metrics)}`}</div><h3>Deine Aufgabe</h3><p>${esc(x.instructions || x.question)}</p><p>Passender Skill: ${esc(skill.title)}</p>${evidenceCheck}<div class="field"><label for="answer">Deine Entscheidung und Begründung</label><textarea id="answer" placeholder="Schreibe deine Antwort zur Aufgabe hier …"></textarea></div>${answerHelp}<div class="actions">${button('Antwort speichern','save-game')}${button('Musterantwort anzeigen','reveal-game','secondary')}${button('Nächste Frage →','next-game','secondary')}${button('Skill-Workflow öffnen','open-skill','secondary',`data-id="${esc(skill.id)}"`)}</div><div id="feedback" hidden class="notice" style="margin-top:18px"><h3>Musterantwort</h3><p>${esc(gameModelAnswers[x.id])}</p>${alternateAnswers[x.id]?help("Eine weitere vertretbare Antwort",`<p>${esc(alternateAnswers[x.id])}</p>`):""}<p><strong>Prüfmaßstab:</strong> ${esc(x.hint)}</p></div></div>`}
function assessmentPanel(){const x=state.catalog.assessment[state.assessmentIndex];return `<div class="panel"><span class="tag">STANDORTBESTIMMUNG · ${state.assessmentIndex+1}/24</span><h2>${esc(x.prompt)}</h2>${taskPhoto()}<p>Nutze ein Beispiel aus deiner Praxis. Beschreibe die Situation, dein Vorgehen und eine Frage, die du noch klären möchtest.</p><div class="field"><label for="answer">Dein Praxisbeispiel und deine offene Frage</label><textarea id="answer"></textarea></div>${answerHelp}<div class="actions">${button('Antwort speichern','save-assessment')}${button('Nächste Frage →','next-assessment','secondary')}</div></div>`}
function crisisPanel(){const x=state.catalog.crises[state.crisisIndex],p=x.phases[state.crisisPhase];return `<div class="panel"><span class="tag">${esc(x.id)} · PHASE ${state.crisisPhase+1}/4</span><h2>${esc(x.title)}: ${esc(p[0])}</h2>${taskPhoto()}<p>${esc(p[1])}</p>${p[2].map((v,i)=>`<button class="choice ${state.choice===i?'selected':''}" aria-pressed="${state.choice===i}" data-action="choose" data-id="${i}">${esc(v)}</button>`).join('')}<div class="field"><label for="answer">Begründe deine Entscheidung</label><textarea id="answer" placeholder="Nenne die gewählte Option, einen Grund und eine offene Frage."></textarea></div>${answerHelp}<div class="actions">${button('Phase speichern','save-crisis')}${button('Nächste Phase →','next-crisis','secondary')}${button('Andere Krise','other-crisis','secondary')}</div></div>`}
function campusPage(){if(staticMode)return `<span class="kicker">SERVERFUNKTION</span><h1>Teaching Studio</h1><p class="lead">Campusrollen, Kurse, Einreichungen und menschliches Feedback stehen in der installierten Academy zur Verfügung.</p>${notice('Diese GitHub-Pages-Vorschau speichert nur eigene Übungsantworten im aktuellen Browser. Sie bietet keine Anmeldung und keinen Campus.')}`;const cs=state.campuses;return `<span class="kicker">CAMPUS · MENSCHLICHES FEEDBACK</span><h1>Teaching Studio</h1><p class="lead">Kurse, Aufgaben und Rückmeldungen mit Rollen und begrenzten Plätzen. Lehrende beurteilen Arbeiten selbst.</p>${!state.user?notice('Bitte anmelden, um einen Campus anzufragen oder an Kursen teilzunehmen.'):''}<div class="panel"><h3>Campus anfragen</h3><div class="field"><label for="campus-name">Campusname</label><input id="campus-name" maxlength="120"></div>${button('Anfrage absenden','request-campus')}</div>${state.user?.role==='platform-admin'?`<div class="panel"><h3>Campusfreigaben</h3><div id="requests">${button('Offene Anfragen laden','load-requests','secondary')}</div></div>`:''}<div class="section-head"><h2>Meine Campusse</h2></div>${cs.length?cs.map(c=>`<div class="panel"><span class="tag">${esc(c.role)} · ${esc(c.members)}/${esc(c.seats)} PLÄTZE</span><h3>${esc(c.name)}</h3><div class="actions">${button('Kurse laden','load-courses','secondary',`data-id="${esc(c.id)}"`)}</div>${['campus-admin','teacher'].includes(c.role)?`<div class="field"><label for="course-${esc(c.id)}">Neuer Kurs</label><input id="course-${esc(c.id)}" placeholder="Kurstitel"></div>${button('Kurs erstellen','create-course','primary',`data-id="${esc(c.id)}"`)}<div class="field"><label for="member-${esc(c.id)}">Mitglied per E-Mail hinzufügen</label><input id="member-${esc(c.id)}" type="email" placeholder="name@beispiel.at"></div><select id="role-${esc(c.id)}" class="filter"><option value="student">Lernende:r</option><option value="teacher">Lehrende:r</option></select> ${button('Mitglied hinzufügen','add-member','secondary',`data-id="${esc(c.id)}"` )}`:''}<div id="courses-${esc(c.id)}"></div></div>`).join(''):'<div class="empty">Noch kein aktiver Campus. Eine Anfrage muss durch die Plattformadministration freigegeben werden.</div>'}`}
function accountPage(){if(staticMode)return `<span class="kicker">LOKALE VORSCHAU</span><h1>Deine Demo-Daten</h1><p class="lead">${state.learning.length} Antworten liegen nur in diesem Browser. Du kannst sie herunterladen oder hier löschen.</p><div class="actions">${button('Demo-Daten exportieren','export','secondary')}${button('Demo-Daten löschen','delete-account','secondary')}</div>${notice('Für Konten und Campusfunktionen ist die installierte Academy mit Node.js-Server erforderlich.')}`;return `<span class="kicker">PERSÖNLICHER LERNRAUM</span><h1>${state.user?'Dein Konto':'Willkommen zurück.'}</h1>${state.user?`<p>Angemeldet als ${esc(state.user.email)}</p><div class="actions">${button('Abmelden','logout','secondary')}${button('Daten exportieren','export','secondary')}${button('Konto löschen','delete-account','secondary')}</div>`:`<div class="grid two"><div class="panel"><h2>Anmelden</h2><div class="field"><label for="login-email">E-Mail</label><input id="login-email" type="email" autocomplete="email"></div><div class="field"><label for="login-password">Passwort</label><input id="login-password" type="password" autocomplete="current-password"></div>${button('Anmelden','login')}</div><div class="panel"><h2>Konto erstellen</h2><p>Mindestens 12 Zeichen. Deine Daten bleiben auf dieser Installation.</p><div class="field"><label for="register-email">E-Mail</label><input id="register-email" type="email" autocomplete="email"></div><div class="field"><label for="register-password">Passwort</label><input id="register-password" type="password" autocomplete="new-password" minlength="12"></div>${button('Registrieren','register','secondary')}</div></div><p class="mini">Die erste Administration wird bei der Installation mit dem Setup-Schlüssel eingerichtet.</p>`}`}
function promptPanel(){const x=state.catalog.prompts.find(p=>p.id===state.selected.id);return `<div class="panel"><span class="tag">${esc(x.id)} · ${esc(x.label||'ÜBERNOMMENE PROMPT-VORLAGE · FRÜHERER ACADEMY-STAND')}</span><h2>/${esc(x.slug)} · ${esc(x.title)}</h2><p>${esc(x.output)}</p><div class="actions">${button('← Alle Prompts','back-practice','secondary')}${button('Prompt kopieren','copy-prompt','secondary')}${button('Prompt als Text speichern','download-prompt','secondary')}</div><label class="field" for="original-prompt">Vollständiger Prompt<textarea id="original-prompt" readonly rows="16">${esc(x.prompt)}</textarea></label><h3>${esc(x.stepsTitle||'Sechs Arbeitsschritte')}</h3><ol class="content-list">${x.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>${x.caseId?`<div class="actions">${button('Zugehörigen Fall öffnen →','open-case','secondary',`data-id="${esc(x.caseId)}"`)}</div>`:''}<div class="field"><label for="answer">Deine eigene Arbeitsprobe</label><textarea id="answer" placeholder="Schreibe zuerst deine eigene Begründung …"></textarea></div>${button('Arbeitsprobe speichern','save-prompt')}</div>`}
function grillPanel(){const x=state.catalog.grills.find(g=>g.id===state.selected.id);return `<div class="panel"><span class="tag">GRILL-ME · FACHLICHE PERSPEKTIVE</span><h2>${esc(x.person)} · ${esc(x.topic)}</h2><p>Die Fragen sind Academy-Lehrmaterial; sie sind keine Zitate oder Simulation der Person.</p><h3>${esc(x.question)}</h3>${taskPhoto()}<div class="field"><label for="answer">Deine Antwort oder dein Lehrentwurf</label><textarea id="answer" placeholder="Beantworte die Frage oben und nenne den wichtigsten Grund …"></textarea></div>${answerHelp}<div class="actions">${button('Antwort speichern','save-grill')}${button('Prüfmaßstab zeigen','reveal-grill','secondary')}${button('Vollständigen Grill-me-Prompt kopieren','copy-grill','secondary')}${button('Prompt herunterladen','download-grill','secondary')}${button('← Alle Perspektiven','back-teaching','secondary')}</div><div id="feedback" hidden class="notice"><strong>Prüfmaßstab:</strong> ${esc(x.feedback)}<br><strong>Anschlussfrage:</strong> ${esc(x.followUp)}</div><details class="content-details"><summary>Vollständigen kopierbaren Prompt lesen</summary><textarea readonly rows="18">${esc(x.prompt)}</textarea></details></div>`}
function teachingLibrary(){const t=state.catalog.teaching;return `<section class="learning-library"><span class="kicker">TEACHING STUDIO · LEHRPRAXIS</span><h1>Für Lehrende</h1><h2>Lehren, prüfen, weiterentwickeln</h2><p class="lead">Fallseminar, 30-Tage-Transfer, Bewertungsraster und zwölf kritische Perspektiven. Alle Beispiele sind synthetisch.</p>${state.selected?.type==='grill'?grillPanel():''}<div class="section-head" id="grill-library"><h2>Grill-me · 12 Perspektiven</h2></div><div class="grid">${state.catalog.grills.map(g=>card(g.topic,g.person,g.question,'open-grill',g.id)).join('')}</div><div class="section-head"><h2>30-Tage-Lernfahrplan</h2></div><div class="grid two">${t.timeline.map(x=>`<article class="card"><span class="tag">${esc(x.day)}</span><p>${esc(x.task)}</p></article>`).join('')}</div><div class="panel"><h3>90-Minuten-Fallseminar</h3><ol class="content-list">${t.lessonPlan.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><h3>Bewertungsrubrik · vier Kriterien, acht Punkte</h3><p>0 Punkte: fehlend · 1 Punkt: allgemein · 2 Punkte: konkret und überprüfbar. Die Bewertung erfolgt durch Lehrende.</p><ul class="content-list">${t.rubric.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="section-head"><h2>Unterricht und Transfer</h2></div>${t.examples.map(x=>`<details class="panel content-details"><summary>${esc(x.title)}</summary><p>${esc(x.text)}</p></details>`).join('')}<div class="panel"><h3>Drei Abruffragen mit Musterantworten</h3><p>Beantworte jede Frage zuerst selbst. Öffne danach die Musterantwort.</p>${t.retrieval.map(x=>`<details class="content-details"><summary>${esc(x.question)}</summary><p>${esc(x.answer)}</p></details>`).join('')}</div><div class="panel"><h3>Skills für Lehrende</h3>${t.facultySkills.map(x=>`<details class="content-details"><summary>${esc(x.title)}</summary><p>${esc(x.description)}</p><label class="field">Kopierbarer Prompt<textarea readonly rows="6">${esc(x.prompt)}</textarea></label></details>`).join('')}</div><div class="panel"><h3>Rollenspiele mit Rollenbriefings</h3>${t.roleplays.map(x=>`<details class="content-details"><summary>${esc(x.title)}</summary><p>${esc(x.description)}</p>${x.briefs.map(b=>`<details class="content-details"><summary>${esc(b.role)}</summary><p>${esc(b.brief)}</p></details>`).join('')}</details>`).join('')}</div></section>`}
function workbenchPanel(){return `<div class="panel"><span class="tag">HR UNLEARN IT · WORKSHOP-WORKBENCH</span><h2>Von der Annahme zum 30-Tage-Test</h2><p>Trenne Befund, Interpretation und Gegenposition. Entscheide bewusst, welche Aufgabe automatisiert, unterstützt, menschlich bearbeitet oder gestoppt wird.</p><div class="grid two">${state.catalog.workbench.map(f=>`<div class="field"><label for="wb-${esc(f.id)}">${esc(f.label)}</label>${f.type==='select'?`<select id="wb-${esc(f.id)}" data-workbench="${esc(f.id)}"><option value="">Offen</option><option>Automate</option><option>Augment</option><option>Keep Human</option><option>Stop</option></select>`:f.type==='textarea'?`<textarea id="wb-${esc(f.id)}" data-workbench="${esc(f.id)}"></textarea>`:`<input id="wb-${esc(f.id)}" data-workbench="${esc(f.id)}" type="${esc(f.type)}">`}<small>${esc(f.help)}</small></div>`).join('')}</div><div class="actions">${button('Protokoll speichern','save-workbench')}${button('Protokoll als Text exportieren','export-workbench','secondary')}${button('← Alle Übungen','back-practice','secondary')}</div></div>`}
function teachingDeep(){const t=state.catalog.teaching;return `<section class="learning-library"><div class="panel"><h2>Erklären, vergleichen, revidieren</h2><h3>Zwei Erklärfragen</h3><ol class="content-list">${t.explanations.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><h3>Durchgearbeitetes Beispiel</h3><ol class="content-list">${t.workedExample.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><h3>Selbstcheck nach 48 Stunden</h3><ol class="content-list">${t.selfCheck.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div></section>`}
function teachingPage(){return `${teachingLibrary()}${teachingDeep()}${campusPage()}`}
function render(){renderNav();$('#main').innerHTML=(state.page==='path'?'':pageHelp())+(state.page==='path'?pathPage():state.page==='worlds'?worldsPage():state.page==='decisions'?decisionsPage():state.page==='knowledge'?knowledgePage():state.page==='practice'?practicePage():state.page==='teaching'?teachingPage():accountPage());}
async function refresh(){if(staticMode){try{state.learning=JSON.parse(localStorage.getItem(demoStorageKey)||'[]');if(!Array.isArray(state.learning))state.learning=[]}catch{state.learning=[]}render();return}let me=null;try{me=await api('/me')}catch{}if(me){state.user=me.user;state.csrf=me.csrf;state.campuses=me.campuses;state.learning=await act('/learning')||[]}else{state.user=null;state.csrf=null;state.learning=[];state.campuses=[]}render()}
async function save(kind,contentId,phase,providedAnswer){if(!staticMode&&!state.user){toast('Bitte zum Speichern anmelden.');state.page='account';render();return}const answer=providedAnswer?.trim()??$('#answer')?.value.trim();if(!answer){toast('Bitte zuerst eine Antwort schreiben.');return}const answerField=$('#answer');const keepAnswer=()=>{if(kind==='workshop'||$('#answer')!==answerField)return;render();if($('#answer'))$('#answer').value=answer;if(kind==='game')$('#feedback').hidden=false};if(staticMode){const x={id:crypto.randomUUID(),kind,contentId,phase,level:state.level,answer,createdAt:new Date().toISOString()};state.learning.push(x);try{localStorage.setItem(demoStorageKey,JSON.stringify(state.learning))}catch{state.learning.pop();toast('Speichern in diesem Browser nicht möglich.');return}toast('Lokal im Browser gespeichert.');keepAnswer();return}const x=await act('/learning','POST',{kind,contentId,phase,level:state.level,answer});if(x){state.learning.push(x);toast('Antwort gespeichert.');keepAnswer()}}
const workbenchRecord=()=>state.catalog.workbench.map(f=>`${f.label}: ${document.querySelector(`[data-workbench="${f.id}"]`)?.value.trim()||'offen'}`).join('\n\n');
const download=(name,obj)=>{const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
const downloadText=(name,value)=>{const blob=new Blob([value],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};

document.addEventListener('submit',ev=>{
  if(ev.target.id==='first-case-contacts'){
    ev.preventDefault();
    const choices=new FormData(ev.target).getAll('case-contact').map(Number);
    if(choices.length!==2||new Set(choices).size!==2||choices.some(i=>!caseContacts[i])){
      const error=$('#opening-error');
      if(error)error.textContent='Wähle genau zwei Personen.';
      else toast('Wähle genau zwei Personen.');
      return;
    }
    firstCase??=loadFirstCase();
    firstCase.contacts=choices;
    state.page='path';
    state.selected={type:'first-case'};
    saveFirstCase();
    updateCaseStep();
    return;
  }
  if(ev.target.id==='first-case-questions'){
    ev.preventDefault();
    const data=new FormData(ev.target);
    const hypothesis=String(data.get('hypothesis')||'').trim();
    if(!hypothesis){toast('Notiere kurz deine Vermutung.');return;}
    const questions={};
    for(const i of firstCase.contacts){
      const choice=data.get('question-'+i);
      if(choice!=='0'&&choice!=='1')return;
      questions[i]=Number(choice);
    }
    firstCase.hypothesis=hypothesis;
    firstCase.abc=data.getAll("abc").map(value=>String(value).trim()).filter(Boolean);
    firstCase.questions=questions;
    saveFirstCase();
    updateCaseStep();
    return;
  }
  if(ev.target.id==='interview-quiz'){
    ev.preventDefault();
    const observed=new FormData(ev.target).get('claim')==='observed';
    $('#interview-quiz-result').textContent=observed?'Genau. Vier von sieben ist eine Beobachtung. Über die fünf übrigen Beschäftigten sagt sie nichts.':'Diese Aussage geht über den Befund hinaus: Vier von sieben Befragten nannten Schichtänderungen. Die Gründe von fünf Personen fehlen.';
    return;
  }
  if(ev.target.id==='case-experiment-form'){
    ev.preventDefault();
    firstCase.experiment=String(new FormData(ev.target).get('experiment')||'').trim();
    if(!firstCase.experiment)return;
    saveFirstCase();
    $('#experiment-feedback').textContent='Die Nennungen können ändern, welche Erklärung du zuerst prüfst. Die Gründe von fünf Personen bleiben unbekannt.';
    return;
  }
  if(ev.target.id==='case-insight-form'){
    ev.preventDefault();
    const data=new FormData(ev.target);
    const source=String(data.get('source'));
    const sentence=String(data.get('sentence')||'').trim();
    if(!sentence||!['evidence','none',...firstCase.contacts.map(String)].includes(source))return;
    firstCase.insight={source,sentence};
    if(saveFirstCase())toast('Erkenntnis gespeichert.');
    render();
    $('#case-insight-source')?.focus();
    return;
  }
  if(ev.target.id==='case-reflection-form'){
    ev.preventDefault();
    firstCase.reflection=String(new FormData(ev.target).get('case-reflection')||'').trim();
    if(saveFirstCase())toast('Reflexion gespeichert.');
    return;
  }
  const isTraining=ev.target.id==='training-case-form';
  if(!isTraining&&ev.target.id!=='first-case-form')return;
  ev.preventDefault();
  const data=new FormData(ev.target);
  const selected=data.get('case-option');
  const option=Number(selected);
  const reason=String(data.get('case-reason')||'').trim();
  if(selected===null||!Number.isInteger(option)||!(isTraining?trainingOptions:firstCaseOptions)[option])return;
  if(!reason){
    toast('Schreibe eine kurze Begründung.');
    $('#case-reason')?.focus();
    return;
  }
  const entry={option,reason};
  if(isTraining){firstCase.transfer=entry;delete firstCase.transferDraft;}
  else if(firstCase.first)firstCase.second=entry;
  else firstCase.first={...entry,prediction:String(data.get("prediction")||""),openQuestion:String(data.get("open-question")||"").trim()};
  delete firstCase.revision;
  saveFirstCase();
  updateCaseStep();
});
document.addEventListener('change',ev=>{
  if(!ev.target.matches('[data-case-check]'))return;
  const i=Number(ev.target.dataset.caseCheck);
  const checks=new Set(firstCase.checks||[]);
  if(ev.target.checked)checks.add(i);
  else checks.delete(i);
  firstCase.checks=[...checks];
  saveFirstCase();
});

document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-action]');if(!b)return;const a=b.dataset.action,id=b.dataset.id;try{
 if(a==='nav'){state.page=id;state.selected=null;$('.sidebar').classList.remove('open');render()}
 else if(a==='start-first-case'){firstCase??=loadFirstCase();state.page='path';state.selected={type:'first-case'};updateCaseStep()}
 else if(a==='start-training-case'&&firstCase?.second){firstCase.reflection=document.querySelector('#case-reflection')?.value.trim()??firstCase.reflection;saveFirstCase();state.selected={type:'training-case'};updateCaseStep()}
 else if(a==='training-case-revise'&&firstCase?.transfer){firstCase.transferDraft=firstCase.transfer;delete firstCase.transfer;saveFirstCase();updateCaseStep()}
 else if(a==='first-case-replay'&&firstCase?.second){
  if(!confirm('Neuen Durchlauf starten? Deine bisherige erste Entscheidung bleibt zum Vergleich verfügbar. Deine vollständige Arbeitsprobe kannst du vorher herunterladen.'))return;
  firstCase={previous:firstCase.first};
  saveFirstCase();
  updateCaseStep();
 }
 else if(a==='first-case-revise'&&firstCase?.second){firstCase.revision=firstCase.second;delete firstCase.second;firstCase.checks=[];saveFirstCase();updateCaseStep()}
 else if(a==='first-case-download'&&firstCase?.second){
  const {first,second,checks=[]}=firstCase;
  const text=['Arbeitsprobe: Bonus gegen Fluktuation?',
   'Erste Entscheidung: '+firstCaseOptions[first.option].label,first.reason,
   'Neuer Befund: Vier von sieben Befragten nannten kurzfristige Schichtänderungen. Eine Person nannte Vergütung, zwei andere Gründe. Fünf Personen wurden nicht befragt.',
   'Zweite Entscheidung: '+firstCaseOptions[second.option].label,second.reason,
   'Selbstcheck:',...firstCaseChecks.map((label,i)=>(checks.includes(i)?'[x] ':'[ ] ')+label)].join('\n\n');
  const reflection=$('#case-reflection')?.value.trim()??firstCase.reflection;
  const simulation=firstCase.contacts?'\n\nGespräche vor der Entscheidung: '+firstCase.contacts.map(i=>caseContacts[i].role).join(', ')+'\nVier Wochen später: '+caseOutcomes[first.option]:'';
  const interviews=firstCase.questions?'\n\nVermutung vor den Gesprächen: '+firstCase.hypothesis+'\nGestellte Fragen: '+firstCase.contacts.map(i=>caseQuestions[i][firstCase.questions[i]][0]).join(' / '):'';
  const experiment=firstCase.experiment?'\n\nAlternative Zahlen: '+firstCase.experiment:'';
  const insight=firstCase.insight?'\n\nMein Satz danach: '+firstCase.insight.sentence:'';
  const report=text+simulation+interviews+experiment+insight+(reflection?'\n\nAbschlussreflexion: '+reflection:'');
  const transfer=firstCase.transfer;
  downloadText('HR-Entscheidung-Schichtteam.txt',transfer?report+'\n\nAnschlussfall Führungsschulung: '+trainingOptions[transfer.option].label+'\n'+transfer.reason:report);
 }
 else if(a==='go-worlds'){state.page='worlds';state.selected=null;render()}
 else if(a==='show-skills'){state.page='worlds';state.selected={type:'skills-overview'};render()}
 else if(a==='back-practice'){state.page='practice';state.selected=null;render()}
 else if(a==='show-prompts'){state.page='practice';state.selected=null;render();document.getElementById('prompt-library')?.scrollIntoView()}
 else if(a==='show-grills'){state.page='teaching';state.selected=null;render();document.getElementById('grill-library')?.scrollIntoView()}
 else if(a==='open-prompt'){state.page='practice';state.selected={type:'prompt',id};render()}
 else if(a==='save-prompt') await save('prompt',state.selected.id,0);
 else if(a==='copy-prompt'){await navigator.clipboard.writeText(state.catalog.prompts.find(x=>x.id===state.selected.id).prompt);toast('Prompt kopiert.')}
 else if(a==='download-prompt'){const x=state.catalog.prompts.find(x=>x.id===state.selected.id);downloadText(`${x.slug}.txt`,x.prompt)}
 else if(a==='open-grill'){state.page='teaching';state.selected={type:'grill',id};render()}
 else if(a==='back-teaching'){state.page='teaching';state.selected=null;render()}
 else if(a==='save-grill') await save('grill',state.selected.id,0);
 else if(a==='reveal-grill'){if(!$('#answer')?.value.trim()&&!saved('grill',state.selected.id)){toast('Bitte zuerst selbst antworten.');return}$('#feedback').hidden=false}
 else if(a==='copy-grill'){await navigator.clipboard.writeText(state.catalog.grills.find(x=>x.id===state.selected.id).prompt);toast('Grill-me-Prompt kopiert.')}
 else if(a==='download-grill'){const x=state.catalog.grills.find(x=>x.id===state.selected.id);downloadText(`${x.id.toLowerCase()}.txt`,x.prompt)}
 else if(a==='open-world'){state.page='worlds';state.selected={type:'world',id};render()}
 else if(a==='open-skill'){state.page='worlds';state.selected={type:'skill',id};state.phase=0;render()}
 else if(a==='open-competency'){state.page='worlds';state.selected={type:'competency',id};render()}
 else if(a==='back-worlds'){state.selected=null;render()}
 else if(a==='phase'){state.phase=Number(id);render()}
 else if(a==='open-case'){state.page='decisions';state.selected={type:'case',id};state.choice=null;render()}
 else if(a==='back-cases'){state.selected=null;render()}
 else if(a==='choose'){const draft=$('#answer')?.value;state.choice=Number(id);render();if(draft&&$('#answer'))$('#answer').value=draft;document.querySelector(`[data-action="choose"][data-id="${id}"]`)?.focus?.()}
 else if(a==='reveal'){if(!$('#answer')?.value.trim()&&!saved(state.selected?.type==='skill'?'skill':'case',state.selected?.id||'',state.phase)){toast('Bitte zuerst eine eigene Antwort formulieren.');return}$('#feedback').hidden=false}
 else if(a==='save-skill') await save('skill',state.selected.id,state.phase);
 else if(a==='save-case'){if(state.choice===null){toast('Bitte eine Option wählen.');return}await save('case',state.selected.id,state.choice)}
 else if(a==='start-game'){state.page='practice';state.selected={type:'game'};render()}
 else if(a==='start-assessment'){state.page='practice';state.selected={type:'assessment'};render()}
 else if(a==='start-crisis'){state.page='practice';state.selected={type:'crisis'};render()}
 else if(a==='start-workbench'){state.page='practice';state.selected={type:'workbench'};render()}
 else if(a==='save-workbench'){if(!$('#wb-w0')?.value.trim()){toast('Bitte zuerst das Workshop-Thema eingeben.');return}await save('workshop','WORKSHOP-01',0,workbenchRecord())}
 else if(a==='export-workbench'){if(!$('#wb-w0')?.value.trim()){toast('Bitte zuerst das Workshop-Thema eingeben.');return}downloadText('HR-UNLEARN-Workshop.txt',workbenchRecord())}
 else if(a==='reveal-game'){
  const question=state.catalog.gameQuestions[state.gameIndex];
  if(!$('#answer')?.value.trim()&&!saved('game',question.id,0)){toast('Bitte zuerst eine eigene Antwort formulieren.');return}
  $('#feedback').hidden=false;
 }
 else if(a==='save-game') await save('game',state.catalog.gameQuestions[state.gameIndex].id,0);
 else if(a==='next-game'){state.gameIndex=(state.gameIndex+1)%60;render()}
 else if(a==='game-level'){state.gameIndex=(Number(id)-1)*12;render()}
 else if(a==='save-assessment') await save('assessment',state.catalog.assessment[state.assessmentIndex].id,0);
 else if(a==='next-assessment'){state.assessmentIndex=(state.assessmentIndex+1)%24;render()}
 else if(a==='save-crisis'){if(state.choice===null){toast('Bitte eine Option wählen.');return}await save('crisis',state.catalog.crises[state.crisisIndex].id,state.crisisPhase)}
 else if(a==='next-crisis'){state.crisisPhase=(state.crisisPhase+1)%4;state.choice=null;render()}
 else if(a==='other-crisis'){state.crisisIndex=(state.crisisIndex+1)%3;state.crisisPhase=0;state.choice=null;render()}
 else if(a==='login'){const x=await act('/login','POST',{email:$('#login-email').value,password:$('#login-password').value});if(x){state.page='path';await refresh();toast('Angemeldet.')}}
 else if(a==='register'){const x=await act('/register','POST',{email:$('#register-email').value,password:$('#register-password').value});if(x)toast('Konto erstellt. Bitte anmelden.')}
 else if(a==='logout'){await act('/logout','POST',{});state.page='path';await refresh()}
 else if(a==='export'){if(staticMode){download('academy-demo-daten.json',{mode:'Lokale GitHub-Pages-Vorschau',learning:state.learning,turnoverCase:loadFirstCase()});return}if(!state.user){toast('Bitte anmelden.');return}const x=await act('/export');if(x)download('academy-meine-daten.json',x)}
 else if(a==='delete-account'){if(staticMode){if(!confirm('Alle lokal gespeicherten Antworten und den interaktiven Übungsfall in diesem Browser löschen?'))return;localStorage.removeItem(demoStorageKey);localStorage.removeItem(firstCaseKey);firstCase={};state.learning=[];render();toast('Demo-Daten gelöscht.');return}if(!state.user){toast('Bitte anmelden.');return}if(prompt('Zur endgültigen Kontolöschung LÖSCHEN eingeben:')!=='LÖSCHEN')return;const x=await act('/delete-account','POST',{confirm:'LÖSCHEN'});if(x){state.page='path';await refresh();toast('Konto gelöscht.')}}
 else if(a==='request-campus'){const x=await act('/campuses/request','POST',{name:$('#campus-name').value});if(x)toast('Campusanfrage gesendet.')}
 else if(a==='load-requests'){const x=await act('/campuses/requests');if(x)$('#requests').innerHTML=x.length?x.map(q=>`<div class="row"><span>${esc(q.name)} · ${esc(q.applicant)}</span><input type="number" min="1" value="20" id="seats-${esc(q.id)}" aria-label="Plätze"><button class="secondary" data-action="approve" data-id="${esc(q.id)}">Freigeben</button></div>`).join(''):'Keine offenen Anfragen.'}
 else if(a==='approve'){const x=await act('/campuses/approve','POST',{campusId:id,seats:Number($(`#seats-${id}`).value)});if(x){toast('Campus freigegeben.');await refresh()}}
 else if(a==='create-course'){const x=await act('/courses','POST',{campusId:id,title:$(`#course-${id}`).value});if(x){toast('Kurs erstellt.');await refresh()}}
 else if(a==='add-member'){const x=await act('/campuses/member','POST',{campusId:id,email:$(`#member-${id}`).value,role:$(`#role-${id}`).value});if(x){toast('Mitglied hinzugefügt.');await refresh()}}
 else if(a==='load-courses'){const cs=await act('/courses?campusId='+encodeURIComponent(id));if(cs)$('#courses-'+id).innerHTML=cs.map(c=>`<div class="panel"><h3>${esc(c.title)}</h3>${c.assignments.map(v=>`<div class="card"><b>${esc(v.title)}</b> · ${esc(v.mode)}<div class="field"><label for="submission-${esc(v.id)}">Einreichung</label><textarea id="submission-${esc(v.id)}"></textarea></div>${button('Einreichen','submit-assignment','secondary',`data-id="${esc(v.id)}" data-campus="${esc(id)}"`)} ${button('Einreichungen laden','load-submissions','secondary',`data-id="${esc(v.id)}" data-campus="${esc(id)}"`)}<div id="submissions-${esc(v.id)}"></div></div>`).join('')}${['campus-admin','teacher'].includes(state.campuses.find(v=>v.id===id).role)?`<div class="field"><label for="assignment-${esc(c.id)}">Neue Aufgabe</label><input id="assignment-${esc(c.id)}"></div><select id="mode-${esc(c.id)}" class="filter"><option value="human-first">Human first</option><option value="human-ai">Human + AI</option><option value="human-only">Human only</option></select> ${button('Aufgabe erstellen','create-assignment','secondary',`data-id="${esc(c.id)}" data-campus="${esc(id)}"`)}`:''}</div>`).join('')||'<p>Keine Kurse vorhanden.</p>'}
 else if(a==='create-assignment'){const x=await act('/assignments','POST',{campusId:b.dataset.campus,courseId:id,title:$(`#assignment-${id}`).value,mode:$(`#mode-${id}`).value});if(x)toast('Aufgabe erstellt. Kurse neu laden.')}
 else if(a==='submit-assignment'){const x=await act('/submissions','POST',{campusId:b.dataset.campus,assignmentId:id,text:$(`#submission-${id}`).value});if(x)toast('Eingereicht.')}
 else if(a==='load-submissions'){const x=await act('/submissions?campusId='+encodeURIComponent(b.dataset.campus)+'&assignmentId='+encodeURIComponent(id));if(x)$('#submissions-'+id).innerHTML=x.map(s=>`<div class="panel"><p>${esc(s.studentEmail)} · ${esc(s.submittedAt)}</p><p>${esc(s.text)}</p>${s.feedback?`<p><b>Feedback:</b> ${esc(s.feedback.text)}</p>`:`<div class="field"><label for="feedback-${esc(s.id)}">Lehrendenfeedback</label><textarea id="feedback-${esc(s.id)}"></textarea></div>${button('Feedback senden','send-feedback','secondary',`data-id="${esc(s.id)}" data-campus="${esc(b.dataset.campus)}"`)}`}</div>`).join('')||'<p>Keine Einreichungen.</p>'}
 else if(a==='send-feedback'){const x=await act('/feedback','POST',{campusId:b.dataset.campus,submissionId:id,text:$(`#feedback-${id}`).value,skill:'individuelle Aufgabe'});if(x)toast('Feedback gespeichert.')}
 if(['nav','go-worlds','show-skills','open-world','open-skill','open-competency','open-case','back-worlds','back-cases','start-game','start-assessment','start-crisis','start-workbench','back-practice','open-prompt','open-grill','back-teaching'].includes(a))window.scrollTo(0,0);
 }catch(e){toast(friendly(e))}});
document.addEventListener('change',e=>{if(e.target.id==='level'){state.level=e.target.value;render()}if(e.target.id==='filter'){state.filter=e.target.value;render()}});
$('#menu').addEventListener('click',()=>$('.sidebar').classList.toggle('open'));
$('#account').addEventListener('click',()=>{state.page='account';render()});
try{state.catalog=await api('/content');await refresh()}catch(e){$('#main').innerHTML='<div class="notice">Die Academy konnte nicht geladen werden.</div>';toast(friendly(e))}
