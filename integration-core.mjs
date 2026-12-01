export function replaceStoryboard(clips,next,source){if(typeof source!=='string'||!source||source.length>500)throw Error('Invalid storyboard source');const kept=clips.filter(c=>c.storyboardSource!==source);if(kept.length+next.length>200)throw Error('Maximum 200 clips');return [...kept,...next.map(c=>({...c,storyboardSource:source}))]}
export function cueBar(c,d){return {left:100*c.start/d,width:100*(c.end-c.start)/d}}
export function dragLayer(l,dx,dy,w,h){return {...l,x:Math.max(0,Math.min(1,l.x+dx/w)),y:Math.max(0,Math.min(1,l.y+dy/h))}}
