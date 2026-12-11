const assert = require('node:assert/strict');
const Module = require('node:module');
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
class MarkdownRenderChild {constructor(el){this.containerEl=el}}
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
global.document={createElementNS:(ns,tag)=>new El(tag)};
(async()=>{
const p=new Dashboard(app);
await p.onload();
const root=new El('article');
let child;
p.blocks['productivity-today']('id: cfa',root,{addChild(v){child=v}});
const draw=()=>child.render();
draw();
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
p.onunload();
console.log('Passed: real code-block rendering, four source choices, custom folders, no double count, missing/disabled UI, metadata edits and deletions, no manual overwrite, and prior-day protection.');
})().catch(e=>{console.error(e);process.exitCode=1});
