// Source sheet boundaries in a 720 × 405 reference frame. Keep the opposite
// cell and the neighbouring rows outside the clipping rectangle.
const edges=[[0,71,140,208,274,340,405],[0,70,135,202,269,335,405],[0,70,142,210,281,347,405],[0,67,135,202,270,337,405],[0,70,138,204,270,339,405]]
edges.push([0,67,135,202,270,337,405])
// A photo of its own, named after its file: a36-NAME.webp.
export const art36=name=>'art36 a-'+name
// The pictures with a title are the headings of a page: VoiceOver jumps between them.
const head60=kind=>/major/.test(kind)?' role="heading" aria-level="1"':/minor|cast24/.test(kind)?' role="heading" aria-level="2"':''
export function panorama(n,title,tag='',kind='',extra=''){
 if(typeof n==='string'&&n.startsWith('goods '))
  return '<div class="pano '+kind+'"><i aria-hidden="true" class="strip goods50" style="--slot:'+n.slice(6)+'"></i><div><small>'+tag+'</small><strong'+head60(kind)+'>'+title+'</strong>'+extra+'</div></div>'
 if(typeof n==='string')
  return '<div class="pano '+kind+'"><i aria-hidden="true" class="strip '+art36(n)+'"></i><div><small>'+tag+'</small><strong'+head60(kind)+'>'+title+'</strong>'+extra+'</div></div>'
 if(n>=72&&n<=85){
  const k=n-72
  return '<div class="pano '+kind+'"><i aria-hidden="true" class="strip bank6" style="aspect-ratio:3.55;background-position:'+(k%2?99.6:.4)+'% '+(.25+Math.floor(k/2)*99.5/6)+'%;background-size:202% 716%"></i><div><small>'+tag+'</small><strong'+head60(kind)+'>'+title+'</strong>'+extra+'</div></div>'
 }
 const sheet=Math.floor(n/12),r=Math.floor(n%12/2)
 const y=edges[sheet][r]+2,height=edges[sheet][r+1]-y-4
 return '<div class="pano '+kind+'"><i aria-hidden="true" class="strip bank'+sheet+'" style="aspect-ratio:'+(sheet===5?200.25:sheet>=3?300.375:356)+'/'+height+';background-position:'+(n%2?99.6:.4)+'% '+(100*y/(405-height)).toFixed(3)+'%;background-size:202.25% '+(40500/height).toFixed(3)+'%"></i><div><small>'+tag+'</small><strong'+head60(kind)+'>'+title+'</strong>'+extra+'</div></div>'
}
import {contextArt} from './episodes.mjs'
// Every question has its own photo. Variants of one question share it.
const older={18:26,19:5,45:27,53:32,54:14,57:1,62:24,68:3,81:7,97:6,101:2}
export function eventArt(id){
 if(id>=1000)return contextArt[id]?.[1]??10
 return older[id]??'z-'+id
}
