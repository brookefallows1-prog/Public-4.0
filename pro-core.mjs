export const end=c=>c.start+c.out-c.in;
export const duration=cs=>Math.max(0,...cs.map(end));
export function motion(c,t){const p=Math.max(0,Math.min(1,(t-c.start)/(c.out-c.in)));return {x:c.x+(c.x2-c.x)*p,y:c.y+(c.y2-c.y)*p,scale:c.scale+(c.scale2-c.scale)*p,alpha:Math.min(1,c.fade?Math.min(p*(c.out-c.in)/c.fade,(1-p)*(c.out-c.in)/c.fade):1)}}
export function validate(c){return ['start','in','out','x','y','x2','y2','scale','scale2','fade','gain','pan'].every(k=>Number.isFinite(c[k]))&&c.start>=0&&c.in>=0&&c.out>c.in&&c.out<=3600&&end(c)<=3600&&c.scale>0&&c.scale2>0&&c.fade>=0&&c.gain>=0&&c.gain<=2&&Math.abs(c.pan)<=1&&['video','overlay','audio'].includes(c.track)}
