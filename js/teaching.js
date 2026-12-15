'use strict';
// The teaching examples are independent exhibits. The half of the tour called
// "Teaching" can also be entered through any of the four links in the diagram.
const areas=[
 ['Learning resources','Build a mental model','A bilingual guide turns a familiar score table into a way to read Java.','book','aqua','A guide prepares students to predict an outcome before a class discussion.'],
 ['Classroom practice','Make thinking visible','Individual work and paired discussion give everyone time to form an answer.','people','orange','An independent attempt reveals whether the obstacle is language, reasoning or syntax.'],
 ['Management & feedback','Respond to evidence','Test results and explanations guide a hint, a revision or a change of pace.','message','lav','Students explain a correction and record why the original approach failed.'],
 ['Retention & collaboration','Return to an idea','Physical cards and shared error logs bring earlier difficulties back into view.','cards','blue','Recalled terms and revised notes become resources for the next unfamiliar problem.']
];
actions.bridge=()=>openPanel('Possible adaptations','What changes for Cambridge?',`<p class="intro">These adaptations build on existing AP teaching practice. The intended exam year, programming language and paper determine the task.</p><div class="demand-list">${[
 ['Resources','Use the same structure of bilingual explanations, worked examples and review. Replace Java-only examples with Cambridge notation, systems diagrams or practical tasks as appropriate.'],
 ['Classroom','Keep independent thinking time and supported discussion. Alternate technical explanations with tracing, pseudocode and programming. Reduce the support once students can work unaided.'],
 ['Feedback','Check the command word in a theory question, the logic in a written algorithm and the testing evidence in a practical. Select exercises that fit the language and exam format.'],
 ['Retention','Build vocabulary sets for systems and written reasoning. Extend the shared error log to definitions, misconceptions in diagrams, pseudocode and practical testing.']
 ].map(([name,info],i)=>`<div><h3 class="${areas[i][4]}">${name}</h3><p>${info}</p></div>`).join('')}</div>`,'demands',`${sourceBtn('Teaching evidence',3)}${jump('Compare assessments',4)}`);
const areaNote=(source,id,link='')=>note(`${sourceBtn(source,3)} ${link}`,jump('Learning ecosystem',6,'map'));
function resourceDetail(){
 const sample=[[88,92,95,80],[75,90,82,91],[100,84,96,89]];
 const tracing=state.resource===2;
 const guide=`<div class="study">
 <div class="study-story"><span class="label aqua">AP CSA 4.11 · Study guide</span>
 <h2>What did the third student score on the second quiz?</h2>
 <p>A familiar table gives students a way to read unfamiliar syntax. In Java, each row is an array. The outer array holds references to those rows.</p>
 <div class="translation"><b>First the row, then the column.</b><span lang="zh-Hans">先找行，再找列。</span></div>
 <p class="fine">Students can revisit the bilingual course guide before or after class and practice in the paired CSAwesome lesson.</p>
 </div>
 <figure class="score-figure">
 <figcaption class="score-top"><span class="label">Quiz scores</span><span class="stamp">3 rows × 4 columns</span></figcaption>
 <table class="scores" aria-label="Illustrative scores from the public guide. Row 2, column 1 holds 84."><thead><tr><th scope="col">Row</th>${[0,1,2,3].map(i=>`<th scope="col" class="${i===1?'orange':''}">Col ${i}</th>`).join('')}</tr></thead><tbody>${sample.map((row,i)=>`<tr><th scope="row" class="${i===2?'aqua':''}">${i}</th>${row.map((score,j)=>`<td class="${i===2&&j===1?'intersection':i===2?'by-row':j===1?'by-col':''}">${score}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <div class="lookup"><code>scores<span class="aqua">[2]</span><span class="orange">[1]</span></code> ${icon('right',29)} <b>84</b></div>
 <p class="fine">Java indices start at zero. <span class="aqua">Row 2</span> selects the third student. <span class="orange">Column 1</span> selects the second quiz.</p>
 </figure>
 </div>`;
 const tools=`<div class="tool-exhibits">
 <div class="trace-text"><div class="label aqua">Teacher-created resources</div><h2>What changes between two lines of code?</h2><p>Students predict the next change, then step through an existing visualization to check it. The teacher asks them to explain why the value changed.</p></div>
 <div class="tool-pair">
 <div><span class="label orange">Array Algorithms Visualizer</span><h3>Follow the value</h3><div class="tool-strip"><span>Predict a move</span>${icon('right')}<span>Trace the array</span>${icon('right')}<span>Check for loss</span></div>
 <p>Code and array positions appear together. Pause at an assignment and ask which value would be overwritten, then use the previous step to check.</p></div>
 <div><span class="label aqua">String Scramble Visualizer</span><h3>Compare the loops</h3><div class="tool-strip"><span><code>for</code> loop</span>${icon('right')}<span>String so far</span>${icon('left')}<span><code>while</code> loop</span></div>
 <p>Students can follow the string as it grows. Ask where each loop advances the index and why both produce the same result.</p></div>
 </div></div>`;
 return `<div class="spread resources">${pageTitle('Teaching · Learning resources',tracing?'Tracing a changing program':'From a table to a line of Java',resourceSwitch())}
 ${tracing?tools:guide}
 ${areaNote(tracing?'T5–T6 · Existing visualizers':'T1–T4 · Course guides  /  T11 · CSAwesome',6,tracing?jump('String Scramble lesson',8,'right','lesson=0'):smallLink('Data structures across courses','domain','data-value="2"'))}</div>`
}
const plan=[
 ['Activate',5,'Retrieve prior knowledge','Write loop syntax from memory. Review physical cards while waiting for the computer.','Identify syntax gaps before the programming task begins.'],
 ['Interpret',5,'Clarify the requirements','Predict the output and discuss the task with a partner.','Check the key conditions. Clarify a technical term in both languages if necessary.'],
 ['Attempt',10,'Protect independent thinking time','Write an individual String Scramble solution in Runestone.','Monitor attempts and offer a targeted prompt only where needed.'],
 ['Analyze',13,'Compare two approaches','Trace the solutions and explain how the loop index changes.','Use difficulties seen in class to decide what to model. Compare the reasoning behind different loops.'],
 ['Revise',5,'Test a correction','Correct the code and run the tests again.','Give specific feedback on the correction and ask students to check the result.'],
 ['Exit',2,'Check the explanation','Explain the index behavior and justify the choice of loop.','Check the explanation against the lesson objectives. Note what needs another look.']
];
const needs=[
 ['The English is unclear','Clarify a key term bilingually and try one small example.','Restate the requirement independently.'],
 ['The reasoning is sound, but the code stalls','Write pseudocode or make a short trace before writing Java.','Translate the reasoning into a working implementation.'],
 ['The page stays blank','Offer an optional structure made only of comments. Keep the answer code out of the starter.','Complete the algorithm without a model answer.'],
 ['A test fails','Offer a targeted hint or a revealing test case.','Locate the cause, correct it and run the test again.'],
 ['The student finishes early','Invite a different implementation, an explanation or a boundary test.','Justify the alternative or explain what the new test establishes.']
];
function classroomDetail(){
 const n=state.minute,start=plan.slice(0,n).reduce((acc,x)=>acc+x[1],0);
 const timeline=`<div class="timeline">
 <div class="plan-head"><h2>String Scramble</h2><span>AP CSA &nbsp; / &nbsp; 8 December 2026 &nbsp; / &nbsp; Planned lesson</span></div>
 <div class="time-track" aria-label="Planned lesson in minutes">${plan.map(([name,mins],i)=>`<button data-switch="minute" data-value="${i}" aria-label="${name}, ${mins} minutes" aria-pressed="${n===i}" class="time${i}" style="width:${100*mins/40}%"><b>${mins}</b><span>${name}</span></button>`).join('')}</div>
 <div class="minutes"><span>0 min</span><span>10</span><span>20</span><span>30</span><span>40 min</span></div>
 <div class="plan-detail">
 <div><span class="label" style="color:var(--p${n})">${pad(start)}–${pad(start+plan[n][1])} min</span><h3>${plan[n][2]}</h3></div>
 <div><span class="label">${icon('student',17)} Student</span><p>${plan[n][3]}</p></div>
 <div><span class="label">${icon('message',17)} Teacher</span><p>${plan[n][4]}</p></div></div></div>`;
 const inclusion=`<div class="participate"><div class="participate-top"><div><span class="label aqua">Participation</span><h2>Give everyone time to think.</h2></div><p>When the quickest volunteers answer first, quiet students can disappear from the conversation. The lesson plan gives every student a starting point before names are called.</p></div>
 <div class="people-flow">${[
 ['Think','Form an individual prediction. Give everyone time to write before inviting an answer.'],
 ['Pair','Rehearse an explanation with a partner and compare where the reasoning differs.'],
 ['Share','Invite a response with a suitable prompt. Random selection broadens participation after preparation.']
 ].map(([title,info],i)=>`<div><div class="class-people p${i}">${Array.from({length:6},(_,j)=>`<i>${icon('student',25)}</i>`).join('')}</div><h3>${title}</h3><p>${info}</p></div>`).join('')}</div><div class="tool-description"><b>Pixel Roster Picker & Pixel Name Wheel</b><span>Both use the same roster. The teacher invites students to speak after they have had time to prepare.</span></div></div>`;
 const scaffold=`<div class="scaffold"><div class="scaffold-pick"><span class="label">What do you notice?</span>${needs.map(([label],i)=>`<button data-switch="scaffold" data-value="${i}" aria-pressed="${i===state.scaffold}"><small>${pad(i+1)}</small><span>${label}</span>${icon('next',17)}</button>`).join('')}</div>
 <div class="response"><span class="label orange">Offer support or challenge</span><h2>${needs[state.scaffold][1]}</h2><div class="v-arrow">${icon('down',22)}</div><span class="label aqua">Then withdraw the support</span><h2>${needs[state.scaffold][2]}</h2></div></div>`;
 const tab=state.lesson-1;
 return `<div class="spread classroom">${pageTitle('Teaching · Classroom practice',['Inside a 40-minute lesson','Who gets to answer?','Different needs, different responses'][tab],lessonSwitch())}
 ${[timeline,inclusion,scaffold][tab]}
 ${areaNote(['E1 · Lesson plan  /  T7 · Routines','E1 · Lesson plan  /  T8 · Participation tools','E1 · Planned support'][tab],7,tab===2?jump('Language and concepts',5,'right','response=1'):tab===0?'<span class="quiet">Select a stage to see both roles.</span>':'')}</div>`
}

const reviewSteps=[
 ['Attempt','Start with code that runs','The teacher writes starter code that compiles and runs with the student sections unfinished. A learner can make an independent attempt without debugging the template.','Can the learner state what the program should do?'],
 ['Run tests','Make the gap visible','In these exercises, a meaningful test fails while the required work is blank. Students compare what they expected with what happened. The test leaves the algorithm for them to design.','Which input exposes the problem?'],
 ['Locate the issue','Find the first difference','Use the test result and the learner’s reasoning to locate the first step that departs from the intended behavior. A short trace can separate a logic error from a misread instruction.','Where does the result first differ from the prediction?'],
 ['Get a hint','Choose the smallest useful hint','A teacher can point to a condition or offer a boundary case. If several learners encounter the same difficulty, pause for a shared explanation.','Is this one student’s obstacle or a pattern in the class?'],
 ['Revise','Put the reasoning back to work','The learner revises the solution and predicts how the change will affect the failed case. The teacher leaves the correction itself to the student.','What should be different now, and why?'],
 ['Retest','Check the correction','Run the failed case again, then check another relevant input. If the behavior still differs, return to the first unexplained step.','Does the change still work at the boundary?'],
 ['Explain','Look beyond a passing test','Ask the student to explain the correction in words. An exit question can reveal uncertainty even when the tests pass. Use that evidence to plan the next check.','Could the student explain the fix without seeing the code?']
];
const coords=[[68,62],[247,62],[426,62],[606,62],[606,258],[343,258],[68,258]];
function feedbackDetail(){
 const i=state.feed,step=reviewSteps[i];
 const diagram=`<div class="feedback-figure"><div class="loop-flow">
 <div class="loop-caption"><b>Runestone Academy</b><p>Daily practice and homework</p></div>
 <div class="loop-diagram" role="group" aria-label="Select one of seven steps from the teacher’s feedback process">
 <svg viewBox="0 0 680 343" aria-hidden="true" fill="none"><defs><marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path d="M1 1l6 4-6 4" stroke="#819dae" stroke-width="1.5" fill="none"/></marker></defs>
 <g stroke="#658499" stroke-width="1.5" marker-end="url(#tip)"><path d="M100 62H210"/><path d="M279 62H389"/><path d="M458 62H569"/><path d="M631 80C690 115 690 202 631 239"/><path d="M574 258H380"/><path d="M311 258H105"/><path d="M343 224v-20q0-24 23-24h38q22 0 22-23v-20" stroke-dasharray="5 4"/></g></svg>
 ${reviewSteps.map(([key],j)=>`<button class="feed-step" data-switch="feed" data-value="${j}" aria-pressed="${i===j}" style="top:${coords[j][1]/343*100}%;left:${coords[j][0]/680*100}%"><b>${pad(j+1)}</b><span>${key}</span></button>`).join('')}
 <span class="retry">If a test still fails</span></div>
 <p class="fine">The teacher assigns original exercises, monitors attempts and uses the results to guide feedback.</p>
 </div>
 <div class="review-heading"><div class="label lav">${pad(i+1)} / 07 &nbsp; ${step[0]}</div><h2>${step[1]}</h2><p>${step[2]}</p>
 <div class="next-action"><small class="label">Question to ask</small>${step[3]}</div></div>
 </div>`;
 const review=`<div class="decisions">
 <div class="evidence"><div><span class="label aqua">In the lesson</span><h2>Check understanding while there’s time to revise.</h2><p>A short recall check, an attempted solution, test results and an exit explanation each reveal something different.</p></div>
 <div class="evidence-branch"><div><span class="label blue">One learner</span><h3>Give a targeted prompt</h3><p>Point to the first uncertain step. Ask the student to revise, test and explain the change.</p></div><div><span class="label orange">A recurring difficulty</span><h3>Bring the class together</h3><p>Discuss the common error, model the reasoning and ask everyone to try a related question independently.</p></div></div></div>
 <div class="pacing"><div class="pacing-stat">25</div><div><div class="label">Planned AP review sessions · 2024–25</div><p>The teacher’s reflection describes adjusting the review schedule when difficult units needed more time. The plan provided a starting point for pacing.</p></div></div>
 </div>`;
 return `<div class="spread feedback">${pageTitle('Teaching · Learning management & feedback',state.review===2?'When does the lesson change?':'From a test result to an explanation',feedbackSwitch())}${state.review===2?review:diagram}${areaNote(state.review===2?'E1 · Lesson plan  /  E3 · Annual reflection':'T10–T11 · Runestone  /  E1 · Lesson plan',8,state.review===2?jump('Classroom practice',8):'<span class="quiet">Select a step to explore the feedback.</span>')}</div>`
}
const cards=[
 ['c02','Array of arrays','An outer array holds references to row arrays.','数组的数组'],
 ['c05','Row vs. column','In scores[1][2], select row 1 first, then column 2.','行索引与列索引'],
 ['e04','Consist of','To be made up of particular parts or elements.','由……组成'],
 ['e08','One less than','A value that is smaller than another value by exactly one.','比……少一']
];
actions.cards=i=>{
 const [id,title,meaning,zh]=cards[i];
 openPanel('AP CSA · Unit 4.11 · 85 × 55 mm','Bilingual flashcards',`<div class="card-controls">${cards.map(([cid,term],j)=>`<button data-action="cards" data-value="${j}" aria-pressed="${i===j}"><span class="label ${j<2?'aqua':'orange'}">${j<2?'CS concept':'Academic English'} · ${cid.toUpperCase()}</span><b>${term}</b></button>`).join('')}</div>
 <div class="paper-samples"><figure><figcaption class="label">Front · Recall</figcaption><img width="956" height="616" src="assets/${id}-front.png" alt="${title}"></figure>
 <figure><figcaption class="label">Back · Check</figcaption><img width="956" height="616" src="assets/${id}-back.png" alt="${zh}. ${meaning}"></figure></div>
 <p class="fine">These are excerpts from the two individual print sets. Each learner has a set for computer science concepts and another for academic English.</p>`,'card-panel',`${sourceBtn('E2 · Original print sets',3)}${jump('See the related study guide',7,'right','resource=1')}`);
};
const noteSteps=[
 ['Capture','Save the question or an image of it.'],
 ['Make it searchable','Add the concept and keywords below the image.'],
 ['Explain the error','Identify why the first reasoning failed.'],
 ['Check the change','Run or revise the code and explain the fix.'],
 ['Revisit','Solve the question again without the answer.']
];
const socialSteps=[
 ['Publish','Organize a note with headings by topic.'],
 ['Read together','Classmates read and respond to the entry.'],
 ['Correct','The teacher corrects misconceptions through comments or edits.'],
 ['Revise','Keep the corrected explanation with the example.'],
 ['Reuse','Return to the shared notes for a later problem.']
];
