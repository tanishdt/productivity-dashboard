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
let modal;
class Modal extends UI {
  constructor(){super();this.titleEl=new El('h2');this.contentEl=new El('main');this.modalEl=new El('section')}
  open(){modal=this;this.onOpen()}
  close(){this.onClose?.();if(modal===this)modal=null}
}
class File {constructor(path){this.path=path}}
const api = { Plugin, MarkdownRenderChild, PluginSettingTab:UI, Modal,FuzzySuggestModal:UI,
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
// Exercise the live Verdict pill, not the existing export percentage.
const verdictFor=(record)=>{
  const target=new El('article');
  child.renderToday(target,[record],new Date());
  return target.find(el=>el.children.some(c=>c.opts.text==='Verdict'));
};
const baseDay={date:today,dayType:'work',wake:'09:00',sleep:'18:00',essentialsMin:60,urgentMin:0,extraSleepMin:0,note:"",screenMin:null,screenAfterMidnightMin:0,productiveScreenMin:0};
const verdict=verdictFor({...baseDay,productiveMin:259});
assert.equal(verdict.children[1].opts.text,'Average day, 54%');
assert.match(verdict.opts.attr.title,/54% productive.*4h 19m of 8h available/);
assert.equal(verdictFor({...baseDay,productiveMin:0}).children[1].opts.text,'Very bad day, 0%');
assert.equal(verdictFor({...baseDay,productiveMin:540}).children[1].opts.text,'Excellent day, 113%');
assert.equal(verdictFor({...baseDay,productiveMin:null}),undefined);
assert.equal(verdictFor({...baseDay,productiveMin:259,essentialsMin:540}),undefined);
assert.equal(verdictFor({...baseDay,productiveMin:259,dayType:'off'}),undefined);
// Drive the heatmap range control through its real render and modal callbacks.
const heatFor=(productiveMin,dayType='work')=>{
  const target=new El('article');
  child.renderHeatmap(target,[{...baseDay,productiveMin,dayType}],new Date(),null);
  return target;
};
const heatCell=heat=>heat.find(el=>el.opts.cls?.includes('is-today'));
const heatLegend=heat=>heat.find(el=>el.opts.attr?.['aria-label']==='Activity heatmap legend');
const hasLegendLabel=(heat,label)=>!!heatLegend(heat).find(el=>el.opts.text===label);
const heatButton=(heat)=>heat.find(el=>el.opts.attr?.['aria-label']==='Edit activity heatmap ranges');
const heatInput=name=>modal.contentEl.find(el=>el.tag==='input'&&el.opts.attr?.['aria-label']===name);
const heatAction=name=>modal.contentEl.find(el=>el.tag==='button'&&el.opts.text===name);
let heat=heatFor(259);
assert.ok(hasLegendLabel(heat,'Very bad day, <30%'));
assert.ok(hasLegendLabel(heat,'Average day, 50% to <70%'));
assert.ok(hasLegendLabel(heat,'Excellent day, 80%+'));
assert.match(heatCell(heat).opts.attr.title,/54%, Average day/);
const beforeHeatColor=heatCell(heat).style.background;
heatButton(heat).handlers.click();
assert.equal(modal.titleEl.opts.text,'Activity heatmap ranges');
assert.equal(heatInput('Good day starts at (%)').value,'70');
heatInput('Average day starts at (%)').value='60';
heatInput('Good day starts at (%)').value='55';
await heatAction('Save').handlers.click();
assert.match(modal.contentEl.find(el=>el.opts.attr?.role==='alert').opts.text,/increasing order/);
assert.deepEqual(p.prodHeatmapRanges('cfa'),[30,50,70,80]);
heatInput('Average day starts at (%)').value='45';
heatInput('Good day starts at (%)').value='50';
await heatAction('Save').handlers.click();
assert.equal(modal,null);
heat=heatFor(259);
assert.ok(hasLegendLabel(heat,'Good day, 50% to <80%'));
assert.match(heatCell(heat).opts.attr.title,/54%, Good day/);
assert.notEqual(heatCell(heat).style.background,beforeHeatColor);
assert.match(heatCell(heatFor(240)).opts.attr.title,/50%, Good day/);
assert.match(heatCell(heatFor(384)).opts.attr.title,/80%, Excellent day/);
assert.match(heatCell(heatFor(259,'off')).opts.attr.title,/Off day/);
assert.ok(heatCell(heatFor(null)).opts.attr.title.includes('not rated yet'));
assert.equal(verdictFor({...baseDay,productiveMin:259}).children[1].opts.text,'Average day, 54%');
assert.deepEqual(saved.productivity.cfa.heatmapRanges,[30,45,50,80]);
assert.deepEqual(p.prodHeatmapRanges('another-dashboard'),[30,50,70,80]);
const restored=new Dashboard(app);
await restored.loadSettings();
assert.deepEqual(restored.prodHeatmapRanges('cfa'),[30,45,50,80]);
heatButton(heat).handlers.click();
heatAction('Reset to defaults').handlers.click();
assert.equal(heatInput('Good day starts at (%)').value,'70');
heatAction('Cancel').handlers.click();
assert.deepEqual(p.prodHeatmapRanges('cfa'),[30,45,50,80]);
heatButton(heat).handlers.click();
heatAction('Reset to defaults').handlers.click();
await heatAction('Save').handlers.click();
assert.deepEqual(p.prodHeatmapRanges('cfa'),[30,50,70,80]);

// Verify the light-red default, editable special-day colors, legend sync and storage.
assert.equal(heatCell(heatFor(180)).style.background, '#F87171');
assert.notEqual(heatCell(heatFor(180)).style.background, heatCell(heatFor(60)).style.background);
assert.notEqual(heatCell(heatFor(180)).style.background, heatCell(heatFor(259)).style.background);
const openColors=()=>heatFor(180).find(e=>e.opts.attr?.['aria-label']==='Edit activity heatmap colors').handlers.click();
openColors();
assert.equal(modal.titleEl.opts.text,'Activity heatmap colors');
assert.equal(heatInput('Bad day color').value,'#f87171');
const chosen=[['Bad day','work','#e55361'],['Free day','free','#4567ab'],['Vacation','vacation','#246824'],['Off day','off','#abc123']];
for(const [label,,color] of chosen)heatInput(label+' color').value=color;
await heatAction('Save').handlers.click();
for(const [label,type,color] of chosen){
  const view=heatFor(180,type);
  assert.equal(heatCell(view).style.background,color);
  assert.ok(heatLegend(view).children.some(item=>item.children[0]?.style.background===color && item.children[1]?.opts.text.startsWith(label)));
}
assert.deepEqual(p.prodHeatmapRanges('cfa'),[30,50,70,80]);
assert.notEqual(p.prodHeatmapColors('another-dashboard').free,'#4567ab');
await restored.loadSettings();
assert.equal(restored.prodHeatmapColors('cfa').free,'#4567ab');
openColors();
heatAction('Reset colors').handlers.click();
heatAction('Cancel').handlers.click();
assert.equal(p.prodHeatmapColors('cfa').free,'#4567ab');
openColors();
heatAction('Reset colors').handlers.click();
await heatAction('Save').handlers.click();
assert.equal(p.settings.productivity.cfa.heatmapColors,undefined);
assert.equal(heatCell(heatFor(180)).style.background,'#F87171');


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
const realDaySave=p.days.save;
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
// Restore the actual daily-note writer and simulate persistence, including metadata reload.
p.days.save=realDaySave;
const files=new Map();
const hydrate=(path,frontmatter)=>{
  const f=new File(path);
  files.set(path,f);records.set(f,frontmatter);p.days.upsertFromCache(f);
  return f;
};
for(const path of ['past','current'])p.days.drop(path);
const folder='Productivity Logs/cfa/';
hydrate(folder+yesterday+'.md',{dashboard:'cfa',date:yesterday,daytype:'work',screen_min:600,productive_min:300});
hydrate(folder+today+'.md',{dashboard:'cfa',date:today,daytype:'work',screen_min:480,productive_min:240});
app.vault.getAbstractFileByPath=path=>files.get(path)||null;
app.fileManager={async processFrontMatter(file,edit){edit(records.get(file));}};
app.vault.process=async (file,edit)=>{file.body=edit(file.body||'---\n---\n');};
const getScreen=day=>p.getScreenBreakdown('cfa',day);
const screenButton=()=>root.find(el=>el.tag==='button'&&el.opts.attr?.['aria-label']==='Unproductive screen time');
const modalButton=label=>modal.contentEl.find(el=>el.tag==='button'&&el.opts.text===label);
const screenInput=id=>modal.contentEl.find(el=>el.tag==='input'&&el.opts.attr?.id==='pd-screen-'+id);
const submitScreen=()=>modal.contentEl.find(el=>el.tag==='form').handlers.submit({preventDefault(){}});
draw();
assert.equal(screenButton().opts.text,'10h');
screenButton().handlers.click();
assert.match(modal.titleEl.opts.text,/Unproductive screen time/);
assert.ok(screenInput('raw')&&screenInput('extra')&&screenInput('prior')&&screenInput('productive'));
assert.equal(screenInput('productive').value,'');
assert.equal(screenInput('raw').value,'10h');
screenInput('extra').value='2h';
await submitScreen();
assert.deepEqual(getScreen(yesterday),{raw:600,extra:120,prior:0,productive:0,total:720,unproductive:720});
assert.deepEqual(getScreen(today),{raw:480,extra:0,prior:120,productive:0,total:360,unproductive:360});
assert.equal(p.effectiveDays('cfa').find(r=>r.date===yesterday).screenMin,720);
nav('next').handlers.click();
assert.equal(chosenDate(),today);
assert.equal(screenButton().opts.text,'6h');
screenButton().handlers.click();
assert.equal(screenInput('prior').value,'2h');
screenInput('prior').value='1:75';
await submitScreen();
assert.ok(modal.contentEl.find(el=>el.opts.attr?.role==='alert').opts.text);
assert.equal(getScreen(today).total,360);
modalButton('Fetch').handlers.click();
assert.equal(screenInput('prior').value,'2h');
assert.match(modal.contentEl.find(el=>el.opts.attr?.role==='status').opts.text,/Fetched 2h/);
assert.equal(screenInput('raw').value,'8h');
screenInput('prior').value='2h 30m';
await submitScreen();
assert.equal(getScreen(yesterday).total,750);
assert.equal(getScreen(today).total,330);
await assert.rejects(p.saveScreenTime('cfa',today,'total',149),/lower/);
await assert.rejects(p.saveScreenTime('cfa',yesterday,'extra',481),/exceed/);
assert.equal(getScreen(today).raw,480);
assert.equal(records.get(files.get(folder+yesterday+'.md')).screen_after_midnight_min,150);
assert.equal(records.get(files.get(folder+today+'.md')).screen_min,480);
p.days.reindexAll();
assert.equal(getScreen(today).total,330);
assert.equal(getScreen(yesterday).total+getScreen(today).total,1080);
await p.saveScreenTime('cfa',today,'prior',null);
assert.equal(getScreen(yesterday).total,600);
assert.equal(getScreen(today).total,480);
await p.saveScreenTime('cfa',today,'extra',90);
assert.equal(getScreen(today).total,570);
assert.deepEqual(getScreen('2026-03-10'),{raw:null,extra:0,prior:90,productive:0,total:null,unproductive:null});
assert.equal(p.getScreenBreakdown('other',today).total,null);
await p.saveScreenTime('cfa',today,'extra',0);
// History's edit flow must preserve a separately saved transfer.
const beforeTransfer=p.days.get('cfa',yesterday);
await p.saveScreenTime('cfa',yesterday,'extra',120);
await p.applyDayEdit('cfa',beforeTransfer,{...beforeTransfer,note:'Updated note'});
assert.equal(getScreen(yesterday).extra,120);
assert.equal(getScreen(today).total,360);
assert.equal(p.days.get('cfa',yesterday).note,'Updated note');
screenButton().handlers.click();
assert.equal(screenInput('raw').value,'8h');
screenInput('raw').value='9h';
screenInput('extra').value='30m';
screenInput('prior').value='2h 30m';
screenInput('productive').value='2h';
screenInput('productive').handlers.input();
assert.match(modal.contentEl.find(el=>el.opts.cls==='pd-screen-preview').opts.text,/Unproductive screen time: 5h/);
await submitScreen();
assert.deepEqual(getScreen(today),{raw:540,extra:30,prior:150,productive:120,total:420,unproductive:300});
assert.equal(getScreen(yesterday).extra,150);
assert.equal(getScreen(yesterday).productive,0);
assert.equal(records.get(files.get(folder+today+'.md')).productive_screen_min,120);
assert.equal(records.get(files.get(folder+today+'.md')).screen_min,540);
assert.equal(records.get(files.get(folder+today+'.md')).productive_min,240);
p.days.upsertFromCache(files.get(folder+today+'.md'));
assert.equal(getScreen(today).unproductive,300);
assert.equal(p.effectiveDays('cfa').find(r=>r.date===today).unproductiveScreenMin,300);
await p.saveScreenFields('cfa',today,{raw:480,extra:0,prior:120});
assert.deepEqual(getScreen(today),{raw:480,extra:0,prior:120,productive:120,total:360,unproductive:240});
await assert.rejects(p.saveScreenFields('cfa',today,{productive:361}),/cannot exceed/);
await assert.rejects(p.saveScreenTime('cfa',yesterday,'extra',420),/following day logged as productive/);
await assert.rejects(p.saveScreenFields('cfa',today,{raw:60,prior:130}),/lower|exceed/);
assert.deepEqual(getScreen(today),{raw:480,extra:0,prior:120,productive:120,total:360,unproductive:240});
child.render();
assert.equal(screenButton().opts.text,'4h');
screenButton().handlers.click();
assert.equal(screenInput('productive').value,'2h');
screenInput('productive').value='';
await submitScreen();
assert.equal(getScreen(today).unproductive,360);
await p.saveScreenFields('cfa',today,{productive:120});
p.selectViewDay('cfa',today);
fullChild.render();
let clipboard;
Object.defineProperty(global,'navigator',{value:{clipboard:{async writeText(content){clipboard=content;}}},configurable:true});
fullRoot.find(el=>el.tag==='button'&&el.find(child=>child.opts.text==='View data through selected date')).handlers.click();
modalButton('Copy CSV').handlers.click();
await Promise.resolve();
const csv=clipboard.trim().split('\n').map(row=>row.split(','));
const screenColumn=csv[0].indexOf('screen_min');
assert.ok(screenColumn>=0);
assert.equal(csv.find(row=>row[0]===yesterday)[screenColumn],'720');
assert.equal(csv.find(row=>row[0]===today)[screenColumn],'360');
assert.equal(csv.find(row=>row[0]===today)[csv[0].indexOf('productive_screen_min')],'120');
assert.equal(csv.find(row=>row[0]===today)[csv[0].indexOf('unproductive_screen_min')],'240');
await p.saveScreenFields('cfa',today,{productive:360});
assert.equal(getScreen(today).unproductive,0);
await p.saveScreenFields('cfa',today,{raw:null});
assert.equal(getScreen(today).unproductive,null);
assert.equal(getScreen(today).productive,360);
modal.close();
// Open the real Today card's clock, save, reload, and override the date.
const testDay='2026-02-28';
hydrate(folder+testDay+'.md',{dashboard:'cfa',date:testDay,daytype:'work',wake:'03:00',sleep:'05:30',extra_sleep_min:180,awake_min:0});
p.days.reindexAll();
p.selectViewDay('cfa',testDay);child.render();
const clock=()=>root.find(el=>el.opts.attr?.['aria-label']==='Edit bedtime and date');
const dateSelect=()=>modal.contentEl.find(el=>el.opts.attr?.['aria-label']==='Bedtime date');
const bedTime=()=>modal.contentEl.find(el=>el.opts.attr?.['aria-label']==='Bedtime');
const bedStatus=()=>modal.contentEl.find(el=>el.opts.cls==='pd-bedtime-status').opts.text;
const submitBed=()=>modal.contentEl.find(el=>el.tag==='form').handlers.submit({preventDefault(){}});
const bedFM=()=>records.get(files.get(folder+testDay+'.md'));
assert.equal(bedFM().awake_min,0); // Legacy short-span calculation is unchanged.
clock().handlers.click();
assert.equal(dateSelect().value,'auto');
assert.match(bedStatus(),/2026-03-01 · 26h 30m elapsed/);
await submitBed();
assert.equal(bedFM().sleep_day_offset,1);
assert.equal(bedFM().awake_min,1410);
p.days.reindexAll();
child.render();
assert.ok(clock().find(el=>el.opts.text==='05:30 · 2026-03-01'));
clock().handlers.click();
assert.equal(dateSelect().value,'1');
dateSelect().value='0'; dateSelect().handlers.change();
assert.match(bedStatus(),/2026-02-28 · 2h 30m elapsed/);
await submitBed();
assert.equal(bedFM().sleep_day_offset,0);
assert.equal(bedFM().awake_min,0);
child.render();clock().handlers.click();
assert.equal(dateSelect().value,'0');
bedTime().value='02:00'; bedTime().handlers.input();
await submitBed();
assert.match(modal.contentEl.find(el=>el.opts.attr?.role==='alert').opts.text,/must be after wake-up/);
assert.equal(bedFM().sleep,'05:30');
dateSelect().value='auto'; dateSelect().handlers.change();
assert.match(bedStatus(),/2026-03-01 · 23h elapsed/);
await submitBed();
assert.equal(bedFM().awake_min,1200);
child.render();clock().handlers.click();
bedTime().value='22:00';dateSelect().value='auto';dateSelect().handlers.change();
assert.match(bedStatus(),/2026-02-28 · 19h elapsed/);
modal.close();
assert.equal(bedFM().sleep,'02:00'); // Closing without saving leaves the note unchanged.
child.render();clock().handlers.click();
bedTime().value='03:00';dateSelect().value='1';dateSelect().handlers.change();
await submitBed();
assert.equal(bedFM().awake_min,1260); // Equal clocks on adjacent dates are valid.
child.render();clock().handlers.click();bedTime().value='';bedTime().handlers.input();
await submitBed();
assert.equal(bedFM().sleep,'');
assert.equal(bedFM().sleep_day_offset,'');
p.selectViewDay('cfa',today);
// Validate the shipped source matches the code embedded in the installation file.
const fs=require('node:fs'), bundle=fs.readFileSync(__dirname+'/main.js','utf8');
for(const name of ['screen-time.js','screen-time-ui.js','pane-width.js','bedtime.js'])assert.ok(bundle.includes(fs.readFileSync(__dirname+'/'+name,'utf8')));
child.dispose();
statsChild.dispose();
p.onunload();
console.log('Passed: real code-block rendering, shared date navigation, as-of stats, DST boundary, rapid edit followed by navigation, today command and midnight rollover, four source choices, custom folders, no double count, missing/disabled UI, metadata edits and deletions, no manual overwrite, prior-day protection, and screen-time editing, productive deductions, validation, note persistence, and CSV compatibility.');
})().catch(e=>{console.error(e);process.exitCode=1});
