import React,{useState,useEffect} from 'react'
import {Bell,Check,Download,ChevronLeft} from './icons'
let installer
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e;window.dispatchEvent(new Event('readyinstall'))})
export const installed=()=>window.navigator.standalone||matchMedia('(display-mode: standalone)').matches
export function Notify(){
const [msg,set]=useState(''),[can,allow]=useState(!!installer),[app,appSet]=useState(installed)
useEffect(()=>{const on=()=>allow(true),done=()=>appSet(true);window.addEventListener('readyinstall',on);window.addEventListener('appinstalled',done);return()=>{window.removeEventListener('readyinstall',on);window.removeEventListener('appinstalled',done)}},[])
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
const secure=location.protocol==='https:'&&document.querySelector('link[rel=manifest]')
async function test(){
try{
if(!secure)return set('Для теста откройте PWA с сайта по HTTPS.')
if(ios&&!installed())return set('Сначала откройте приложение с экрана «Домой».')
if(!('Notification'in window&&'serviceWorker'in navigator))return set('Браузер не поддерживает системные уведомления.')
const p=Notification.permission==='default'?await Notification.requestPermission():Notification.permission
if(p!=='granted')return set('Нет разрешения. Включите уведомления для METROPOL в настройках устройства.')
let reg=await navigator.serviceWorker.getRegistration()
if(!reg)await navigator.serviceWorker.register('./sw.js')
reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,no)=>setTimeout(()=>no(new Error('sw-timeout')),8000))]).catch(()=>null)
if(!reg)return set('Сервис-воркер не активировался. Переоткройте приложение и попробуйте ещё раз.')
await reg.showNotification('METROPOL · Маршрут готов',{body:'На сегодня запланировано 5 визитов. Откройте маршрут дня.',icon:new URL('./icon-192.png',location.href).href,badge:new URL('./icon-192.png',location.href).href,tag:'test-visit',requireInteraction:true,vibrate:[120,60,120],silent:false})
set('Запрос передан системе. Проверьте центр уведомлений.')
}catch{set('Система не приняла запрос. Проверьте разрешение и откройте установленное приложение повторно.')}
}
return <div className="notify"><h3>{app?'Приложение установлено':'METROPOL на телефоне'}</h3>
{!secure?<p>Для установки и уведомлений откройте опубликованную версию по HTTPS.</p>:!app&&<p>{ios?'Откройте сайт в Safari. Нажмите «Поделиться» → «На экран Домой». Запустите METROPOL с новой иконки.':'В меню браузера выберите установку приложения или добавление на главный экран.'}</p>}
{can&&!app&&<button className="soft wide" onClick={async()=>{await installer.prompt();installer=null;allow(false)}}><Download/>Установить</button>}
<p>Проверка покажет одно уведомление на этом устройстве.</p>
<button className="soft wide" onClick={test}><Bell/>Проверить уведомление</button><small role="status">{msg}</small></div>
}
export function Setup({user,finish}){
const [name,N]=useState(user.name),[goal,G]=useState(user.goal||'Маршрут дня'),[step,S]=useState(0)
return <div className="entry"><div className="welcome"><div className="print"><strong>metropol</strong><span>Москва<br/>Центральный округ</span></div>
<div className="questions"><div className="steps">{[0,1,2].map(n=><i key={n} className={n<=step?'on':''}/>)}</div>
{step===0?<><h1>Как вас зовут?</h1><p>Имя появится в профиле торгового представителя.</p><label>Имя и фамилия<input maxLength={45} value={name} onFocus={e=>e.target.select()} onChange={e=>N(e.target.value)}/></label></>:step===1?<><h1>С чего начнём?</h1><p>Выберите стартовый экран приложения.</p>{['Маршрут дня','Карта точек','Каталог','Сделки'].map(t=><button key={t} className="line" onClick={()=>G(t)}>{t}{t===goal&&<Check/>}</button>)}</>:<Notify/>}
<button className="blue wide" disabled={!name.trim()} onClick={()=>step===2?finish({...user,name:name.trim(),goal}):S(step+1)}>{step===2?'Открыть METROPOL':'Продолжить'}</button>
<button className="skip" onClick={()=>step?S(step-1):finish(user)}>{step?'Назад':'Войти в деморежиме'}</button></div></div></div>}
