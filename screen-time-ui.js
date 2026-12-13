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
