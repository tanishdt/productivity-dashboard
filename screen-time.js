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
