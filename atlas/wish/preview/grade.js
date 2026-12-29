/* Codex 2026-12-30 JST. Repaint the frozen instant without changing the random seed. */
window.atmosphere82=function(track,layer){
 return (ms,soft)=>{
  if(layer.original83===!soft)return;
  layer.original83=!soft;layer.repaint83?.()
 }
};
