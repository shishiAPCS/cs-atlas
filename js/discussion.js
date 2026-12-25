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
 <div class="agenda">${[[1,'What do students learn?','Curriculum'],[4,'How is their knowledge assessed?','Assessment'],[5,'How do I support their learning?','Teaching']].map(([id,h,p],i)=>`<button data-go="${id}"><small>0${i+1}</small><span><strong>${h}</strong><span>${p}</span></span>${icon('right',22)}</button>`).join('')}</div>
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
sources[2].splice(12,0,
 ['T13','Unit 4.16 · Recursion','Call stack illustration from the bilingual study guide','https://shishiapcs.github.io/csa-4-16-recursion/'],
 ['T14','Pixel Roster Picker','Public demo linked from the participation guide','https://shishiapcs.github.io/pixel-roster-picker/'],
 ['T15','Runestone Instructor Guide · Assignment editor','Public screenshot of the ActiveCode authoring process','https://github.com/RunestoneInteractive/InstructorGuide/blob/master/assets/Figures/createActiveCode.png'],
 ['T16','Runestone Instructor Guide · Exercise preview','Public exercise example from the guide, shown in Python','https://github.com/RunestoneInteractive/InstructorGuide/blob/master/_sources/WritingExercises/Figures/preview_rst.png']);
