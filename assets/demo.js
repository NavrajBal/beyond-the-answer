const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const names={atoms:'Counting atoms',balance:'Balancing equations',mass:'Conservation of mass'};

let assignment={note:$('teacher-instructions').value,policy:'hints'},state=fresh();

function fresh(){return{stage:'practice',choice:null,initial:null,explanation:'',plan:'',reflection:'',hints:[],activeHint:null,answerViewed:false,answerTiming:'',check:null,checkText:'',checkSubmitted:false,oral:false,context:'',teacherRequested:false,sets:[],set:0,sequence:0,counters:{atoms:0,balance:0,mass:0},followup:'Ask for an explanation',teacherNote:'',shared:null,history:[],step:0,replyDraft:'',reply:'',reviewed:false};}
function switchRole(id){for(const r of ['student','teacher']){$(r).hidden=r!==id;

$('role-'+r).setAttribute('aria-selected',String(r===id));

$('role-'+r).tabIndex=r===id?0:-1;}if(id==='teacher')renderTeacher();else renderFollowup();

window.scrollTo(0,0);

$('role-'+id).focus();}
document.querySelectorAll('[data-role]').forEach(b=>{b.onclick=()=>switchRole(b.dataset.role);b.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();switchRole(e.key==='Home'?'student':e.key==='End'?'teacher':b.dataset.role==='student'?'teacher':'student');}};});

const choices=['H₂ + O₂ → H₂O','2H₂ + O₂ → 2H₂O','H₂ + O₂ → H₂O₂'];

const checkChoices=['N₂ + H₂ → NH₃','N₂ + 2H₂ → 2NH₃','N₂ + 3H₂ → 2NH₃'];

function options(list,value,fn,locked=false){return list.map((x,i)=>`<button class="choice" aria-pressed="${value===i}" ${locked?'disabled':''} onclick="${fn}(${i})">${esc(x)}</button>`).join('');}
function choose(i){if(state.initial===null)state.initial=i;state.choice=i;renderLesson();

$('practice-options').children[i].focus();}
function chooseCheck(i){if(state.checkSubmitted)return;state.check=i;renderLesson();

$('check-options').children[i].focus();}
const hintTexts=["A coefficient multiplies the entire formula. Two H₂ molecules contain four hydrogen atoms. Keep subscripts fixed because changing H₂O to H₂O₂ creates a different substance.", "Count oxygen and hydrogen separately. There are two oxygen atoms on the left. How many water molecules are needed on the right? Then check the number of hydrogen atoms.", "Check the suggested shortcut: “Change H₂O to H₂O₂.” This creates a different substance, hydrogen peroxide. Balance the water reaction by changing coefficients instead."];

function hint(i){if(!state.hints.includes(i))state.hints.push(i);state.activeHint=i;renderLesson();

$('hint-output').focus();}
function viewAnswer(){if(assignment.policy==='hints'||(assignment.policy==='worked'&&state.choice===null))return;if(!state.answerViewed)state.answerTiming=state.checkSubmitted?'After the independent check':state.initial===null?'Before the first attempt':'After an attempt, before check submission';state.answerViewed=true;renderLesson();

$('worked-answer').focus();}
function renderLesson(){
 $('learning-plan').value=state.plan;

$('learning-plan').oninput=e=>state.plan=e.target.value;

$('assignment-note').textContent=assignment.note;

$('assignment-policy').textContent='Worked answer: '+({hints:'closed; practice feedback is available',worked:'available after an attempt',comparison:'available before an attempt for comparison'}[assignment.policy]);

$('help-request').textContent=state.teacherRequested?'Request visible in the teacher view. No external message sent.':'';

$('step-practice').className=state.choice!==null?'done':'';

$('step-check').className=state.checkSubmitted?'done':'';

$('step-feedback').className=state.shared?'done':'';
 if(state.stage==='practice'){$('lesson').innerHTML=`<div class="card"><p class="label">Guided practice</p><h2>Hydrogen + oxygen makes water</h2><p>Choose the balanced equation for making water. Keep the chemical formulas unchanged.</p><div class="equation">H₂ + O₂ → H₂O</div><div class="atoms" aria-label="One hydrogen molecule, one oxygen molecule and one water molecule. The starting equation is unbalanced."><span class="molecule"><span class="atom">H</span><span class="atom">H</span></span><span>+</span><span class="molecule"><span class="atom oxygen">O</span><span class="atom oxygen">O</span></span><span>→</span><span class="molecule"><span class="atom">H</span><span class="atom oxygen">O</span><span class="atom">H</span></span></div><p class="small" style="text-align:center">A particle sketch of the unbalanced starting equation.</p><div id="practice-options">${options(choices,state.choice,'choose')}</div><label for="reasoning">Explain how you checked the atoms</label><textarea id="reasoning" placeholder="Count H and O on each side. What stays the same?">${esc(state.explanation)}</textarea>${state.choice!==null?`<div class="feedback" role="status"><strong>${state.choice===1?'The equation balances. Explain why.':'Recheck the atom counts and formulas.'}</strong><p>${state.choice===1?'There are four H atoms and two O atoms on each side.':state.choice===0?'O₂ has two oxygen atoms, but one H₂O has only one.':'H₂O₂ is hydrogen peroxide. It is not the water specified in this reaction.'}</p><p class="small">Practice feedback may help you revise. It is not independent evidence of understanding.</p></div>`:''}<div class="actions"><button aria-pressed="${state.activeHint===0}" onclick="hint(0)">Explain coefficients</button><button aria-pressed="${state.activeHint===1}" onclick="hint(1)">Give me a hint</button><button aria-pressed="${state.activeHint===2}" onclick="hint(2)">Check a shortcut</button>${assignment.policy!=='hints'?`<button onclick="viewAnswer()" ${assignment.policy==='worked'&&state.choice===null?'disabled':''}>Show worked answer</button>`:''}</div>${state.hints.length?`<div id="hint-output" class="helpbox" tabindex="-1">${esc(hintTexts[state.activeHint])}</div>`:''}${state.answerViewed&&assignment.policy!=='hints'?'<div class="helpbox" id="worked-answer" tabindex="-1"><strong>Worked answer</strong><p>2H₂ + O₂ → 2H₂O. Two water molecules contain four H atoms and two O atoms. Two H₂ molecules and one O₂ molecule supply those same atoms.</p><p class="small">Reading this is different from explaining a new reaction yourself.</p></div>':''}<div class="actions"><button id="start-check" class="primary" ${state.choice===null?'disabled':''}>Try an independent check</button></div></div>`;

$('reasoning').oninput=e=>state.explanation=e.target.value;

$('start-check').onclick=()=>{state.stage='check';renderLesson();

$('check-heading').focus();};
 }else{$('lesson').innerHTML=`<div class="card"><p class="label">Independent check · A different reaction</p><h2 id="check-heading" tabindex="-1">Now make ammonia</h2><p>Choose the balanced equation for N₂ and H₂ forming NH₃, using the smallest whole-number coefficients. Try without generative answer help; keep accessibility supports.</p><div id="check-options">${options(checkChoices,state.check,'chooseCheck',state.checkSubmitted)}</div><label for="check-reasoning">Explain your atom counts</label><textarea id="check-reasoning" ${state.checkSubmitted?'readonly':''}>${esc(state.checkText)}</textarea><label style="font-weight:400"><input id="oral" type="checkbox" ${state.oral?'checked':''} ${state.checkSubmitted?'disabled':''}> I would explain aloud or use another accessible format.</label>${!state.checkSubmitted?`<button id="submit-check" class="primary" ${state.check===null?'disabled':''}>Submit independent check</button><p class="small" style="margin-top:8px">Your first choice and explanation are kept before feedback.</p>`:`<div id="check-feedback" class="feedback" tabindex="-1"><strong>${state.check===2?'Choice matches the answer key.':'This choice needs another look.'}</strong><p>N₂ + 3H₂ → 2NH₃ has two N atoms and six H atoms on each side. A teacher still needs to read your explanation.</p><p class="small">This immediate task does not measure lasting retention.</p></div><label for="learning-reflection">What changed in your thinking after feedback?</label><textarea id="learning-reflection" placeholder="What did you revise? What would you try next time?">${esc(state.reflection)}</textarea><p class="small">Optional reflection. Your teacher reads this; it is not automatically graded.</p>`}<label for="student-context">A correction or question for your teacher</label><textarea id="student-context">${esc(state.context)}</textarea><div class="actions"><button id="open-teacher">Open teacher view</button><button id="return-practice">Return to guided practice</button></div></div>`;
 if($('learning-reflection'))$('learning-reflection').oninput=e=>state.reflection=e.target.value;

$('check-reasoning').oninput=e=>{if(!state.checkSubmitted)state.checkText=e.target.value;};

$('oral').onchange=e=>state.oral=e.target.checked;

$('student-context').oninput=e=>state.context=e.target.value;if($('submit-check'))$('submit-check').onclick=()=>{if(state.check===null||state.checkSubmitted)return;state.checkSubmitted=true;renderLesson();

$('check-feedback').focus();};

$('open-teacher').onclick=()=>switchRole('teacher');

$('return-practice').onclick=()=>{state.stage='practice';renderLesson();};}
 renderFollowup();
}
const molecules=[['H₂O','H',2],['CO₂','O',2],['NH₃','H',3],['CH₄','H',4],['O₂','O',2],['N₂','N',2]];

const balanceBank=[{q:'Balance H₂ + Cl₂ → HCl. What is the coefficient before HCl in the smallest whole-number ratio?',a:2,why:'H₂ + Cl₂ → 2HCl has two H atoms and two Cl atoms on each side.'},{q:'Balance Mg + O₂ → MgO. What is the coefficient before MgO in the smallest whole-number ratio?',a:2,why:'2Mg + O₂ → 2MgO conserves two Mg atoms and two O atoms.'},{q:'Balance Al + O₂ → Al₂O₃. What is the coefficient before O₂ in the smallest whole-number ratio?',a:3,why:'4Al + 3O₂ → 2Al₂O₃ has four Al atoms and six O atoms on each side.'},{q:'Balance CH₄ + O₂ → CO₂ + H₂O. What is the coefficient before O₂ in the smallest whole-number ratio?',a:2,why:'CH₄ + 2O₂ → CO₂ + 2H₂O conserves one C, four H and four O atoms.'},{q:'Balance Fe + O₂ → Fe₂O₃. What is the coefficient before Fe in the smallest whole-number ratio?',a:4,why:'4Fe + 3O₂ → 2Fe₂O₃ conserves four Fe atoms and six O atoms.'},{q:'Balance H₂O₂ → H₂O + O₂. What is the coefficient before H₂O₂ in the smallest whole-number ratio?',a:2,why:'2H₂O₂ → 2H₂O + O₂ conserves four H and four O atoms.'}];

function makeQuestion(concept,n){if(concept==='atoms'){const [formula,element,sub]=molecules[n%molecules.length],count=2+Math.floor(n/molecules.length)%8;return{concept,q:`How many ${element} atoms are represented by ${count}${formula}?`,a:count*sub,why:`The coefficient ${count} multiplies the ${sub} ${element} atoms in each molecule: ${count} × ${sub} = ${count*sub}.`};}if(concept==='balance')return{concept,...balanceBank[n%balanceBank.length]};

const total=40+(n%9)*5,gas=3+(n%7);if(n%3===1)return{concept,q:`An open vessel and its contents start at ${total} g. During a reaction, ${gas} g of gas leave the vessel and nothing else enters or leaves. What mass remains for the vessel and contents, in grams?`,a:total-gas,why:`${total} − ${gas} = ${total-gas} g remain. The escaped gas still exists outside the measured vessel; matter was not destroyed.`};if(n%3===2)return{concept,q:`An open vessel and its contents start at ${total} g. A reaction takes in ${gas} g of oxygen from the air. Nothing else enters or leaves. What is the new mass of the vessel and contents, in grams?`,a:total+gas,why:`${total} + ${gas} = ${total+gas} g. The added mass came from oxygen outside the original measured contents.`};return{concept,q:`A closed vessel and everything inside it have a total mass of ${total} g before a chemical reaction. The reaction forms ${gas} g of gas, which stays inside. What is the total mass of the sealed vessel and contents afterwards, in grams?`,a:total,why:`The total remains ${total} g. The gas is part of the contents already being measured; no matter entered or left the vessel.`};}
function generateSet(concept,count,fromTeacher=false){const questions=[];for(let i=0;i<count;i++){const c=concept==='mixed'?['atoms','balance','mass'][i%3]:concept;

const n=state.sequence++,variant=state.counters[c]++;questions.push({...makeQuestion(c,variant),id:'q'+n,value:'',explanation:'',submitted:false});}state.sets.push({id:state.sets.length+1,questions,assigned:fromTeacher});state.set=state.sets.length-1;renderPractice();

$('generation-status').textContent=`Set ${state.sets.length} ready: ${count} questions${fromTeacher?' assigned by the teacher':''}. Earlier sets remain in the record.`;if(fromTeacher){switchRole('student');

$('generate').focus();}else $('generation-status').focus();}
function renderPractice(){const set=state.sets[state.set];

$('practice-set').innerHTML=set?`<p class="label" style="margin-top:20px">Set ${set.id} ${set.assigned?'· Teacher assigned':''}</p>`+set.questions.map((q,i)=>`<div class="mini-record"><p class="label">${esc(names[q.concept])}</p><h3>${i+1}. ${esc(q.q)}</h3><label for="${q.id}">Your answer (number)</label><input id="${q.id}" inputmode="numeric" type="number" min="0" step="1" value="${esc(q.value)}" ${q.submitted?'readonly':''}><label for="${q.id}-reason">Explain your thinking</label><textarea id="${q.id}-reason" ${q.submitted?'readonly':''}>${esc(q.explanation)}</textarea>${q.submitted?`<div class="feedback"><strong>${Number(q.value)===q.a?'Answer matches the key.':'Review this concept.'}</strong><p>${esc(q.why)}</p><p class="small">First response kept. The teacher reviews the explanation.</p></div>`:`<div class="actions"><button onclick="submitPractice('${q.id}')">Check this answer</button></div><p id="${q.id}-status" role="status" class="small"></p>`}</div>`).join(''):'';
 if(set)set.questions.filter(q=>!q.submitted).forEach(q=>{$(q.id).oninput=e=>q.value=e.target.value;

$(q.id+'-reason').oninput=e=>q.explanation=e.target.value;});

$('practice-history').innerHTML=state.sets.length>1?state.sets.map((x,i)=>i===state.set?'':`<div class="mini-record"><p>Set ${x.id}: ${x.questions.filter(q=>q.submitted).length}/${x.questions.length} submitted.</p><button onclick="openPractice(${i})">Open set ${x.id}</button></div>`).join(''):'No other sets.';
}
function openPractice(i){state.set=i;renderPractice();

$('generation-status').textContent='Opened set '+state.sets[i].id+'. Earlier drafts and first responses are kept.';

$('generation-status').focus();}
function submitPractice(id){const q=state.sets.flatMap(s=>s.questions).find(q=>q.id===id);if(!q||q.submitted)return;

const input=$(id);if(q.value===''||!input.checkValidity()){$(id+'-status').textContent='Enter a non-negative whole number first.';input.focus();return;}q.submitted=true;renderPractice();

$(id).focus();}
function evidence(){const items=state.sets.flatMap(s=>s.questions).map(q=>({concept:q.concept,q:q.q,submitted:q.submitted,match:q.submitted&&Number(q.value)===q.a,answer:q.value,explanation:q.explanation,kind:'Practice'}));items.unshift({concept:'balance',q:'Independent check: making ammonia',submitted:state.checkSubmitted,match:state.checkSubmitted&&state.check===2,answer:state.checkSubmitted?checkChoices[state.check]:'',explanation:state.checkText,kind:'Independent check'});return items;}
const sample=[{concept:'atoms',ok:9,review:2,missing:1,note:'Most sample responses count atoms correctly. Review coefficient × subscript with two learners.'},{concept:'balance',ok:5,review:5,missing:2,note:'A possible small-group focus: preserve formulas while changing coefficients.'},{concept:'mass',ok:7,review:3,missing:2,note:'Revisit why gas remaining inside a closed vessel does not add extra mass.'}];

function renderDashboard(){const isSample=$('dashboard-data').value==='sample',ev=evidence(),submitted=ev.filter(x=>x.submitted);

$('data-note').textContent=isSample?'Fictional example only: one response per concept from 12 learners. These values are not measured results.':'Live evidence from your actions in this browser. Practice and independent checks are labelled separately.';

const rows=isSample?sample.map(x=>({...x,total:12})):Object.keys(names).map(concept=>{const all=ev.filter(x=>x.concept===concept),done=all.filter(x=>x.submitted);return{concept,ok:done.filter(x=>x.match).length,review:done.filter(x=>!x.match).length,missing:all.filter(x=>!x.submitted).length,total:all.length,note:done.length?`${done.length} submitted response${done.length===1?'':'s'}. ${done.filter(x=>x.kind==='Independent check').length} independent check; ${done.filter(x=>x.kind==='Practice').length} practice. Explanations need teacher review.`:'No submitted evidence yet. Generate practice for this concept.'};});

const total=isSample?36:submitted.length,ok=isSample?21:submitted.filter(x=>x.match).length,review=isSample?10:submitted.filter(x=>!x.match).length;

$('dashboard').innerHTML=`<div class="metrics"><div class="metric"><strong>${total}</strong><span>${isSample?'Possible concept responses':'Submitted responses'}</span></div><div class="metric"><strong>${ok}</strong><span>Matched the answer key</span></div><div class="metric"><strong>${review}</strong><span>Need another look</span></div></div><div class="card"><h2>Concept overview</h2><p class="small">Green shows a correct answer, not confirmed mastery. Amber identifies responses to revisit. Grey is missing evidence. Later tasks and teacher judgement establish whether understanding lasts.</p><div class="legend"><span style="--c:#4b896c">Matches key</span><span style="--c:#d49a42">Review</span><span style="--c:#d8e0e9">Not checked</span></div>${rows.map(x=>`<div class="concept"><div class="concept-head"><h3>${esc(names[x.concept])}</h3><span class="status ${isSample&&x.ok>=9?'ok':x.review?'review':x.ok?'ok':''}">${isSample&&x.ok>=9?'Mostly matches key':x.review?'Needs follow-up':x.ok?'Positive evidence':'Not checked'}</span></div><div class="bar" role="img" aria-label="${esc(names[x.concept])}: ${x.ok} matches, ${x.review} to review, ${x.missing} not submitted"><span class="matched" style="width:${x.total?x.ok/x.total*100:0}%"></span><span class="review" style="width:${x.total?x.review/x.total*100:0}%"></span><span class="missing" style="width:${x.total?x.missing/x.total*100:100}%"></span></div><p class="small">${x.ok} match · ${x.review} review · ${x.missing} not submitted${x.total?'':' · No questions assigned'}</p><p>${esc(x.note)}</p><button onclick="focusPractice('${x.concept}')">Select this practice focus</button></div>`).join('')}</div>`;

$('planning-note').textContent=isSample?'In this fictional class, balancing has the most responses to revisit. Read the work before grouping students or deciding what to teach.':submitted.length?'Review the explanations below before choosing a concept. Repeated questions from one learner are not a class-level success rate.':'Make a student attempt or assign a practice set. The dashboard will then reflect those responses.';
}
function focusPractice(c){$('teacher-practice-concept').value=c;

$('practice-selection-status').textContent=names[c]+' selected. Choose Assign a fresh practice set to send three questions to the demo learner.';

$('teacher-practice-concept').focus();}
function renderTeacher(){renderDashboard();

const ev=evidence();

$('learning-record').innerHTML=`<h2>This demo learner’s record</h2><p class="small">This section always uses your live demo work, even when the dashboard above shows the illustrative class.</p><div class="split"><div><p><strong>Student’s first-step plan:</strong> ${esc(state.plan||'Not provided')}</p><p><strong>Reflection after feedback:</strong> ${esc(state.reflection||'Not provided')}</p><p><strong>Initial guided-practice choice:</strong> ${esc(state.initial===null?'Not attempted':choices[state.initial])}</p><p><strong>Practice explanation:</strong> ${esc(state.explanation||'Not provided')}</p><p><strong>Help opened:</strong> ${state.hints.length} prepared prompts</p><p><strong>Worked answer:</strong> ${esc(state.answerViewed?state.answerTiming:'Not opened')}</p><p><strong>Teacher requested:</strong> ${state.teacherRequested?'Yes':'No'}</p></div><div><p><strong>Student context:</strong> ${esc(state.context||'None added')}</p><p><strong>Accessible response requested:</strong> ${state.oral?'Yes':'No'}</p><p class="small">Ask how the plan or revision helped. Brief or missing reflection does not establish low effort. Help use alone does not establish dependency. No character scores, automatic free-text diagnosis or cheating detection are used.</p><button id="download-record">Download learning record</button></div></div>${ev.map(x=>`<div class="mini-record"><span class="label">${esc(names[x.concept])} · ${x.kind}</span><p>${esc(x.q)}</p><p><strong>First answer:</strong> ${esc(x.submitted?x.answer:'Not submitted')}</p><p><strong>Explanation:</strong> ${esc(x.submitted?(x.explanation||'Not provided'):'Not submitted')}</p><span class="status ${x.submitted?(x.match?'ok':'review'):''}">${x.submitted?(x.match?'Matches key; read reasoning':'Review reasoning'):'Not checked'}</span></div>`).join('')}`;

$('download-record').onclick=()=>download('chemistry-learning-record.txt',record());renderTeacherFollowup();}
function historyHTML(){return state.history.length?`<details><summary>Earlier exchanges (${state.history.length})</summary>${state.history.map(x=>`<div class="mini-record"><p><strong>Step ${x.step}: ${esc(x.action)}</strong></p><p>${esc(x.note)}</p><p>Student: ${esc(x.reply||'No response sent')}</p><p class="small">${x.reviewed?'Marked reviewed':'Not reviewed'}</p></div>`).join('')}</details>`:'';}
function renderTeacherFollowup(){$('teacher-followup').innerHTML=`<h2>Respond to the student</h2><label for="followup">Next step</label><select id="followup"><option>Ask for an explanation</option><option>Review together in a small group</option><option>Arrange an accessible oral check</option><option>Schedule a different task next week</option></select><label for="teacher-note">Your feedback or question</label><textarea id="teacher-note" placeholder="Ask about a specific part of the reasoning.">${esc(state.teacherNote)}</textarea><div class="actions"><button id="share" class="primary">Share with student</button><button id="review-reply" ${state.reply?'':'disabled'}>Mark response reviewed</button></div><p id="share-status" class="live" role="status" tabindex="-1"></p><p><strong>Currently shared:</strong> ${esc(state.shared?state.shared.action+' · '+state.shared.note:'Nothing yet')}</p><p><strong>Student’s sent response:</strong> ${esc(state.reply||'No response yet')}</p><p class="small">${state.reviewed?'Response marked reviewed.':''} Shares only between views in this browser.</p>${historyHTML()}`;

$('followup').value=state.followup;

$('followup').onchange=e=>{state.followup=e.target.value;

$('share-status').textContent='Unshared changes. The student still sees the earlier step.';};

$('teacher-note').oninput=e=>{state.teacherNote=e.target.value;

$('share-status').textContent='Unshared changes. The student still sees the earlier step.';};

$('share').onclick=()=>{const next={action:state.followup,note:state.teacherNote};

const same=JSON.stringify(next)===JSON.stringify(state.shared);if(!same){if(state.shared)state.history.push({...state.shared,step:state.step,reply:state.reply,reviewed:state.reviewed});state.shared=next;state.step++;state.replyDraft='';state.reply='';state.reviewed=false;}renderTeacherFollowup();renderFollowup();

$('share-status').textContent=same?'Already shared. The existing response has been kept.':'Step '+state.step+' shared in this browser.';

$('share-status').focus();};

$('review-reply').onclick=()=>{if(!state.reply)return;state.reviewed=true;renderTeacherFollowup();renderFollowup();

$('share-status').textContent='The sent response is marked reviewed.';

$('share-status').focus();};}
function replyStatus(){return state.replyDraft.trim()!==state.reply?(state.reply?'Unsent changes. The teacher sees the earlier response; any review applies to that version.':'Draft response. Send when ready.'):state.reply?'Response sent in this browser.'+(state.reviewed?' Your teacher marked this version reviewed.':''):'';}
function renderFollowup(){$('step-feedback').className=state.shared?'done':'';

const h=$('student-followup');if(!state.shared){h.innerHTML='<p class="label">Teacher follow-up</p><h2>Your conversation continues here</h2><p>Switch to Teacher, review the record and share a next step. Then return here to respond.</p><button onclick="switchRole(\'teacher\')">Open teacher view</button>';return;}h.innerHTML=`<p class="label">Teacher follow-up · Step ${state.step}</p><h2>${esc(state.shared.action)}</h2><p>${esc(state.shared.note||'Discuss your reasoning together.')}</p><label for="reply">Your response or question</label><textarea id="reply">${esc(state.replyDraft)}</textarea><div class="actions"><button id="send-reply" class="primary">Send response</button><button onclick="switchRole('teacher')">Open teacher view</button></div><p id="reply-status" class="live" role="status" tabindex="-1">${esc(replyStatus())}</p>${historyHTML()}`;

$('reply').oninput=e=>{state.replyDraft=e.target.value;

$('reply-status').textContent=replyStatus();};

$('send-reply').onclick=()=>{if(!state.replyDraft.trim()){$('reply-status').textContent='Add a response first.';

$('reply').focus();return;}if(state.reply!==state.replyDraft.trim())state.reviewed=false;state.reply=state.replyDraft.trim();renderFollowup();

$('reply-status').focus();};}
function download(name,text){if(window.parent!==window){window.parent.postMessage({type:'beyond-the-answer-download',name,text},'*');return;}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
function record(){return `CHEMISTRY DEMO LEARNING RECORD\nOne local learner; no mastery or dependency diagnosis.\nTeacher instructions: ${assignment.note}\nWorked-answer access: ${assignment.policy}\nFirst-step plan: ${state.plan}\nReflection after feedback: ${state.reflection}\nInitial practice: ${state.initial===null?'Not attempted':choices[state.initial]}\nPractice explanation: ${state.explanation}\nHelp prompts opened: ${state.hints.length}\nWorked answer viewed: ${state.answerViewed?state.answerTiming:'No'}\nTeacher help requested: ${state.teacherRequested}\nAlternative response requested: ${state.oral}\nStudent context: ${state.context}\n\n${evidence().map(x=>`${names[x.concept]} | ${x.kind}\n${x.q}\nFirst answer: ${x.submitted?x.answer:'Not submitted'}\nExplanation: ${x.submitted?x.explanation:'Not submitted'}\nResult: ${x.submitted?(x.match?'Matches key; review explanation':'Needs review'):'Not checked'}`).join('\n\n')}\n\nShared follow-up: ${state.shared?state.shared.action+' | '+state.shared.note:'None'}\nSent reply: ${state.reply}\nMarked reviewed: ${state.reviewed}\nEarlier exchanges:\n${state.history.map(x=>`Step ${x.step}: ${x.action} | ${x.note} | Reply: ${x.reply} | Reviewed: ${x.reviewed}`).join('\n')}\n\nSample-class dashboard values are fictional and excluded from this record.`;}
$('generate').onclick=()=>generateSet($('practice-concept').value,+$('practice-count').value);

$('generation-status').tabIndex=-1;

$('assign-practice').onclick=()=>generateSet($('teacher-practice-concept').value,3,true);

$('dashboard-data').onchange=renderDashboard;

$('refresh-dashboard').onclick=renderTeacher;

$('ask-teacher').onclick=()=>{state.teacherRequested=true;

$('help-request').textContent='Request visible in the teacher view. No external message sent.';};

$('save-settings').onclick=()=>{assignment={note:$('teacher-instructions').value.trim(),policy:$('help-policy').value};renderLesson();

$('settings-status').textContent='Settings applied. Existing responses and viewed-help history are kept.';};

$('reset-lesson').onclick=()=>{state=fresh();

$('dashboard-data').value='live';renderLesson();renderPractice();renderTeacher();

$('generation-status').textContent='';

$('settings-status').textContent='Local learner reset. Task settings kept.';

$('practice-selection-status').textContent='';};

$('worksheet').onclick=()=>download('chemistry-worksheet.txt','CHEMISTRY: ATOMS AND EQUATIONS\n\nTeacher instructions: '+assignment.note+'\n\nFIRST STEP\nWhat will you try, and what help might you need? __________________\n\nPRACTICE\nChoose a balanced equation for hydrogen and oxygen making water.\n'+choices.join('\n')+'\nExplain your atom counts: __________________\n\nDISCUSS\nA coefficient multiplies the whole formula. Keep subscripts fixed.\n\nINDEPENDENT CHECK\nChoose the balanced equation for making ammonia. Keep accessibility supports.\n'+checkChoices.join('\n')+'\nExplain your atom counts: __________________'+(state.sets.length?'\n\nADDITIONAL PRACTICE\n'+state.sets[state.set].questions.map((q,i)=>(i+1)+'. '+q.q+'\nAnswer and reasoning: __________________').join('\n\n'):'')+'\n\nREFLECTION\nWhat changed after feedback? What will you try next time? __________________\n\nTEACHER FOLLOW-UP\nQuestion: __________________\nStudent response: __________________\nA different task one week later: __________________\n\nOriginal illustrative questions. Chemistry principles: OpenStax Chemistry 2e 4.1 and ACS Chapter 6 Lesson 1. No experiment instructions or validated learning claim.');
renderLesson();renderPractice();
