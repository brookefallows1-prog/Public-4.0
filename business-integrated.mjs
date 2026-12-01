import {validDate} from './release-core.mjs';
import {valid,metrics} from './business-core.mjs';
export const departments=[7,8,9,10,11,12];
export function validateBook(book){return book&&departments.every(d=>Array.isArray(book[d])&&book[d].length<=5000&&book[d].every(r=>valid(r,d))&&new Set(book[d].map(r=>r.id)).size===book[d].length)}
export function changeBook(current,expected,book){if(current?.revision!==expected)throw Error('A newer version exists. Reload before saving.');if(!validateBook(book))throw Error('Invalid business records');return {revision:(expected||0)+1,value:book}}
export function overview(book){const tasks=book[8],deliveries=book[10];return {budget:tasks.reduce((s,r)=>s+Number(r.values[4]),0),tasks:tasks.length,approved:tasks.filter(r=>r.values[3].trim().toLowerCase()==='approved').length,calendar:[...tasks.map(r=>({name:r.values[0],date:r.values[1],status:r.values[3],type:'Task'})),...deliveries.map(r=>({name:r.values[0],date:r.values[2],status:r.values[3],type:'Delivery'}))].filter(r=>validDate(r.date)).sort((a,b)=>a.date.localeCompare(b.date)),metrics:metrics(book[11])}}
export function mergeBook(book,other,id){if(!validateBook(other))throw Error('Invalid backup');const next=Object.fromEntries(departments.map(d=>[d,[...book[d],...other[d].map(r=>({...r,id:id()}))]]));if(!validateBook(next))throw Error('Record limit or duplicate identifier');return next}
