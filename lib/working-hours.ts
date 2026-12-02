export const days = [
  ['mon','Понедельник','в понедельник'], ['tue','Вторник','во вторник'], ['wed','Среда','в среду'],
  ['thu','Четверг','в четверг'], ['fri','Пятница','в пятницу'], ['sat','Суббота','в субботу'], ['sun','Воскресенье','в воскресенье'],
] as const

export type Day = typeof days[number][0]
export type WeeklyHours = Partial<Record<Day, {opens:string; closes:string}>>
const dayMinutes = 24 * 60
const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone:'Asia/Yekaterinburg', weekday:'short', hour:'2-digit', minute:'2-digit', hourCycle:'h23',
})

export function validHours(opens:string, closes:string) {
  const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/
  return time.test(opens) && (time.test(closes) || closes==='24:00') && opens!==closes
}

function minutes(time:string) {
  const [hours,value] = time.split(':').map(Number)
  return hours * 60 + value
}

function duration(value:number) {
  return [Math.floor(value / 60) ? Math.floor(value / 60)+' ч' : '', value % 60 ? value % 60+' мин' : ''].filter(Boolean).join(' ')
}

export function storeHoursStatus(hours:WeeklyHours, now:Date) {
  const parts=Object.fromEntries(formatter.formatToParts(now).map(({type,value})=>[type,value]))
  const day=days.findIndex(([key])=>key===parts.weekday.toLowerCase())
  const current=Number(parts.hour)*60+Number(parts.minute)
  const periods:{start:number;end:number;offset:number;opens:string}[]=[]
  for(let offset=-1;offset<=7;offset++){
    const slot=hours[days[(day+offset+7)%7][0]]
    if(!slot || !validHours(slot.opens,slot.closes))continue
    const opens=minutes(slot.opens), closes=minutes(slot.closes)
    const start=offset*dayMinutes+opens
    const end=offset*dayMinutes+closes+(closes<opens?dayMinutes:0)
    const preceding=periods.at(-1)
    if(preceding && preceding.end>=start)preceding.end=Math.max(preceding.end,end)
    else periods.push({start,end,offset,opens:slot.opens})
  }
  const active=periods.find(({start,end})=>start<=current && current<end)
  if(active)return {label:'Сейчас открыто',detail:active.end>=current+7*dayMinutes?'Круглосуточно':'До закрытия '+duration(active.end-current)}
  const next=periods.find(({start})=>start>current)
  if(!next)return null
  const when=next.offset===0?'сегодня':next.offset===1?'завтра':days[(day+next.offset)%7][2]
  return {label:'Сейчас закрыто',detail:'Откроется '+when+' в '+next.opens}
}
