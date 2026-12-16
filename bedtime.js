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
