// Source sheet boundaries in a 720 × 405 reference frame. Keep the opposite
// cell and the neighbouring rows outside the clipping rectangle.
const edges=[[0,71,140,208,274,340,405],[0,70,135,202,269,335,405],[0,70,142,210,281,347,405],[0,67,135,202,270,337,405],[0,70,138,204,270,339,405]]
edges.push([0,67,135,202,270,337,405])
export function panorama(n,title,tag='',kind='',extra=''){
 if(n>=72&&n<=85){
  const k=n-72
  return '<div class="pano '+kind+'"><i aria-hidden="true" class="strip bank6" style="aspect-ratio:3.55;background-position:'+(k%2?99.6:.4)+'% '+(.25+Math.floor(k/2)*99.5/6)+'%;background-size:202% 716%"></i><div><small>'+tag+'</small><strong>'+title+'</strong>'+extra+'</div></div>'
 }
 const sheet=Math.floor(n/12),r=Math.floor(n%12/2)
 const y=edges[sheet][r]+2,height=edges[sheet][r+1]-y-4
 return '<div class="pano '+kind+'"><i aria-hidden="true" class="strip bank'+sheet+'" style="aspect-ratio:'+(sheet===5?200.25:sheet>=3?300.375:356)+'/'+height+';background-position:'+(n%2?99.6:.4)+'% '+(100*y/(405-height)).toFixed(3)+'%;background-size:202.25% '+(40500/height).toFixed(3)+'%"></i><div><small>'+tag+'</small><strong>'+title+'</strong>'+extra+'</div></div>'
}
import {contextArt} from './episodes.mjs'
export function eventArt(id,season){
 if(id>=2000)return contextArt[id]?.[1]??10
 const groups=[[42,4,21],[58,6,29],[10,49,33],[52,53,24],[32,27,28],[40,55,13],[0,58,9],[1,53,24],[28,29,11],[52,2,31]]
 const basic={3:5,4:25,5:4,7:25,8:10,9:10,12:33,13:10,14:12,15:17,18:26,19:5,21:25,23:25,24:10,25:12,26:6,28:24,29:13,30:28,31:4,32:16,33:4,34:21,38:4,40:21,42:5,45:27,49:5,53:32,54:14,55:19,56:2,57:1,61:2,62:24,68:3,72:2,81:7,86:19,90:16,97:6,101:2}
 const group=groups[Math.floor((id-1000)/36)]
 return group?group[(id+season)%3]:basic[id]??10
}
