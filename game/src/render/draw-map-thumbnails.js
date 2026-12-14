import { terrainFor } from '../engine/terrain-for-map.js';
import { regionFor } from '../data/map-regions.js';
import { roundRect } from './draw-helpers.js';
const TILE={meadow:'#9ed67a',forest:'#57a85c',river:'#63c3ec',hill:'#dcb56e',gate:'#cfa8ec'};
const BIOME={desert:'#f2d492',marsh:'#8fc7a8',mountain:'#c4beb0',harbor:'#a8d8ea',island:'#a8e0c8',cave:'#a79bb5',castle:'#e0d0bc',city:'#eedcae',ruins:'#d3bf9e',garden:'#b5e39a',library:'#e6d3ae',tower:'#cbb8dd',road:'#e8d9a8',village:'#f0dcae'};
function tree(ctx,cx,cy,s){ctx.fillStyle='#6b4a26';ctx.fillRect(cx-.6,cy+s*.25,1.2,s*.7);ctx.fillStyle='#2d6a35';ctx.beginPath();ctx.arc(cx,cy,s,0,7);ctx.fill();ctx.fillStyle='#43a047';ctx.beginPath();ctx.arc(cx-s*.35,cy-s*.3,s*.55,0,7);ctx.fill();}
export function drawMapThumbnail(ctx,map,index,x,y,w,h){
 const region=regionFor(index);
 ctx.save();ctx.shadowColor='rgba(90,60,20,.35)';ctx.shadowBlur=5;ctx.shadowOffsetY=2;
 roundRect(ctx,x,y,w,h,8);const g=ctx.createLinearGradient(x,y,x+w,y+h);
 g.addColorStop(0,'#ffffff');g.addColorStop(.45,region.tint);g.addColorStop(1,region.color+'55');
 ctx.fillStyle=g;ctx.fill();ctx.restore();
 ctx.strokeStyle=region.color;ctx.lineWidth=2.2;roundRect(ctx,x,y,w,h,8);ctx.stroke();
 ctx.strokeStyle='#fff';roundRect(ctx,x+2.5,y+2.5,w-5,h-5,6);ctx.stroke();
 const sun=ctx.createRadialGradient(x+w-8,y+6,1,x+w-8,y+6,20);
 sun.addColorStop(0,'rgba(255,230,150,.95)');sun.addColorStop(1,'rgba(255,230,150,0)');ctx.fillStyle=sun;ctx.fillRect(x,y,w,h);
 const bx=x+4,by=y+4,bw=w-8,bh=h-8,topW=bw*.7,rowH=bh/6;
 ctx.beginPath();ctx.moveTo(bx+(bw-topW)/2,by);ctx.lineTo(bx+(bw+topW)/2,by);
 ctx.lineTo(bx+bw,by+bh);ctx.lineTo(bx,by+bh);ctx.closePath();
 ctx.fillStyle='#8a5a2b';ctx.fill();ctx.strokeStyle='#5d3a17';ctx.lineWidth=2;ctx.stroke();
 ctx.save();ctx.clip();
 terrainFor(index).forEach((tile)=>{
  const rowW=topW+(bw-topW)*(tile.y/5),cellW=rowW/8;
  const cx=bx+bw/2-rowW/2+tile.x*cellW,cy=by+tile.y*rowH;
  ctx.fillStyle=tile.kind==='meadow'&&BIOME[map.terrain]?BIOME[map.terrain]:TILE[tile.kind];
  ctx.fillRect(cx,cy,cellW,rowH);
  ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(cx,cy,cellW,1.4);
  ctx.fillStyle='rgba(70,45,15,.18)';ctx.fillRect(cx,cy+rowH-1.4,cellW,1.4);
  const mx=cx+cellW/2,my=cy+rowH/2;
  if(tile.kind==='river'){ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=1.3;
   ctx.beginPath();ctx.moveTo(cx+2,my-1);ctx.quadraticCurveTo(mx,my-3,cx+cellW-2,my-1);ctx.stroke();
   ctx.strokeStyle='rgba(30,110,180,.55)';ctx.beginPath();ctx.moveTo(cx+2,my+2.4);ctx.quadraticCurveTo(mx,my+.6,cx+cellW-2,my+2.4);ctx.stroke();}
  if(tile.kind==='forest'){tree(ctx,mx-3,my,2.6);tree(ctx,mx+3.2,my+1,2.1);}
  if(tile.kind==='hill'){ctx.fillStyle='#a87f3d';ctx.beginPath();ctx.moveTo(cx+1.5,cy+rowH-1);ctx.lineTo(mx,cy+1);ctx.lineTo(cx+cellW-1.5,cy+rowH-1);ctx.fill();
   ctx.fillStyle='#fff8ec';ctx.beginPath();ctx.moveTo(mx-2.2,cy+3.4);ctx.lineTo(mx,cy+1);ctx.lineTo(mx+2.2,cy+3.4);ctx.lineTo(mx,cy+4.6);ctx.fill();}
  if(tile.kind==='gate'){ctx.strokeStyle='#5b2a86';ctx.lineWidth=1.8;
   ctx.beginPath();ctx.moveTo(cx+2.5,cy+rowH-1);ctx.lineTo(cx+2.5,my);ctx.quadraticCurveTo(mx,cy-1,cx+cellW-2.5,my);ctx.lineTo(cx+cellW-2.5,cy+rowH-1);ctx.stroke();
   ctx.fillStyle='#ffd54f';ctx.beginPath();ctx.arc(mx,cy+2.6,1.5,0,7);ctx.fill();}
  if(tile.kind==='meadow'&&(tile.x*7+tile.y*13+index)%5===0){
   ctx.fillStyle=['#ff8fab','#ffd54f','#ffffff'][(tile.x+tile.y)%3];
   ctx.beginPath();ctx.arc(mx,my,1.5,0,7);ctx.fill();}
 });
 const shade=ctx.createLinearGradient(bx,by,bx+bw,by+bh);
 shade.addColorStop(0,'rgba(255,240,200,.2)');shade.addColorStop(1,'rgba(60,35,10,.22)');ctx.fillStyle=shade;ctx.fillRect(bx,by,bw,bh);ctx.restore();
 ctx.fillStyle=region.color;ctx.beginPath();ctx.arc(x+7,y+7,4.6,0,7);ctx.fill(); ctx.fillStyle='#fff';ctx.font='900 6.5px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText(String(index+1),x+7,y+7.4);
 return region;
}
export const MAP_THUMBNAILS={pictured:24,regions:6,realTerrain:true};
