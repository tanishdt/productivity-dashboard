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
  return {raw,extra,prior,total:raw===null||raw<prior?null:raw+extra-prior};
}
function validateScreenChange(original, record, previous, next, oldPrevious) {
  const moved=original && original.date!==record.date;
  if(moved && (original.screenAfterMidnightMin || oldPrevious?.screenAfterMidnightMin))
    throw new Error("Clear this day's linked overnight screen time before changing its date.");
  const {raw,extra,prior}=screenBreakdown(record,previous);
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
  }
}
