import React,{useEffect,useRef} from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
const origin=[55.772,37.604]
function plan(){
const canvas=document.createElement('canvas');canvas.width=canvas.height=1200
const c=canvas.getContext('2d');c.fillStyle='#e9ebef';c.fillRect(0,0,1200,1200)
c.save();c.translate(600,600);c.rotate(-.29)
for(let i=-12;i<=12;i++)for(let j=-16;j<=16;j++){
let x=i*82,y=j*54;c.fillStyle=(i*i+j*11)%23===2?'#cde8cf':'#f6f6f5';c.fillRect(x+4,y+4,74,46)
c.strokeStyle='#e8e8e7';c.lineWidth=5;c.strokeRect(x+10,y+11,60,32)}
c.restore()
function road(pts,w){c.beginPath();pts.forEach(p=>c.lineTo(...p));c.strokeStyle='#dadde0';c.lineWidth=w+2;c.stroke();c.strokeStyle='white';c.lineWidth=w;c.stroke()}
road([[100,180],[365,475],[540,690],[860,1060]],14);road([[468,0],[536,290],[586,550],[760,1200]],11);road([[0,795],[230,686],[475,610],[690,582],[946,600],[1200,682]],16);road([[950,0],[826,290],[736,710],[810,1200]],10)
c.font='bold 17px sans-serif';c.fillStyle='#979da5';for(let [x,y,t] of [[350,362,'БЕЛОРУССКАЯ'],[620,470,'НОВОСЛОБОДСКАЯ'],[421,737,'ПАТРИАРШИЕ'],[713,836,'ТВЕРСКОЙ'],[803,540,'ЦВЕТНОЙ БУЛЬВАР']])c.fillText(t,x,y)
return canvas.toDataURL()
}
let fallback
export default function MapView({list,onPick,full=false}){
const ref=useRef(),click=useRef();click.current=onPick
useEffect(()=>{const m=L.map(ref.current,{zoomControl:false,scrollWheelZoom:full,minZoom:11,maxZoom:18,attributionControl:false}).setView(origin,13)
const attr=L.control.attribution({prefix:false}).addTo(m);attr.addAttribution('Схема • демо')
const bg=L.imageOverlay(fallback ||= plan(),[m.unproject(m.project(origin,14).subtract([600,600]),14),m.unproject(m.project(origin,14).add([600,600]),14)]).addTo(m)
const live=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,opacity:1,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(m)
live.once('tileload',()=>{attr.removeAttribution('Схема • демо');bg.remove()})
L.control.zoom({position:'bottomright'}).addTo(m)
const coords=list.map(v=>[v.lat,v.lng])
if(list.length>1)m.fitBounds(coords,{padding:[39,45],maxZoom:15});else if(list.length)m.setView(coords[0],15)
if(!full)L.polyline(coords,{color:'#ff6539',dashArray:'5 8',weight:3,opacity:.75}).addTo(m)
list.forEach((v,i)=>L.marker(coords[i],{title:v.name,icon:L.divIcon({className:'marker',html:'<span class="pin '+v.status+'">'+(v.status==='visited'?'✓':(i+1))+'</span>',iconSize:[32,32],iconAnchor:[16,29]})}).addTo(m).on('click',()=>click.current(v)))
const ro=new ResizeObserver(()=>m.invalidateSize());ro.observe(ref.current)
return()=>{ro.disconnect();m.remove()}},[list.map(v=>v.id+v.status).join(),full])
return <div ref={ref} className={'map '+(full?'full':'')}/>
}
