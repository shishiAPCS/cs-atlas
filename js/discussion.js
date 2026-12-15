'use strict';
// The discussion views use the same domain, paper and lesson records as the reference panels.
const focusCells=[
 ['Write Java methods','Design with pseudocode','Apply procedures in programs'],
 ['Trace the named sorts','Use linear search & bubble sort','Implement sorts and compare costs'],
 ['Process arrays and ArrayLists','Describe stacks & queues','Implement specified operations'],
 ['Create classes','Design modules','Use inheritance & polymorphism'],
 ['Trace calls and returns','—','Write and trace recursion'],
 ['Read a text file','Write file pseudocode','Explain and simulate random access'],
 ['Work with Java data types','Explain encoding','Analyze floating-point precision'],
 ['—','Explain CPU registers','Explain parallel processing'],
 ['Use Boolean expressions','Use logic gates','Simplify circuits'],
 ['Understand Java execution','Explain translators','Explain virtual memory'],
 ['—','Describe network layouts','Explain protocols'],
 ['Handle data responsibly','Check data integrity','Explain digital certificates'],
 ['Process collections','Query up to two tables','—'],
 ['Analyze and test Java','Plan tests','Run tests and submit evidence'],
 ['Consider design ethics','Explain ownership','Perform graph searches']
];
const outputs=[
 'Select answers, create a program and explain it in writing.',
 'Select answers and write Java without running it.',
 'Write explanations, trace steps and design algorithms.',
 'Explain technical ideas and write pseudocode.',
 'Add advanced theory, executable programs and test evidence.'
];
const art=()=>`<svg class="folio" viewBox="0 0 600 510" aria-hidden="true" fill="none">
 <defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#7a9ab0" opacity=".44"/></pattern>
 <linearGradient id="leaf"><stop stop-color="#322421"/><stop offset=".95" stop-color="#1b1820"/><stop offset="1" stop-color="#59382d"/></linearGradient>
 <linearGradient id="leaf2"><stop stop-color="#1d5654"/><stop offset=".08" stop-color="#0f252b"/><stop offset="1" stop-color="#123739"/></linearGradient></defs>
 <path d="M30 30H575V470H30Z" fill="url(#dots)"/>
 <g stroke="#3b5268" stroke-dasharray="4 7"><path d="M300 20V490M16 170H580M20 435H584"/><ellipse cx="300" cy="328" rx="286" ry="135"/></g>
 ${[36,27,18,9,0].map((d,i)=>`<g transform="translate(0 ${d})" stroke-width="1.45"><path d="M300 188Q245 117 48 86V340Q224 364 300 430Z" fill="${d?'#201d21':'url(#leaf)'}" stroke="${d?'#a56f50':'#ffad78'}"/><path d="M300 188Q355 117 552 86V340Q376 364 300 430Z" fill="${d?'#10252b':'url(#leaf2)'}" stroke="${d?'#347771':'#70e5d1'}"/></g>`).join('')}
 <g transform="matrix(1 .32 0 1 87 131)" stroke="#ffac73" stroke-linecap="round">
 <path d="M0 0H65" stroke-width="5"/><path d="M0 15H125M0 23H87" opacity=".6" stroke-width="2"/>
 <path d="M47 66L14 94L47 122M130 66L163 94L130 122M74 133L102 54" stroke-width="7" stroke-linejoin="round"/>
 ${[138,106,147,78].map((w,i)=>`<path d="M0 ${160+i*12}h${w}" stroke-width="3" opacity="${.85-i*.12}"/>`).join('')}</g>
 <g transform="matrix(1 -.32 0 1 343 186)" stroke="#70e5d1" stroke-width="2">
 <rect width="172" height="207" y="-5" stroke-dasharray="4 6" opacity=".45"/>
 <g fill="#174542"><rect x="59" y="16" width="54" height="31" rx="4"/><rect x="15" y="84" width="54" height="31" rx="4"/><rect x="104" y="84" width="54" height="31" rx="4"/></g>
 <path d="M86 47V64H42V84M86 64H131V84M42 115V135H20V157M42 135H66V157M131 115V135H109V157M131 135H154V157"/>
 ${[20,66,109,154].map(x=>`<circle cx="${x}" cy="167" r="9" fill="#65ddcc"/>`).join('')}
 </g><g stroke-width="1.5"><path d="M223 104V64H146" stroke="#ffa470"/><path d="M375 104V64H452" stroke="#70e5d1"/></g>
 <circle cx="223" cy="104" r="4" fill="#ffa470"/><circle cx="375" cy="104" r="4" fill="#70e5d1"/>
 </svg>`;
function cover(){
 return `<div class="opening"><section><div class="kicker">A discussion about teaching</div>
 <h1><span class="orange">AP</span> <i>&amp;</i> <span class="aqua">Cambridge</span><br>Computer Science</h1>
 <div class="agenda">${[[1,'How do the curricula differ?','Course structure, knowledge and assessment'],[6,'How do I support student learning?','From the first explanation to independent practice']].map(([id,h,p],i)=>`<button data-go="${id}"><small>0${i+1}</small><span><strong>${h}</strong><span>${p}</span></span>${icon('right',22)}</button>`).join('')}</div>
 <div class="cta"><button class="primary" data-go="1">Start discussion ${icon('right')}</button><button data-action="index" class="text-link">${icon('grid')} Explore chapters</button></div></section>
 <aside>${art()}<button class="orange" data-action="subject" data-value="0">AP ${icon('upRight',15)}</button><button class="aqua" data-action="subject" data-value="2">Cambridge ${icon('upRight',15)}</button></aside></div>`
}
const examples=[
 [4,'Recursion','Trace','Predict the result of given calls.','Write and trace','A2','Construct a recursive solution and follow its returns.'],
 [1,'Sorting','Predict','Show the next step of insertion sort.','Implement','A2','Write insertion sort and compare algorithm costs.'],
 [2,'Data structures','Manipulate','Traverse arrays and ArrayLists.','Describe, then implement','AS → A2','Explain an array-based stack at AS. Implement stack operations at A2.'],
 [7,'Computer systems','No separate CPU topic','The course focuses on Java programs.','Explain','AS → A2','Explain register roles at AS and parallel processing at A2.'],
 [12,'Databases','Process','Work with collections. SQL has no dedicated unit.','Design and query','AS','Model related tables and use INNER JOIN with at most two tables.']
];
function comparisons(){
 return `<div class="spread plate cases">${pageTitle('Curriculum · Required competencies','What must students do?',jump('Focused map',2,'map','zoom=1'))}
 <div class="casebook"><div class="case-row case-head"><span>Topic</span><b class="orange">AP Computer Science A</b><b class="aqua">Cambridge AS &amp; A Level</b></div>
 ${examples.map(([i,name,verb,ap,action,stage,cam])=>`<button class="case-row" data-action="domain" data-value="${i}"><strong>${name} ${icon('upRight',15)}</strong><span><b>${verb}</b><span>${ap}</span></span><span><b>${action} <small>${stage}</small></b><span>${cam}</span></span></button>`).join('')}</div>
 ${note('A shared topic can require a different kind of answer. Select any row for the full requirements.',smallLink('Competency terms','mapKey','','info'))}</div>`
}
const responseSwitch=()=>toggles('Response examples','response',['Side by side','Coaching an answer'],state.response);
function writing(){
 if(state.response)return writingSupport();
 return `<div class="spread plate answers">${pageTitle('Assessment · Illustrative responses','How students show understanding',responseSwitch())}
 <div class="answer-spread">
 <section><div class="label orange">AP CSA · Free response</div><h2>Write a Java method</h2>
 <p>Return the number of scores at or above 60 in a non-null array of integers.</p>
 <pre><code>public int countPasses(int[] scores) {
    int count = 0;
    for (int score : scores) {
        if (<em>score &gt;= 60</em>) count++;
    }
    return count;
}</code></pre>
 <div class="explain"><b class="orange">From words to a condition</b><p>“At or above” includes 60. The operator <code>&gt;=</code> preserves that boundary.</p></div></section>
 <section><div class="label aqua">Cambridge AS · Written theory</div><h2>Explain a technical choice</h2>
 <p>Explain why lossless compression is appropriate for a file containing source code.</p>
 <div class="proof"><span class="label aqua">Mechanism</span><p>Decompression restores <strong>every character exactly</strong>.</p><span class="label blue">Consequence</span><p>This matters because changing even one character <strong>could alter the program’s behavior</strong>.</p></div>
 <div class="explain"><b class="aqua">From a concept to a reason</b><p>“It doesn’t lose things” leaves the reader guessing. Name what must survive and explain why.</p></div></section></div>
 ${note('Original examples for this discussion. Neither is an official exam question or a student submission.',smallLink('All response formats','formats'))}</div>`
}
actions.formats=()=>openPanel('Assessment · Response formats','What students produce',`<div class="demand-list">${outputs.map((out,i)=>`<div><h3 class="${i<2?'orange':'aqua'}">${exams[i][0]}</h3><p>${i===4?'Retain both AS papers. ':''}${out}</p></div>`).join('')}</div>`,'demands',smallLink('Teaching implications','demands')+jump('Exam charts',4));

const previews={
 1:['Course website','Students can locate the lesson by topic or unit number. This excerpt shows the AP CSA posts.'],
 4:['2D arrays · Study guide','Row and column labels connect the English terms to Java notation.'],
 5:['Array Algorithms Visualizer','A highlighted line and a movement arrow connect an assignment to its effect on the array.'],
 6:['String Scramble Visualizer','The same task can be traced with a while loop or a for loop.'],
 9:['Yuque · Student guide','My published guide explains how to make an error searchable and solve the problem again.'],
 13:['Recursion · Study guide','Each frame records a pending call. The bilingual diagram separates the base case from the calls waiting for a result.'],
 14:['Pixel Roster Picker','The public demo opens without a student name selected. I invite a response after everyone has rehearsed.'],
 15:['Runestone · Assignment editor','The public Instructor Guide shows where the teacher supplies starter code. This is a platform example.'],
 16:['Runestone · Exercise preview','Public Instructor Guide example in Python. The authoring view is on the left and the student exercise preview is on the right.']
};
sources[2].splice(12,0,
 ['T13','Unit 4.16 · Recursion','Call stack illustration from the bilingual study guide','https://shishiapcs.github.io/csa-4-16-recursion/'],
 ['T14','Pixel Roster Picker','Public demo linked from the participation guide','https://shishiapcs.github.io/pixel-roster-picker/'],
 ['T15','Runestone Instructor Guide · Assignment editor','Public screenshot of the ActiveCode authoring process','https://github.com/RunestoneInteractive/InstructorGuide/blob/master/assets/Figures/createActiveCode.png'],
 ['T16','Runestone Instructor Guide · Exercise preview','Public exercise example from the guide, shown in Python','https://github.com/RunestoneInteractive/InstructorGuide/blob/master/_sources/WritingExercises/Figures/preview_rst.png']);
const preview=(i,cls='')=>`<button class="capture ${cls}" data-action="preview" data-value="${i}" aria-label="Enlarge ${previews[i][0]}"><img src="assets/previews/t${i}.png" alt="${previews[i][0]}"><span>${icon('expand',16)}</span></button>`;
actions.preview=i=>{
 const [name,caption]=previews[i];
 const src=sources[2].find(row=>row[0]==='T'+i);
 openPanel('T'+i+' · Offline preview',name,`<img class="enlarged" src="assets/previews/t${i}.png" alt="${name}"><p class="caption">${caption}</p>`,'preview-panel',sourceBtn('Teaching materials',3)+`<a class="text-link" target="_blank" rel="noopener noreferrer" href="${src[3]}">Open original online ${icon('upRight',16)}</a>`)
};
const teachingFoot=(refs,extra='')=>note(sourceBtn(refs,3)+' '+extra,jump('Learning ecosystem',6,'map'));
function ecosystem(){
 const items=[
 [7,'Learning resources','Prepare','My course website','Study guides & visualizers','Students bring a prediction to class.','book','aqua','resource=0'],
 [8,'Classroom practice','Participate','Think, pair, share','Routines & scaffolding','I listen for gaps in language or reasoning.','people','orange','lesson=0'],
 [9,'Management & feedback','Revise','Runestone Academy','Assignments & individual feedback','Test results help me choose a hint or revisit a concept.','message','lav','review=0'],
 [10,'Retention & collaboration','Recall','Leitner cards + Yuque','Retrieval & shared corrections','Students use earlier corrections on a new problem.','cards','blue','']
 ];
 return `<div class="spread plate network">${pageTitle('Teaching & learning · Four connected practices','How I support student learning',toggles('Ecosystem view','mode',['Teaching practices','Connections'],state.mode))}
 <div class="network-flow">${items.map(([id,name,verb,tool,part,meaning,sym,color,view],i)=>`<button class="path-stop" data-go="${id}" data-view="${view}"><span class="marker ${color}">${icon(sym,32)}</span><span class="label ${color}">${name}</span><strong>${verb}</strong><b>${tool}</b><span class="support">${part}</span><p>${state.mode?areas[i][5]:meaning}</p></button>`).join('')}
 <div class="path-return"><span>${icon('loop',20)} What students remember shapes my next lesson.</span></div></div>
 ${note(`${smallLink('Adapting for Cambridge','bridge')} &nbsp; ${jump('Leitner cards',10)} &nbsp; ${jump('Yuque notes',11)}`,jump('What changes / What transfers',12))}</div>`
}
const resourceSwitch=()=>toggles('Learning resource','resource',['Collection','2D arrays','Tracing tools'],state.resource);
function resources(){
 if(state.resource)return resourceDetail();
 const tiles=[[1,'My teaching website','Find a lesson','The course index connects AP CSP and CSA materials with extra practice.'],[13,'Bilingual study guides','Explain a concept','A call stack diagram shows which recursive calls are still waiting for a result.'],[5,'Array Algorithms','Follow a change','Students predict which value an assignment will overwrite.'],[6,'String Scramble','Compare solutions','Trace the same word with two loops and explain how each index advances.']];
 return `<div class="spread plate catalog">${pageTitle('Teaching · Learning resources','From reading to reasoning',resourceSwitch())}
 <div class="catalog-body">${tiles.map(([id,title,goal,text],i)=>`<section>${preview(id)}<div><span class="label ${i<2?'blue':'aqua'}">${i>1?'Visualizer':'Resource'} · 0${i%2+1}</span><h2>${title}</h2><p><b>${goal}.</b> ${text}</p></div></section>`).join('')}</div>
 ${teachingFoot('T1–T6 · T13',smallLink('2D array guide preview','preview','data-value="4"'))}</div>`
}
const lessonSwitch=()=>toggles('Classroom practice','lesson',['Overview','Timings','Participation','Scaffolding'],state.lesson);
actions.stage=i=>{state.minute=i;state.lesson=1;render(false)};
function classroom(){
 if(state.lesson)return classroomDetail();
 const summary=['Recall loop syntax and review cards.','Predict output, then compare in pairs.','Write a solution independently in Runestone.','Trace both loops and explain the index changes.','Correct the code and rerun tests.','Justify the loop choice.'];
 let m=0;
 return `<div class="spread plate routine">${pageTitle('Teaching · Classroom practice','Inside a 40-minute lesson',lessonSwitch())}
 <div class="timeline at-once"><div class="plan-head"><h2>String Scramble</h2><span>AP CSA &nbsp; / &nbsp; 8 December 2026 &nbsp; / &nbsp; Planned lesson</span></div>
 <div class="time-track">${plan.map(([name,mins],i)=>`<button class="time${i}" style="width:${mins*2.5}%" data-action="stage" data-value="${i}"><b>${mins}</b><span>${name}</span></button>`).join('')}</div>
 <div class="phase-notes">${plan.map(([name,mins],i)=>`<button data-action="stage" data-value="${i}"><small style="color:var(--p${i})">${pad(m)}–${pad(m+=mins)} min</small><span>${summary[i]}</span></button>`).join('')}</div>
 <div class="lesson-strip"><div>${preview(14)}<section><span class="label aqua">Participation</span><h3>Think → Pair → Share</h3><p>Everyone writes and rehearses before I use the Pixel Roster Picker.</p></section></div>
 <div><section><span class="label orange">Scaffolding</span><h3>Which part is hard?</h3><p>Clarify a term bilingually or offer a short trace. Then remove the prompt.</p></section></div>
 <div><section><span class="label blue">Extension</span><h3>Finished early?</h3><p>Try a different loop or design a boundary test and justify it.</p></section></div></div></div>
 ${teachingFoot('E1 · T7–T8 · T14',smallLink('String Scramble preview','preview','data-value="6"'))}</div>`
}
const feedbackSwitch=()=>toggles('Feedback examples','review',['Overview','Student steps','Teaching decisions'],state.review);
function feedback(){
 if(state.review)return feedbackDetail();
 const sequence=[['Design','I assign a runnable starter with a test that exposes missing work.'],['Attempt','Students predict an outcome and write their own solution.'],['Test','Automated checks compare the result with the expected output.'],['Monitor','I review attempts and look for a shared difficulty.'],['Give feedback','I offer a hint or a boundary case the student can test.'],['Revise','Students change the code, retest and explain the correction.']];
 return `<div class="spread plate practice">${pageTitle('Teaching · Runestone Academy','What a test result tells me',feedbackSwitch())}
 <div class="practice-body"><div class="practice-path">${sequence.map(([verb,text],i)=>`<div><small>${pad(i+1)}</small><b>${verb}</b><p>${text}</p></div>`).join('')}
 <div class="decide"><small>${icon('loop',21)}</small><b>Plan the next task</b><p>One learner needs a prompt. A recurring error calls for a class example and a fresh attempt.</p></div></div>
 <div class="practice-art"><span class="label lav">Runestone Instructor Guide</span>${preview(15)}<p>Assignment editor · Starter code</p>${preview(16)}<p>Exercise preview · Public Python example</p></div></div>
 ${teachingFoot('T10–T11 · T15–T16 · E1',jump('How errors become shared notes',11))}</div>`
}

function retention(){
 return `<div class="spread plate recall">${pageTitle('Teaching · Leitner flashcards','Recall sets the review schedule',smallLink('All four cards','cards','','cards'))}
 <div class="recall-body"><section><figure class="box-figure"><img src="assets/leitner.svg" alt="Three-compartment Leitner box schematic"><figcaption><b class="orange">More often</b><span></span><b class="blue">Less often</b></figcaption></figure>
 <div class="review-rule"><p><b class="aqua">Recalled</b> Move toward less frequent review.</p><p><b class="orange">Missed</b> Bring the card back sooner.</p></div></section>
 <section class="sets">${[0,2].map((i,j)=>`<div><div class="label ${j?'orange':'aqua'}">${j?'Academic English':'Computer science concepts'}</div><div class="twocards">${[i,i+1].map(k=>`<button data-action="cards" data-value="${k}"><img src="assets/${cards[k][0]}-front.png" alt="${cards[k][1]}"><span>${cards[k][1]} ${icon('upRight',14)}</span></button>`).join('')}</div></div>`).join('')}</section></div>
 ${note('<b>Before class or while computers start</b> &nbsp; Students recall the term, check the bilingual back and sort the card.',sourceBtn('Unit 4.11 · Original sets · E1–E2',3))}</div>`
}
actions.log=()=>openPanel('Yuque · Classroom routines','How a correction becomes reusable',`<div class="shared-notes">${[noteSteps,socialSteps].map((steps,i)=>`<section><h2>${i?'Shared Yuque notes':'Individual error log'}</h2><ol class="log-sequence ${i?'blue':'aqua'}">${steps.map(([h,p],j)=>`<li><span>${pad(j+1)}</span><div><b>${h}</b><p>${p}</p></div></li>`).join('')}</ol></section>`).join('')}</div><div class="log-tip">${icon('book',20)}<p>Put searchable words below screenshots, run the Java examples yourself and use AI for a hint or an explanation before attempting the correction.</p></div>`,'log-panel',sourceBtn('T9 · T12',3)+smallLink('See my student guide','preview','data-value="9"'));
function yuque(){
 return `<div class="spread plate shared">${pageTitle('Teaching · Collaborative learning with Yuque','One correction can help the whole class',smallLink('Error-log routine','log'))}
 <div class="note-world"><section><div class="label muted">Individual notebooks</div>
 <div class="private-notes">${[1,2,3].map(()=>`<span>${icon('student',30)}${icon('book',42)}</span>`).join('')}</div><h2>One reader per notebook</h2><p>A useful explanation stays with the person who wrote it.</p></section>
 <div class="publish">${icon('right',32)}<span>Publish</span></div>
 <section class="social"><div class="label aqua">Shared classroom knowledge · Process diagram</div>
 <div class="social-hub"><div>${icon('people',28)}<b>Classmates</b><p>Read, like and comment</p></div><span>⇄</span><div>${icon('book',28)}<b>Yuque</b><p>Searchable class notes</p></div><span>⇄</span><div>${icon('write',28)}<b>Teacher</b><p>Correct and clarify</p></div></div>
 <h2>The author revises the explanation.</h2><p>The correction stays with the example for the next reader.</p></section></div>
 <div class="logline">${preview(9)}<div><div class="label blue">My student guide · Individual error log</div><div class="steps-line">${['Save the question','Add keywords','Explain the error','Test the fix','Solve it again'].join(icon('right',17))}</div></div></div>
 ${teachingFoot('T9 · T12',smallLink('Open guide preview','preview','data-value="9"'))}</div>`
}
const joins=[
 ['Subject knowledge','Processor registers, circuits and relational databases','Develop resources','Connect a new idea to a diagram and a worked example.'],
 ['Syllabus requirements','Identify where students must trace, explain or implement.','Plan and manage the lesson','Protect thinking time and invite every learner to contribute.'],
 ['Programming notation','Move between Java, Cambridge pseudocode and practical code.','Differentiate and scaffold','Offer a short trace or extend the task with a boundary case.'],
 ['Assessment criteria','Check what each paper accepts as evidence.','Assess and give feedback','Use a first attempt to choose a hint, a revision or a class discussion.'],
 ['Exam preparation','Rehearse written theory and timed practical testing.','Teach language and learning habits','Practice precise explanations, retrieval and shared corrections.']
];
function transfer(){
 return `<div class="spread plate synthesis">${pageTitle('Synthesis · Moving between curricula','What changes / What transfers',smallLink('Cambridge adaptations','bridge'))}
 <div class="pairs"><div class="pair-head"><span class="label aqua">What changes · Cambridge requirements</span><span></span><span class="label blue">What transfers · Teaching practice</span></div>
 ${joins.map(([a,x,b,y])=>`<div><section><h3>${a}</h3><p>${x}</p></section>${icon('right',24)}<section><h3>${b}</h3><p>${y}</p></section></div>`).join('')}</div>
 ${note(jump('Return to curriculum',1,'map'),jump('Return to the teaching overview',6,'learn'))}</div>`
}
function discussion(){
 return `<div class="spread plate closing"><div class="kicker">Discussion</div><div class="close-body"><section><h1>Where do students need the most support?</h1>
 <div class="close-thought"><span class="label orange">Curriculum</span><p>Start with the work students must produce.</p></div><div class="close-thought"><span class="label aqua">Teaching</span><p>Use their first attempt to decide what to teach next.</p></div>
 </section><aside><div class="label blue">Across the department</div><h2>Which transition is hardest for our students?</h2>
 ${[[3,'From tracing to writing a solution'],[5,'From knowing to explaining precisely'],[9,'From a failed test to an independent fix']].map(([id,l])=>`<button data-go="${id}" data-view="${id===5?'response=0':id===9?'review=0':''}">${l} ${icon('upRight',18)}</button>`).join('')}</aside></div>
 ${note(smallLink('Explore chapters','index','','grid'),smallLink('Sources & editions','sources','','book'))}</div>`
}
