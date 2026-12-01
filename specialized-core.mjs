export function fieldsFor(r){return r.inputs.split(',').map(s=>s.trim()).filter(Boolean)}
export function valid(d,fields){return !!d&&typeof d==='object'&&fields.every(k=>typeof d[k]==='string'&&d[k].length<=50000)&&Array.isArray(d.items)&&d.items.length<=100&&d.items.every(x=>typeof x==='string'&&x.length<=50000)}
export function move(a,i,j){if(i<0||j<0||i>=a.length||j>=a.length)return a.slice();const b=a.slice();b.splice(j,0,b.splice(i,1)[0]);return b}
export function metrics(s,k){const words=s.trim().split(/\s+/).filter(Boolean);return {words:words.length,minutes:Math.ceil(words.length/200),matches:k.trim()?s.toLowerCase().split(k.trim().toLowerCase()).length-1:0}}
export function saveChecked(storage,key,expected,value){if(storage.getItem(key)!==expected)throw Error('Another tab changed this draft. Reload before saving.');const raw=JSON.stringify(value);storage.setItem(key,raw);return raw}
