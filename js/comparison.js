'use strict';
const courseNames=['AP CSP','AP CSA','IGCSE','AS','A2 addition'];
const courseData=[
 ['Computer Science Principles','Computer Science Principles','Programs, data, the internet and the effects of computing.','Choose a suitable language','Build an app, analyze data or explain how internet communication works. The exam reference notation is language-neutral.','Fall 2023 · 2027 exam'],
 ['Computer Science A','Computer Science A','Design classes, reason through code and solve problems with data.','Programming in Java','Trace a method, design a class or work with collections. The four units suggest an organization, so teachers can adjust their sequence.','Fall 2025 · 2027 exam'],
 ['IGCSE Computer Science','Foundation','Explain systems and solve problems using algorithms.','0478  /  Papers 1 + 2','Trace pseudocode, explain hardware and design a simple algorithm. Students also practice in a high-level language. IGCSE is common preparation for AS. Entry requirements can vary.','0478 · 2026–28 · v6'],
 ['AS Computer Science','Theory & design','Model databases and write structured solutions in pseudocode.','9618  /  Papers 1 + 2','Explain a processor, model relationships in data or design an algorithm. Paper 2 uses written Cambridge pseudocode. Students also practice programming. AS can stand alone.','9618 · 2027–29 · v3'],
 ['Additional A Level content','Implementation','Study advanced theory and implement and test programs.','9618  /  Papers 3 + 4','Compare algorithm costs and implement programs. Paper 4 uses Java, Python or Visual Basic .NET in console mode. A2 is shorthand for the extra content and papers. It gives no independent award.','9618 · 2027–29 · v3']
];
const camTopics=[
 [['Paper 1','Computer systems',1,['Digital data representation','Data transmission','Hardware','Software','Internet and applications','Automation and emerging technology']],['Paper 2','Algorithms, programming and logic',7,['Algorithmic problem solving','Programming','Databases','Boolean logic']]],
 [['Paper 1','Theory fundamentals',1,['Information representation','Communication','Hardware and logic','Processor fundamentals','System software','Security, privacy and integrity','Ethics and ownership','Databases']],['Paper 2','Problem solving and programming',9,['Problem solving','Data types and structures','Programming','Development and testing']]],
 [['Paper 3','Advanced theory',13,['Advanced representation','Communication technologies','Processors, virtual machines and logic','System software','Security','Artificial intelligence','Algorithms and recursion','Further programming']],['Paper 4','Practical application',19,['Algorithms and recursion','Further programming']]]
];
function architecture(){
 const station=(i)=>`<button class="station s${i}" data-action="subject" data-value="${i}" aria-label="Explore ${courseData[i][0]}"><span class="station-name">${courseNames[i]} ${icon('upRight',18)}</span><strong>${['Breadth & applications','Java problem-solving','Systems & algorithms','Theory & design','Theory & implementation'][i]}</strong><span class="stop-detail">${courseData[i][2]}</span><span class="station-meta">${i<2?courseData[i][0]+' · '+courseData[i][3]:courseData[i][3]}</span></button>`;
 return `<div class="spread arch">
 ${pageTitle('Curriculum architecture','Two AP choices and a Cambridge pathway',smallLink('Syllabus editions','sources','','book'))}
 <div class="routes">
 <section class="lane ap-lane"><div class="board"><h2>AP</h2><h3>Two independent courses</h3><p>Schools can offer either or both college-level courses in high school. CSA does not require CSP.</p></div>
 <div class="rail ap-rail">${station(0)}${station(1)}</div></section>
 <section class="lane cam-lane"><div class="board"><h2>Cambridge</h2><h3>Theory and practice in stages</h3><p>IGCSE is a common route into AS. Schools may accept other preparation.</p>${smallLink('Three routes through 9618','routes','','right')}</div>
 <div class="rail cam-rail">${station(2)}<div class="connector">${icon('next',14)}</div><div class="full-level">${station(3)}<span>+</span>${station(4)}<div class="bracket"><span>Full A Level · all four papers</span></div></div></div></section>
 </div>
 ${note('<b>AS can stand alone.</b> A2 adds to AS to complete the A Level. There is no separate A2 qualification.',smallLink('Explore course content','subject','','right'))}</div>`
}
actions.subject=i=>{
 state.subject=i;const isAP=i<2;
 const info=courseData[i];
 const subjectBody=isAP?`<div class="ranges"><div class="ranges-head"><span>${i===0?'Big idea':'Suggested unit'}</span><span>Multiple-choice weighting</span></div>${apTopics[i].map(([title,weight,desc],k)=>{
 const [a,b]=weight.slice(0,-1).split('–').map(Number);
 return `<div class="range-row"><span>${pad(k+1)}</span><div><b>${title}</b><p>${desc}</p></div><div class="range"><i style="left:${a*2.5}%;width:${(b-a)*2.5}%"></i></div><strong>${weight}</strong></div>`}).join('')}
 <div class="range-axis"><span>0%</span><span>20%</span><span>40%</span></div>
 <p class="fine">Bands show the range within the multiple-choice section only. They do not prescribe time in class or percentages of the whole exam.</p></div>`:
 `<div class="topics">${camTopics[i-2].map(([no,topic,start,list],j)=>`<div><div class="label aqua">${no}</div><h3>${topic}</h3>
 ${list.map((t,k)=>`<div class="topic"><span>${pad(start+k)}</span>${t}</div>`).join('')}
 ${i===4&&j?'<p class="fine">Apply topics 19 and 20. Low-level and declarative programming are excluded from the practical.</p>':''}</div>`).join('')}</div>`;
 openPanel(info[5],info[0],`${toggles('Course or stage','subject',courseNames,i)}<p class="course-intro">${info[4]}</p>${subjectBody}`,'syllabus '+(isAP?'ap':'cam'),`${sourceBtn(['P1 · P3 · P7','P2 · P4 · P8','C1 · pp. 8–9','C2 · pp. 9–12','C2 · pp. 9–12'][i],isAP?1:2)}${smallLink('Assessment details','exam','data-value="'+(i===4?4:i)+'"','right')}`)
};
actions.routes=()=>{
 let r=[['AS alone','Papers 1 and 2 lead to an AS qualification.',['P1','P2'],'AS'],['Staged A Level','Take AS first, then the additional papers. Cambridge carry-forward rules apply.',['P1','P2','P3','P4'],'A Level'],['One exam series','Take all four papers in one series for the full A Level.',['P1','P2','P3','P4'],'A Level']];
 openPanel('Cambridge · 9618','Three entry routes',`<div class="entry-grid">${r.map(([head,info,ps,award],i)=>`<div class="entry"><div><h3>${head}</h3><p>${info}</p></div><div class="steps">${ps.map((p,j)=>(i===1&&j===2?icon('right',24):'')+`<b class="${j>=2?'more':''}">${p}</b>`).join('')}${icon('right',22)}<strong>${award}</strong></div></div>`).join('')}</div><p class="fine">P denotes a paper. The AS papers each supply 50% of AS or 25% of the full A Level. Papers 3 and 4 each supply a further 25% of the full A Level.</p>`,'routes-modal',`${sourceBtn('C2 · pp. 11–12',2)}${jump('Compare exam structure',4)}`)
};
// An equal-size mark indicates the kind of link, never a difficulty or depth score.
const mapRows=[
 ['Programming basics','Loops & procedures','Java methods','Control flow','Parameters','Other approaches'],
 ['Algorithms','Efficiency','Trace named sorts','Bubble sort','Linear search','Implement sorts'],
 ['Data structures','Lists','Arrays & ArrayList','1D & 2D arrays','Stacks & queues','Trees & dictionaries'],
 ['Program design','Procedures','Build classes','Decomposition','Modular design','Inheritance'],
 ['Recursion','—','Trace calls','—','—','Write & trace'],
 ['File processing','~Data analysis','Read text files','Read & write','Text files','Random access'],
 ['Data representation','Binary & compression','~Java data types','Image & sound','Encoding','Floating point'],
 ['Hardware','~Systems overview','—','CPU & memory','Registers','Parallel processors'],
 ['Digital logic','~Booleans in code','~Booleans in code','Truth tables','Logic circuits','Simplify circuits'],
 ['System software','—','~Java execution','OS functions','Translators','Virtual memory'],
 ['Networks','Internet resilience','—','Packets & web','Network layouts','Protocols'],
 ['Security & privacy','Privacy','~Ethical data use','Encryption','Data integrity','Digital certificates'],
 ['Databases','~Data analysis','~Collections','Single-table SQL','Joins & design','—'],
 ['Testing & debugging','Correct errors','Test code','Dry runs','Test planning','Test live code'],
 ['Impact & new tech','Access & bias','Design ethics','Robotics & AI','Ownership','AI & graph search']
];
const readings=[
 ['A decision and a loop look different on paper and in Java, but the reasoning carries over.','Ask a student to describe the choice in words before expressing it in the required notation.'],
 ['Predicting the next step of a sort and writing that sort from scratch are different tasks.','For CSA, pause a named sort and ask what changes next. For A2, include building and testing the required sorts. Practice performing graph searches separately.'],
 ['Using a stack is different from writing the steps that make it work.','Start with what adding and removing an item does. At AS, connect this to an array. At A2, ask for the specified operations to be implemented.'],
 ['Designing a Java class in CSA gives a starting point for object-oriented work. A2 adds inheritance and polymorphism.','Separate describing an inheritance relationship from designing one. Check which of the two the course asks students to do.'],
 ['In CSA, follow the calls and predict the result. A2 also asks students to write the solution.','First ask where the calls stop and what each returns. For A2, remove the given algorithm and ask students to construct one.'],
 ['Reading a file, writing a file and choosing how to find a record are separate skills.','Check whether a student can describe how records are organized as well as use the required file operations.'],
 ['Knowing the type of a Java value does not explain how a computer stores an image or compresses a file.','Ask what can be lost when compressing a photo, then ask why the answer changes for the source code of a program.'],
 ['Cambridge opens up the processor. Students move from the instruction cycle to registers and parallel processing.','Use a labeled processor diagram, then ask students to explain how the parts cooperate during an instruction.'],
 ['A condition in a program and a circuit can express the same decision. Drawing the circuit requires its own notation.','Connect a true-or-false condition to a truth table, then ask how the gates represent it.'],
 ['Running Java gives a first encounter with translation. Cambridge also asks how translators and operating systems work.','Separate what the programmer sees from what the operating system and compiler do behind the scenes.'],
 ['CSP and Cambridge both address communication. The stages emphasize different questions about how data travels.','Start with the journey of a message. Vary the question between resilience, devices on its path and the rules they follow.'],
 ['Responsible data use and technical protection are related. They answer different questions about the same information.','Ask separately who should see a record, how access is protected and how to check that the data are intact.'],
 ['Analyzing a collection differs from designing and querying related tables. Full A Level retains AS database knowledge.','Move from finding records in one table to explaining why two related tables need to be joined. SQL is the language for querying these tables.'],
 ['All five columns touch testing. Paper 4 makes running a program and supplying evidence of testing part of the exam.','Ask for a prediction, a test and an explanation of what the result establishes. Vary whether the student uses a written trace or a working program.'],
 ['A social question about bias and a technical question about how an AI search works call for different evidence.','Distinguish evaluating a technology’s effects from explaining its mechanism. At A2, also practice performing the specified graph searches.']
];
const patterns=[
 ['Full Overview',[], 'Select any row to compare what students do and how that shapes teaching.'],
 ['Shared Foundations',[0,1,2,3,13],'All five share programming, algorithms, ways to organize data and code, and testing. The required actions vary.'],
 ['Differences in Breadth',[6,7,8,9,10,11,12],'CSP overlaps with Cambridge on data and networks. Cambridge explicitly includes processor internals, logic circuits and SQL.'],
 ['Differences in Competencies',[1,2,3,4],'CSA students trace recursion. A2 students also write it. For graph search, students carry out the steps without coding them.']
];
function knowledge(){
 const [name,rows,description]=patterns[state.focus];
 const short=state.zoom===1;
 const legend=`<div class="legend"><span><i></i>Explicit focus</span><span><i class="outline"></i>Related content</span><span><i class="blank">—</i>No distinct focus</span></div>`;
 return `<div class="spread map-page ${short?"narrow-map":""}">
 ${pageTitle('Curriculum comparison','Knowledge map',`<div class="map-views">${toggles('Courses shown','zoom',['All five','CSA · AS · A2'],state.zoom)}${toggles('Highlight a pattern','focus',patterns.map(x=>x[0]),state.focus)}</div>`)}
 <div class="map-caption"><p>${short&&state.focus===0?"Compare Java with AS and the additional A Level requirements. Select a row for syllabus details.":description}</p>${legend}</div>
 <div class="matrix-wrap"><div class="matrix-table" role="group" aria-label="Knowledge domains. Open any row for full curriculum details.">
 <div class="matrix-row matrix-head"><span>15 domains</span>${courseNames.map((x,i)=>`<button data-action="subject" data-value="${i}" title="Explore ${courseData[i][0]}">${x}${icon('upRight',13)}</button>`).join('')}<span></span></div>
 ${mapRows.map(([topic,...cells],i)=>`<button class="matrix-row domain-row ${(i===6||i===13)?'break':''} ${rows.length?(rows.includes(i)?'spot':'recede'):''}" data-action="domain" data-value="${i}">
 <span class="dom"><small>${pad(i+1)}</small>${topic}</span>${cells.map((cell,j)=>{
 const related=cell.startsWith('~'),absent=cell==='—';return `<span class="cell ${absent?'none':related?'related':''}"><span class="sr">${courseNames[j]}, ${related?'related content':absent?'no distinct focus':'explicit focus'} </span>${short&&[1,3,4].includes(j)?focusCells[i][[1,3,4].indexOf(j)]:cell.replace('~','')}</span>`
 }).join('')}<span>${icon('next',14)}</span></button>`).join('')}
 </div></div>
 ${note('A2 shows additions only. AS content remains part of the full A Level. Each cell gives a representative example.',smallLink('Reading the map','mapKey','','info')+' &nbsp; '+jump('Five examples',3))}</div>`
}
actions.mapKey=()=>openPanel('Reading the map','Look for the action',`<p class="intro">Read across a row to compare a topic. Each cell names one example. A filled square marks an explicit focus, an outline marks a related idea and a dash means no distinct requirement was identified. Teachers may introduce other material.</p><div class="verbs">${[['Identify','Name or recognize an idea.'],['Explain','Say how it works or why it matters.'],['Trace','Follow given steps and predict the result.'],['Implement','Develop an algorithm or write code.'],['Evaluate','Compare options or justify a choice.']].map(([key,desc])=>`<div><b>${key}</b>${desc}</div>`).join('')}</div><p class="fine">These are editorial descriptions. They do not form an official scale. Select a column heading for its course framework. In the detail view, numbers in parentheses refer to the corresponding units, topics or sections.</p>`,'map-key',`${sourceBtn('Editions & methodology')}${smallLink('See recursion','domain','data-value="4"','right')}`);
actions.domain=i=>{
 state.domain=i;
 const d=domains[i],read=readings[i];
 openPanel('Domain '+pad(i+1)+' / 15 · '+d.name,d.q,`<p class="insight">${read[0]}</p><div class="cross-detail">${d.cells.map((t,j)=>`<div class="cross-item"><b class="${j<2?'orange':'aqua'}">${courseNames[j]}</b><span>${t}</span></div>`).join('')}</div>
 <div class="implication"><b>In class</b><span>${read[1]}</span></div>`,'domain-detail',`<div class="domain-sources"><button class="text-link" data-action="words" data-value="${i}">${icon('book',16)} Key terms</button>${sourceBtn('P1–4 · P8',1)}${sourceBtn(i===5?'C1 · C2 · C6':'C1 · C2',2)}</div><div class="prevnext"><button class="circle" title="Previous domain (←)" aria-label="Previous domain" data-action="domain" data-value="${(i+14)%15}">${icon('left',18)}</button>${smallLink(mapRows[(i+1)%15][0],'domain','data-value="'+((i+1)%15)+'"','right')}</div>`);
};


// Minutes are exam answering time. The CSP project allowance is separate.
const parts=[
 ['I','Multiple choice','70 questions',120,70,'57 individual single-select questions, five single-select questions linked to a passage and eight multiple-select questions. Students interpret ideas and algorithms in Bluebook.'],
 ['II','Create + writing','2 questions · 4 prompts',60,30,'Students submit their program, a video and a Personalized Project Reference in advance. The 60-minute written response in Bluebook concerns their own program. The project and responses together account for 30%.'],
 ['I','Multiple choice','42 questions',90,55,'Read Java and analyze code, including design decisions. Students complete this section digitally in Bluebook.'],
 ['II','Write Java','4 free responses',90,45,'Write Java to a specification in Bluebook. The four tasks cover methods and control structures, class design, ArrayList data analysis and a two-dimensional array. Students cannot run and debug their answers during the exam.'],
 ['P1','Computer systems','75 marks',105,50,'Written short-answer and structured questions on systems, topics 1–6. Students explain concepts and interpret technical diagrams and scenarios.'],
 ['P2','Algorithms & logic','75 marks',105,50,'Written algorithms, programming, databases and logic, topics 7–10. Coding answers normally use pseudocode. The 15-mark scenario also permits Python, Visual Basic or Java.'],
 ['P1','Theory','75 marks',90,50,'Written theory, sections 1–8. Explain systems and apply knowledge of hardware, networks, databases, security and related topics.'],
 ['P2','Problem solving','75 marks',120,50,'Written problem solving and programming, sections 9–12. Students construct solutions in Cambridge pseudocode and show how they design and test them.'],
 ['P3','Advanced theory','75 marks',90,25,'Written advanced theory over sections 13–20. Students explain systems and reason about algorithms and programming approaches.'],
 ['P4','Practical','75 marks',150,25,'Implement and test programs on a computer in console Java, Python or Visual Basic .NET. Submit code and testing evidence. Sections 19–20 apply, excluding low-level and declarative programming. No internet or email.']
];
const exams=[
 ['AP CSP','2027 · Bluebook','1–5',[0,1],'Allow nine hours of class time for the Create project, separate from the three-hour exam.','Balance broad conceptual work with building a program. Have students justify how their own design works, how they tested it and why their choices matter.','P9 · P11'],
 ['AP CSA','2027 · Bluebook','1–5',[2,3],'Bluebook is the digital exam application. Both sections use it. Students write code without an execution environment.','Pair frequent coding with timed work away from the Run button. Ask students to read specifications precisely, trace a boundary case and check their code by hand.','P10 · P11'],
 ['IGCSE','0478 · 2026–28','A*–G',[4,5],'Both papers are written and externally assessed. Neither allows calculators.','Alternate written explanations with programming. Practice precise terms, trace tables, SQL and logic diagrams. Make the scenario’s language choices explicit.','C1 · pp. 9, 25, 32'],
 ['AS','9618 · 2027–29','a–e',[6,7],'Both papers are written. Each counts for 50% of AS or 25% of the full A Level. Calculators are prohibited.','Give students time to explain systems, develop solutions on paper and check the details of Cambridge pseudocode. Pair written problems with practical programming.','C2 · pp. 11–12'],
 ['Full A Level','9618 · 2027–29','A*–E',[6,7,8,9],'The two additional papers occupy 240 minutes. All four papers count equally toward A Level. Calculators are prohibited.','Alongside written theory, rehearse independent implementation under time constraints. Students need to debug, run suitable tests and submit evidence of what those tests show.','C2 · pp. 11–12']
];
const duration=indices=>indices.reduce((sum,j)=>sum+parts[j][3],0);
function assessment(){
 const time=state.measure;
 return `<div class="spread exams">
 ${pageTitle('Assessment structure','What counts toward the result?',toggles('How to scale exam bars','measure',['Score weight','Exam time'],time))}
 <div class="exam-figure">
 <div class="exam-axis"><span>Exam</span><div class="ruler">${(time?['0','90','180','270','360','450 min']:['0','20','40','60','80','100%']).map(v=>`<span>${v}</span>`).join('')}</div><span>Exam time</span><span class="produce">Student response</span></div>
 ${exams.map(([name,sub,grade,idx],i)=>`<button data-action="exam" data-value="${i}" class="exam-track ${i<2?'ap':'cam'} ${time?'by-time':''}">
 <span class="exam-name"><b>${name}</b><small>${sub}</small></span>
 <span class="bar-field">
 ${idx.map((n,j)=>{
 let [no,title,count,mins,weight]=parts[n],score=i===4?25:weight,unit=time?mins*100/450:score;
 return `<span data-num="${no}" style="width:${unit}%" class="block tone${j}"><span class="blabel"><b>${time?mins+' min':score+'%'}</b> <span>${time?score+'%':mins+' min'}</span></span><span class="exam-what">${no} · ${title}</span></span>`
 }).join('')}</span>
 <span class="total"><span>${duration(idx)} <small>min</small></span>${icon('upRight',17)}</span><span class="produce">${outputs[i]}</span></button>`).join('')}
 </div>
 <div class="exam-notes"><div><span class="label orange">Outside the timed exam</span><p>AP CSP adds <b>9 hours in class</b> for Create. The project and written responses share the 30% weight.</p></div>
 <div><span class="label aqua">One quarter each</span><p>Papers 1 and 2 also count toward the full A Level. Paper 4 gives students 150 minutes to implement and test programs.</p></div>
 <button class="secondary" data-action="formats">Response formats ${icon('upRight',17)}</button></div>
 </div>`
}
actions.exam=i=>{
 state.exam=i;
 const [name,sub,grade,idx,point,teach,src]=exams[i];
 openPanel('Assessment · '+sub,name+'  /  '+duration(idx)+' minutes',`${toggles('Exam details','exam',exams.map(e=>e[0]),i)}
 <div class="exam-detail">${idx.map(k=>{
 let [p,title,count,mins,weight,desc]=parts[k];
 return `<div class="exam-part"><div class="${i<2?'orange':'aqua'}"><h3>${p} · ${title}</h3><span>${i===4?25:weight}% &nbsp;·&nbsp; ${mins} min</span></div><p><b>${count}.</b> ${desc}</p></div>`
 }).join('')}</div><p class="fine">${point}</p><div class="implication"><b>In class</b><span>${teach}</span></div>`,'exam-detail-panel',`<span class="fine">Reported scale &nbsp; <b>${grade}</b></span>${sourceBtn(src,i<2?1:2)}`)
};
actions.demands=()=>openPanel('Assessment · classroom implications','What must the student produce?',`<div class="demand-list">${['Build and explain','Write without running','Explain and trace','Design on paper','Implement and test'].map((v,i)=>`<div><div><small class="label ${i<2?'orange':'aqua'}">${exams[i][0]} · ${exams[i][2]}</small><h3>${v}</h3></div><p>${exams[i][5]}</p></div>`).join('')}</div><p class="fine">The reporting scales belong to different qualifications. Their grades cannot be converted directly from one system to the other.</p>`,'demands',`${sourceBtn('Exam sources & editions')}${jump('Compare responses',5)}`);
const diagnoses=[
 ['Read the task','What does “explain why” ask for?','Ask the learner to restate the question. They need to connect a property of compression to a consequence for the program. Clarify a key word bilingually if needed.','Restate the task without the prompt.'],
 ['Check the concept','Must every character come back?','Ask whether one missing character could change a program. If the learner thinks a nearly identical copy is enough, contrast what can be lost in an image with what must survive in a source file.','Explain what decompression must restore.'],
 ['Refine the wording','Can the learner name the consequence?','If the idea is sound, replace “things” with a precise noun and connect the mechanism to its consequence. A temporary sentence frame can help a learner express the link.','Remove the frame and answer independently.']
];
function writingSupport(){
 const [step,ask,desc,next]=diagnoses[state.writing];
 return `<div class="spread written">
 ${pageTitle('Assessment in the classroom','What makes an explanation precise?',responseSwitch())}
 <div class="prompt"><span class="label">Question</span><p>Explain why <strong>lossless compression</strong> is appropriate for a file containing source code.</p></div>
 <div class="workshop"><div class="sample">
 <div class="label">First attempt</div><blockquote class="weak">“It is better and doesn’t lose things.”</blockquote>
 <div class="label">A more precise response</div>
 <blockquote class="strong"><span class="answer-line">Lossless compression can reduce file size while allowing the original data to be <em>reconstructed exactly.</em></span>
 <span class="answer-line">This matters because missing or altered characters <em>could change the program or prevent it from running.</em></span></blockquote>
 <div class="answer-key"><span class="aqua">Mechanism</span>${icon('right',19)}<span class="orange">Consequence</span></div>
 </div>
 <div class="diagnosis"><div class="label">Where is the difficulty?</div>${toggles('Select the source of difficulty','writing',['Task','Concept','Expression'],state.writing)}
 <div class="review"><h3>${ask}</h3><p>${desc}</p><div class="next-action"><small class="label">Independent check</small>${next}</div></div></div></div>
 ${note('Illustrative question and responses. No student work or official marking scheme. &nbsp; '+smallLink('Data representation','domain','data-value="6"')+'',jump('Classroom support',8,'right','lesson=3'))}</div>`
}


// A short vocabulary layer for readers without a computing background.
const glossary=[
 [['Control flow','The order in which instructions run. A decision chooses a path. A loop repeats a group of instructions.'],['Procedure or method','A named set of instructions that can be used again. In Java, a method belongs to a class.'],['Parameter','A named input to a procedure, such as the score it should check.'],['Pseudocode','A way to write an algorithm in readable steps. Cambridge specifies how those steps should be written.']],
 [['Algorithm','A precise sequence of steps for solving a problem. A search finds an item, while a sort rearranges items in order.'],['Trace','Work through the steps of a given solution. A trace can show the state partway through, before the final answer.'],['Big O','A way to describe how an algorithm’s time or memory needs grow with the size of its input.'],['Graph search','A graph connects points with links. A* and Dijkstra are methods for finding paths through such connections.']],
 [['Array and ArrayList','An array holds positions in a fixed-size sequence. A Java ArrayList can grow or shrink. A two-dimensional array can represent a table.'],['Stack and queue','In a stack the most recent item comes out first, like the top of a pile. In a queue the earliest one comes out first.'],['Linked list and binary tree','A linked list connects items in a sequence. A binary tree branches, with at most two children at each point.'],['Abstract data type','A description of what operations a structure supports, such as adding and removing an item. Its implementation specifies how those operations work.']],
 [['Class and object','A class describes a kind of thing, such as a quiz. An object is one particular instance of it.'],['Encapsulation','Keep related information and operations together and control how the information can be accessed.'],['Inheritance','A more specialized class can build on the behavior of a more general class.'],['Polymorphism','The same operation can behave differently according to the object that receives it.']],
 [['Recursion','A solution handles part of a problem by calling itself on a smaller or simpler case.'],['Stopping case','A case the algorithm can answer directly, without asking itself another question.'],['Unwinding','Returning through earlier calls to finish the work each one left pending. A call stack keeps track of that work.']],
 [['Text file','A sequence of characters saved between runs of the program.'],['Sequential and random access','One approach goes through records in order. The other goes directly to a chosen location.'],['Hashing for file access','A calculation turns a record’s key into a candidate location for that record.'],['Exception handling','Instructions for responding when an operation cannot proceed normally.']],
 [['Binary and hexadecimal','Binary represents numbers using two digits. Hexadecimal uses sixteen symbols and can express groups of bits compactly.'],['Compression','Use a smaller representation of data. Lossless compression allows an exact reconstruction. Lossy compression discards some detail.'],['Floating point','A representation that combines significant digits with a scale factor. Its limited precision means some values must be rounded.']],
 [['CPU','The central processing unit carries out program instructions.'],['Instruction cycle','The processor fetches an instruction, decodes it and executes it.'],['Register','A small, fast storage location inside the processor.'],['Virtual machine','Software that provides an environment behaving like a computer for the programs running inside it.']],
 [['Boolean expression','A statement with a true or false result.'],['Logic gate','A building block of a circuit that applies a logical rule to its input signals.'],['Truth table','A table showing the output for each possible combination of inputs.'],['Circuit simplification','Finding a simpler arrangement with the same logical result.']],
 [['Operating system (OS)','Software that manages resources such as memory, processor time and files for running programs.'],['Compiler','A translator that turns source code into another form, such as instructions a machine can execute.'],['Virtual memory','An operating system technique that gives programs a view of memory separate from the physical storage behind it.'],['Formal grammar','Precise rules for which arrangements of symbols count as valid expressions or statements.']],
 [['Packet','One unit of information traveling through a network. A message can be split across many packets.'],['Topology','The arrangement of devices and connections in a network.'],['Protocol','Agreed rules that let systems exchange information.'],['Fault tolerance','The ability to keep working when part of a system fails.']],
 [['Privacy','Control over who may access and use personal information.'],['Integrity','Confidence that data remain accurate, consistent and free of unintended changes.'],['Validation and verification','Validation checks whether input meets rules. Verification checks it against the intended original.']],
 [['Relational database','Records are arranged in tables that can be connected using shared values.'],['Primary key','A field or set of fields that uniquely identifies one record.'],['SQL and joins','Structured Query Language lets people query and change data. A join brings related rows from different tables together.'],['Normalization','Organizing tables to avoid unnecessary duplication and inconsistent updates. Third normal form is one set of design rules.']],
 [['Dry run','Follow an algorithm by hand to find out what it would do.'],['Boundary test','Check what happens at the edge of an allowed range or immediately on either side of it.'],['Debugging','Find why behavior differs from what was intended, make a correction and test it.']],
 [['Digital divide','Differences in people’s access to digital tools and the ability to benefit from them.'],['Bias','A systematic tendency that can lead to unfair or unrepresentative outcomes.'],['Machine learning','Using examples to learn patterns that help a system make predictions or decisions.'],['Neural network','A model made of connected processing units that combine and transform inputs.']]
];
actions.words=i=>openPanel('Domain '+pad(i+1)+' · '+mapRows[i][0],'Key terms',`<div class="word-grid">${glossary[i].map(([term,def])=>`<div><h3>${term}</h3><p>${def}</p></div>`).join('')}</div>`,'word-panel',`<button class="text-link" data-action="domain" data-value="${i}">${icon('left',17)} Return to ${mapRows[i][0].toLowerCase()}</button>`);

