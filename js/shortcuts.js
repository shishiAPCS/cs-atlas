// Forward presentation shortcuts, including when opened directly from disk.
if(parent!==window)document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
 if(e.target.closest('input,textarea,select,[contenteditable]'))return;
 if(['ArrowLeft','ArrowRight','Home','End','PageUp','PageDown','c','C','?','f','F'].includes(e.key)){
  e.preventDefault();
  parent.postMessage({type:'atlas-key',key:e.key},location.protocol==='file:'?'*':location.origin);
 }
});
