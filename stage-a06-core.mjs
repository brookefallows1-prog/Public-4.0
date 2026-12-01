import {validCaptions} from './stage-a05-core.mjs';
export function reviseCues(card,rows){const cues=rows.map(r=>({text:String(r.text).trim(),start:Number(r.start),end:Number(r.end)}));if(!validCaptions(cues,card.seconds)||cues.some(c=>!c.text))throw Error('Invalid caption timing or text');return {...card,captions:cues,body:cues.map(c=>c.text).join('\n')}}
export function validLayers(a){return Array.isArray(a)&&a.length<=20&&a.every(l=>l&&typeof l.text==='string'&&l.text.length<=500&&[l.x,l.y].every(v=>Number.isFinite(v)&&v>=0&&v<=1)&&Number.isFinite(l.size)&&l.size>=12&&l.size<=100)}
export function checkedWrite(current,expected,value){if(current?.revision!==expected)throw Error('Newer saved version exists; recover before saving');return {revision:(expected||0)+1,value}}
