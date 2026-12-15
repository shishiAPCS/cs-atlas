'use strict';
const nav=$('#nav'),tools=$('#tools'),foot=$('#foot');
const sections=[['Overview',0],['Curriculum',1],['Knowledge map',2],['Assessment',4],['Teaching',6],['Synthesis',12]];
const last=sceneNames.length-1;
nav.innerHTML=sections.map(([name,i])=>`<button data-go="${i}">${name}</button>`).join('');
function setTools(){
 const full=document.fullscreenElement||document.webkitFullscreenElement;
 tools.innerHTML=`<button data-action="sources" class="book" title="Sources and syllabus editions">${icon('book',18)} <span>Sources</span></button><button class="mobile-menu" data-action="index" aria-label="Explore chapters">${icon('grid',20)}</button><i class="divider"></i><button data-action="full" class="expand" title="${full?'Exit full screen':'Full screen'} (F)" aria-label="${full?'Exit full screen':'Full screen'}">${icon(full?'shrink':'expand',19)}</button>`;
}
setTools();
actions.full=async()=>{
 try{
  if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else {const root=document.documentElement;await (root.requestFullscreen||root.webkitRequestFullscreen).call(root);}
 }catch(e){openPanel('Viewing options','Full screen',`<p>This browser needs its own full-screen command. On macOS, use View → Enter Full Screen or press Control + Command + F.</p>`)}
};
for(const key of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(key,setTools);
function render(changed=false,focusQuery=''){
 const i=state.scene;
 if(changed){
  if(panel.open)panel.close();
  stage.className='scene-'+ids[i]+' enter';
  Array.from(nav.children).forEach((el,j)=>{if((i>=12?5:i>=6?4:i>=4?3:i>=2?2:i)===j)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
  foot.innerHTML=`<div class="progress"><div class="counter">${pad(i+1)} <span>/</span> <span>${sceneNames.length}</span></div><div class="ticks">${sceneNames.map((name,j)=>`<button data-go="${j}" title="${pad(j+1)} · ${name}" aria-label="${name}" ${i===j?'aria-current="step"':''} class="${i>j?'past':''}"></button>`).join('')}</div></div>
  <button class="keyhelp" data-action="index" title="Chapter index and keyboard shortcuts (C)">${i===0?'<kbd>←</kbd><kbd>→</kbd> Chapters':icon('grid',15)+' All chapters'}</button>
  <div class="paged"><span class="next-label" data-go="${i===last?0:i+1}" aria-hidden="true">${i===last?'Back to overview':sceneNames[i+1]}</span><button class="circle" data-go="${i-1}" title="Previous chapter (←)" aria-label="Previous chapter" ${i===0?'disabled':''}>${icon('left',19)}</button>
   <button class="forward circle" aria-label="${i===last?'Back to overview':'Next chapter, '+sceneNames[i+1]}" data-go="${i===last?0:i+1}" title="${i===last?'Back to start':'Next chapter (→)'}">${icon(i===last?'loop':'right',20)}</button></div>`;
  $('#announcement').textContent='Chapter '+(i+1)+' of '+sceneNames.length+'. '+sceneNames[i];
  document.title= (i===0?'AP & Cambridge Computer Science':sceneNames[i])+' · CS Atlas';
 }
 const scenes=[cover,architecture,knowledge,comparisons,assessment,writing,ecosystem,resources,classroom,feedback,retention,yuque,transfer,discussion];
 stage.innerHTML=scenes[i]();
 if(changed){
   stage.scrollTop=0;stage.scrollLeft=0;
   if(document.activeElement!==document.body)stage.focus({preventScroll:true});
 }else if(focusQuery){const el=stage.querySelector(focusQuery);if(el)el.focus({preventScroll:true});}
}
stage.addEventListener('animationend',e=>{if(e.target===stage)stage.classList.remove('enter')});
function go(i){
 if(!(i>=0&&i<=last))return;
 if(i===state.scene&&panel.open){panel.close();render(false);return}
 state.scene=i;render(true);
 if(location.hash!=='#'+ids[i]){
  try{history.pushState(null,'','#'+ids[i])}catch(e){location.hash=ids[i]}
 }
}
const route=()=>{const dest=Math.max(0,ids.indexOf(location.hash.slice(1)));if(dest!==state.scene||!stage.className){state.scene=dest;render(true)}};
window.addEventListener('hashchange',route);
window.addEventListener('popstate',route);
document.addEventListener('click',e=>{
 const b=e.target.closest('button, .next-label');
 if(!b||b.disabled)return;
 let {go:target,action,switch:key,value='0'}=b.dataset,n=Number(value);
 if(target!==undefined){
  if(b.dataset.view){
   const [field,option]=b.dataset.view.split('=');
   if(Object.prototype.hasOwnProperty.call(state,field))state[field]=Number(option);
  }
  return go(+target);
 }
 if(key){
  const resizing=key==='measure'&&state.measure!==n&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const previous=resizing?Array.from(stage.querySelectorAll('.block'),v=>v.style.width):null;
  state[key]=n;
  if(key==='source')return showSources(n);
  if(key==='subject')return actions.subject(n);
  if(key==='exam')return actions.exam(n);
  render(false,`[data-switch="${key}"][data-value="${value}"]`);
  if(previous)stage.querySelectorAll('.block').forEach((el,k)=>{
   if(!el.animate)return;
   el.animate([{width:previous[k]},{width:el.style.width}],{duration:500,easing:'cubic-bezier(.2,.65,.25,1)'});
  });
 }else if(action)actions[action](n,b);
});
panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
 if(panel.open){
  if(e.key==='Escape'){e.preventDefault();panel.close();return}
  if(panel.classList.contains('domain-detail')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();actions.domain((state.domain+(e.key==='ArrowLeft'?14:1))%15)}
  return;
 }
 switch(e.key){
  case 'ArrowRight':case 'PageDown':e.preventDefault();go(state.scene+1);break;
  case 'ArrowLeft':case 'PageUp':e.preventDefault();go(state.scene-1);break;
  case 'Home':e.preventDefault();go(0);break;
  case 'End':e.preventDefault();go(last);break;
  case 'f':case 'F':actions.full();break;
  case 'c':case 'C':case '?':actions.index();break;
 }
});
route();
