const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const screens = { access: $('#access-screen'), terminal: $('#terminal-screen'), reveal: $('#reveal-screen') };
let currentChapter = 0;
let foundEvidence = new Set();
let completed = new Set();
let agentName = 'SHAHRAD';

const chapters = [
  { title:'INITIAL BRIEFING', kicker:'DIRECTORATE TRANSMISSION // 001-A', subtitle:'At 03:17 local time, an incident was reported at a private location. The first responders found a scene that made very little sense. The official report has been sealed. You have been assigned to reconstruct the truth.', body: briefing() },
  { title:'THE CRIME SCENE', kicker:'FIELD REPORT // 002-B', subtitle:'The scene has been secured. Four items were recovered. Some are useful. Some are suspicious. One appears to have absolutely no business being there.', body: crimeScene() },
  { title:'THE PURSUIT', kicker:'SIGNALS INTELLIGENCE // 003-C', subtitle:'A fragment of the incident timeline has been recovered. Three events do not match the official report. Reconstruct the sequence and identify the anomaly.', body: pursuit() },
  { title:'INTERROGATION', kicker:'PERSONS OF INTEREST // 004-D', subtitle:'The evidence points to a deliberate cover-up. The person responsible left a trail of contradictory statements. Only one account survives cross-examination.', body: interrogation() },
  { title:'FINAL REPORT', kicker:'DIRECTORATE REVIEW // 005-E', subtitle:'The investigation is complete. The final report is ready for declassification. Authorization is required.', body: finalReport() }
];
function briefing(){return `<div class="brief-grid"><article class="intel-card"><div class="card-label">INCIDENT SUMMARY / RESTRICTED</div><h3>AN UNUSUAL DISCOVERY</h3><p>At an unknown hour, an unidentified individual was discovered under highly questionable circumstances. Initial reports suggest foul play. Witness statements are inconsistent. The scene contains traces of an event that may have been planned in advance.</p><p>Directorate analysts believe the incident is connected to a person known only as <span class="redacted">[REDACTED]</span>. Your task is to establish what happened, who is responsible, and why the evidence keeps mentioning dessert.</p><div class="fact-list"><div class="fact"><span>CASE NUMBER</span><b>114-192</b></div><div class="fact"><span>THREAT LEVEL</span><b>UNNECESSARILY HIGH</b></div><div class="fact"><span>LEAD INVESTIGATOR</span><b>${agentName}</b></div><div class="fact"><span>STATUS</span><b>OPEN / ACTIVE</b></div></div></article><article class="intel-card"><div class="card-label">DIRECTOR'S NOTE</div><h3>READ CAREFULLY.</h3><p>This is not a routine assignment. Do not trust the first explanation you encounter. Every detail matters, including the ones that appear ridiculous.</p><p>Keep your findings organized. The terminal will record your progress and unlock additional material as you proceed.</p><div class="objective"><div class="obj-no">01</div><div><strong>YOUR FIRST OBJECTIVE</strong><p>Review the briefing and acknowledge the assignment to receive access to the crime scene.</p></div></div></article></div><div class="action-row"><button class="small-btn red" id="complete-brief">ACKNOWLEDGE ASSIGNMENT →</button></div>`}
function crimeScene(){return `<div class="card-label">RECOVERED MATERIAL // SELECT EACH ITEM TO INSPECT</div><div class="evidence-grid"><article class="evidence-card" data-evidence="photo"><div class="file-id">EVIDENCE 01 // IMG-004</div><h3>THE PHOTOGRAPH</h3><p>A damaged photograph recovered near the scene. The subject appears familiar.</p><span class="inspect">OPEN EVIDENCE ↗</span></article><article class="evidence-card" data-evidence="report"><div class="file-id">EVIDENCE 02 // MED-011</div><h3>MEDICAL REPORT</h3><p>A preliminary report with several details blacked out by the reviewing officer.</p><span class="inspect">OPEN EVIDENCE ↗</span></article><article class="evidence-card" data-evidence="note"><div class="file-id">EVIDENCE 03 // DOC-019</div><h3>THE NOTE</h3><p>A handwritten message found folded inside a jacket pocket.</p><span class="inspect">OPEN EVIDENCE ↗</span></article><article class="evidence-card" data-evidence="cake"><div class="file-id">EVIDENCE 04 // OBJ-114</div><h3>UNIDENTIFIED OBJECT</h3><p>Residue analysis indicates sugar, cream, and an alarming amount of confidence.</p><span class="inspect">OPEN EVIDENCE ↗</span></article></div><div id="evidence-detail" class="evidence-detail"><div class="card-label">EVIDENCE VIEWER</div><strong id="evidence-title">SELECTED FILE</strong><p id="evidence-text"></p></div><div class="task-card"><div class="card-label">FIELD CHECK // REQUIRED</div><h3>Evidence inventory</h3><p>Inspect all four recovered items. The report cannot be submitted until every item has been reviewed.</p><p id="evidence-count">0 / 4 ITEMS INSPECTED</p><div class="action-row"><button class="small-btn red" id="submit-evidence">SUBMIT FIELD REPORT →</button></div></div>`}
function pursuit(){return `<div class="intel-card"><div class="card-label">TIMELINE FRAGMENT // RECOVERED DATA</div><h3>THE NIGHT IN QUESTION</h3><p>Analysts recovered three timestamps from a damaged device. One event appears out of sequence. Determine which event could not have happened as reported.</p><div class="fact-list"><div class="fact"><span>22:14</span><b>Lights go out</b></div><div class="fact"><span>22:19</span><b>Witness hears singing</b></div><div class="fact"><span>22:16</span><b>Emergency call placed</b></div><div class="fact"><span>22:23</span><b>Scene secured</b></div></div></div><div class="task-card"><div class="card-label">ANALYST CHALLENGE // SELECT ONE</div><h3>Which detail breaks the timeline?</h3><p>One event is suspicious because it occurs before the event that supposedly caused it.</p><div class="choice-list"><button class="choice" data-answer="singing">A. Witness hears singing at 22:19</button><button class="choice" data-answer="call">B. Emergency call placed at 22:16</button><button class="choice" data-answer="secured">C. Scene secured at 22:23</button></div><p class="hint">HINT: The lights went out at 22:14. Think about what the witness could hear, not what they could see.</p><p id="pursuit-feedback" class="hint"></p></div>`}
function interrogation(){return `<div class="brief-grid"><article class="intel-card"><div class="card-label">INTERVIEW TRANSCRIPT // SUBJECT A</div><h3>THE WITNESS</h3><p>“I was nowhere near the cake. I didn't even know there was a cake. Also, if there was a cake, I definitely didn't eat any.”</p><p>Analyst note: The witness mentioned the cake before investigators disclosed its existence.</p></article><article class="intel-card"><div class="card-label">INTERVIEW TRANSCRIPT // SUBJECT B</div><h3>THE ORGANIZER</h3><p>“The entire evening was planned. The cake was supposed to be harmless. I refuse to accept responsibility for the frosting situation.”</p><p>Analyst note: Statement contains an admission of planning, but not intent.</p></article></div><div class="task-card"><div class="card-label">CROSS-EXAMINATION // REQUIRED</div><h3>Who exposed themselves?</h3><p>One subject revealed knowledge they should not have had. Identify the contradiction.</p><div class="choice-list"><button class="choice" data-answer="a">A. The witness</button><button class="choice" data-answer="b">B. The organizer</button><button class="choice" data-answer="neither">C. Neither. This is a flawless operation.</button></div><p id="interrogation-feedback" class="hint"></p></div>`}
function finalReport(){return `<div class="intel-card"><div class="card-label">FINAL ASSESSMENT // EYES ONLY</div><h3>THE CASE IS READY TO CLOSE.</h3><p>The recovered evidence, timeline reconstruction, and interview transcripts have been reviewed. The Directorate has authorized the release of the final report.</p><p>One final confirmation remains. By proceeding, you acknowledge that the investigation may have been a little more personal than it first appeared.</p><div class="fact-list"><div class="fact"><span>ALL EVIDENCE</span><b>REVIEWED</b></div><div class="fact"><span>CASE STATUS</span><b>RESOLVED</b></div><div class="fact"><span>CLASSIFICATION</span><b>READY TO LIFT</b></div><div class="fact"><span>AUTHORIZATION</span><b>AGENT ${agentName}</b></div></div></div><div class="objective"><div class="obj-no">!</div><div><strong>FINAL AUTHORIZATION</strong><p>The following action will declassify the contents of Case 114-192. This cannot be undone. Probably.</p></div></div><div class="action-row"><button class="small-btn red" id="declassify">AUTHORIZE DECLASSIFICATION →</button></div>`}

function renderChapter(index){currentChapter=index;const c=chapters[index];$('#chapter-content').innerHTML=`<div class="chapter-kicker">${c.kicker}</div><h1 class="chapter-title">${c.title}</h1><p class="chapter-subtitle">${c.subtitle}</p><hr class="section-rule">${c.body}`;$$('.nav-item').forEach((b,i)=>b.classList.toggle('active',i===index));$('#footer-time').textContent=`CHAPTER ${String(index+1).padStart(2,'0')} / 05`;bindChapter(index)}
function unlock(index){const nav=$(`.nav-item[data-chapter="${index}"]`);if(nav){nav.disabled=false;nav.classList.remove('locked');nav.querySelector('b').textContent='○'}completed.add(index-1);const pct=Math.round((index+1)/5*100);$('#progress-value').textContent=pct+'%';$('#progress-bar').style.width=pct+'%';}
function notify(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function bindChapter(index){
  if(index===0){
    $('#complete-brief').onclick=()=>{
      unlock(1); renderChapter(1); notify('ASSIGNMENT ACKNOWLEDGED. CRIME SCENE ACCESS GRANTED.');
    };
  }
  if(index===1){
    const details={
      photo:['THE PHOTOGRAPH','A group photograph. One person has been circled in red. The back reads: “You know who you are. Happy birthday, troublemaker.” The note is signed by no one.'],
      report:['MEDICAL REPORT','Cause of incident: inconclusive. Patient condition: stable. Additional finding: an unexplained frosting sample. The attending officer has written “this is getting ridiculous” in the margin.'],
      note:['THE NOTE','“If you are reading this, the plan is already in motion. Trust the evidence. Distrust anyone who says they did not see the cake.” The handwriting has not been identified.'],
      cake:['UNIDENTIFIED OBJECT','Lab results confirm the object is a birthday cake. The frosting contains traces of red food coloring. The inscription has been partially destroyed, but the words “HAPPY B—” remain.']
    };
    $$('.evidence-card').forEach(card=>card.onclick=()=>{
      const id=card.dataset.evidence; foundEvidence.add(id);
      $$('.evidence-card').forEach(x=>x.classList.remove('selected'));
      card.classList.add('selected'); $('#evidence-title').textContent=details[id][0];
      $('#evidence-text').textContent=details[id][1]; $('#evidence-detail').classList.add('show');
      $('#evidence-count').textContent=`${foundEvidence.size} / 4 ITEMS INSPECTED`;
    });
    $('#submit-evidence').onclick=()=>{
      if(foundEvidence.size<4){notify('INCOMPLETE REPORT. INSPECT ALL FOUR ITEMS.');return;}
      unlock(2); renderChapter(2); notify('FIELD REPORT ACCEPTED. PURSUIT FILE UNLOCKED.');
    };
  }
  if(index===2){
    $$('.choice').forEach(b=>b.onclick=()=>{
      if(b.dataset.answer==='call'){
        b.classList.add('correct'); $('#pursuit-feedback').textContent='CORRECT. The emergency call predates the reported witness account. The timeline has been manipulated.';
        setTimeout(()=>{unlock(3);renderChapter(3);notify('TIMELINE RECONSTRUCTED. INTERROGATION ACCESS GRANTED.');},1100);
      }else{
        b.classList.add('wrong'); $('#pursuit-feedback').textContent='INCORRECT. Recheck the order of events. The timeline is the evidence.';
      }
    });
  }
  if(index===3){
    $$('.choice').forEach(b=>b.onclick=()=>{
      if(b.dataset.answer==='a'){
        b.classList.add('correct'); $('#interrogation-feedback').textContent='CORRECT. The witness knew about the cake before it was disclosed. Someone has been caught.';
        setTimeout(()=>{unlock(4);renderChapter(4);notify('INTERROGATION COMPLETE. FINAL REPORT READY.');},1100);
      }else{
        b.classList.add('wrong'); $('#interrogation-feedback').textContent='THAT ACCOUNT DOES NOT HOLD. Read the transcripts again.';
      }
    });
  }
  if(index===4){
    $('#declassify').onclick=()=>{screens.terminal.classList.add('hidden');screens.reveal.classList.remove('hidden');window.scrollTo(0,0);};
  }
}

$('#access-form').addEventListener('submit',e=>{e.preventDefault();const phrase=$('#passcode').value.trim().toUpperCase();const name=$('#agent').value.trim();if(!name){$('#login-error').textContent='AGENT DESIGNATION REQUIRED.';return}if(phrase!=='1386'&&phrase!=='OPERATION'){ $('#login-error').textContent='ACCESS DENIED. INVALID ACCESS PHRASE.';$('#passcode').value='';return}agentName=name.toUpperCase();$('#agent-name').textContent=agentName;$('#login-error').textContent='';screens.access.classList.add('hidden');screens.terminal.classList.remove('hidden');renderChapter(0);notify('IDENTITY VERIFIED. WELCOME, AGENT.')});
$('#chapter-nav').addEventListener('click',e=>{const b=e.target.closest('.nav-item');if(!b||b.disabled)return;renderChapter(Number(b.dataset.chapter))});
$('#close-case').onclick=()=>{screens.reveal.classList.add('hidden');screens.access.classList.remove('hidden');$('#passcode').value='';$('#agent').value='SHAHRAD';$('#login-error').textContent='';currentChapter=0;foundEvidence.clear();completed.clear();$$('.nav-item').forEach((b,i)=>{b.disabled=i!==0;b.classList.toggle('locked',i!==0);b.querySelector('b').textContent=i===0?'●':'▣'});$('#progress-value').textContent='20%';$('#progress-bar').style.width='20%';window.scrollTo(0,0)};
function updateClock(){const d=new Date();$('#clock').textContent=d.toISOString().slice(11,19)+' UTC'}updateClock();setInterval(updateClock,1000);
