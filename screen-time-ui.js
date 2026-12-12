class PDScreenTimeModal extends E.Modal {
  constructor(app, plugin, id, day, trigger) {
    super(app); Object.assign(this,{plugin,id,day,trigger,mode:null,saving:false});
  }
  onOpen(){ this.draw(); }
  draw(){
    const el=this.contentEl;
    el.empty(); this.titleEl.setText('Screen time · '+this.day);
    const {raw,extra,prior,total}=this.plugin.getScreenBreakdown(this.id,this.day);
    el.createEl('p',{cls:'setting-item-description',text:total===null
      ?(raw===null?'Enter the phone total to see adjusted screen time.':'The phone total is lower than the time assigned to the previous day.')
      :'Adjusted screen time: '+x(total)});
    const prev=screenDateOffset(this.day,-1), next=screenDateOffset(this.day,1);
    const fields=[
      ['total','Total screen time',raw,'Copy the unadjusted total your phone shows for '+this.day+'.'],
      ['extra','Extra screen time for this day',extra,'Time after midnight that appears in '+next+'’s phone total but belongs to '+this.day+'.'],
      ['prior','Screen time that belongs to the previous day',prior,'Time already in '+this.day+'’s phone total that belongs to '+prev+'. Same entry as the previous day’s extra time.'],
    ];
    if(!this.mode){
      for(const [mode,label,value,desc] of fields){
        const row=el.createDiv('pd-screen-option');
        const button=row.createEl('button',{type:'button',text:label});
        button.addEventListener('click',()=>{this.mode=mode;this.draw();});
        row.createDiv({cls:'setting-item-description',text:(value===null?'Not logged':x(value))+' · '+desc});
      }
      return;
    }
    const [,label,value,desc]=fields.find(f=>f[0]===this.mode);
    el.createEl('p',{text:desc});
    const input=el.createEl('input',{type:'text',cls:'pd-input',attr:{'aria-label':label,placeholder:'e.g. 2h or 2:30'}});
    input.value=value===null||value===0&&this.mode!=='total'?'':x(value);
    const error=el.createDiv({cls:'setting-item-description',attr:{role:'alert'}});
    const controls=el.createDiv('pd-screen-actions');
    const save=controls.createEl('button',{type:'button',cls:'mod-cta',text:'Save'});
    const back=controls.createEl('button',{type:'button',text:'Back'});
    back.addEventListener('click',()=>{if(!this.saving){this.mode=null;this.draw();}});
    const submit=async ()=>{
      if(this.saving)return;
      const text=input.value.trim();
      const value=text?vt(text,'h'):null;
      if(text&&(value===null||!/^(?:\d+(?:\.\d+)?|\d+:[0-5]?\d|(?:(?:\d+(?:\.\d+)?)\s*h(?:ours?|rs?)?\s*)?(?:\d+\s*m(?:in(?:ute)?s?)?)?)$/i.test(text))){
        error.setText('Enter a duration such as 2h, 2:30 or 90m.');return;
      }
      this.saving=save.disabled=back.disabled=true;
      try{await this.plugin.saveScreenTime(this.id,this.day,this.mode,value);this.close();}
      catch(err){error.setText(err.message);}
      finally{this.saving=save.disabled=back.disabled=false;}
    };
    save.addEventListener('click',submit);
    input.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();void submit();}});
    input.focus();
  }
  onClose(){this.contentEl.empty();if(this.trigger?.isConnected)this.trigger.focus();}
}
