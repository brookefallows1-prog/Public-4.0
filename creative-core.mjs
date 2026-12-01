export const formats={square:[1080,1080],portrait:[1080,1350],story:[1080,1920],pin:[1000,1500],banner:[1200,628],poster:[1200,1800]};
export function keywords(s){return [...new Set(s.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu)||[])].filter(x=>!['the','and','for','with','that','this','from','your','you','are','our'].includes(x)).slice(0,20)}
export function stats(s){const words=s.trim()?s.trim().split(/\s+/).length:0;return {words,characters:s.length,minutes:Math.ceil(words/220)}}
export function copyText(d){return [d.title,d.body,d.cta,d.link,d.tags].filter(Boolean).join('\n\n')}
export function safeLink(s){try{return ['https:','http:'].includes(new URL(s).protocol)}catch{return false}}
export function saveDraft(storage,key,data,expected){try{if(storage.getItem(key)!==expected)return false;storage.setItem(key,JSON.stringify(data));return true}catch{return false}}
