'use strict';
// All scripts are classic scripts and share one local document. No network requests.
const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2,'0');
const sceneNames=["Overview", "Curriculum architecture", "Knowledge map", "Five comparisons", "Assessment structure", "Exam responses", "Learning ecosystem", "Learning resources", "Classroom practice", "Runestone feedback", "Leitner flashcards", "Yuque collaboration", "What changes / What transfers", "Discussion"];
const ids=["overview", "curriculum", "knowledge", "comparisons", "assessment", "writing", "teaching", "resources", "classroom", "feedback", "retention", "yuque", "transfer", "discussion"];
const chapterIntro=["Two questions for the discussion", "Independent AP courses and Cambridge stages", "15 domains, five columns and a focused view", "From tracing to implementing", "Weights, duration and response formats", "Writing Java and explaining a concept", "Four connected teaching practices", "My website, study guides and visualizers", "String Scramble in 40 minutes", "How a test informs the next lesson", "Recall, language and review intervals", "From a private error log to a shared resource", "New demands and familiar teaching routines", "A question for the department"];
const paths={
 right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4m7-7-7 7 7 7',upRight:'M5 19 19 5M6 5h13v13',down:'M5 9l7 7 7-7',next:'m9 5 7 7-7 7',plus:'M12 4v16M4 12h16',close:'M5 5l14 14M19 5 5 19',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',shrink:'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6',
 compare:'M2 5h8v14H2zm12 0h8v14h-8z',check:'M4 13l5 5L20 6',
 learn:'M2 7l10-4 10 4-10 4-10-4Zm0 5 10 4 10-4M2 17l10 4 10-4',clock:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M12 6v6l4 2',
 student:'M16 7a4 4 0 1 0-8 0 4 4 0 1 0 8 0ZM4 21v-2a8 6 0 1 1 16 0v2',people:'M15 20v-2a6 5 0 1 0-12 0v2m9-13a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm4-3a3 3 0 0 1 0 6m2 4q4 1 4 6',
 practice:'M4 3h16v13H4ZM8 21h8m-4 0v-5m-4-5 3-3 2 2 3-3',
 message:'M3 3h18v14H10l-6 4v-4H3ZM7 8h10M7 12h6',cards:'m2 6 3 15 15-3M7 3h15v12H7zm3 4h6m-6 4h4',
 loop:'M21 10A9 9 0 0 0 5 6L3 9m0-6v6h6m-6 5a9 9 0 0 0 16 4l2-3m0 6v-6h-6',
 settings:'M4 7h7m4 0h5M4 17h3m4 0h9M15 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0M11 17a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.5',
 map:'m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6 3V6',
 code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
 target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0m-4 0a5 5 0 1 1-10 0 5 5 0 1 1 10 0m-5 0h.01',
 write:'m3 21 5-1L21 7l-4-4L4 16Zm11-15 4 4M12 21h9',file:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h6',
 stack:'M3 4h18v6H3zm0 10h18v6H3zm4-7h1m-1 10h1',
 bulb:'M9 17v-1q-8-9 0-13a7 7 0 0 1 9 9l-3 4v1zm1 4h4',
};
const icon=(name,n=18)=>`<svg class="icon" width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const smallLink=(title,act,attr='',sym='upRight')=>`<button class="text-link" data-action="${act}" ${attr}>${title} ${icon(sym,16)}</button>`;
const jump=(title,id,sym='right',setting='')=>`<button class="text-link" data-go="${id}" data-view="${setting}">${title} ${icon(sym,16)}</button>`;
const sourceBtn=(title,group=0)=>`<button class="source-btn" data-action="sources" data-value="${group}">${icon('book',15)}${title}</button>`;
const toggles=(label,key,items,sel)=>`<div class="switch" role="group" aria-label="${label}">${items.map((x,i)=>`<button data-switch="${key}" data-value="${i}" aria-pressed="${i===sel}">${x}</button>`).join('')}</div>`;
const pageTitle=(over,title,extra='')=>`<div class="page-title"><div><div class="kicker">${over}</div><h1>${title}</h1></div>${extra}</div>`;
const note=(left,right='')=>`<div class="note"><div>${left}</div>${right}</div>`;
const state={scene:0,zoom:0,response:0,subject:0,focus:0,domain:0,exam:0,measure:0,writing:0,mode:0,resource:0,lesson:0,minute:2,scaffold:0,feed:0,review:0,retain:0,source:0,};
const actions={};
const panel=$('#panel');
const stage=$('#stage');
function openPanel(label,title,body,style='',buttons=''){
 const open=panel.open;
 panel.className=style;
 panel.innerHTML=`<div class="dialog-wrap"><div class="dialog-head"><div><div class="kicker">${label}</div><h2 id="panel-title">${title}</h2></div><button class="circle x" aria-label="Close" title="Close (Esc)" data-action="close">${icon('close',20)}</button></div><div class="dialog-body">${body}</div>${buttons?`<div class="dialog-foot">${buttons}</div>`:''}</div>`;
 if(!open)panel.showModal();
 panel.scrollTop=0;
 panel.querySelector('.x').focus({preventScroll:true});
}
actions.close=()=>panel.close();
actions.index=()=>{
 const link=i=>`<button data-go="${i}" class="chapter-link ${i===state.scene?'here':''}"><span>${pad(i+1)}</span><div><b>${sceneNames[i]}</b><small>${chapterIntro[i]}</small></div>${icon('upRight',16)}</button>`;
 const group=(heading,color,items)=>`<section><h3 class="label ${color}">${heading}</h3>${items.map(link).join('')}</section>`;
 openPanel('AP & Cambridge Computer Science','Explore chapters',`<div class="index-grid">${group('01 / Curricula & assessment','orange',[0,1,2,3,4,5])}${group('02 / Teaching & learning','aqua',[6,7,8,9,10,11])}</div><div class="end-index"><h3 class="label blue">03 / Synthesis</h3>${link(12)}${link(13)}</div>`,'index',`<div class="shortcuts"><kbd>←</kbd><kbd>→</kbd> Move <kbd>C</kbd> Chapters <kbd>F</kbd> Full screen <kbd>Esc</kbd> Close</div>${smallLink('Sources & editions','sources')}`)
};
function showSources(group=0){
 state.source=group;
 const titles=['Editions','College Board','Cambridge','Teaching materials'];
 let body=`<div class="source-tabs">${toggles('Source group','source',titles,group)}</div>`;
 if(group===0)body+=`<div class="editions">
 <p class="intro">The atlas compares the 2027 Advanced Placement (AP) exams with Cambridge IGCSE 0478 for 2026–28 and AS & A Level 9618 for 2027–29. Cambridge years refer to exams. Choose the syllabus for the intended entry year.</p>
 <div class="edition"><h3>What the map shows</h3><p>Official requirements supply the topics, assessment formats and component weights. The 15 domains, short comparisons and teaching implications are editorial interpretations. These examples show where the courses intersect. The qualifications and grades have no direct equivalence.</p></div>
 <div class="edition"><h3>AP editions</h3><p>Computer Science Principles uses the Fall 2023 framework. Computer Science A uses the four-unit Fall 2025 framework. A course and exam description (CED) gives the detailed requirements.</p></div>
 <div class="edition"><h3>Cambridge editions</h3><p>The International General Certificate of Secondary Education (IGCSE) uses 0478 version 6. Advanced Subsidiary (AS) and Advanced (A) Level use 9618 version 3. “A2” means the additional A Level material. Full A Level includes AS content. </p></div>
 <div class="edition"><h3>Teaching evidence</h3><p>Examples draw on the teacher’s public resources, descriptions of practice and a lesson plan. The classroom designs illustrate choices and intended outcomes. Suggestions for Cambridge are possible adaptations.</p></div>
 <h3 class="label aqua">Later editions · outside the comparison</h3>
 <div class="edition"><h3>AP CSP · 2027–28 school year</h3><p>The redesign preview outlines four required units on program design, selection and iteration, abstraction, and the internet, data and AI. It also includes an optional unassessed unit, required AI labs and an AI Create Project. The final CED, exact timings and weights were pending at this snapshot. Use the new specifications for 2028 when available. [P5, P6]</p></div>
 <div class="edition"><h3>IGCSE · 2029–31 exams</h3><p>Paper-based 0478 moves to Python 3.10 or later for programming responses, moves digital logic to Paper 1 and expands AI and networking. Students trace three new algorithms on given data (binary search, insertion sort and merge sort) alongside linear search and bubble sort. For all except insertion sort, they describe the steps and compare features and efficiency. Big O notation is not required. Only linear search and bubble sort must be constructed using a flowchart or implemented in Python (9.3.6–9.3.10, 10.3.4). Each paper retains 105 minutes, 75 marks and 50%. Calculators are permitted only on Paper 2. The separate digital 0265 route launches in 2029 with a coding environment. [C3–C5]</p></div>
 </div>`;
 else body+=`<p class="source-cap">The atlas works offline. Links marked with an arrow open the original source online.</p>${sources[group-1].map(([id,name,info,url])=>`<${url?'a href="'+url+'" target="_blank" rel="noopener noreferrer"':'div'} class="source-row"><span>${id}</span><div><b>${name}</b><small>${info}</small></div>${url?icon('upRight',16):''}</${url?'a':'div'}>`).join('')}`;
 openPanel('Reference register · 15 December 2026','Sources & editions',body,'references');
}
actions.sources=showSources;
