// Resize the rendered block in its actual Obsidian pane without changing the saved percentage.
function applyDashboardWidth(root, percent) {
  Object.assign(root.style,{width:'',maxWidth:'',marginLeft:'',marginRight:''});
  const pane=root.closest('.view-content');
  if(!pane||pane.clientWidth<700)return;
  const width=Math.round(pane.clientWidth*percent/100);
  Object.assign(root.style,{width:width+'px',maxWidth:'none',marginLeft:'0px',marginRight:'0px'});
  const center=pane.getBoundingClientRect().left+(pane.clientLeft||0)+(pane.clientWidth-width)/2;
  root.style.marginLeft=Math.round(center-root.getBoundingClientRect().left)+'px';
}
function watchDashboardWidth(root, apply) {
  let owner=null,pane=null,observer=null,frame=null,active=true;
  const disconnect=()=>{
    observer?.disconnect();observer=null;
    owner?.removeEventListener('resize',queue);
    owner=null;pane=null;
  };
  const measure=()=>{
    if(!active)return;
    const nextOwner=root.ownerDocument?.defaultView??null;
    const nextPane=root.closest('.view-content');
    if(nextOwner!==owner||nextPane!==pane){
      disconnect();owner=nextOwner;pane=nextPane;
      owner?.addEventListener('resize',queue);
      if(owner?.ResizeObserver){observer=new owner.ResizeObserver(queue);observer.observe(pane??root);}
    }
    apply();
  };
  function queue(){
    if(!active)return;
    const win=root.ownerDocument?.defaultView;
    if(!win?.requestAnimationFrame){measure();return;}
    if(frame?.win===win)return;
    if(frame)frame.win.cancelAnimationFrame(frame.id);
    frame={win,id:win.requestAnimationFrame(()=>{frame=null;measure();})};
  }
  const onMigrate=root.onWindowMigrated?.(queue);
  const onInsert=root.onNodeInserted?.(queue);
  measure();
  return {queue,dispose(){
    active=false;
    if(frame)frame.win.cancelAnimationFrame(frame.id);
    frame=null;
    disconnect();
    onMigrate?.();
    onInsert?.();
  }};
}
