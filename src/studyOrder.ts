import {days} from './course'
import inventory from './curriculum/inventory.json'

export const orderKey='v1/settings/finalOrder'

// IDs belong to lessons and saved attempts. Only their calendar positions move.
const theoryDays=days.slice()
const repair=days.findIndex(d=>d.id==='D25')
const theory=days.findIndex(d=>d.id==='D26')
theoryDays[repair]=days[theory]
theoryDays[theory]=days[repair]

export function studyDays(values:Map<string,string>){
  const order=values.get(orderKey)
  const hasCalendar=values.get('v1/settings/start')||Number(values.get('v1/session/D25'))||Number(values.get('v1/session/D26'))
  return order==='fixed'||(!order&&hasCalendar)?days:theoryDays
}

// Keep the planner, Resume and syllabus in the same order as the lesson panels.
const byLesson=new Map(Object.values(inventory).flatMap(d=>d.blocks.flatMap(b=>b.problems)).map((id,i)=>[id,i]))
export function studyTasks<T extends {day:{id:string};id:string}>(tasks:T[],values:Map<string,string>){
  const slots=new Map(studyDays(values).map((d,i)=>[d.id,i]))
  return tasks.slice().sort((a,b)=>{
    const day=slots.get(a.day.id)!-slots.get(b.day.id)!
    if(day)return day
    return byLesson.get(a.id)!-byLesson.get(b.id)!
  })
}
