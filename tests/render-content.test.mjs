import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {catalog} from '../src/content.mjs';

function render(expression){
  const raw=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
  const script=raw.slice(0,raw.lastIndexOf('try{state.catalog=await api'));
  const element={innerHTML:'',textContent:'',classList:{remove(){},toggle(){}},addEventListener(){}};
  const context={catalog,document:{documentElement:{dataset:{staticPreview:'true'}},querySelector(){return element},addEventListener(){}},localStorage:{getItem(){return null}},setTimeout(){},window:{scrollTo(){}}};
  return runInNewContext(`${script}\nstate.catalog=catalog; ${expression}`,context);
}

test('Fluktuationsaufgabe zeigt Falldaten und einen Arbeitsauftrag für jede Phase',()=>{
  for(let phase=0;phase<6;phase++){
    const page=render(`state.phase=${phase}; workflow(catalog.skills.find(skill=>skill.id==='SKILL-001'))`);
    assert.match(page,/12 von durchschnittlich 80 Personen/);
    assert.match(page,/5 von 70/);
    assert.match(page,/Deine Aufgabe/);
  }
  const foundation=render("workflow(catalog.skills[0])");
  assert.match(foundation,/Rechenhilfe/);
  const executive=render("state.level='executive'; workflow(catalog.skills[0])");
  assert.match(executive,/Zusatzaufgabe für Executive.*Prozentpunkten/);
});

test('Kompetenz-Workflows zeigen 120 konkrete Aufgaben mit Erläuterung zu fehlenden Angaben',()=>{
  for(const skill of catalog.skills){
    assert.equal(skill.workflow.length,6);
    for(const [phase,step] of skill.workflow.entries()){
      assert.ok(step.instructions.trim());
      const page=render(`state.phase=${phase}; workflow(catalog.skills.find(skill=>skill.id==='${skill.id}'))`);
      assert.match(page,/Falldaten/);
      assert.match(page,/Deine Aufgabe/);
      assert.match(page,/Was mache ich, wenn Angaben fehlen/);
      assert.doesNotMatch(page,/Zusatzaufgabe für Executive:<\/strong> <\/p>/);
    }
  }
  const training=render("workflow(catalog.skills.find(skill=>skill.id==='SKILL-002'))");
  assert.match(training,/Recruiting und Personalservice/);
  assert.match(training,/KI-Schreibassistenten/);
  assert.match(training,/Urlaubsanspruch/);
  assert.doesNotMatch(training,/Fluktuationsquote/);
});

test('Hauptbereiche bieten Orientierung und die Startseite bleibt ohne Glossar',()=>{
  const home=render('pathPage()');
  assert.match(home,/Wie starte ich/);
  assert.doesNotMatch(home,/Fachbegriffe nachschlagen/);
  for(const page of ['worlds','decisions','knowledge','practice','teaching','account']){
    const guidance=render(`state.page='${page}'; pageHelp()`);
    assert.equal((guidance.match(/<details /g)||[]).length,2);
    assert.match(guidance,/Fachbegriffe nachschlagen/);
  }
});

test('Practice Studio öffnet übernommene Prompt-Vorlage und Workshop mit Inhalt',()=>{
  const page=render(`state.page='practice'; state.selected={type:'prompt',id:'PROMPT-01'}; practicePage()`);
  assert.match(page,/Arbeite als kritischer HR-Lerncoach/);
  assert.match(page,/Welche Zahl würde jede Annahme widerlegen/);
  assert.match(page,/data-action="save-prompt"/);
  assert.match(page,/data-action="open-case"/);
  const workbench=render(`state.page='practice'; state.selected={type:'workbench'}; practicePage()`);
  assert.match(workbench,/data-workbench="w13"/);
  assert.match(workbench,/data-action="save-workbench"/);
});

test('Lehrendenbereich zeigt zwölf Grill-me-Perspektiven und vollständige Materialien',()=>{
  const page=render(`state.page='teaching'; state.selected={type:'grill',id:'GRILL-01'}; teachingPage()`);
  assert.equal((page.match(/data-action="open-grill"/g)||[]).length,12);
  assert.match(page,/30-Tage-Lernfahrplan/);
  assert.match(page,/90-Minuten-Fallseminar/);
  assert.match(page,/Bewertungsrubrik/);
  assert.match(page,/Rollenbriefings/);
  assert.match(page,/Prüfmaßstab zeigen/);
  assert.match(page,/data-action="save-grill"/);
});

test('Executive-Fall und Skill sind mit übernommenen Inhalten verbunden',()=>{
  const decision=render(`state.page='decisions'; state.selected={type:'case',id:'CASE-001'}; decisionsPage()`);
  assert.match(decision,/Ausgearbeitete Original-Fallstudie öffnen/);
  assert.match(decision,/120\.000/);
  const skill=render(`state.page='worlds'; state.selected={type:'skill',id:'SKILL-001'}; worldsPage()`);
  assert.match(skill,/Passende Prompt-Vorlagen und Fall/);
  assert.match(skill,/data-id="PROMPT-02"/);
  assert.match(skill,/data-id="CASE-002"/);
});

test('Grill-me ist über das Practice Studio und den Lehrendenbereich erreichbar',()=>{
  const practice=render('practicePage()');
  assert.match(practice,/Grill-me für Lehrende/);
  const teaching=render('teachingPage()');
  assert.match(teaching,/<h1>Für Lehrende<\/h1>/);
  assert.match(teaching,/id="grill-library"/);
});

test('Startseite führt direkt zum interaktiven Fall und das Spiel öffnet die erste von 60 Fragen',()=>{
  const home=render('pathPage()');
  assert.match(home,/Wen fragst du vor der Sitzung/);
  assert.match(home,/id="first-case-contacts"/);
  assert.match(home,/data-action="go-worlds"/);
  assert.doesNotMatch(home,/24\.000/);
  const resume=render('firstCase={contacts:[0,1]}; pathPage()');
  assert.match(resume,/Simulation fortsetzen/);
  assert.doesNotMatch(resume,/id="first-case-contacts"/);
  assert.doesNotMatch(home,/Gespeicherte Antworten löschen/);
  assert.match(render('practicePage()'),/data-action="start-game"/);
  const game=render(`state.page='practice'; state.selected={type:'game'}; practicePage()`);
  assert.match(game,/HR Mastermind/);
  assert.match(game,/1\/60/);
  assert.match(game,/Fiktiver Fall:/);
  assert.match(game,/12 von durchschnittlich 80 Personen/);
  assert.match(game,/Ausgangsdaten:/);
  assert.match(game,/12\/80 vs\. 5\/70/);
  assert.match(game,/keine automatische Bewertung/);
  assert.match(game,/Skill-Workflow öffnen/);
  assert.match(game,/data-action="save-game"/);
  assert.match(game,/data-action="next-game"/);
  assert.equal((game.match(/data-action="game-level"/g)||[]).length,5);
});

test('Leitfall zeigt den neuen Befund erst nach der ersten Entscheidung und vergleicht beide Begründungen',()=>{
  const opening=render('firstCase={}; firstCasePage()');
  assert.match(opening,/assets\/tasks\/shift.jpg/);
  assert.match(opening,/12 von durchschnittlich 80/);
  assert.match(opening,/Wähle genau zwei Personen/);
  assert.doesNotMatch(opening,/24\.000/);
  assert.doesNotMatch(opening,/Vier von sieben Befragten/);
  const followUp=render("firstCase={first:{option:0,reason:'& erste Begründung'}}; firstCasePage()");
  assert.match(followUp,/Vier von sieben Befragten/);
  assert.match(followUp,/Würdest du den Bonus weiterhin testen/);
  assert.match(followUp,/Drei Perspektiven aus dem Betrieb/);
  assert.match(followUp,/Was sagen sieben Interviews aus/);
  assert.match(followUp,/20 kurzfristige Dienstplanänderungen und 8 verspätete Lieferungen/);
  const comparison=render("firstCase={first:{option:0,reason:'<erste>'},second:{option:1,reason:'zweite Begründung'},checks:[0]}; firstCasePage()");
  assert.match(comparison,/&lt;erste&gt;/);
  assert.match(comparison,/zweite Begründung/);
  assert.match(comparison,/data-case-check="0" checked/);
  assert.match(comparison,/Arbeitsprobe herunterladen/);
  assert.match(comparison,/Teste dein Urteil in einem neuen Fall/);
  assert.match(comparison,/Welcher Befund hat dein Urteil verändert oder bestärkt/);
  assert.match(comparison,/Eine Zahl kippt den Fall/);
});

test('Im Schichtfall bestimmt die Gesprächsauswahl, was vor der Entscheidung sichtbar ist',()=>{
  const questions=render('firstCase={contacts:[0,1]}; firstCasePage()');
  assert.match(questions,/Was vermutest du vor den Gesprächen/);
  assert.match(questions,/Mini-ABC/);
  assert.match(questions,/Was müsste passieren/);
  assert.doesNotMatch(questions,/eingearbeiteten Springer/);
  const briefing=render("firstCase={contacts:[0,1],questions:{0:0,1:0},hypothesis:'Planbarkeit'}; firstCasePage()");
  assert.match(briefing,/Kinderbetreuung/);
  assert.match(briefing,/20 Dienste/);
  assert.doesNotMatch(briefing,/24\.000/);
  assert.doesNotMatch(briefing,/eingearbeiteten Springer/);
  assert.match(briefing,/Was bleibt nach den Gesprächen offen/);
  assert.match(briefing,/Was wird sich zuerst ändern/);
  const review=render("firstCase={contacts:[0,1],questions:{0:0,1:0},hypothesis:'Planbarkeit',first:{option:0,reason:'Entwurf'}}; firstCasePage()");
  assert.match(review,/Das dachte ich vorher/);
  assert.match(review,/Das habe ich erfahren/);
  assert.match(briefing,/class="interview-question"/);
  assert.match(review,/eingearbeiteten Springer/);
  assert.match(review,/id="interview-quiz"/);
  const completed=render("firstCase={contacts:[0,1],questions:{0:0,1:0},hypothesis:'Planbarkeit',first:{option:0,reason:'Erster Entwurf'},second:{option:1,reason:'Zweite Begründung'},insight:{source:'0',sentence:'Mein überarbeiteter Satz'}}; firstCasePage()");
  assert.match(completed,/Die entscheidende Information/);
  assert.match(completed,/Mein Satz danach/);
  assert.match(completed,/Mein überarbeiteter Satz/);
  for(const [option,expected] of ['Bonus wurde vier Wochen','sanken von 20 auf elf','lagen bei 19'].entries()){
    const next=render(`firstCase={contacts:[0,1],first:{option:${option},reason:'Entwurf'}}; firstCasePage()`);
    assert.ok(next.includes(expected));
    assert.match(next,/Das ausgelassene Gespräch öffnen · Eva/);
    assert.match(next,/24\.000/);
  }
});

test('Anschlussfall gibt je nach Empfehlung eine eigene Rückmeldung',()=>{
  const entry=render('firstCase={}; trainingCasePage()');
  assert.match(entry,/14 der 18/);
  assert.match(entry,/Rückmeldung anzeigen/);
  assert.doesNotMatch(entry,/Vergleichsgruppe/);
  for(const [option,expected] of ['flächendeckende Einführung','ähnlichen Team','Wirkungslosigkeit'].entries()){
    const feedback=render(`firstCase={transfer:{option:${option},reason:'Meine Begründung'}}; trainingCasePage()`);
    assert.ok(feedback.includes(expected));
    assert.match(feedback,/Begründung überarbeiten/);
    assert.match(feedback,/Drei Fragen an deinen Entwurf/);
    assert.match(feedback,/Meine Begründung/);
  }
});
