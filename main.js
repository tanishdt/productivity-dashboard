"use strict";var Rt=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var ke=Object.getOwnPropertyNames;var Se=Object.prototype.hasOwnProperty;var xe=(i,r)=>{for(var e in r)Rt(i,e,{get:r[e],enumerable:!0})},Ee=(i,r,e,t)=>{if(r&&typeof r=="object"||typeof r=="function")for(let a of ke(r))!Se.call(i,a)&&a!==e&&Rt(i,a,{get:()=>r[a],enumerable:!(t=De(r,a))||t.enumerable});return i};var Me=i=>Ee(Rt({},"__esModule",{value:!0}),i);var He={};xe(He,{default:()=>Ft});module.exports=Me(He);var P=require("obsidian");var z=["work","free","vacation","off"],L={work:"Work day",free:"Free day",vacation:"Vacation",off:"Off day"},nt=["today","stats","graph","types","heatmap","days","data"],kt=1,Kt={prodFolder:"Productivity Logs",weekStart:1,dashboardWidthPct:75,prodTargetPct:70,prodStreakMinPct:50,prodEssentialsMin:120,productivity:{},dataVersion:kt};var Z=require("obsidian");function Gt(i,r){let e="## Edit history",t=i.replace(/\s*$/,"");return i.includes(e)?`${t}
${r}
`:`${t}

${e}

${r}
`}function Ut(i,r){return"```"+i+`
id: `+r+"\n```"}function qt(i){let r=i.match(/^\s*id\s*:\s*["']?([A-Za-z0-9_-]+)["']?\s*$/im);return r?r[1]:null}function Xt(i){return i.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"productivity"}function Zt(i,r,e){var c,l,v;let t=new Set(r),a=h=>[...new Set(h.filter(u=>t.has(u)))],n=a((c=i==null?void 0:i.order)!=null?c:[]),s=r.filter(h=>!n.includes(h));for(let h of s){let u=r.indexOf(h),g=u>0?r[u-1]:null,m=g?n.indexOf(g):-1;g&&m===-1?n.push(h):n.splice(m+1,0,h)}let o=a((l=i==null?void 0:i.hidden)!=null?l:[]),d=i!=null&&i.half?a(i.half):[...e];if(i!=null&&i.half)for(let h of s)e.includes(h)&&!d.includes(h)&&d.push(h);let p={};for(let h of r){let u=(v=i==null?void 0:i.spans)==null?void 0:v[h];p[h]=u!==void 0?Jt(u):d.includes(h)?6:12}return{order:n,hidden:o,half:r.filter(h=>p[h]===6&&n.includes(h)),spans:p}}var Pe=[3,4,6,8,9,12];function Jt(i){let r=12;for(let e of Pe)Math.abs(e-i)<Math.abs(r-i)&&(r=e);return r}function Nt(i,r,e){let t=Jt(e),a={...i.spans,[r]:t};return{...i,spans:a,half:i.order.filter(n=>a[n]===6)}}function Ot(i,r,e){let t=[...i.order],a=t.indexOf(r);if(a<0)return i;let n=a+e;for(;n>=0&&n<t.length&&i.hidden.includes(t[n]);)n+=e;return n<0||n>=t.length?i:([t[a],t[n]]=[t[n],t[a]],{...i,order:t})}function Qt(i,r,e){let t=[...i.order],a=t.indexOf(r),n=t.indexOf(e);return a<0||n<0||a===n?i:(t.splice(a,1),t.splice(n,0,r),{...i,order:t})}var Te=(i,r)=>i.includes(r)?i.filter(e=>e!==r):[...i,r];function te(i,r){return{...i,hidden:Te(i.hidden,r)}}var St=i=>String(i).padStart(2,"0");function w(i){return`${i.getFullYear()}-${St(i.getMonth()+1)}-${St(i.getDate())}`}function at(i){return`${St(i.getHours())}:${St(i.getMinutes())}`}function B(i,r){return new Date(i.getFullYear(),i.getMonth(),i.getDate()+r)}function st(i,r){let e=(i.getDay()-r+7)%7;return B(i,-e)}function gt(i){let[r,e,t]=i.split("-").map(Number);return Math.round(Date.UTC(r,e-1,t)/864e5)}function ee(i,r){let e=[];for(let t=i-1;t>=0;t--){let a=B(r,-t);e.push({key:w(a),date:a})}return e}function _t(i,r){return r<=0?null:Math.round((i-r)/r*100)}function It(i){let r=/^(\d{1,2}):(\d{2})$/.exec((i!=null?i:"").trim());if(!r)return null;let e=Number(r[1]),t=Number(r[2]);return e>23||t>59?null:e*60+t}function vt(i,r="m"){var a,n;let e=i.trim().toLowerCase();if(!e)return null;let t=/^(\d+):(\d{1,2})$/.exec(e);return t?Number(t[1])*60+Number(t[2]):(t=/^(\d+(?:\.\d+)?)$/.exec(e),t?Math.round(Number(t[1])*(r==="h"?60:1)):(t=/^(?:(\d+(?:\.\d+)?)\s*h(?:ours?|rs?)?)?\s*(?:(\d+)\s*m(?:in(?:ute)?s?)?)?$/.exec(e),t&&(t[1]!==void 0||t[2]!==void 0)?Math.round(Number((a=t[1])!=null?a:0)*60+Number((n=t[2])!=null?n:0)):null))}function x(i){let r=Math.max(0,Math.round(i)),e=Math.floor(r/60),t=r%60;return e===0?`${t}m`:t===0?`${e}h`:`${e}h ${String(t).padStart(2,"0")}m`}function ot(i,r){return{date:i,dayType:"work",wake:"",sleep:"",extraSleepMin:0,screenMin:null,screenAfterMidnightMin:0,productiveScreenMin:0,productiveMin:null,essentialsMin:r,urgentMin:0,note:""}}function re(i){const elapsed=pdElapsedMinutes(i);return elapsed===null?null:Math.max(0,elapsed-Math.max(0,i.extraSleepMin))}function ae(i){let r=re(i);return r===null?null:Math.max(0,r-Math.max(0,i.essentialsMin)-Math.max(0,i.urgentMin))}function se(i){if(i.dayType!=="work"||i.productiveMin===null)return null;let r=ae(i);return r===null||r<=0?null:i.productiveMin/r}const PD_DEFAULT_HEATMAP_RANGES=Object.freeze([30,50,70,80]);
function pdValidHeatmapRanges(ranges){
  return Array.isArray(ranges)&&ranges.length===4&&ranges.every((n,i)=>Number.isInteger(n)&&n>0&&n<=100&&(i===0||n>ranges[i-1]));
}
function pdHeatmapRangeText(ranges,index){
  if(index===0)return `<${ranges[0]}%`;
  if(index===ranges.length)return `${ranges[index-1]}%+`;
  return `${ranges[index-1]}% to <${ranges[index]}%`;
}
function Le(i,ranges=PD_DEFAULT_HEATMAP_RANGES){let r=Math.round(i*1e3)/10;return r>=ranges[3]?"dark-green":r>=ranges[2]?"green":r>=ranges[1]?"yellow":r>=ranges[0]?"red":"dark-red"}var R={"dark-red":"Very bad day",red:"Bad day",yellow:"Average day",green:"Good day","dark-green":"Excellent day"},O={"dark-red":"hsl(0 72% 34%)",red:"#F87171",yellow:"hsl(45 93% 50%)",green:"hsl(142 65% 42%)","dark-green":"hsl(152 72% 24%)"},oe=["dark-red","red","yellow","green","dark-green"];var C={work:"hsl(217 91% 62%)",free:"hsl(262 83% 66%)",vacation:"hsl(174 66% 42%)",off:"hsl(215 12% 55%)"};function $(i,ranges){let r=i.dayType==="work",e=se(i);return{awake:r?re(i):null,available:r?ae(i):null,productive:r?i.productiveMin:null,screen:r?i.screenMin:null,unproductiveScreen:r?i.unproductiveScreenMin??null:null,screenMinusProductive:r&&i.screenMin!==null&&i.productiveMin!==null?i.screenMin-i.productiveMin:null,fraction:e,rating:e===null?null:Le(e,ranges)}}var ne=i=>{let r=i.trim();return r?`"${r.length>40?r.slice(0,37)+"...":r}"`:"(empty)"},Y=i=>i===null?"(empty)":x(i);function de(i,r){let e=[],t=(a,n,s,o)=>{n!==s&&e.push({text:`${a}: ${n} \u2192 ${s}`,overwrite:o})};return t("date",i.date,r.date,!0),t("day type",L[i.dayType],L[r.dayType],!0),t("wake-up",i.wake||"(empty)",r.wake||"(empty)",!!i.wake),t("sleep",i.sleep||"(empty)",r.sleep||"(empty)",!!i.sleep),t("bedtime date",pdSleepOffset(i.sleepDayOffset)===null?"(inferred)":pdBedDate(i),pdSleepOffset(r.sleepDayOffset)===null?"(inferred)":pdBedDate(r),pdSleepOffset(i.sleepDayOffset)!==null),t("extra sleep",Y(i.extraSleepMin),Y(r.extraSleepMin),i.extraSleepMin>0),t("screen time",Y(i.screenMin),Y(r.screenMin),i.screenMin!==null),t("after-midnight screen time",x(i.screenAfterMidnightMin??0),x(r.screenAfterMidnightMin??0),(i.screenAfterMidnightMin??0)>0),t("productive screen time",x(i.productiveScreenMin??0),x(r.productiveScreenMin??0),(i.productiveScreenMin??0)>0),t("productive time",Y(i.productiveMin),Y(r.productiveMin),i.productiveMin!==null),t("essentials",Y(i.essentialsMin),Y(r.essentialsMin),!0),t("urgent & unplanned work",Y(i.urgentMin),Y(r.urgentMin),i.urgentMin>0),t("note",ne(i.note),ne(r.note),i.note.trim()!==""),e}function Ht(i,r,e){let t=$(i),a=n=>n===null?"":n;return{dashboard:r,date:i.date,daytype:i.dayType,wake:i.wake,sleep:i.sleep,sleep_day_offset:pdSleepOffset(i.sleepDayOffset)??"",extra_sleep_min:i.extraSleepMin,screen_min:a(i.screenMin),screen_after_midnight_min:i.screenAfterMidnightMin??0,productive_screen_min:i.productiveScreenMin??0,productive_min:a(i.productiveMin),essentials_min:i.essentialsMin,urgent_min:i.urgentMin,note:i.note,awake_min:a(t.awake),available_min:a(t.available),productive_pct:t.fraction===null?"":Math.round(t.fraction*100),verdict:t.rating?R[t.rating]:"",edited:e}}function ce(i,r,e=!1){let t=["---"];for(let[a,n]of Object.entries(Ht(i,r,e)))t.push(`${a}: ${a==="date"?n:typeof n=="string"?JSON.stringify(n):n}`);return t.push("---","",""),t.join(`
`)}var yt=i=>{if(i===""||i===null||i===void 0)return null;let r=Number(i);return Number.isFinite(r)&&r>=0?Math.round(r):null},ie=i=>typeof i=="string"&&It(i)!==null?i.trim():"";function le(i){var e,t,a,n;if(!i||typeof i.dashboard!="string"||!i.dashboard||!z.includes(i.daytype))return null;let r=i.date instanceof Date?w(i.date):String((e=i.date)!=null?e:"").slice(0,10);return/^\d{4}-\d{2}-\d{2}$/.test(r)?{dashboardId:i.dashboard,date:r,dayType:i.daytype,wake:ie(i.wake),sleep:ie(i.sleep),sleepDayOffset:pdSleepOffset(i.sleep_day_offset),extraSleepMin:(t=yt(i.extra_sleep_min))!=null?t:0,screenMin:yt(i.screen_min),screenAfterMidnightMin:yt(i.screen_after_midnight_min)??0,productiveScreenMin:yt(i.productive_screen_min)??0,productiveMin:yt(i.productive_min),essentialsMin:(a=yt(i.essentials_min))!=null?a:0,urgentMin:(n=yt(i.urgent_min))!=null?n:0,note:i.note?String(i.note):"",edited:i.edited===!0}:null}function U(i,r,e){let t=r?w(r):"",a=e?w(e):"9999-99-99",n={productiveMin:0,availableMin:0,screenMin:0,workDays:0,ratedDays:0,fraction:null,days:0},s=0;for(let o of i){if(o.date<t||o.date>a||(n.days++,o.dayType!=="work"))continue;let d=$(o);d.productive!==null&&(n.productiveMin+=d.productive,n.workDays++),d.screen!==null&&(n.screenMin+=d.screen),d.fraction!==null&&d.available!==null&&d.productive!==null&&(n.availableMin+=d.available,s+=d.productive,n.ratedDays++)}return n.fraction=n.availableMin>0?s/n.availableMin:null,n}function pe(i,r,e){let t=st(r,e),a=gt(w(r))-gt(w(t))+1,n=B(t,-7);return{cur:U(i,t,r),prev:U(i,n,B(n,a-1))}}function ue(i,r){let e=new Date(r.getFullYear(),r.getMonth(),1),t=new Date(r.getFullYear(),r.getMonth()-1,1),a=new Date(r.getFullYear(),r.getMonth(),0).getDate(),n=new Date(r.getFullYear(),r.getMonth()-1,Math.min(r.getDate(),a));return{cur:U(i,e,r),prev:U(i,t,n)}}function he(i,r,e){let t=r?w(r):"",a=e?w(e):"9999-99-99";return z.map(n=>{let s=i.filter(o=>o.dayType===n&&o.date>=t&&o.date<=a);return{type:n,days:s.length,fraction:n==="work"?U(s,null,null).fraction:null}})}function Vt(i,r,e){let t=new Map(i.map(l=>[l.date,l]));if(t.size===0)return{current:0,best:0};let a=Math.min(...[...t.keys()].map(gt)),n=gt(w(r)),s=l=>{let v=w($e(l)),h=t.get(v);if(!h)return"break";if(h.dayType!=="work")return"skip";let u=se(h);return u!==null&&Math.round(u*1e3)/10>=Math.round(e*1e3)/10?"counts":"break"},o=0,d=n;for(s(d)==="break"&&(d-=1);d>=a;d--){let l=s(d);if(l==="break")break;l==="counts"&&o++}let p=0,c=0;for(let l=a;l<=n;l++){let v=s(l);v==="break"?l!==n&&(c=0):v==="counts"&&(c++,c>p&&(p=c))}return{current:o,best:p}}function $e(i){let r=new Date(i*864e5);return new Date(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate())}var Ce=i=>{let r=String(i);return/[",\n\r]/.test(r)?`"${r.replace(/"/g,'""')}"`:r},Fe=["date","day_type","wake","sleep","awake_min","extra_sleep_min","screen_min","productive_min","essentials_min","urgent_min","available_min","productive_pct","screen_minus_productive_min","verdict","note","edited","productive_screen_min","unproductive_screen_min","sleep_date"];function Wt(i){let r=[Fe.join(",")],e=t=>t===null?"":t;for(let t of i){let a=$(t);r.push([t.date,t.dayType,t.wake,t.sleep,e(a.awake),t.extraSleepMin,e(t.screenMin),e(t.productiveMin),t.essentialsMin,t.urgentMin,e(a.available),a.fraction===null?"":Math.round(a.fraction*100),e(a.screenMinusProductive),a.rating?R[a.rating]:"",t.note,t.edited?"true":"false",t.productiveScreenMin??0,e(a.unproductiveScreen),pdBedDate(t)].map(Ce).join(","))}return r.join(`
`)+`
`}var Ae={today:"Today",stats:"Overview",graph:"Productive time",types:"Day types",heatmap:"Activity",days:"Days",data:"Data"},ge=["graph","types"],Re=(i,r)=>"```"+i+`
id: `+r+"\n```";function zt(i,r=nt){return r.map(e=>`## ${Ae[e]}

${Re("productivity-"+e,i)}
`).join(`
`)}var ye=i=>{let r=i.match(/^\s*id\s*:\s*["']?([A-Za-z0-9_-]+)["']?\s*$/im);return r?r[1]:null};function ve(i){let r=0;return{text:i.replace(/```productivity-dashboard[ \t]*\n([\s\S]*?)```/g,(t,a)=>{let n=ye(a);return n?(r++,zt(n).replace(/\n+$/,`
`)):t}),count:r}}function me(i){var n;let r=new Map,e=/```productivity-(today|stats|graph|types|heatmap|days|data)[ \t]*\n([\s\S]*?)```/g,t;for(;(t=e.exec(i))!==null;){let s=ye(t[2]);if(!s)continue;let o=(n=r.get(s))!=null?n:new Set;o.add(t[1]),r.set(s,o)}let a=[];for(let[s,o]of r){let d=nt.filter(p=>!o.has(p));d.length&&a.push({id:s,missing:d})}return a}var xt=class{constructor(r,e,t){this.app=r;this.getSettings=e;this.notify=t;this.days=new Map}rootPrefix(){return(0,Z.normalizePath)(this.getSettings().prodFolder)+"/"}folderFor(r){return(0,Z.normalizePath)(`${this.getSettings().prodFolder}/${r}`)}pathFor(r,e){return(0,Z.normalizePath)(`${this.folderFor(r)}/${e}.md`)}inRoot(r){return r.startsWith(this.rootPrefix())}async ensureFolder(r){let e=(0,Z.normalizePath)(r);if(this.app.vault.getAbstractFileByPath(e))return;let t="";for(let a of e.split("/"))t=t?`${t}/${a}`:a,this.app.vault.getAbstractFileByPath(t)||await this.app.vault.createFolder(t)}fileFor(r){let e=this.app.vault.getAbstractFileByPath(r);return e instanceof Z.TFile?e:null}reindexAll(){this.days.clear();for(let r of this.app.vault.getMarkdownFiles()){if(!this.inRoot(r.path))continue;let e=this.parse(r);e&&this.days.set(r.path,e)}this.notify()}upsertFromCache(r){if(!this.inRoot(r.path))return;let e=this.parse(r);if(e)this.days.set(r.path,e);else if(!this.days.delete(r.path))return;this.notify()}drop(r){this.days.delete(r)&&this.notify()}moved(r,e){let t=this.days.get(e);t?(this.days.delete(e),t.path=r.path,this.days.set(r.path,t),this.notify()):r instanceof Z.TFile&&this.upsertFromCache(r)}parse(r){var t;let e=le((t=this.app.metadataCache.getFileCache(r))==null?void 0:t.frontmatter);return e?{...e,path:r.path}:null}list(r){return[...this.days.values()].filter(e=>e.dashboardId===r).sort((e,t)=>e.date<t.date?1:e.date>t.date?-1:0)}get(r,e){var t;return(t=this.list(r).find(a=>a.date===e))!=null?t:null}async create(r,e){await this.ensureFolder(this.folderFor(r));let t=this.pathFor(r,e.date);if(this.app.vault.getAbstractFileByPath(t))throw new Error(`A note already exists at ${t}`);await this.app.vault.create(t,ce(e,r,!1));let a={...e,path:t,dashboardId:r,edited:!1};return this.days.set(t,a),this.notify(),a}async save(r,e,t,a="all"){if(!e)return await this.create(r,t),!0;let n=de(e,t);if(n.length===0)return!1;let s=this.fileFor(e.path);if(!s)throw new Error("Day note not found");let o=e.path;if(t.date!==e.date){if(o=this.pathFor(r,t.date),this.app.vault.getAbstractFileByPath(o))throw new Error(`There is already a record for ${t.date}. Edit that day instead.`);await this.app.fileManager.renameFile(s,o)}let d=a==="all"?n:n.filter(c=>c.overwrite),p=e.edited||d.length>0;if(await this.app.fileManager.processFrontMatter(s,c=>{for(let[l,v]of Object.entries(Ht(t,r,p)))c[l]=v}),d.length>0){let c=new Date,l=`- ${w(c)} ${at(c)} \u2014 ${d.map(v=>v.text).join("; ")}`;await this.app.vault.process(s,v=>Gt(v,l))}return this.days.delete(e.path),this.days.set(o,{...t,path:o,dashboardId:r,edited:p}),this.notify(),!0}async remove(r){let e=this.fileFor(r.path);e&&await this.app.fileManager.trashFile(e),this.days.delete(r.path),this.notify()}};var H=require("obsidian");var q=require("obsidian");var Bt="http://www.w3.org/2000/svg";var Ne=i=>[3,4,6,8,9,12].reduce((r,e)=>Math.abs(e-i)<Math.abs(r-i)?e:r,12);function fe(i){let r=i.getHours();return r<5?"Burning the midnight oil":r<12?"Good morning":r<17?"Good afternoon":"Good evening"}function Yt(i,r){return w(i)===w(r)?"Today":w(i)===w(B(r,-1))?"Yesterday":i.toLocaleDateString(void 0,{weekday:"long",day:"numeric",month:"short"})}function ft(i){let[r,e,t]=i.split("-").map(Number);return new Date(r,e-1,t)}// Resize the rendered block in its actual Obsidian pane without changing the saved percentage.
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

var Et=class extends q.MarkdownRenderChild{constructor(e,t){super(e);this.full=t;this.editing=!1;this.dragging=null;this.justChanged=null}applyWidth(e=this.widthValue()){if(this.full)applyDashboardWidth(this.containerEl,e)}renderToolbar(e){let t=e.createDiv("pd-toolbar");if(this.editing)t.createSpan({cls:"pd-muted",text:"Drag the handle to move, drag the right edge or use \u2153 \xBD \u2154 Full to resize. Saved automatically."}),t.createEl("button",{cls:"pd-link",text:"Reset layout"}).addEventListener("click",()=>this.resetLayout()),t.createEl("button",{cls:"mod-cta pd-done",text:"Done"}).addEventListener("click",()=>{this.editing=!1,this.render()});else{let a=t.createDiv("pd-width");a.setAttribute("title","How much of the window the dashboard uses on wide screens"),(0,q.setIcon)(a.createSpan("pd-customize-icon"),"move-horizontal"),a.createSpan({cls:"pd-muted",text:"Width"});let n=c=>{if(!Number.isFinite(c))return;let l=Math.min(100,Math.max(50,Math.round(c)));l!==this.widthValue()&&this.setWidth(l)},s=a.createEl("button",{cls:"pd-step",text:"\u2212",attr:{"aria-label":"Narrower"}}),o=a.createEl("input",{type:"text",cls:"pd-width-input",attr:{inputmode:"numeric",maxlength:"3","aria-label":"Dashboard width in percent (50 to 100)"}});o.value=String(this.widthValue()),a.createSpan({cls:"pd-muted",text:"%"});let d=a.createEl("button",{cls:"pd-step",text:"+",attr:{"aria-label":"Wider"}});o.addEventListener("change",()=>{let c=Number(o.value.replace(/[^0-9]/g,""));Number.isFinite(c)&&c>0?n(c):o.value=String(this.widthValue())}),o.addEventListener("keydown",c=>{c.key==="Escape"&&(o.value=String(this.widthValue()))}),s.addEventListener("click",()=>n(this.widthValue()-5)),d.addEventListener("click",()=>n(this.widthValue()+5));let p=t.createEl("button",{cls:"pd-link pd-customize"});(0,q.setIcon)(p.createSpan("pd-customize-icon"),"layout-dashboard"),p.createSpan({text:"Customize layout"}),p.addEventListener("click",()=>{this.editing=!0,this.render()})}}renderEditBar(e,t,a){let n=a.hidden.includes(t),s=a.spans[t],o=e.createDiv("pd-edit-bar"),d=o.createSpan({cls:"pd-grip",attr:{draggable:"true",title:"Drag to move"}});(0,q.setIcon)(d,"grip-vertical"),d.addEventListener("dragstart",u=>{this.dragging=t,window.setTimeout(()=>e.addClass("is-dragging"),0),u.dataTransfer&&(u.dataTransfer.setData("text/plain",t),u.dataTransfer.effectAllowed="move")}),d.addEventListener("dragend",()=>{this.dragging=null,e.removeClass("is-dragging")}),o.createSpan({cls:"pd-edit-name",text:this.names()[t]+(n?" (hidden)":"")});let p=o.createDiv({cls:"pd-sizes",attr:{role:"group","aria-label":"Block width"}});for(let[u,g]of[[4,"\u2153"],[6,"\xBD"],[8,"\u2154"],[12,"Full"]])p.createEl("button",{cls:"pd-size"+(s===u?" is-on":""),text:g,attr:{title:`Width: ${g}`,"aria-pressed":String(s===u)}}).addEventListener("click",()=>{this.justChanged=t,this.change(f=>Nt(f,t,u))});let c=o.createDiv("pd-edit-btns"),l=(u,g,m)=>{let f=c.createEl("button",{cls:"pd-icon-btn",attr:{"aria-label":g,title:g}});(0,q.setIcon)(f,u),f.addEventListener("click",m)};l("chevron-up","Move up",()=>{this.justChanged=t,this.change(u=>Ot(u,t,-1))}),l("chevron-down","Move down",()=>{this.justChanged=t,this.change(u=>Ot(u,t,1))}),l(n?"eye":"eye-off",n?"Show":"Hide",()=>this.change(u=>te(u,t))),e.addEventListener("dragover",u=>{this.dragging&&this.dragging!==t&&(u.preventDefault(),e.addClass("is-drop"))}),e.addEventListener("dragleave",()=>e.removeClass("is-drop")),e.addEventListener("drop",u=>{u.preventDefault(),e.removeClass("is-drop");let g=this.dragging;this.dragging=null,g&&g!==t&&(this.justChanged=g,this.change(m=>Qt(m,g,t)))});let v=e.createDiv({cls:"pd-resize",attr:{title:"Drag to resize","aria-label":"Resize block"}}),h=v.createSpan("pd-resize-badge");v.addEventListener("pointerdown",u=>{u.preventDefault(),v.setPointerCapture(u.pointerId);let g=this.containerEl.clientWidth,m=e.getBoundingClientRect().left,f=a.spans[t];e.addClass("is-resizing");let k=M=>{let W=(M.clientX-m)/g*12;f=Ne(W),e.style.setProperty("--span",String(f)),h.setText(`${Math.round(f/12*100)}%`)},D=()=>{v.removeEventListener("pointermove",k),v.removeEventListener("pointerup",D),v.removeEventListener("pointercancel",D),e.removeClass("is-resizing"),f!==a.spans[t]&&(this.justChanged=t,this.change(M=>Nt(M,t,f)))};v.addEventListener("pointermove",k),v.addEventListener("pointerup",D),v.addEventListener("pointercancel",D),k(u)})}chip(e,t,a){let n=e.createSpan("pd-chip");return n.style.setProperty("--c",a),n.createSpan("pd-dot").style.background=a,n.createSpan({text:t}),n}ring(e,t="of today's goal"){let n=2*Math.PI*26,s=Math.max(0,Math.min(1,e)),o=document.createElementNS(Bt,"svg");o.setAttribute("viewBox","0 0 64 64"),o.setAttribute("class","pd-ring"+(e>=1?" is-done":"")),o.setAttribute("role","img"),o.setAttribute("aria-label",`${Math.round(e*100)}% ${t}`);let d=l=>{let v=document.createElementNS(Bt,"circle");return v.setAttribute("cx","32"),v.setAttribute("cy","32"),v.setAttribute("r",String(26)),v.setAttribute("class",l),v};o.appendChild(d("pd-ring-track"));let p=d("pd-ring-bar");p.setAttribute("stroke-dasharray",String(n)),p.setAttribute("stroke-dashoffset",String(n*(1-s))),p.setAttribute("transform","rotate(-90 32 32)"),o.appendChild(p);let c=document.createElementNS(Bt,"text");return c.setAttribute("x","32"),c.setAttribute("y","37"),c.setAttribute("text-anchor","middle"),c.setAttribute("class","pd-ring-text"),c.textContent=`${Math.min(100,Math.round(e*100))}%`,o.appendChild(c),o}sectionRects(){let e=new Map;return this.containerEl.querySelectorAll(":scope > .pd-section").forEach(t=>{t.dataset.sec&&e.set(t.dataset.sec,t.getBoundingClientRect())}),e}playMoves(e){var a;if((a=window.matchMedia)!=null&&a.call(window,"(prefers-reduced-motion: reduce)").matches)return;this.containerEl.querySelectorAll(":scope > .pd-section").forEach(n=>{let s=n.dataset.sec,o=s?e.get(s):void 0;if(!s||!o||typeof n.animate!="function")return;let d=n.getBoundingClientRect(),p=o.left-d.left,c=o.top-d.top,l=d.width?o.width/d.width:1;Math.abs(p)<1&&Math.abs(c)<1&&Math.abs(l-1)<.01||n.animate([{transform:`translate(${p}px, ${c}px) scaleX(${l})`,transformOrigin:"0 0"},{transform:"none",transformOrigin:"0 0"}],{duration:360,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})});let t=this.justChanged?this.containerEl.querySelector(`:scope > .pd-section[data-sec="${this.justChanged}"]`):null;t&&typeof t.animate=="function"&&t.animate([{boxShadow:"0 0 0 0 hsl(217 91% 62% / 0.55)"},{boxShadow:"0 0 0 10px hsl(217 91% 62% / 0)"}],{duration:600,easing:"ease-out"})}tile(e,t){var d,p;let a=e.createDiv({cls:`pd-card pd-tile pd-c-${t.color}`+(t.hot?" is-hot":"")});if(t.onEdit){let c=a.createEl("button",{cls:"pd-icon-btn pd-tile-edit",attr:{"aria-label":(d=t.editLabel)!=null?d:"Edit"}});(0,q.setIcon)(c,"pencil"),c.addEventListener("click",t.onEdit)}let n=a.createDiv("pd-tile-head"),s=n.createSpan("pd-tile-icon");(0,q.setIcon)(s,t.icon),n.createSpan({cls:"pd-tile-label",text:t.label}),a.createDiv({cls:"pd-tile-value",text:t.value});let o=a.createDiv("pd-tile-sub");if(t.delta!==void 0&&t.delta!==null){let c=t.delta>=0;o.createSpan({cls:"pd-delta "+(c?"is-up":"is-down"),text:`${c?"\u25B2":"\u25BC"} ${Math.abs(t.delta)}%`}),o.createSpan({text:` ${(p=t.deltaLabel)!=null?p:""}`})}else o.setText(t.sub);t.extra&&a.createDiv({cls:"pd-tile-sub",text:t.extra})}};var Q=require("obsidian"),J=class extends Q.Modal{constructor(e,t,a,n,s,o){super(e);this.heading=t;this.placeholder=a;this.initial=n;this.cta=s;this.onSubmit=o}onOpen(){this.titleEl.setText(this.heading);let e=this.initial,t=this.contentEl.createEl("input",{type:"text",cls:"pd-input"});t.value=this.initial,t.placeholder=this.placeholder,t.addEventListener("input",()=>e=t.value);let a=()=>{let n=e.trim();n&&(this.close(),this.onSubmit(n))};t.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),a())}),new Q.Setting(this.contentEl).addButton(n=>n.setButtonText(this.cta).setCta().onClick(a)).addButton(n=>n.setButtonText("Cancel").onClick(()=>this.close())),window.setTimeout(()=>t.focus(),0)}onClose(){this.contentEl.empty()}},dt=class extends Q.Modal{constructor(e,t,a,n,s){super(e);this.heading=t;this.message=a;this.cta=n;this.onConfirm=s}onOpen(){this.titleEl.setText(this.heading),this.contentEl.createEl("p",{text:this.message}),new Q.Setting(this.contentEl).addButton(e=>e.setButtonText(this.cta).setWarning().onClick(()=>{this.close(),this.onConfirm()})).addButton(e=>e.setButtonText("Cancel").onClick(()=>this.close()))}onClose(){this.contentEl.empty()}},Mt=class extends Q.FuzzySuggestModal{constructor(e,t,a,n="Choose a productivity dashboard"){super(e);this.items=t;this.onPick=a;this.setPlaceholder(n)}getItems(){return this.items}getItemText(e){return e.name}onChooseItem(e){this.onPick(e)}};var E=require("obsidian");
// A transfer is stored once, on the wake-day note. Its next local calendar day
// owns those minutes in the phone total; its wake day owns them in this dashboard.
function screenDateOffset(date, delta) {
  const [year,month,day]=date.split('-').map(Number);
  const local=new Date(year,month-1,day+delta,12);
  return [local.getFullYear(),String(local.getMonth()+1).padStart(2,'0'),String(local.getDate()).padStart(2,'0')].join('-');
}
function screenBreakdown(record, previous) {
  const raw=record?.screenMin ?? null;
  const extra=record?.screenAfterMidnightMin ?? 0;
  const prior=previous?.screenAfterMidnightMin ?? 0;
  const productive=record?.productiveScreenMin ?? 0;
  const total=raw===null||raw<prior?null:raw+extra-prior;
  return {raw,extra,prior,productive,total,unproductive:total===null||productive>total?null:total-productive};
}
function validateScreenChange(original, record, previous, next, oldPrevious) {
  const moved=original && original.date!==record.date;
  if(moved && (original.screenAfterMidnightMin || oldPrevious?.screenAfterMidnightMin))
    throw new Error("Clear this day's linked overnight screen time before changing its date.");
  const {raw,extra,prior,productive,total}=screenBreakdown(record,previous);
  const productiveChanged=productive!==(original?.productiveScreenMin??0);
  if(productiveChanged&&(!Number.isSafeInteger(productive)||productive<0||productive>2880))
    throw new Error("Enter productive screen time between 0 and 48 hours.");
  if(total!==null&&productive>total&&(moved||productiveChanged||raw!==(original?.screenMin??null)||extra!==(original?.screenAfterMidnightMin??0)))
    throw new Error("Productive screen time cannot exceed adjusted screen time.");
  if(moved||raw!==(original?.screenMin??null)){
    if(raw!==null&&(!Number.isSafeInteger(raw)||raw<0||raw>1440))
      throw new Error("Enter a phone total between 0 and 24 hours.");
    if(raw!==null&&raw<prior)
      throw new Error("The phone total cannot be lower than the time that belongs to the previous day.");
  }
  if(moved||extra!==(original?.screenAfterMidnightMin??0)){
    if(!Number.isSafeInteger(extra)||extra<0||extra>1440)
      throw new Error("Enter overnight screen time between 0 and 24 hours.");
    if(next?.screenMin!=null&&extra>next.screenMin)
      throw new Error("Overnight time cannot exceed the following calendar day's phone total. Check its total first.");
    const following=screenBreakdown(next,record);
    if(following.total!==null&&following.productive>following.total)
      throw new Error("This overnight adjustment would leave less screen time than the following day logged as productive.");
  }
}

class PDScreenTimeModal extends E.Modal {
  constructor(app, plugin, id, day, trigger) {
    super(app); Object.assign(this,{plugin,id,day,trigger,saving:false});
  }
  onOpen(){
    const el=this.contentEl;
    this.titleEl.setText('Unproductive screen time · '+this.day);
    const initial=this.plugin.getScreenBreakdown(this.id,this.day);
    const prev=screenDateOffset(this.day,-1), next=screenDateOffset(this.day,1);
    const fields=[
      ['raw','Total screen time',initial.raw,'Copy the unadjusted total shown on your phone for this date.'],
      ['extra','Extra screen time for this day',initial.extra,'After-midnight use before you slept. Your phone counts it under '+next+'.'],
      ['prior','Screen time that belongs to the previous day',initial.prior,'The part of this date’s phone total that belongs to '+prev+'.'],
      ['productive','Productive screen time',initial.productive,'Only the part of this day’s adjusted screen time spent productively. This is separate from total productive time.'],
    ];
    const inputs={};
    const preview=el.createDiv({cls:'pd-screen-preview',attr:{'aria-live':'polite'}});
    const status=el.createDiv({cls:'setting-item-description',attr:{role:'status'}});
    const error=el.createDiv({cls:'pd-screen-error',attr:{role:'alert'}});
    const form=el.createEl('form');
    const parse=(raw,key)=>{
      const str=raw.trim();
      if(!str)return key==='raw'?null:0;
      const value=vt(str,'h');
      if(value===null||!Number.isSafeInteger(value)||/^\d+:/.test(str)&&!/^\d+:[0-5]?\d$/.test(str))
        throw new Error('Use a duration like 2h, 2:30, or 90m.');
      return value;
    };
    function refreshPreview(){
      try{
        const raw=parse(inputs.raw.value,'raw'),extra=parse(inputs.extra.value,'extra'),prior=parse(inputs.prior.value,'prior');
        const productive=parse(inputs.productive.value,'productive');
        const {total,unproductive}=screenBreakdown({screenMin:raw,screenAfterMidnightMin:extra,productiveScreenMin:productive},{screenAfterMidnightMin:prior});
        const label='Unproductive screen time: ';
        preview.setText(raw===null?label+'enter the phone total':total===null?label+'check the previous-day amount':unproductive===null?label+'productive time exceeds '+x(total)+' adjusted':label+x(unproductive)+' ('+x(total)+' adjusted − '+x(productive)+' productive)');
      }catch{preview.setText('Unproductive screen time: check the entered durations');}
    }
    for(const [key,label,value,desc] of fields){
      const row=form.createDiv('pd-screen-option');
      row.createEl('label',{text:label,cls:'pd-screen-label',attr:{for:'pd-screen-'+key}});
      const control=row.createDiv('pd-screen-control');
      const input=control.createEl('input',{type:'text',cls:'pd-input',attr:{'aria-label':label,id:'pd-screen-'+key,placeholder:'e.g. 2h or 2:30'}});
      inputs[key]=input;
      input.value=value===null||value===0&&key!=='raw'?'':x(value);
      input.addEventListener('input',()=>{status.setText('');error.setText('');refreshPreview();});
      if(key==='prior'){
        const button=control.createEl('button',{type:'button',text:'Fetch',attr:{'aria-label':'Fetch overnight screen time from the previous day'}});
        button.addEventListener('click',()=>{
          const saved=this.plugin.getScreenBreakdown(this.id,this.day).prior;
          input.value=saved?x(saved):'';
          status.setText(saved?'Fetched '+x(saved)+' from '+prev+'.':'No overnight screen time is saved for '+prev+'.');
          error.setText('');refreshPreview();
        });
      }
      row.createDiv({cls:'setting-item-description',text:desc});
    }
    const actions=form.createDiv('pd-screen-actions');
    const save=actions.createEl('button',{type:'submit',cls:'mod-cta',text:'Save'});
    const cancel=actions.createEl('button',{type:'button',text:'Cancel'});
    cancel.addEventListener('click',()=>{if(!this.saving)this.close();});
    const submit=async e=>{
      e.preventDefault();
      if(this.saving)return;
      const edits={};
      for(const [key,label] of fields){
        try{
          const v=parse(inputs[key].value,key);
          if(v!==initial[key])edits[key]=v;
        }catch(err){error.setText(label+': '+err.message);inputs[key].focus();return;}
      }
      this.saving=save.disabled=cancel.disabled=true;
      try{await this.plugin.saveScreenFields(this.id,this.day,edits);this.close();}
      catch(err){error.setText(err.message);}
      finally{this.saving=save.disabled=cancel.disabled=false;}
    };
    form.addEventListener('submit',submit);
    refreshPreview();
    inputs.raw.focus();
  }
  onClose(){this.contentEl.empty();if(this.trigger?.isConnected)this.trigger.focus();}
}

// Keep legacy records stable until someone edits bedtime. New entries save a
// calendar-day offset, rather than trying to fit all sessions into 24 hours.
function pdSleepOffset(value) {
  return value === 0 || value === 1 ? value : null;
}

function pdSuggestSleepOffset(wake, sleep) {
  const from = It(wake), to = It(sleep);
  if (to === null) return 0;
  if (from === null) return to < 360 ? 1 : 0;
  if (to <= from) return 1;
  // Both clocks can be in the early morning, e.g. a shift that ends the
  // following morning. Show the guess rather than making it irreversible.
  return to < 360 && to - from <= 240 ? 1 : 0;
}

function pdElapsedMinutes(record) {
  const from = It(record.wake), to = It(record.sleep);
  if (from === null || to === null) return null;
  const offset = pdSleepOffset(record.sleepDayOffset);
  if (offset === null && from === to) return null;
  const elapsed = to - from + 1440 * (offset ?? Number(to < from));
  return elapsed > 0 ? elapsed : null;
}

function pdBedDate(record) {
  if (It(record.sleep) === null) return '';
  const offset = pdSleepOffset(record.sleepDayOffset);
  const elapsed = pdElapsedMinutes(record);
  if (offset === null && elapsed === null) return '';
  return screenDateOffset(record.date, offset ?? Number(It(record.sleep) < It(record.wake)));
}

function pdBedtimeFields(parent, record, onChange) {
  const fields = parent.createDiv('pd-bedtime-fields');
  const timeLabel = fields.createEl('label', {text:'Bedtime'});
  const time = timeLabel.createEl('input', {cls:'pd-input', attr:{type:'time','aria-label':'Bedtime'}});
  time.value = record().sleep;
  const dateLabel = fields.createEl('label', {text:'Bedtime date'});
  const date = dateLabel.createEl('select', {attr:{'aria-label':'Bedtime date'}});
  const auto = date.createEl('option',{attr:{value:'auto'}});
  const same = date.createEl('option',{attr:{value:'0'}});
  const next = date.createEl('option',{attr:{value:'1'}});
  date.value = String(pdSleepOffset(record().sleepDayOffset) ?? 'auto');
  const status = parent.createEl('p',{cls:'pd-bedtime-status',attr:{'aria-live':'polite'}});
  const read = () => ({
    sleep:time.value,
    sleepDayOffset:time.value ? (date.value === 'auto' ? pdSuggestSleepOffset(record().wake,time.value) : Number(date.value)) : null
  });
  const refresh = () => {
    const r = record(), chosen = read();
    const nextDate = screenDateOffset(r.date,1);
    auto.setText('Auto: '+ (pdSuggestSleepOffset(r.wake,time.value) ? 'Next day' : 'Same day'));
    same.setText('Same day · '+r.date);
    next.setText('Next day · '+nextDate);
    if (!chosen.sleep) return status.setText('Choose a time or leave it blank to clear bedtime.');
    const elapsed = pdElapsedMinutes({...r,...chosen});
    status.setText('Bedtime: '+pdBedDate({...r,...chosen})+
      (elapsed !== null ? ' · '+x(elapsed)+' elapsed before extra sleep' :
        (It(r.wake) === null ? ' · Add a wake-up time to calculate hours.' : ' · Bedtime must be after wake-up.')));
  };
  const changed = () => { onChange?.(read()); refresh(); };
  time.addEventListener('input',changed);
  date.addEventListener('change',changed);
  refresh();
  return {read,refresh,time,isAuto:()=>date.value==='auto'};
}

var PDBedtimeModal = class extends E.Modal {
  constructor(app, plugin, id, day, trigger) {
    super(app); Object.assign(this,{plugin,id,day,trigger,saving:false});
  }
  onOpen() {
    const root = this.contentEl;
    this.titleEl.setText('Went to sleep · '+this.day);
    root.createEl('p',{cls:'setting-item-description',text:'This entry stays under the date you woke up. Check which date you went to sleep.'});
    const form = root.createEl('form');
    const current = () => this.plugin.days.get(this.id,this.day) ?? ot(this.day,this.plugin.prodEssentialsMin(this.id));
    const fields = pdBedtimeFields(form,current);
    const error = form.createDiv({cls:'pd-screen-error',attr:{role:'alert'}});
    const buttons = form.createDiv('pd-screen-actions');
    const cancel = buttons.createEl('button',{text:'Cancel',attr:{type:'button'}});
    const save = buttons.createEl('button',{text:'Save',cls:'mod-cta',attr:{type:'submit'}});
    cancel.addEventListener('click',()=>{if(!this.saving)this.close();});
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      if(this.saving)return;
      this.saving=save.disabled=cancel.disabled=true;
      try { await this.plugin.saveBedtime(this.id,this.day,fields.read()); this.close(); }
      catch(err) { error.setText(err.message); fields.time.focus(); }
      finally { this.saving=save.disabled=cancel.disabled=false; }
    });
    fields.time.focus();
  }
  onClose() { this.contentEl.empty(); if(this.trigger.isConnected)this.trigger.focus(); }
};

function pdValidateBedtime(record) {
  if (pdSleepOffset(record.sleepDayOffset) !== null && It(record.wake) !== null &&
      It(record.sleep) !== null && pdElapsedMinutes(record) === null) {
    throw new Error('Bedtime must be after wake-up. Choose Next day if you went to sleep after midnight.');
  }
}

var tt="\u2013",ct=i=>i===null?tt:x(i);function bt(i,r,e,t,a,n){new E.Setting(i).setName(r).setDesc(e).addText(s=>{s.setPlaceholder(a==="h"?"e.g. 2h 30m or 2.5":"e.g. 45m or 45"),s.setValue(t===null?"":x(t)),s.onChange(o=>{if(!o.trim())return n(null);let d=vt(o,a);n(d===null?void 0:d)})})}var Pt=class extends E.Modal{constructor(e,t,a,n,s){super(e);this.plugin=t;this.dashId=a;this.original=n;this.invalid=new Set;this.draft=n?{...n}:ot(s!=null?s:w(new Date),t.prodEssentialsMin(a))}onOpen(){this.modalEl.addClass("pd-day-modal"),this.draw()}draw(){let e=this.contentEl;e.empty();let t=this.draft;this.titleEl.setText(this.original?`Edit ${this.original.date}`:"Add a day"),e.createEl("p",{cls:"setting-item-description",text:this.original?"Changes are saved with a note in the day that records what it was before.":"Pick the day and what kind of day it was."}),new E.Setting(e).setName("Date").addText(n=>{n.inputEl.type="date",n.setValue(t.date).onChange(s=>s&&(t.date=s,this.bedtimeFields?.refresh(),this.updatePreview()))});let a=e.createDiv("pd-type-pick");for(let n of z){let s=a.createEl("button",{cls:"pd-type-btn"+(t.dayType===n?" is-active":"")});s.style.setProperty("--c",C[n]),s.createSpan("pd-dot").style.background=C[n],s.createSpan({text:L[n]}),s.addEventListener("click",()=>{t.dayType=n,this.draw()})}if(t.dayType==="work"){new E.Setting(e).setName("Woke up at").addText(s=>{s.inputEl.type="time",s.setValue(t.wake).onChange(o=>{t.wake=o,this.bedtimeFields?.isAuto()&&this.bedtimeDirty&&Object.assign(t,this.bedtimeFields.read()),this.bedtimeFields?.refresh(),this.updatePreview()})}),this.bedtimeFields=pdBedtimeFields(e,()=>t,update=>{this.bedtimeDirty=true;Object.assign(t,update);this.updatePreview()});let n=(s,o)=>d=>{d===void 0?this.invalid.add(s):(this.invalid.delete(s),o(d)),this.updatePreview()};bt(e,"Extra sleep","Naps or sleeping in during the day. Taken off your hours awake.",t.extraSleepMin,"m",n("extra sleep",s=>t.extraSleepMin=s!=null?s:0)),bt(e,"Phone screen time","Use the phone’s unadjusted calendar-day total. Edit overnight and productive screen time from the Unproductive screen time button on the dashboard.",t.screenMin,"h",n("screen time",s=>t.screenMin=s)),bt(e,"Productive time","Saved manual time. Automatic modes use tracker sessions instead; changing this value does not edit those sessions.",t.productiveMin,"h",n("productive time",s=>t.productiveMin=s)),bt(e,"Essentials","Eating, bathing, chores. Taken off your productive hours available.",t.essentialsMin,"h",n("essentials",s=>t.essentialsMin=s!=null?s:0)),bt(e,"Urgent & Unplanned Work","Optional. Sudden important work that ate into your day. Also taken off your productive hours available.",t.urgentMin,"h",n("urgent work",s=>t.urgentMin=s!=null?s:0)),e.createDiv({cls:"pd-preview"}),this.updatePreview()}else e.createEl("p",{cls:"pd-muted",text:"Only work days are tracked. Times you entered earlier stay in the note, but they are ignored while this is not a work day."});new E.Setting(e).setName("Note").addText(n=>{n.setValue(t.note).onChange(s=>t.note=s)}),new E.Setting(e).addButton(n=>n.setButtonText("Save").setCta().onClick(()=>void this.save())).addButton(n=>n.setButtonText("Cancel").onClick(()=>this.close()))}updatePreview(){let e=this.contentEl.querySelector(".pd-preview");if(!e)return;e.empty();let t=$(this.plugin.projectDay(this.dashId,this.draft)),a=(s,o)=>{let d=e.createDiv("pd-preview-row");return d.createSpan({cls:"pd-muted",text:s}),d.createSpan({text:o}),d};a("Hours awake",ct(t.awake)),a("Productive hours available",ct(t.available)),a("Unproductive screen time",ct(t.unproductiveScreen));let n=a("Productive %",t.fraction===null?"Fill in wake, sleep and productive time":`${Math.round(t.fraction*100)}% \xB7 ${R[t.rating]}`);t.rating&&n.style.setProperty("--c",O[t.rating])}async save(){let e=this.draft;if(!e.date)return void new E.Notice("Pick a date.");if(e.dayType==="work"&&this.invalid.size>0)return void new E.Notice(`Could not read: ${[...this.invalid].join(", ")}. Try 2h 30m or 90m.`);try{let t=await this.plugin.applyDayEdit(this.dashId,this.original,e);new E.Notice(t?"Day saved.":"Nothing changed."),this.close()}catch(t){console.error(t),new E.Notice(t.message)}}onClose(){this.contentEl.empty()}},Tt=class extends E.Modal{constructor(e,t,a){super(e);this.plugin=t;this.dashId=a;this.query="";this.sortKey="date";this.asc=!1}onOpen(){this.modalEl.addClass("pd-data-modal"),this.render()}rows(){let e=this.query.trim().toLowerCase(),t=this.plugin.effectiveDays(this.dashId).filter(record=>record.date<=this.plugin.viewDay(this.dashId));e&&(t=t.filter(o=>{let d=$(o).rating;return[o.date,L[o.dayType],o.note,d?R[d]:""].join(" ").toLowerCase().includes(e)}));let a=this.asc?1:-1,n=this.sortKey,s=o=>o===null?-1:o;return[...t].sort((o,d)=>{let p=$(o),c=$(d),l=0;return n==="date"?l=o.date<d.date?-1:o.date>d.date?1:0:n==="type"?l=z.indexOf(o.dayType)-z.indexOf(d.dayType)||(o.date<d.date?-1:1):n==="productive"?l=s(p.productive)-s(c.productive):n==="pct"?l=s(p.fraction)-s(c.fraction):l=s(p.unproductiveScreen)-s(c.unproductiveScreen),l*a})}render(){let{contentEl:e}=this;e.empty();let t=this.plugin.getProd(this.dashId);e.createEl("h2",{text:`${t.name}: data through ${this.plugin.viewDay(this.dashId)}`});let a=e.createDiv("pd-data-bar"),n=a.createEl("input",{type:"text",cls:"pd-data-search"});n.placeholder="Search date, day type, verdict or note",n.value=this.query,n.addEventListener("input",()=>{this.query=n.value,this.renderTable(p,c)}),a.createEl("button",{text:"Copy CSV"}).addEventListener("click",()=>{navigator.clipboard.writeText(Wt(this.rows())).then(()=>new E.Notice("CSV copied to the clipboard."),()=>new E.Notice("Could not copy. Use Save CSV instead."))}),a.createEl("button",{cls:"mod-cta",text:"Save CSV to vault"}).addEventListener("click",()=>void this.saveCsv());let p=e.createDiv("pd-data-wrap").createEl("table",{cls:"pd-data-table"}),c=e.createDiv("pd-data-foot");this.renderTable(p,c)}renderTable(e,t){e.empty(),t.empty();let a=this.rows(),n=e.createEl("thead").createEl("tr"),s=[["Date","date"],["Day type","type"],["Wake",null],["Sleep",null],["Awake",null],["Unproductive screen time","screen"],["Productive","productive"],["Available",null],["%","pct"],["Verdict",null],["Note",null]];for(let[p,c]of s){let l=n.createEl("th",{text:p});c&&(l.addClass("is-sortable"),this.sortKey===c&&l.setText(p+(this.asc?" \u25B2":" \u25BC")),l.addEventListener("click",()=>{this.sortKey===c?this.asc=!this.asc:(this.sortKey=c,this.asc=c==="type"),this.render()}))}let o=e.createEl("tbody");for(let p of a){let c=$(p),l=o.createEl("tr");l.createEl("td",{text:p.date}),l.createEl("td",{text:L[p.dayType]});let v=p.dayType==="work";l.createEl("td",{text:v&&p.wake||tt}),l.createEl("td",{text:v&&p.sleep?(pdBedDate(p)?p.sleep+" · "+pdBedDate(p):p.sleep):tt}),l.createEl("td",{text:ct(c.awake)}),l.createEl("td",{text:ct(c.unproductiveScreen)}),l.createEl("td",{text:ct(c.productive)}),l.createEl("td",{text:ct(c.available)}),l.createEl("td",{text:c.fraction===null?tt:`${Math.round(c.fraction*100)}%`});let h=l.createEl("td",{text:c.rating?R[c.rating]:tt});c.rating&&(h.style.color=O[c.rating]),l.createEl("td",{text:p.note+(p.edited?" (edited)":"")}),l.addEventListener("click",()=>{let u=this.app.vault.getAbstractFileByPath(p.path);u instanceof E.TFile&&(this.app.workspace.getLeaf(!1).openFile(u),this.close())})}a.length===0&&o.createEl("tr").createEl("td",{text:"No days match.",attr:{colspan:String(s.length)}});let d=t.createSpan("pd-data-foot-icon");(0,E.setIcon)(d,"table"),t.createSpan({text:`${a.length} day${a.length===1?"":"s"}. Click a row to open its note.`})}async saveCsv(){let e=this.plugin.settings.prodFolder.replace(/\/+$/,""),t=`${e}/${this.dashId}-export.csv`,a=Wt(this.rows());try{await this.plugin.days.ensureFolder(e);let n=this.app.vault.getAbstractFileByPath(t);n instanceof E.TFile?await this.app.vault.modify(n,a):await this.app.vault.create(t,a),new E.Notice(`Saved ${t}`)}catch(n){new E.Notice(`Could not save the CSV: ${n.message}`)}}};var be=10,Lt=26,it="\u2013",Oe={today:"Today",stats:"Overview",graph:"Productive time graph",types:"Day types",heatmap:"Activity",days:"Days",data:"Data"},_e={work:"briefcase",free:"coffee",vacation:"plane",off:"bed"},Ie={free:"Free day. Nothing to track, enjoy it.",vacation:"On vacation. Nothing to track today.",off:"Day off. Nothing to track, rest up."},jt=i=>i===null?it:x(i),j=i=>i===null?it:`${Math.round(i*100)}%`,we=i=>i.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}),$t=class extends Et{constructor(e,t,a,n,s=!1){super(e,s);this.plugin=t;this.dashId=a;this.sections=n;this.range="month";this.graphDays=14;this.showAll=!1;this.clockEl=null;this.lastRealDay="";this.lastClock="";this.pending=0;this.animate=!0}onload(){
  this.render();
  this.register(this.plugin.onRefresh(()=>this.schedule()));
  this.registerInterval(window.setInterval(()=>this.tick(),1e3));
  this.register(()=>window.clearTimeout(this.pending));
  if(this.full){
    const width=watchDashboardWidth(this.containerEl,()=>this.applyWidth());
    this.register(()=>width.dispose());
    const ws=this.plugin.app.workspace;
    if(ws?.on&&ws?.offref)for(const event of ["layout-change","resize"]){const ref=ws.on(event,width.queue);this.register(()=>ws.offref(ref));}
  }
}schedule(){window.clearTimeout(this.pending),this.pending=window.setTimeout(()=>{let e=document.activeElement;if(e&&this.containerEl.contains(e)&&e.closest(".pd-quick, .pd-quick-edit")){e.addEventListener("focusout",()=>this.schedule(),{once:!0});return}this.render()},60)}tick(){if(!this.containerEl.isConnected)return;let e=new Date,t=we(e);this.clockEl&&t!==this.lastClock&&(this.lastClock=t,this.clockEl.setText(t)),this.lastRealDay&&w(e)!==this.lastRealDay&&!this.editing&&this.schedule()}names(){return Oe}widthValue(){return this.plugin.prodWidthPct(this.dashId)}setWidth(e){this.plugin.setProdWidthPct(this.dashId,e)}change(e){this.plugin.updateProdLayout(this.dashId,e)}resetLayout(){this.plugin.resetProdLayout(this.dashId)}render(){var d;let e=this.containerEl,t=this.editing?this.sectionRects():null;const focus=e.contains(document.activeElement)?document.activeElement?.dataset.pdDateAction:null;e.empty(),e.addClass("pd-root"),e.toggleClass("pd-full",this.full),e.toggleClass("pd-anim",this.animate),this.clockEl=null;const now=new Date;this.lastRealDay=w(now);const viewed=this.plugin.viewDay(this.dashId,now);let a=this.plugin.effectiveDays(this.dashId).filter(record=>record.date<=viewed),n=ft(viewed);let s=this.plugin.getProdFilter(this.dashId),o=this.full?this.plugin.getProdLayout(this.dashId):null;this.applyWidth(this.widthValue()),o&&this.renderToolbar(e);for(let p of o?o.order:this.sections){let c=(d=o==null?void 0:o.hidden.includes(p))!=null?d:!1;if(c&&!this.editing)continue;let l=e.createDiv({cls:`pd-section pd-p-${p}`+(o&&this.editing?" is-editing":"")+(c?" is-hidden":"")});if(l.dataset.sec=p,o&&l.style.setProperty("--span",String(o.spans[p])),o&&this.editing&&this.renderEditBar(l,p,o),!c)switch(p){case"today":this.renderToday(l,a,n);break;case"stats":this.renderStats(l,a,n);break;case"graph":this.renderGraph(l,a,n,s.day);break;case"types":this.renderTypes(l,a,n,s.type);break;case"heatmap":this.renderHeatmap(l,a,n,s.day);break;case"days":this.renderDays(l,a,n,s);break;case"data":this.renderData(l,a);break}}this.animate=!1,t&&this.playMoves(t),this.justChanged=null;if(focus)e.querySelector('[data-pd-date-action="'+focus+'"]')?.focus({preventScroll:true})}editDay(e,t){new Pt(this.plugin.app,this.plugin,this.dashId,e?this.plugin.days.get(this.dashId,e.date):null,t).open()}renderDayNavigation(side, viewed, today){
  const nav=side.createDiv({cls:"pd-date-nav",attr:{role:"group","aria-label":"Dashboard date navigation"}});
  for(const [action,label,icon] of [["previous","Previous day","chevron-left"],["today","Today",null],["next","Next day","chevron-right"]]){
    const button=nav.createEl("button",{type:"button",cls:"pd-date-button"+(action==="today"&&today?" is-current":""),text:icon?"":label,attr:{"aria-label":label,title:label,"aria-description":"Viewing "+ft(viewed).toLocaleDateString()}});
    button.dataset.pdDateAction=action;
    if(icon)(0,H.setIcon)(button,icon);
    button.addEventListener("click",()=>{
      const date=action==="today"?null:w(B(ft(viewed),action==="previous"?-1:1));
      this.plugin.selectViewDay(this.dashId,date);
      this.render();
      this.containerEl.querySelector('[data-pd-date-action="'+action+'"]')?.focus({preventScroll:true});
    });
  }
}renderDayNote(parent,day,record){
  const field=parent.createDiv("pd-field pd-selected-day-note pd-quick-edit");
  const label=field.createEl("label",{text:"Note",cls:"pd-field-head"});
  const input=label.createEl("textarea",{cls:"pd-input",attr:{rows:"2","aria-label":"Note for selected day",placeholder:"Add a note…"}});
  input.value=record.note;
  input.addEventListener("change",()=>void this.plugin.saveDay(this.dashId,day,{note:input.value}));
}renderToday(e,t,a){var b,A;const now=new Date, isToday=w(a)===w(now);let n=w(a),s=(b=t.find(y=>y.date===n))!=null?b:null,o=s!=null?s:this.plugin.autoTime.project(this.dashId,ot(n,this.plugin.prodEssentialsMin(this.dashId))),d=$(o),p=this.plugin.getProd(this.dashId),c=this.plugin.prodTargetPct(this.dashId),l=o.dayType==="work",{current:v}=Vt(t,a,this.plugin.prodStreakPct(this.dashId)/100),h=l?d.rating?O[d.rating]:C.work:C[o.dayType],u=e.createDiv({cls:"pd-card pd-hero pd-prod-hero"+(d.rating?" is-rated":"")});u.style.setProperty("--hero-c",h);let g=u.createDiv("pd-hero-top"),m=g.createDiv("pd-hero-main");if(l){let y=(A=d.fraction)!=null?A:0,prefix=isToday?"Today":"Selected day",S=d.fraction!==null&&d.available!==null&&d.productive!==null?`${prefix}: ${j(d.fraction)} = ${x(d.productive)} productive \xF7 ${x(d.available)} productive hours available. Resets every day and stops at 100%. Click to change your target.` :`${prefix}: productive time divided by productive hours available. Enter wake, sleep and productive time to calculate it. Click to change your target percentage.`,T=m.createEl("button",{cls:"pd-ring-btn",attr:{"aria-label":S,title:S}});T.style.setProperty("--ring-c",h),T.appendChild(this.ring(y,isToday?"of today's productive hours available":"of the selected day's productive hours available")),T.addEventListener("click",()=>this.editTarget())}else{let y=m.createDiv({cls:"pd-type-badge",attr:{title:L[o.dayType]}});(0,H.setIcon)(y,_e[o.dayType])}let f=m.createDiv("pd-hero-text");f.createDiv({cls:"pd-greet",text:isToday?fe(now):"Viewing a different day"}),f.createDiv({cls:"pd-title",text:p.name});let k;l?d.rating?k=`${R[d.rating]}${isToday?" so far":""} \xB7 ${j(d.fraction)} of productive hours available`:o.wake?o.sleep?o.productiveMin===null?k="Enter or import productive time to rate this day.":k="Productive hours available is zero. Check your times.":k=`Wake-up time: ${o.wake}. Enter sleep time to rate this day.`:k="Log your wake-up time to start this day.":k=Ie[o.dayType],l&&v>0&&!d.rating&&(k+=` ${v}-day streak.`);let D=f.createDiv({cls:"pd-sub",text:k});l&&D.createEl("button",{cls:"pd-link pd-goal-link",text:c>0?`Target ${c}% \xB7 change`:"Set a target"}).addEventListener("click",()=>this.editTarget());let M=g.createDiv("pd-hero-side pd-date-side");this.renderDayNavigation(M,n,isToday);
let W=M.createDiv("pd-clock-wrap");W.createEl("time",{cls:"pd-clock-label",text:a.toLocaleDateString(void 0,{weekday:"short",day:"numeric",month:"short",year:"numeric"}),attr:{datetime:n,"aria-live":"polite","aria-atomic":"true"}});
if(isToday){this.lastClock=we(now);this.clockEl=W.createDiv({cls:"pd-clock pd-clock-short",text:this.lastClock});}
let K=M.createEl("button",{cls:"pd-play is-start",attr:{"aria-label":"Edit selected day",title:"Edit selected day in a window"}});(0,H.setIcon)(K,"pencil"),K.addEventListener("click",()=>this.editDay(s,n));let lt=u.createDiv("pd-prod-bottom"),wt=lt.createDiv({cls:"pd-seg pd-type-seg",attr:{role:"group","aria-label":"Type of day"}});for(let y of z){let S=wt.createEl("button",{cls:o.dayType===y?"is-active":"",attr:{"aria-pressed":String(o.dayType===y)}});S.style.setProperty("--c",C[y]),S.createSpan("pd-dot").style.background=C[y],S.createSpan({text:L[y]}),S.addEventListener("click",()=>{y!==o.dayType&&this.plugin.saveDay(this.dashId,n,{dayType:y})})}if(!l){let mode=this.plugin.autoTime.selection(this.dashId,n);this.plugin.autoTime.renderPicker(lt,this.dashId,n,mode,isToday);this.renderScreenField(lt.createDiv("pd-quick"),n);this.renderDayNote(lt,n,o);return}let pt=lt.createDiv("pd-quick"),ut=(y,S,T)=>{let N=pt.createDiv("pd-field"),F=N.createDiv("pd-field-head");F.createEl("label",{text:y});let _=isToday?F.createEl("button",{cls:"pd-link",text:"now",attr:{"aria-label":`Set ${y} to now`}}):null,I=N.createEl("input",{type:"time",cls:"pd-input",attr:{"aria-label":y}});I.value=S,I.addEventListener("change",()=>void this.plugin.saveDay(this.dashId,n,{[T]:I.value})),_?.addEventListener("click",()=>{let G=new Date;if(w(G)!==n)return this.render();let Dt=String(G.getHours()).padStart(2,"0"),rt=String(G.getMinutes()).padStart(2,"0");this.plugin.saveDay(this.dashId,n,{[T]:`${Dt}:${rt}`})})},X=(y,S,T,N,F,_)=>{let I=pt.createDiv("pd-field");I.createDiv("pd-field-head").createEl("label",{text:y,attr:_?{title:_}:{}});let G=I.createEl("input",{type:"text",cls:"pd-input",attr:{"aria-label":y}});G.placeholder=T==="h"?"e.g. 2h 30m":"e.g. 30m",G.value=S===null||N==="zero"&&S===0?"":x(S),_&&(G.title=_),G.addEventListener("change",()=>{let Dt=G.value.trim(),rt=null;if(Dt&&(rt=vt(Dt,T),rt===null)){G.value=S===null?"":x(S),new H.Notice("Could not read that. Try 2h 30m, 2:30 or 90m.");return}this.plugin.saveDay(this.dashId,n,F(N==="zero"&&rt===null?0:rt))})};ut("Woke up",o.wake,"wake"),this.renderBedtimeField(pt,n,o),X("Extra sleep",o.extraSleepMin,"m","zero",y=>({extraSleepMin:y!=null?y:0}),"Naps or sleeping in. Taken off your hours awake."),this.renderScreenField(pt,n),this.autoTimeField(pt,n,o,X),X("Essentials",o.essentialsMin,"h","zero",y=>({essentialsMin:y!=null?y:0}),"Eating, bathing, chores. Taken off your productive hours available."),X("Urgent & Unplanned Work",o.urgentMin,"h","zero",y=>({urgentMin:y!=null?y:0}),"Optional. Sudden important work that ate into your day. Taken off your productive hours available.");this.renderDayNote(lt,n,o);let ht=lt.createDiv("pd-calc"),et=(y,S,T,tooltip)=>{
  const pill=ht.createDiv(tooltip?{cls:"pd-calc-pill",attr:{title:tooltip}}:"pd-calc-pill");
  if(T)pill.style.setProperty("--c",T);
  pill.createSpan({cls:"pd-muted",text:y});
  pill.createSpan({cls:"pd-calc-val",text:S});
};
et("Hours awake",jt(d.awake));
et("Productive hours available",jt(d.available));
if(d.rating&&d.fraction!==null){
  const percent=j(d.fraction);
  et("Verdict",`${R[d.rating]}, ${percent}`,O[d.rating],
    `You were ${percent} productive on this day: ${x(d.productive)} of ${x(d.available)} available. Productive time ÷ available productive hours × 100.`);
}
ht.createEl("button",{cls:"pd-link pd-push",text:`Essentials default ${x(this.plugin.prodEssentialsMin(this.dashId))} \xB7 change`}).addEventListener("click",()=>this.editEssentialsDefault())}
renderScreenField(parent,day){
  const {raw,extra,prior,productive,unproductive}=this.plugin.getScreenBreakdown(this.dashId,day);
  const field=parent.createDiv("pd-field");
  field.createDiv("pd-field-head").createSpan({text:"Unproductive screen time"});
  const button=field.createEl("button",{type:"button",cls:"pd-input pd-screen-button",
    text:unproductive===null?(raw===null?"Enter screen time":"Check screen time"):x(unproductive),
    attr:{"aria-label":"Unproductive screen time","aria-haspopup":"dialog"}});
  if(unproductive!==null)button.title="Phone "+x(raw)+" + "+x(extra)+" after midnight − "+x(prior)+" from the previous day − "+x(productive)+" productive";
  button.addEventListener("click",()=>new PDScreenTimeModal(this.plugin.app,this.plugin,this.dashId,day,button).open());
}
autoTimeField(parent,day,record,manualInput){
  const integration = this.plugin.autoTime, mode = integration.selection(this.dashId, day);
  const field = integration.renderPicker(parent, this.dashId, day, mode,day===w(new Date));
  if (mode === "manual") manualInput("Productive time",record.productiveMin,"h","empty",value=>({productiveMin:value}));
  else integration.renderValue(field, day, mode);
}
renderBedtimeField(parent,day,record){
  const field=parent.createDiv("pd-field");
  field.createDiv({cls:"pd-field-head",text:"Went to sleep"});
  const date=pdBedDate(record);
  const button=field.createEl("button",{cls:"pd-input pd-bedtime-button",attr:{type:"button","aria-label":"Edit bedtime and date"}});
  const icon=button.createSpan();
  H.setIcon(icon,"clock");
  button.createSpan({text:record.sleep?(date?record.sleep+" · "+date:record.sleep):"Set bedtime"});
  button.addEventListener("click",()=>new PDBedtimeModal(this.plugin.app,this.plugin,this.dashId,day,button).open());
}
editTarget(){new J(this.plugin.app,"Productive target","Productive % of your productive hours available, e.g. 70 (0 turns it off)",String(this.plugin.prodTargetPct(this.dashId)),"Save",e=>void this.plugin.setProdTargetPct(this.dashId,Number(e.replace("%","")))).open()}editEssentialsDefault(){new J(this.plugin.app,"Essentials default","Time for eating, bathing and chores on a new work day, e.g. 2h",x(this.plugin.prodEssentialsMin(this.dashId)),"Save",e=>{let t=vt(e,"h");t===null?new H.Notice("Could not read that. Try 2h or 90m."):this.plugin.setProdEssentialsMin(this.dashId,t)}).open()}renderStats(e,t,a){var k;let n=this.plugin.settings,s=w(a),o=t.find(D=>D.date===s)??(this.plugin.autoTime.selection(this.dashId,s)==="manual"?null:this.plugin.autoTime.project(this.dashId,ot(s,this.plugin.prodEssentialsMin(this.dashId)))),d=o?$(o):null,p=pe(t,a,n.weekStart),c=ue(t,a),l=this.plugin.prodStreakPct(this.dashId),{current:v,best:h}=Vt(t,a,l/100),u=st(a,n.weekStart),g=D=>D.fraction===null?`${D.workDays} work day${D.workDays===1?"":"s"}`:`avg ${j(D.fraction)} \xB7 ${D.workDays} work day${D.workDays===1?"":"s"}`,m=e.createDiv("pd-tiles"),f="Nothing logged yet";o&&o.dayType!=="work"?f=L[o.dayType]:d!=null&&d.rating?f=`${j(d.fraction)} \xB7 ${R[d.rating]}`:o&&(f="Not rated yet"),this.tile(m,{label:s===w(new Date)?"Today":"Selected day",value:o&&o.dayType==="work"?jt((k=d==null?void 0:d.productive)!=null?k:null):it,sub:f,icon:"clock",color:"blue"}),this.tile(m,{label:s===w(new Date)?"This week":"Week to date",value:x(p.cur.productiveMin),sub:`since ${u.toLocaleDateString(void 0,{weekday:"long"})}`,icon:"calendar-range",color:"purple",delta:_t(p.cur.productiveMin,p.prev.productiveMin),deltaLabel:"vs last week",extra:g(p.cur)}),this.tile(m,{label:s===w(new Date)?"This month":"Month to date",value:x(c.cur.productiveMin),sub:a.toLocaleDateString(void 0,{month:"long"}),icon:"calendar-days",color:"teal",delta:_t(c.cur.productiveMin,c.prev.productiveMin),deltaLabel:"vs last month",extra:g(c.cur)}),this.tile(m,{label:s===w(new Date)?"Streak":"Streak as of date",value:`${v} day${v===1?"":"s"}`,sub:`best ${h} \xB7 ${l}%+ to count`,icon:"flame",color:"orange",hot:v>0,editLabel:"Change the productive % a work day needs to count towards your streak",onEdit:()=>new J(this.plugin.app,"Streak minimum","Productive % needed for a work day to count (1 to 100)",String(l),"Save",D=>void this.plugin.setProdStreakPct(this.dashId,Number(D.replace("%","")))).open()})}describe(e,t,ranges){let a=ft(t).toLocaleDateString(void 0,{weekday:"short",day:"numeric",month:"short"});if(!e)return`${a} \xB7 no record`;if(e.dayType!=="work")return`${a} \xB7 ${L[e.dayType]}`;let n=$(e,ranges),s=[`${a} \xB7 Work day`];return n.productive!==null?s.push(n.available!==null?`productive ${x(n.productive)} of ${x(n.available)} available (${j(n.fraction)}${n.rating?", "+R[n.rating]:""})`:`productive ${x(n.productive)}`):s.push("not rated yet"),n.unproductiveScreen!==null&&s.push(`unproductive screen time ${x(n.unproductiveScreen)}`),s.join(" \xB7 ")}renderGraph(e,t,a,n){var pt,ut,X,ht,et,At;let s=this.graphDays,o=new Map(t.map(b=>[b.date,b])),d=ee(s,a),p=this.plugin.prodTargetPct(this.dashId)/100,c=new Map(d.map(b=>[b.key,o.has(b.key)?$(o.get(b.key)):null])),l=60;for(let b of c.values())b&&(l=Math.max(l,(pt=b.available)!=null?pt:0,(ut=b.productive)!=null?ut:0,(X=b.unproductiveScreen)!=null?X:0));let v=U(t,d[0].date,a),h=e.createDiv("pd-card"),u=h.createDiv("pd-card-head"),g=u.createDiv();g.createDiv({cls:"pd-card-title",text:"Productive time"}),g.createDiv({cls:"pd-muted",text:`${v.fraction===null?"no rated days":`avg ${j(v.fraction)}`} \xB7 last ${s} days`});let m=u.createDiv("pd-seg");for(let b of[7,14,30])m.createEl("button",{text:`${b}d`,cls:this.graphDays===b?"is-active":""}).addEventListener("click",()=>{this.graphDays=b,this.render()});let f=n?this.describe(o.get(n),n):"Tap or hover a bar for details. Tap to filter the days below.",k=h.createDiv({cls:"pd-caption",text:f}),D=h.createDiv("pd-legend"),M=(b,A,y)=>{let S=D.createSpan("pd-legend-item"),T=S.createSpan("pd-legend-swatch "+b);y&&(T.style.background=y),S.createSpan({text:A})};M("is-avail","available"),M("","productive (color = verdict)",O.green),M("is-screen","unproductive screen time");let K=h.createDiv("pd-plot").createDiv({cls:"pd-bars"+(n?" has-sel":"")});K.style.setProperty("--n",String(s));for(let b of d){let A=o.get(b.key),y=(ht=c.get(b.key))!=null?ht:null,S=K.createDiv({cls:"pd-col"+(b.key===n?" is-selected":"")+(b.key===w(a)?" is-today":""),attr:{role:"button",tabindex:"0","aria-label":this.describe(A,b.key)}}),T=S.createDiv("pd-pcol");if(A&&A.dayType!=="work"){let F=T.createDiv("pd-ptype");F.style.background=C[A.dayType]}else if(y){let F=Math.max((et=y.available)!=null?et:0,(At=y.productive)!=null?At:0);if(F>0){let _=T.createDiv("pd-pavail");if(_.style.height=`${F/l*100}%`,y.productive!==null&&y.productive>0){let I=_.createDiv("pd-pfill");I.style.height=`${Math.min(100,y.productive/F*100)}%`,I.style.background=y.rating?O[y.rating]:C.work}if(p>0&&y.available){let I=T.createDiv("pd-ptarget");I.style.bottom=`${y.available*p/l*100}%`}}if(y.unproductiveScreen!==null&&y.unproductiveScreen>0){let _=T.createDiv("pd-pscreen");_.style.bottom=`${y.unproductiveScreen/l*100}%`}}let N=()=>this.plugin.setProdFilter(this.dashId,{day:n===b.key?null:b.key});S.addEventListener("click",N),S.addEventListener("keydown",F=>{(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),N())}),S.addEventListener("mouseenter",()=>k.setText(this.describe(A,b.key)))}K.addEventListener("mouseleave",()=>k.setText(f));let lt=s===7?1:s===14?2:5,wt=h.createDiv("pd-labels");wt.style.setProperty("--n",String(s)),d.forEach((b,A)=>{let y=wt.createDiv({cls:"pd-lbl"+(b.key===w(a)?" is-today":"")});(s-1-A)%lt===0&&(y.createSpan({text:b.date.toLocaleDateString(void 0,{weekday:"narrow"})}),y.createSpan({cls:"pd-lbl-day",text:String(b.date.getDate())}))})}renderTypes(e,t,a,n){let s=e.createDiv("pd-card"),o=s.createDiv("pd-card-head");o.createDiv({cls:"pd-card-title",text:"Day types"});let d=o.createDiv("pd-seg");for(let[h,u]of[["week","Week"],["month","Month"],["all","All"]])d.createEl("button",{text:u,cls:this.range===h?"is-active":""}).addEventListener("click",()=>{this.range=h,this.render()});let p=this.range==="week"?st(a,this.plugin.settings.weekStart):this.range==="month"?new Date(a.getFullYear(),a.getMonth(),1):null,c=he(t,p,a),l=c.reduce((h,u)=>h+u.days,0);if(l===0){s.createDiv({cls:"pd-empty",text:"No days recorded in this period yet."});return}let v=Math.max(1,...c.map(h=>h.days));for(let h of c){let u=C[h.type],g=s.createDiv({cls:"pd-subj"+(n===h.type?" is-selected":""),attr:{role:"button",tabindex:"0"}});g.style.setProperty("--c",u);let m=g.createDiv("pd-subj-name");m.createSpan("pd-dot").style.background=u,m.createSpan({text:L[h.type]}),m.createSpan({cls:"pd-muted",text:` \xB7 ${h.days} day${h.days===1?"":"s"} \xB7 ${Math.round(h.days/l*100)}%`}),g.createDiv({cls:"pd-subj-time",text:h.type==="work"?h.fraction===null?it:`avg ${j(h.fraction)}`:""});let k=g.createDiv("pd-subj-bar").createSpan();k.style.width=`${h.days===0?0:Math.max(2,h.days/v*100)}%`,k.style.background=u;let D=()=>this.plugin.setProdFilter(this.dashId,{type:n===h.type?null:h.type});g.addEventListener("click",D),g.addEventListener("keydown",M=>{(M.key==="Enter"||M.key===" ")&&(M.preventDefault(),D())})}}renderHeatmap(e,t,a,n){const ranges=this.plugin.prodHeatmapRanges(this.dashId), colors=this.plugin.prodHeatmapColors(this.dashId);let s=new Map(t.map(m=>[m.date,m])),o=B(st(a,this.plugin.settings.weekStart),-(Lt-1)*7),d=w(a),p=e.createDiv("pd-card"),c=p.createDiv("pd-card-head"),l=0,v=0;for(let m of t){if(m.date<w(o))continue;let f=$(m,ranges).rating;f&&(v++,(f==="green"||f==="dark-green")&&l++)}let h=c.createDiv();h.createDiv({cls:"pd-card-title",text:"Activity"}),h.createDiv({cls:"pd-muted",text:v?`${l} good day${l===1?"":"s"} out of ${v} rated in the last ${Lt} weeks`:`No rated days in the last ${Lt} weeks`});
const controls=c.createDiv("pd-heatmap-actions");
const rangeButton=controls.createEl("button",{cls:"pd-link pd-heatmap-edit",text:"Edit ranges",attr:{type:"button","aria-label":"Edit activity heatmap ranges"}});
rangeButton.addEventListener("click",()=>new PDHeatmapRangeModal(this.plugin.app,this.plugin,this.dashId).open());
const colorButton=controls.createEl("button",{cls:"pd-link pd-heatmap-edit",text:"Edit colors",attr:{type:"button","aria-label":"Edit activity heatmap colors"}});
colorButton.addEventListener("click",()=>new PDHeatmapColorModal(this.plugin.app,this.plugin,this.dashId).open());
let u=p.createDiv("pd-heat");for(let m=0;m<Lt;m++)for(let f=0;f<7;f++){let k=B(o,m*7+f),D=w(k);if(D>d){u.createDiv("pd-cell is-future");continue}let M=s.get(D),W=u.createDiv({cls:"pd-cell"+(D===d?" is-today":"")+(D===n?" is-selected":""),attr:{role:"button",title:`${k.toLocaleDateString(void 0,{year:"numeric"})} \xB7 ${this.describe(M,D,ranges)}`}});if(M){let K=$(M,ranges).rating;M.dayType!=="work"?W.style.background=colors[M.dayType]:K?W.style.background=colors[K]:W.addClass("is-pending")}W.addEventListener("click",()=>this.plugin.setProdFilter(this.dashId,{day:n===D?null:D}))}const legend=p.createDiv({cls:"pd-heat-legend pd-prod-legend",attr:{role:"group","aria-label":"Activity heatmap legend"}});
for(const [index,category] of oe.entries()){
  const text=`${R[category]}, ${pdHeatmapRangeText(ranges,index)}`;
  const item=legend.createSpan({cls:"pd-heatmap-legend-item"});
  item.createSpan({cls:"pd-cell",attr:{"aria-hidden":"true"}}).style.background=colors[category];
  item.createSpan({text});
}
for(const type of z.filter(type=>type!=="work")){
  const item=legend.createSpan({cls:"pd-heatmap-legend-item"});
  item.createSpan({cls:"pd-cell",attr:{"aria-hidden":"true"}}).style.background=colors[type];
  item.createSpan({text:L[type]});
}
}renderData(e,t){let a=e.createDiv("pd-card pd-data-card");a.createDiv("pd-card-head").createDiv({cls:"pd-card-title",text:"Data"});let s=a.createDiv({cls:"pd-muted pd-data-info"});if(t.length===0)s.setText("Nothing logged yet.");else{let d=U(t,null,null),p=t[t.length-1].date;s.setText(`${t.length} day${t.length===1?"":"s"} \xB7 ${d.workDays} work day${d.workDays===1?"":"s"}${d.fraction===null?"":` \xB7 avg ${j(d.fraction)}`} since ${p}`)}let o=a.createEl("button",{cls:"mod-cta pd-data-btn"});(0,H.setIcon)(o.createSpan("pd-customize-icon"),"table"),o.createSpan({text:"View data through selected date"}),o.addEventListener("click",()=>new Tt(this.plugin.app,this.plugin,this.dashId).open())}renderDays(e,t,a,n){let s=e.createDiv("pd-card"),o=s.createDiv("pd-card-head");o.createDiv({cls:"pd-card-title",text:"Days"});let d=o.createDiv("pd-head-actions"),p=!!(n.day||n.type),c=t;if(n.day&&(c=c.filter(u=>u.date===n.day)),n.type&&(c=c.filter(u=>u.dayType===n.type)),p){let u=d.createDiv("pd-filters"),g=(m,f)=>{let k=u.createEl("button",{cls:"pd-filter"});k.createSpan({text:m}),(0,H.setIcon)(k.createSpan("pd-filter-x"),"x"),k.addEventListener("click",f)};n.day&&g(Yt(ft(n.day),new Date),()=>this.plugin.setProdFilter(this.dashId,{day:null})),n.type&&g(L[n.type],()=>this.plugin.setProdFilter(this.dashId,{type:null}))}else t.length>be&&d.createEl("button",{cls:"pd-link",text:this.showAll?"Show fewer":`Show all (${t.length})`}).addEventListener("click",()=>{this.showAll=!this.showAll,this.render()});let l=d.createEl("button",{cls:"pd-link pd-add-day"});if((0,H.setIcon)(l.createSpan("pd-customize-icon"),"plus"),l.createSpan({text:"Add a day"}),l.addEventListener("click",()=>this.editDay(null,w(a))),c.length===0){s.createDiv({cls:"pd-empty",text:p?"No days match this filter.":"No days recorded through the selected date."});return}let v=p||this.showAll?c:c.slice(0,be),h="";for(let u of v){let g=u.date.slice(0,7);if(g!==h){h=g;let m=U(c,new Date(+g.slice(0,4),+g.slice(5,7)-1,1),new Date(+g.slice(0,4),+g.slice(5,7),0)),f=s.createDiv("pd-day-head");f.createSpan({text:ft(u.date).toLocaleDateString(void 0,{month:"long",year:"numeric"})}),f.createSpan({cls:"pd-muted",text:m.fraction===null?"":`avg ${j(m.fraction)} \xB7 ${x(m.productiveMin)}`})}this.renderDayRow(s,u,a)}}renderDayRow(e,t,a){let n=$(t),s=t.dayType==="work"?n.rating?O[n.rating]:C.work:C[t.dayType],o=e.createDiv("pd-session");o.style.setProperty("--c",s);let d=o.createDiv("pd-session-main"),p=d.createDiv("pd-session-title");if(p.createSpan({text:Yt(ft(t.date),new Date)}),t.dayType!=="work"&&p.createSpan({cls:"pd-badge",text:L[t.dayType]}),t.edited&&p.createSpan({cls:"pd-badge is-quiet",text:"edited"}),t.dayType==="work"){let u=[];(t.wake||t.sleep)&&u.push(`${t.wake||it} \u2013 ${t.sleep||it}`),n.awake!==null&&u.push(`awake ${x(n.awake)}`),n.available!==null&&u.push(`available ${x(n.available)}`),u.length&&d.createDiv({cls:"pd-session-meta",text:u.join(" \xB7 ")});let g=[];n.productive!==null&&g.push(`productive ${x(n.productive)}${n.fraction!==null?` (${j(n.fraction)})`:""}`),n.unproductiveScreen!==null&&g.push(`unproductive screen time ${x(n.unproductiveScreen)}`),t.urgentMin>0&&g.push(`urgent work ${x(t.urgentMin)}`),g.length&&d.createDiv({cls:"pd-session-meta",text:g.join(" \xB7 ")})}let c=d.createDiv("pd-session-tags");n.rating?this.chip(c,R[n.rating],O[n.rating]):t.dayType==="work"&&this.chip(c,"Not rated yet","var(--text-faint)"),t.note&&c.createSpan({cls:"pd-session-note",text:t.note});let l=o.createDiv("pd-actions"),v=l.createEl("button",{cls:"pd-icon-btn",attr:{"aria-label":"Edit day"}});(0,H.setIcon)(v,"pencil"),v.addEventListener("click",()=>this.editDay(t));let h=l.createEl("button",{cls:"pd-icon-btn",attr:{"aria-label":"Delete day"}});(0,H.setIcon)(h,"trash-2"),h.addEventListener("click",()=>new dt(this.plugin.app,"Delete day?",`The record for ${t.date} will be moved to the trash.`,"Delete",()=>void this.plugin.deleteDay(t)).open())}};var V=require("obsidian");var Ct=class extends V.PluginSettingTab{constructor(e,t){super(e,t);this.plugin=t}display(){let{containerEl:e}=this,t=this.plugin.settings;e.empty(),new V.Setting(e).setName("Productivity folder").setDesc("Where the daily records are stored, one note per day. Changing this does not move existing notes.").addText(n=>n.setValue(t.prodFolder).onChange(async s=>{t.prodFolder=s.trim()||"Productivity Logs",await this.plugin.saveSettings(),this.plugin.days.reindexAll()})),new V.Setting(e).setName("Week starts on").addDropdown(n=>n.addOption("1","Monday").addOption("0","Sunday").setValue(String(t.weekStart)).onChange(async s=>{t.weekStart=s==="0"?0:1,await this.plugin.saveSettings(),this.plugin.refresh()})),new V.Setting(e).setName("Dashboard width (default)").setDesc("Width of the dashboard on wide screens, as a percentage of the pane (50 to 100). Each dashboard can use its own with the width box above it.").addText(n=>{n.inputEl.type="number",n.inputEl.min="50",n.inputEl.max="100",n.setValue(String(t.dashboardWidthPct)).onChange(async s=>{t.dashboardWidthPct=Math.min(100,Math.max(50,Math.round(Number(s))||75)),await this.plugin.saveSettings(),this.plugin.refresh()})}),new V.Setting(e).setName("Productive target (default)").setDesc("The productive % of your productive hours available that you aim for on a work day. It draws the target ticks on the graph. 0 turns it off. Each dashboard can use its own: click the ring on its top card.").addText(n=>{n.inputEl.type="number",n.inputEl.min="0",n.inputEl.max="100",n.setValue(String(t.prodTargetPct)).onChange(async s=>{t.prodTargetPct=Math.min(100,Math.max(0,Math.round(Number(s))||0)),await this.plugin.saveSettings(),this.plugin.refresh()})}),new V.Setting(e).setName("Streak minimum (default)").setDesc("The productive % a work day needs to count towards the streak. Free days, vacations and off days neither add to the streak nor break it. Each dashboard can override this with the pencil on its Streak tile.").addText(n=>{n.inputEl.type="number",n.inputEl.min="1",n.inputEl.max="100",n.setValue(String(t.prodStreakMinPct)).onChange(async s=>{t.prodStreakMinPct=Math.min(100,Math.max(1,Math.round(Number(s))||50)),await this.plugin.saveSettings(),this.plugin.refresh()})}),new V.Setting(e).setName("Essentials per day (default)").setDesc("Minutes for eating, bathing and chores on a new work day. It is taken off your productive hours available. You can change it for any single day.").addText(n=>{n.inputEl.type="number",n.inputEl.min="0",n.setValue(String(t.prodEssentialsMin)).onChange(async s=>{t.prodEssentialsMin=Math.max(0,Math.round(Number(s))||0),await this.plugin.saveSettings(),this.plugin.refresh()})}),new V.Setting(e).setName("Your dashboards").setHeading();let a=Object.values(t.productivity);a.length===0&&e.createEl("p",{cls:"setting-item-description",text:"None yet. Open a note and run the command \u201CCreate productivity dashboard\u201D."});for(let n of a)new V.Setting(e).setName(n.name).setDesc(`id: ${n.id}`).addButton(s=>s.setButtonText("Forget").setWarning().onClick(()=>new dt(this.app,"Forget dashboard?",`\u201C${n.name}\u201D will be removed from this list. Your day notes are not deleted.`,"Forget",async()=>{await this.plugin.forgetProd(n.id),this.display()}).open()))}};const PD_HEATMAP_COLOR_KEYS = [...oe, ...z.filter(type=>type!=="work")];
function pdHexColor(value) {
  return typeof value==="string" && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : null;
}
function pdHeatmapPalette(overrides) {
  const defaults={...O,...C};
  return Object.fromEntries(PD_HEATMAP_COLOR_KEYS.map(key=>[key,pdHexColor(overrides?.[key])??defaults[key]]));
}
function pdPickerColor(value) {
  if(pdHexColor(value))return value.toLowerCase();
  const [,hh,ss,ll]=/^hsl\((\d+) (\d+)% (\d+)%\)$/.exec(value);
  const h=Number(hh), saturation=Number(ss)/100, light=Number(ll)/100;
  const a=saturation*Math.min(light,1-light);
  const channel=n=>{
    const k=(n+h/30)%12;
    return Math.round(255*(light-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,"0");
  };
  return "#"+channel(0)+channel(8)+channel(4);
}
class PDHeatmapColorModal extends P.Modal {
  constructor(app,plugin,dashId){super(app);this.plugin=plugin;this.dashId=dashId}
  onOpen(){
    this.titleEl.setText("Activity heatmap colors");
    const body=this.contentEl, defaults=pdHeatmapPalette(), initial=this.plugin.prodHeatmapColors(this.dashId);
    body.empty();
    body.createEl("p",{text:"Pick colors for this dashboard’s Activity heatmap. Changes apply to the calendar and its legend without changing saved records or percentage ranges."});
    const fields=body.createDiv("pd-heatmap-fields");
    const inputs=PD_HEATMAP_COLOR_KEYS.map(key=>{
      const name=R[key]??L[key], label=fields.createEl("label",{cls:"pd-heatmap-range-field pd-heatmap-color-field"});
      label.createSpan({text:name});
      const input=label.createEl("input",{attr:{type:"color","aria-label":name+" color"}});
      input.value=pdPickerColor(initial[key]);
      return [key,input];
    });
    const error=body.createDiv({cls:"pd-heatmap-error",attr:{role:"alert"}});
    const buttons=body.createDiv("modal-button-container");
    buttons.createEl("button",{text:"Reset colors",attr:{type:"button"}}).addEventListener("click",()=>{
      for(const [key,input] of inputs)input.value=pdPickerColor(defaults[key]);
      error.setText("");
    });
    buttons.createEl("button",{text:"Cancel",attr:{type:"button"}}).addEventListener("click",()=>this.close());
    const save=buttons.createEl("button",{cls:"mod-cta",text:"Save",attr:{type:"button"}});
    save.addEventListener("click",async()=>{
      if(save.disabled)return;
      save.disabled=true;
      try{
        await this.plugin.setProdHeatmapColors(this.dashId,Object.fromEntries(inputs.map(([key,input])=>[key,input.value])));
        this.close();
      }catch{error.setText("Could not save the heatmap colors. Try again.")}
      finally{save.disabled=false}
    });
  }
  onClose(){this.contentEl.empty()}
}
class PDHeatmapRangeModal extends P.Modal {
  constructor(app,plugin,dashId){super(app);this.plugin=plugin;this.dashId=dashId}
  onOpen(){
    this.titleEl.setText("Activity heatmap ranges");
    const body=this.contentEl;
    body.empty();
    body.createEl("p",{text:"Enter the starting percentage for each band. Very bad covers everything below Bad. These ranges change only this dashboard’s heatmap, including past dates."});
    const form=body.createDiv("pd-heatmap-fields");
    const inputs=this.plugin.prodHeatmapRanges(this.dashId).map((value,index)=>{
      const name=`${R[oe[index+1]]} starts at (%)`;
      const label=form.createEl("label",{cls:"pd-heatmap-range-field"});
      label.createSpan({text:name});
      const field=label.createEl("input",{attr:{type:"number",min:"1",max:"100",step:"1","aria-label":name}});
      field.value=String(value);
      return field;
    });
    const error=body.createDiv({cls:"pd-heatmap-error",attr:{role:"alert"}});
    const buttons=body.createDiv("modal-button-container");
    const reset=buttons.createEl("button",{text:"Reset to defaults",attr:{type:"button"}});
    reset.addEventListener("click",()=>{
      inputs.forEach((input,index)=>input.value=String(PD_DEFAULT_HEATMAP_RANGES[index]));
      error.setText("");
    });
    buttons.createEl("button",{text:"Cancel",attr:{type:"button"}}).addEventListener("click",()=>this.close());
    const save=buttons.createEl("button",{cls:"mod-cta",text:"Save",attr:{type:"button"}});
    save.addEventListener("click",async()=>{
      if(save.disabled)return;
      const values=inputs.map(input=>Number(input.value));
      if(!pdValidHeatmapRanges(values)){
        error.setText("Enter four whole percentages from 1 to 100, in strictly increasing order.");
        return;
      }
      save.disabled=true;
      try{await this.plugin.setProdHeatmapRanges(this.dashId,values);this.close()}
      catch{error.setText("Could not save the heatmap ranges. Try again.")}
      finally{save.disabled=false}
    });
  }
  onClose(){this.contentEl.empty()}
}
var Ft=class extends P.Plugin{constructor(){super(...arguments);this.prodFilters={};this.listeners=new Set;this.indexedOnce=!1;this.viewDays=new Map;this.inlineSaveQueues=new Map}async onload(){await this.loadSettings(),this.autoTime=new PDTimeIntegration(this),this.days=new xt(this.app,()=>this.settings,()=>this.refresh()),this.addSettingTab(new Ct(this.app,this)),this.registerMarkdownCodeBlockProcessor("productivity-dashboard",(e,t,a)=>this.mountProd(e,t,a,nt,!0));for(let e of nt)this.registerMarkdownCodeBlockProcessor(`productivity-${e}`,(t,a,n)=>this.mountProd(t,a,n,[e]));this.addCommand({id:"create-productivity-dashboard",name:"Create productivity dashboard",callback:()=>this.createProdFlow()}),this.addCommand({id:"log-wake-up",name:"Log wake-up time now",callback:()=>this.pickProd(e=>void this.stampNow(e.id,"wake"))}),this.addCommand({id:"log-sleep",name:"Log sleep time now",callback:()=>this.pickProd(e=>void this.stampNow(e.id,"sleep"))}),this.addCommand({id:"convert-to-custom",name:"Convert dashboard to custom blocks",callback:()=>void this.convertActiveNote()}),this.addCommand({id:"update-custom",name:"Update custom dashboard (add missing blocks)",callback:()=>void this.updateActiveNote()}),this.app.workspace.onLayoutReady(()=>{this.days.reindexAll(),this.registerEvent(this.app.metadataCache.on("changed",e=>{this.days.upsertFromCache(e);this.autoTime.invalidate(e.path)})),this.registerEvent(this.app.metadataCache.on("resolved",()=>{this.indexedOnce||(this.indexedOnce=!0,this.days.reindexAll(),this.autoTime.invalidate())})),this.registerEvent(this.app.vault.on("delete",e=>{this.days.drop(e.path);this.autoTime.invalidate(e.path)})),this.registerEvent(this.app.vault.on("rename",(e,t)=>{this.days.moved(e,t);this.autoTime.invalidate(t);this.autoTime.invalidate(e.path)}))})}onunload(){this.autoTime?.dispose();this.listeners.clear()}getScreenBreakdown(id,day){
  return screenBreakdown(this.days.get(id,day),this.days.get(id,screenDateOffset(day,-1)));
}
projectDay(id,record,previous=this.days.get(id,screenDateOffset(record.date,-1))){
  const {total,unproductive}=screenBreakdown(record,previous);
  return {...this.autoTime.project(id,record),screenMin:total,unproductiveScreenMin:unproductive};
}
effectiveDays(id){
  const rows=this.days.list(id), dates=new Map(rows.map(r=>[r.date,r]));
  return rows.map(r=>this.projectDay(id,r,dates.get(screenDateOffset(r.date,-1))??null));
}
withDayWrite(id, action){
  const queued=this.inlineSaveQueues.get(id)||Promise.resolve();
  const next=queued.catch(()=>{}).then(action);
  this.inlineSaveQueues.set(id,next);
  return next.finally(()=>{if(this.inlineSaveQueues.get(id)===next)this.inlineSaveQueues.delete(id)});
}
async saveScreenFields(id,day,edits){
  if(Object.keys(edits).length===0)return false;
  return this.withDayWrite(id,async ()=>{
    const priorDate=screenDateOffset(day,-1), nextDate=screenDateOffset(day,1);
    const current=this.days.get(id,day), prior=this.days.get(id,priorDate);
    const base=record=>record??ot(day,this.prodEssentialsMin(id));
    const draft={...base(current)};
    if(Object.hasOwn(edits,"raw"))draft.screenMin=edits.raw;
    if(Object.hasOwn(edits,"extra"))draft.screenAfterMidnightMin=edits.extra;
    if(Object.hasOwn(edits,"productive"))draft.productiveScreenMin=edits.productive;
    const priorDraft=Object.hasOwn(edits,"prior")?{...(prior??ot(priorDate,this.prodEssentialsMin(id))),screenAfterMidnightMin:edits.prior}:prior;
    const changeCurrent=(current?.screenMin??null)!==draft.screenMin||(current?.screenAfterMidnightMin??0)!==draft.screenAfterMidnightMin||(current?.productiveScreenMin??0)!==(draft.productiveScreenMin??0);
    const changePrior=(prior?.screenAfterMidnightMin??0)!==(priorDraft?.screenAfterMidnightMin??0);
    validateScreenChange(current,draft,priorDraft,this.days.get(id,nextDate),null);
    if(changePrior&&draft.screenMin!==null&&draft.screenMin<priorDraft.screenAfterMidnightMin)throw new Error("The phone total cannot be lower than the time that belongs to the previous day.");
    if(changePrior)validateScreenChange(prior,priorDraft,this.days.get(id,screenDateOffset(priorDate,-1)),draft,null);
    let saved=false;
    try{
      if(changeCurrent){await this.days.save(id,current,draft,"overwrites");saved=true;}
      if(changePrior){await this.days.save(id,prior,priorDraft,"overwrites");saved=true;}
    }catch(err){
      if(saved)throw new Error("Some fields were saved. Reopen Unproductive screen time to check them before retrying. "+err.message);
      throw err;
    }
    return saved;
  });
}
async saveScreenTime(id,day,mode,value){
  const date=mode==="prior"?screenDateOffset(day,-1):day;
  const patch=mode==="total"?{screenMin:value}:{screenAfterMidnightMin:value??0};
  return this.withDayWrite(id,async ()=>{
    const original=this.days.get(id,date);
    if(!original&&(mode==="total"?value===null:!value))return false;
    const record={...(original??ot(date,this.prodEssentialsMin(id))),...patch};
    return this.checkedDayWrite(id,original,record,"overwrites");
  });
}
checkedDayWrite(id,original,record,changes){
  if(record.dayType==="work"&&(!original||original.wake!==record.wake||original.sleep!==record.sleep||pdSleepOffset(original.sleepDayOffset)!==pdSleepOffset(record.sleepDayOffset)))pdValidateBedtime(record);
  validateScreenChange(original,record,this.days.get(id,screenDateOffset(record.date,-1)),
    this.days.get(id,screenDateOffset(record.date,1)),
    original&&original.date!==record.date?this.days.get(id,screenDateOffset(original.date,-1)):null);
  return this.days.save(id,original,record,changes);
}
async saveBedtime(id,day,patch){
  return this.withDayWrite(id,()=>{
    const current=this.days.get(id,day);
    if(!current&&!patch.sleep)return false;
    const record={...(current??ot(day,this.prodEssentialsMin(id))),...patch};
    return this.checkedDayWrite(id,current,record,"overwrites");
  });
}
viewDay(id,now=new Date){return this.viewDays.get(id)||w(now)}
selectViewDay(id,day){
  if(!day||day===w(new Date))this.viewDays.delete(id);else this.viewDays.set(id,day);
  this.setProdFilter(id,{day:null,type:null});
}async loadSettings(){var t;let e=await this.loadData();this.settings=Object.assign({},Kt,e),this.settings.productivity={...(t=e==null?void 0:e.productivity)!=null?t:{}},this.migrate()}migrate(){this.settings.dataVersion<kt&&(this.settings.dataVersion=kt,this.saveSettings())}async saveSettings(){await this.saveData(this.settings)}onRefresh(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}refresh(){for(let e of[...this.listeners])e()}async freeNotePath(e){let t=e.replace(/[\\/:*?"<>|#^[\]]/g,"").trim()||"Productivity Dashboard",a=(0,P.normalizePath)(`${t}.md`),n=2;for(;this.app.vault.getAbstractFileByPath(a);)a=(0,P.normalizePath)(`${t} ${n++}.md`);return a}activeNote(){let e=this.app.workspace.getActiveFile();return!e||e.extension!=="md"?(new P.Notice("Open the dashboard note first."),null):e}async convertActiveNote(){let e=this.activeNote();if(!e)return;let t=0;await this.app.vault.process(e,a=>{let n=ve(a);return t=n.count,n.text}),new P.Notice(t?"Converted to custom blocks. You can now rearrange them.":"No productivity-dashboard block found in this note.")}async updateActiveNote(){let e=this.activeNote();if(!e)return;let t=0;await this.app.vault.process(e,a=>{let n=me(a);if(n.length===0)return a;let s=a.replace(/\s*$/,"")+`
`;for(let o of n)t+=o.missing.length,s+=`
`+zt(o.id,o.missing);return s}),new P.Notice(t?`Added ${t} new block${t===1?"":"s"} at the end of the note.`:"Already up to date.")}mountProd(e,t,a,n,s=!1){let o=qt(e);if(!o){t.createDiv({cls:"pd-empty",text:"Productivity Dashboard: this block has no dashboard id. Run the command \u201CCreate productivity dashboard\u201D."});return}this.getProd(o),a.addChild(new $t(t,this,o,n,s))}getProd(e){let t=this.settings.productivity[e];return t||(t={id:e,name:e},this.settings.productivity[e]=t,this.saveSettings()),t}async forgetProd(e){delete this.settings.productivity[e],await this.saveSettings(),this.refresh()}getProdLayout(e){return Zt(this.getProd(e).layout,nt,ge)}async updateProdLayout(e,t){this.getProd(e).layout=t(this.getProdLayout(e)),await this.saveSettings(),this.refresh()}async resetProdLayout(e){delete this.getProd(e).layout,await this.saveSettings(),this.refresh()}getProdFilter(e){var t;return(t=this.prodFilters[e])!=null?t:{day:null,type:null}}setProdFilter(e,t){this.prodFilters[e]={...this.getProdFilter(e),...t},this.refresh()}prodHeatmapRanges(id){
  const ranges=this.settings.productivity[id]?.heatmapRanges;
  return [...(pdValidHeatmapRanges(ranges)?ranges:PD_DEFAULT_HEATMAP_RANGES)];
}
prodHeatmapColors(id){
  return pdHeatmapPalette(this.settings.productivity[id]?.heatmapColors);
}
async setProdHeatmapColors(id,colors){
  const defaults=pdHeatmapPalette(), next={};
  for(const key of PD_HEATMAP_COLOR_KEYS){
    const color=pdHexColor(colors?.[key]);
    if(!color)throw new Error("Invalid heatmap color");
    if(color!==pdPickerColor(defaults[key]))next[key]=color;
  }
  const dashboard=this.getProd(id), old=dashboard.heatmapColors;
  if(Object.keys(next).length)dashboard.heatmapColors=next;else delete dashboard.heatmapColors;
  try{await this.saveSettings()}catch(error){
    if(old===undefined)delete dashboard.heatmapColors;else dashboard.heatmapColors=old;
    throw error;
  }
  this.refresh();
}
async setProdHeatmapRanges(id,ranges){
  if(!pdValidHeatmapRanges(ranges))throw new Error("Invalid heatmap ranges");
  const dashboard=this.getProd(id), old=dashboard.heatmapRanges;
  dashboard.heatmapRanges=[...ranges];
  try{await this.saveSettings()}catch(error){
    if(old===undefined)delete dashboard.heatmapRanges;else dashboard.heatmapRanges=old;
    throw error;
  }
  this.refresh();
}
prodTargetPct(e){var t,a;return(a=(t=this.settings.productivity[e])==null?void 0:t.targetPct)!=null?a:this.settings.prodTargetPct}async setProdTargetPct(e,t){if(!Number.isFinite(t)||t<0||t>100){new P.Notice("Enter a percentage from 0 to 100 (0 turns the target off).");return}this.getProd(e).targetPct=Math.round(t),await this.saveSettings(),this.refresh()}prodStreakPct(e){var t,a;return(a=(t=this.settings.productivity[e])==null?void 0:t.streakMinPct)!=null?a:this.settings.prodStreakMinPct}async setProdStreakPct(e,t){if(!Number.isFinite(t)||t<1||t>100){new P.Notice("Enter a percentage from 1 to 100.");return}this.getProd(e).streakMinPct=Math.round(t),await this.saveSettings(),this.refresh()}prodEssentialsMin(e){var t,a;return(a=(t=this.settings.productivity[e])==null?void 0:t.essentialsMin)!=null?a:this.settings.prodEssentialsMin}async setProdEssentialsMin(e,t){if(!Number.isFinite(t)||t<0){new P.Notice("Enter a length of time, e.g. 2h or 90m.");return}this.getProd(e).essentialsMin=Math.round(t),await this.saveSettings(),this.refresh()}prodWidthPct(e){var a,n;let t=(n=(a=this.settings.productivity[e])==null?void 0:a.widthPct)!=null?n:this.settings.dashboardWidthPct;return Math.min(100,Math.max(50,Math.round(t)))}async setProdWidthPct(e,t){this.getProd(e).widthPct=Math.min(100,Math.max(50,Math.round(t))),await this.saveSettings(),this.refresh()}async saveDay(e,t,a){
  return this.withDayWrite(e,()=>this.saveInlineDay(e,t,a));
}
async saveInlineDay(e,t,a){
  try{
    const current=this.days.get(e,t), base=current??ot(t,this.prodEssentialsMin(e));
    await this.checkedDayWrite(e,current,{...base,...a,date:base.date},"overwrites");
  }catch(err){console.error(err);new P.Notice("Could not save: "+err.message)}
}
async applyDayEdit(id,original,draft){
  return this.withDayWrite(id,()=>{
    const fresh=original?this.days.get(id,original.date):null;
    if(original&&!fresh)throw new Error("This day was deleted. Close and reopen the editor.");
    const changes=original?Object.fromEntries(Object.entries(draft).filter(([key,val])=>val!==original[key])):draft;
    return this.checkedDayWrite(id,fresh,fresh?{...fresh,...changes}:draft,"all");
  });
}
async deleteDay(e){await this.days.remove(e)}async stampNow(e,t){let a=new Date;await this.saveDay(e,w(a),{dayType:"work",[t]:at(a)}),new P.Notice(t==="wake"?`Wake-up time set to ${at(a)}.`:`Sleep time set to ${at(a)}.`)}pickProd(e){let t=Object.values(this.settings.productivity);t.length===0?new P.Notice("No productivity dashboards yet. Run \u201CCreate productivity dashboard\u201D first."):t.length===1?e(t[0]):new Mt(this.app,t,e,"Choose a productivity dashboard").open()}createProdFlow(){let e=this.app.workspace.getActiveViewOfType(P.MarkdownView),t=e!=null&&e.file?e.file.basename:"Productivity";new J(this.app,"Create productivity dashboard","Dashboard name",t,"Create",a=>{this.createProd(a)}).open()}async createProd(e){try{let t=Xt(e),a=2,n=t;for(;this.settings.productivity[t];)t=`${n}-${a++}`;this.settings.productivity[t]={id:t,name:e},await this.saveSettings(),await this.days.ensureFolder(this.days.folderFor(t));let s=Ut("productivity-dashboard",t)+`
`,o=this.app.workspace.getActiveViewOfType(P.MarkdownView);if(o!=null&&o.file)o.getMode()==="source"?o.editor.replaceSelection(s):await this.app.vault.append(o.file,`
`+s);else{let d=await this.freeNotePath(e),p=await this.app.vault.create(d,s);await this.app.workspace.getLeaf(!1).openFile(p)}this.refresh(),new P.Notice(`Productivity dashboard \u201C${e}\u201D created.`)}catch(t){console.error(t),new P.Notice("Could not create the dashboard: "+t.message)}}};

// Read-only integration with the Markdown session stores in Study Dashboard
// and Work Dashboard. This code is appended to the distributed v1.0.0 bundle.
const pdSources = {
  study: { id: "study-dashboard", name: "Study Dashboard", folder: "Study Logs" },
  work: { id: "work-dashboard", name: "Work Dashboard", folder: "Work Logs" }
};
const pdModes = { manual: "Manual", study: "Study Dashboard", work: "Work Dashboard", both: "Study + Work dashboards" };
function pdModeFor(day, changes) {
  let mode = "manual";
  if (Array.isArray(changes)) for (const entry of changes) {
    if (entry && /^\d{4}-\d{2}-\d{2}$/.test(entry.day) && entry.day <= day && Object.hasOwnProperty.call(pdModes, entry.mode)) mode = entry.mode;
  }
  return mode;
}
function pdActiveSources(mode) {
  return mode === "both" ? ["study", "work"] : mode === "study" || mode === "work" ? [mode] : [];
}
function pdSessionStamp(value) {
  if (value instanceof Date) return Number.isFinite(value.getTime()) ? value : null;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?$/.test(value)) return null;
  const stamp = new Date(value.replace(" ", "T"));
  return Number.isFinite(stamp.getTime()) ? stamp : null;
}
function pdClosedSession(frontmatter) {
  if (!frontmatter || !frontmatter.dashboard || !Number.isInteger(+frontmatter.session) || +frontmatter.session < 1 || frontmatter.work_task === true) return null;
  const start = pdSessionStamp(frontmatter.start), end = pdSessionStamp(frontmatter.end);
  return start && end && +end > +start ? { day: w(start), from: +start, to: +end } : null;
}
function pdDistinctMinutes(intervals) {
  let total = 0, end = -Infinity;
  for (const {from, to} of [...intervals].sort((a,b) => a.from-b.from || a.to-b.to)) {
    if (to > end) {
      total += to - Math.max(from, end);
      end = to;
    }
  }
  return Math.round(total / 60000);
}
class PDTimeIntegration {
  constructor(plugin) {
    this.plugin = plugin;
  }
  selection(dashboard, day) {
    return pdModeFor(day, this.plugin.settings.productivity[dashboard]?.productiveSourceChanges);
  }
  async choose(dashboard, day, mode) {
    if (!Object.hasOwnProperty.call(pdModes, mode) || day !== w(new Date)) { this.plugin.refresh(); return; }
    const data = this.plugin.getProd(dashboard);
    data.productiveSourceChanges = [
      ...(Array.isArray(data.productiveSourceChanges) ? data.productiveSourceChanges : []).filter(entry => entry?.day && entry.day !== day),
      {day, mode}
    ].sort((a,b) => a.day.localeCompare(b.day));
    try { await this.plugin.saveSettings(); }
    catch (error) { new P.Notice("Couldn't save the productive time source."); console.error(error); }
    this.plugin.refresh();
  }
  source(key) {
    const source = pdSources[key];
    const manager = this.plugin.app.plugins;
    const active = manager?.getPlugin?.(source.id) || manager?.plugins?.[source.id];
    const root = active?.settings?.rootFolder;
    return {
      ...source,
      enabled: Boolean(active),
      installed: Boolean(active || manager?.manifests?.[source.id]),
      prefix: active?.settings ? P.normalizePath(typeof root === "string" && root.trim() ? root : source.folder) + "/" : ""
    };
  }
  // Cache parsed data until Obsidian reports a changed or moved session, or
  // until the selected plugins are enabled, disabled or change their folders.
  invalidate(path) {
    if (path && !this.cache?.sources.some(s => s.prefix && path.startsWith(s.prefix)) &&
      !Object.keys(pdSources).some(k => {
        const source = this.source(k);
        return source.prefix && path.startsWith(source.prefix);
      })) return;
    this.cache = null;
    clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => this.plugin.refresh(), 80);
  }
  dispose() { clearTimeout(this.refreshTimer); }
  snapshot() {
    const sources = Object.entries(pdSources).map(([key]) => ({key, ...this.source(key)}));
    const signature = JSON.stringify(sources);
    if (this.cache?.signature === signature) return this.cache;
    const maps = {study: new Map(), work: new Map()};
    if (sources.some(s => s.prefix)) for (const file of this.plugin.app.vault.getMarkdownFiles()) {
      const matching = sources.filter(s => s.prefix && file.path.startsWith(s.prefix) &&
        file.path.slice(s.prefix.length).split("/").length === 2);
      if (!matching.length) continue;
      const fm = this.plugin.app.metadataCache.getFileCache(file)?.frontmatter;
      const session = pdClosedSession(fm);
      if (!session) continue;
      // A session's containing dashboard folder and YAML dashboard ID agree.
      for (const s of matching) {
        if (file.path.slice(s.prefix.length).split("/")[0] !== fm.dashboard) continue;
        // Disambiguate the standard schemas if users configure the same root.
        if (s.key === "study" && Object.hasOwnProperty.call(fm,"project")) continue;
        if (s.key === "work" && !Object.hasOwnProperty.call(fm,"project")) continue;
        const map = maps[s.key];
        if (!map.has(session.day)) map.set(session.day, []);
        map.get(session.day).push(session);
      }
    }
    return this.cache = {signature, sources, maps};
  }
  read(day, mode) {
    const keys = pdActiveSources(mode);
    if (!keys.length) return {minutes:null, missing:[], ready:true};
    const { sources, maps } = this.snapshot();
    const chosen = sources.filter(s => keys.includes(s.key));
    const missing = chosen.filter(s => !s.enabled);
    const ready = !missing.length && chosen.every(s => s.prefix);
    const minutes = ready ? pdDistinctMinutes(keys.flatMap(k => maps[k].get(day) || [])) : null;
    return {minutes, missing, ready};
  }
  project(dashboard, record) {
    const mode = this.selection(dashboard, record.date);
    if (mode === "manual" || record.dayType !== "work") return record;
    return {...record, productiveMin: this.read(record.date, mode).minutes};
  }
  renderPicker(parent, dashboard, day, mode, editable=true) {
    const field = parent.createDiv("pd-field");
    const label = field.createEl("label", {text:"Productive time source",cls:"pd-field-head"});
    if(!editable){label.createSpan({cls:"pd-muted",text:pdModes[mode]+" · Source changes apply from today"});return field}
    const select = label.createEl("select", {cls:"pd-input","attr":{"aria-label":"Productive time source"}});
    for (const [value,text] of Object.entries(pdModes)) select.createEl("option", {text, attr:{value}});
    select.value = mode;
    select.addEventListener("change", () => void this.choose(dashboard, day, select.value));
    return field;
  }
  renderValue(field, day, mode) {
    const state = this.read(day, mode);
    field.createDiv({cls:"pd-input",text:state.minutes === null ? "Unavailable" : x(state.minutes),attr:{"aria-label":"Automatic productive time"}});
    const detail = field.createDiv({cls:"pd-muted",text:state.ready ? "Completed sessions only." :
      state.missing.length ? "Enable the selected source to show productive time." : "Waiting for the selected source…"});
    for (const source of state.missing) {
      const line = detail.createDiv();
      if (source.installed) line.createSpan({text:"Enable " + source.name + " in Community plugins."});
      else line.createEl("a", {text:"Install " + source.name,attr:{
        href:"https://github.com/tanishdt/" + source.id,
        target:"_blank", rel:"noopener noreferrer"
      }});
    }
  }
}
