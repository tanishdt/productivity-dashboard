const assert = require('node:assert/strict');
const Module = require('node:module');
const RealDate=Date;
let nowMs=+new RealDate(2026,2,9,0,15);
global.Date=class extends RealDate {
  constructor(...args){if(args.length) super(...args);else super(nowMs)}
  static now(){return nowMs}
};
class El {
  constructor(tag,opts) {
    this.tag=tag; this.opts=typeof opts==='string'?{cls:opts}:opts||{};
    this.dataset={};this.children=[];this.handlers={};this.style={setProperty(){}};
  }
  createEl(tag,opts){return this.appendChild(new El(tag,opts))}
  createDiv(opts){return this.createEl('div',opts)}
  createSpan(opts){return this.createEl('span',opts)}
  appendChild(el){this.children.push(el);return el}
  setAttribute(){}
  contains(target){return Boolean(target&&this.find(el=>el===target))}
  focus(){document.activeElement=this}
  querySelector(selector){
    const match=/^\[data-pd-date-action="([^"]+)"\]$/.exec(selector);
    return match ? this.find(el=>el.dataset.pdDateAction===match[1]) : null;
  }
  setText(text){this.opts.text=text}
  empty(){this.children=[]}
  toggleClass(){}
  addClass(){}
  addEventListener(k,f){this.handlers[k]=f}
  closest(){return null}
  find(f){if(f(this))return this;for(const c of this.children){const r=c.find(f);if(r)return r}}
}
let saved;
class Plugin {
  constructor(app){this.app=app;this.blocks={}}
  loadData(){return saved}
  saveData(v){saved=JSON.parse(JSON.stringify(v));return Promise.resolve()}
  addSettingTab(){}
  registerMarkdownCodeBlockProcessor(id,fn){this.blocks[id]=fn}
  addCommand(){}
  registerEvent(){}
}
class MarkdownRenderChild {
  constructor(el){this.containerEl=el;el.isConnected=true;this.cleanup=[]}
  register(fn){this.cleanup.push(fn)}
  registerInterval(id){this.register(()=>clearInterval(id))}
  dispose(){for(const fn of this.cleanup)fn()}
}
class UI {constructor(){}}
class File {constructor(path){this.path=path}}
const api = { Plugin, MarkdownRenderChild, PluginSettingTab:UI, Modal:UI,FuzzySuggestModal:UI,
 Notice:UI,TFile:File, normalizePath:s=>s.replace(/\/$/,''),setIcon(){} };
const load=Module._load;
Module._load=function(id,...other){return id==='obsidian'?api:load.call(this,id,...other)};
const Dashboard = require('./main.js').default;
const now=new Date();
const key=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today=key(now), yesterday=key(new Date(now.getFullYear(),now.getMonth(),now.getDate()-1));
const records=new Map();
function log(path,start,end,data={}){const f=new File(path);records.set(f,{dashboard:'cfa',session:1,start,end,...data});return f}
const study=log('Data/Study/cfa/A.md',today+'T10:00:00',today+'T11:00:00');
const work=log('Work Logs/cfa/A.md',today+'T10:30:00',today+'T12:00:00',{project:'p'});
log('Data/Study/cfa/In-progress.md',today+'T12:00:00','');
log('Work Logs/cfa/Tasks/t.md',today+'T12:00:00',today+'T23:00:00',{project:'p',work_task:true});
log('Unrelated/cfa/Note.md',today+'T00:00:00',today+'T23:00:00');
log('Data/Study/cfa/Yesterday.md',yesterday+'T10:00:00',yesterday+'T11:00:00');
const active={'study-dashboard':{settings:{rootFolder:'Data/Study'}},'work-dashboard':{settings:{rootFolder:'Work Logs'}}};
const handler = {};
const app={plugins:{getPlugin:id=>active[id],manifests:{}},workspace:{onLayoutReady:f=>f()},
 vault:{getMarkdownFiles:()=>[...records.keys()],on:(id,f)=>handler[id]=f},
 metadataCache:{getFileCache:f=>({frontmatter:records.get(f)}),on:(id,f)=>handler[id]=f}};
global.document={activeElement:null,createElementNS:(ns,tag)=>new El(tag)};
global.window={setTimeout,clearTimeout,setInterval};
(async()=>{
const p=new Dashboard(app);
await p.onload();
const root=new El('article');
let child;
p.blocks['productivity-today']('id: cfa',root,{addChild(v){child=v}});
const statsRoot=new El('article');
let statsChild;
p.blocks['productivity-stats']('id: cfa',statsRoot,{addChild(v){statsChild=v}});
child.onload();
statsChild.onload();
const draw=()=>child.render();
const sleep=(ms=90)=>new Promise(resolve=>setTimeout(resolve,ms));
const picker=()=>root.find(el=>el.tag==='select'&&el.opts.attr?.['aria-label']==='Productive time source');
const value=()=>root.find(el=>el.opts.attr?.['aria-label']==='Automatic productive time')?.opts.text;
assert.equal(picker().value,'manual');
assert.equal(value(),undefined);
for (const [mode,time] of [['study','1h'],['work','1h 30m'],['both','2h']]) {
  const select=picker();select.value=mode;select.handlers.change();
  await Promise.resolve();
  draw();assert.equal(picker().value,mode);assert.equal(value(),time);
}
const old={date:yesterday,dayType:'work',productiveMin:55};
const curr={date:today,dayType:'work',productiveMin:99};
assert.equal(p.autoTime.project('cfa',old).productiveMin,55);
assert.equal(p.autoTime.project('cfa',curr).productiveMin,120);
assert.equal(curr.productiveMin,99);
assert.equal(p.autoTime.read(yesterday,'work').minutes,0);
delete active['work-dashboard'];
draw();assert.equal(value(),'Unavailable');
assert.equal(root.find(e=>e.tag==='a').opts.attr.href,'https://github.com/tanishdt/work-dashboard');
app.plugins.manifests['work-dashboard']={};
draw();assert.ok(root.find(e=>e.opts.text==='Enable Work Dashboard in Community plugins.'));
active['work-dashboard']={settings:{rootFolder:'Work Logs'}};
records.delete(work);handler.delete(work);
draw();assert.equal(value(),'1h');
records.get(study).end=today+'T12:00:00';handler.changed(study);
draw();assert.equal(value(),'2h');
const manual=picker();manual.value='manual';manual.handlers.change();
await Promise.resolve();
draw();assert.equal(value(),undefined);
assert.equal(p.autoTime.project('cfa',curr).productiveMin,99);
assert.deepEqual(saved.productivity.cfa.productiveSourceChanges,[{day:today,mode:'manual'}]);
const nav=action=>root.find(el=>el.dataset.pdDateAction===action);
const chosenDate=()=>root.find(el=>el.tag==='time').opts.attr.datetime;
assert.deepEqual(root.find(el=>el.opts.attr?.role==="group"&&el.opts.attr['aria-label']==='Dashboard date navigation').children.map(el=>el.opts.attr['aria-label']),["Previous day","Today","Next day"]);
assert.equal(chosenDate(),today);
assert.ok(child.clockEl);
assert.equal(today,'2026-03-09');
assert.equal(yesterday,'2026-03-08');
p.autoTime.choose('cfa',today,'study');
p.days.days.set('past',{...old,path:'past',dashboardId:'cfa',wake:'07:00',sleep:'22:00',screenMin:30,essentialsMin:60,extraSleepMin:0,urgentMin:0,note:'Past note'});
p.days.days.set('current',{...curr,path:'current',dashboardId:'cfa',wake:'09:00',sleep:'22:00',screenMin:30,essentialsMin:60,extraSleepMin:0,urgentMin:0,note:'Current note'});
nav('previous').handlers.click();
assert.equal(chosenDate(),yesterday);
assert.equal(document.activeElement.dataset.pdDateAction,'previous');
assert.ok(!child.clockEl);
assert.ok(!picker());
assert.equal(root.find(el=>el.opts.attr?.['aria-label']==='Productive time').value,'55m');
assert.equal(root.find(el=>el.opts.attr?.['aria-label']==='Woke up').value,'07:00');
await sleep();
assert.ok(statsRoot.find(el=>el.opts.text==='Selected day'));
assert.ok(statsRoot.find(el=>el.opts.text==='55m'));
assert.ok(!statsRoot.find(el=>el.opts.text==='2h'));
const note=root.find(el=>el.opts.attr?.['aria-label']==='Note for selected day');
assert.equal(note.value,'Past note');
const writes=[];
p.days.save=async(dash,original,data)=>{await sleep(5);writes.push({dash,date:data.date,note:data.note,wake:data.wake});const path=original?.path||data.date;p.days.days.set(path,{...data,path,dashboardId:dash});return true};
note.value='Past edit';
note.handlers.change();
const wake=root.find(el=>el.opts.attr?.['aria-label']==='Woke up');wake.value='06:30';wake.handlers.change();
nav('next').handlers.click();
assert.equal(chosenDate(),today);
assert.equal(value(),'2h');
assert.equal(root.find(el=>el.opts.attr?.['aria-label']==='Note for selected day').value,'Current note');
await sleep();
assert.deepEqual(writes.map(x=>[x.date,x.note,x.wake]),[[yesterday,'Past edit','07:00'],[yesterday,'Past edit','06:30']]);
nav('next').handlers.click();
assert.equal(chosenDate(),'2026-03-10');
assert.equal(child.clockEl,null);
await p.stampNow('cfa','wake');
assert.equal(writes.at(-1).date,today);
nav('today').handlers.click();
assert.equal(chosenDate(),today);
assert.ok(child.clockEl);
nowMs=+new RealDate(2026,2,10,0,1);
child.tick();
await sleep();
assert.equal(chosenDate(),'2026-03-10');
assert.ok(child.clockEl);
// A previously automatic day reads that day's sessions, not now's.
p.getProd('cfa').productiveSourceChanges=[{day:yesterday,mode:'study'},{day:today,mode:'manual'}];
nav('previous').handlers.click();
assert.equal(chosenDate(),today);
assert.equal(value(),undefined);
nav('previous').handlers.click();
assert.equal(chosenDate(),yesterday);
assert.equal(value(),'1h');
const fullRoot=new El('article');
let fullChild;
p.blocks['productivity-dashboard']('id: cfa',fullRoot,{addChild(v){fullChild=v}});
fullChild.render();
assert.equal(fullRoot.find(el=>el.tag==='time').opts.attr.datetime,yesterday);
assert.ok(fullRoot.find(el=>el.opts.text==='Selected day'));
assert.ok(fullRoot.find(el=>el.opts.text==='View data through selected date'));
assert.equal(p.viewDay('other'),'2026-03-10');
child.dispose();
statsChild.dispose();
p.onunload();
console.log('Passed: real code-block rendering, shared date navigation, as-of stats, DST boundary, rapid edit followed by navigation, today command and midnight rollover, four source choices, custom folders, no double count, missing/disabled UI, metadata edits and deletions, no manual overwrite, and prior-day protection.');
})().catch(e=>{console.error(e);process.exitCode=1});
