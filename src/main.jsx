import React,{useState as state,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {House,MapPin,Layers,BriefcaseBusiness,Plus,Bell,CalendarDays,ChevronRight,ChevronLeft,ShoppingBag,Store,FileText,Check,Phone,Camera,Images,X,Minus,Search,Package,ClipboardCheck,Clock3,ArrowUpRight,MapIcon,Expand,UserRound,ScrollText,ShoppingCart,LocateFixed,Download,RotateCcw,ChartNoAxesCombined,TrendingUp,ReceiptText,Sun,Box,Ellipsis,CheckCheck} from './icons'
import {provider,seed,reducer,mode,stages,rub,shortDate,total,categories} from './data'
import MapView from './map'
import avatar from './avatar.jpg'
import {pdf} from './pdf'
import './style.css'
import './v2.css'
import {Setup,Notify,installed} from './setup'
import r0 from './report0.webp'
import r1 from './report1.webp'
import r2 from './report2.webp'
import r3 from './report3.webp'
const samples={v1:[r0,r1],v2:[r2],v3:[r3]}
const pictures=v=>v.photos.length?v.photos:samples[v.id]||[]
function account(){try{return JSON.parse(localStorage.getItem('metropol.profile2'))}catch{return null}}
const landing={'Маршрут дня':'home','Карта точек':'map','Каталог':'catalog','Сделки':'deals'}

const today=(d)=>new Date(d).toDateString()===new Date().toDateString()
const times=['09:40','10:30','12:00','14:30','16:00']
const pages={home:'Мой день',map:'Торговые точки',catalog:'Каталог',deals:'Сделки',profile:'Мой профиль',orders:'Заказы и счета',visits:'История визитов',alerts:'Уведомления'}
function Logo(){return <button className="logo" onClick={()=>location.reload()}>metropol</button>}
function Line({I,title,sub,extra,onClick}){return <button className="line" onClick={onClick}><span className="ico"><I size={20}/></span><span className="grow"><b>{title}</b><small>{sub}</small></span>{extra}<ChevronRight size={17} color="#a2aab8"/></button>}
function Tabs({values,value,set}){return <div className="tabs">{values.map(x=><button key={x} className={value===x?'active':''} onClick={()=>set(x)}>{x}</button>)}</div>}
function App(){
const [user,A]=state(account),[setup,H]=state(!user),[tab,J]=state('Фотоотчёты')
function finish(data){try{localStorage.setItem('metropol.profile2',JSON.stringify(data))}catch{}A(data);H(false);go(landing[data.goal]||'home')}
const [s,S]=state(null),[page,P]=state(landing[user?.goal]||'home'),[modal,M]=state(''),[cid,C]=state('c3'),[oid,O]=state(''),[did,D]=state(''),[vid,V]=state(''),[cart,K]=state({}),[q,Q]=state(''),[filter,F]=state('Все'),[note,N]=state(''),[draft,R]=state({}),[busy,B]=state(false),[temp,T]=state(false),[product,U]=state(null)
useEffect(()=>{provider.load().then(S).catch(()=>{if(mode==='mock'){S(seed());T(true)}else N('Сервер недоступен')})},[])
useEffect(()=>{if(note){const t=setTimeout(()=>N(''),3400);return()=>clearTimeout(t)}},[note])
useEffect(()=>{document.body.style.overflow=modal?'hidden':'';function key(e){if(e.key==='Escape')M('')}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[modal])
if(!s)return <center>{note||'METROPOL'}</center>
if(setup)return <Setup user={user||s.user} finish={finish}/>
const client=id=>s.clients.find(c=>c.id===id),c=client(cid),order=s.orders.find(o=>o.id===oid),deal=s.deals.find(d=>d.id===did),visit=s.visits.find(v=>v.id===vid)
const visits=s.visits.filter(v=>today(v.date)),orders=s.orders.filter(o=>today(o.date)),route=s.clients.slice(0,5).map(x=>({...x,status:visits.some(v=>v.clientId===x.id)?'visited':'planned'})),done=route.filter(v=>v.status==='visited').length,next=route.find(x=>x.status!=='visited')
const cartItems=s.products.filter(p=>cart[p.id]).map(p=>({productId:p.id,qty:cart[p.id],price:p.price})),amount=total({items:cartItems})
const nav=[['home',House,'Главная'],['map',MapPin,'Точки'],['catalog',Package,'Каталог'],['deals',BriefcaseBusiness,'Сделки'],['profile',UserRound,'Профиль']]
function go(p){P(p);M('');F('Все');Q('');window.scrollTo(0,0)}
function point(x){C(x.id);M('Торговая точка')}
function showOrder(o){O(o.id);C(o.clientId);M('Заказ')}
function showDeal(d){D(d.id);C(d.clientId);M('Сделка')}
function showVisit(v){V(v.id);C(v.clientId);M('Отчёт')}
async function save(op,p,fn){if(busy)return;B(true);try{const n=temp?reducer(s,op,p):await provider.execute(op,p);S(n);fn?.(n)}catch(e){N(e.message)}finally{B(false)}}
function change(p,n){K({...cart,[p.id]:Math.max(0,Math.min(p.stock,n))})}
function qty(p){let num=cart[p.id]||0;return num?<div className="qty"><button onClick={()=>change(p,num-1)}><Minus/></button>{num}<button disabled={num>=p.stock} onClick={()=>change(p,num+1)}><Plus/></button></div>:<button className="plus" aria-label="Добавить" disabled={!p.stock} onClick={()=>change(p,1)}><Plus/></button>}
function image(p){const i=s.products.indexOf(p);return <div className="pack" style={{backgroundPosition:(i%3)*50+'% '+Math.floor(i/3)*50+'%'}}/>}
const summary=[['Визиты',done,' / 5',MapPin,'#295de9','visits','M0 32 Q12 33 21 24 T42 23 T65 16 T85 10 T108 4'],['Заказы',orders.length,'',ShoppingBag,'#14a47c','orders','M0 33 Q12 32 21 28 T42 24 T62 16 T84 19 T108 5'],['Сумма заказов',rub(orders.reduce((a,o)=>a+total(o),0)),'',ReceiptText,'#7957e9','orders','M0 32 Q10 26 20 28 T42 20 T64 22 T86 13 T108 5'],['В работе',s.deals.filter(x=>x.stage!=='won').length,' сделок',BriefcaseBusiness,'#e38936','deals','M0 34 Q12 22 22 25 T43 19 T64 12 T87 18 T108 6']]
const select=<label>Торговая точка<select value={cid} onChange={e=>C(e.target.value)}>{s.clients.map(x=><option key={x.id} value={x.id}>{x.name} · {x.address}</option>)}</select></label>
const search=<div className="search"><Search size={19}/><input placeholder="Поиск" value={q} onChange={e=>Q(e.target.value)}/></div>
const match=x=>x.toLowerCase().includes(q.trim().toLowerCase())
const filtered=s.clients.filter(x=>(filter==='Все'||x.type===filter)&&match(x.name+x.address))
function rows(arr,kind){return arr.length?arr.map(a=>kind==='visit'?<Line key={a.id} I={ClipboardCheck} title={client(a.clientId).name} sub={a.result} extra={<small>{shortDate(a.date)} · {a.time}</small>} onClick={()=>showVisit(a)}/>:kind==='order'?<Line key={a.id} I={ReceiptText} title={client(a.clientId).name+' · №'+a.number} sub={shortDate(a.date)+' · '+(a.paid?'Оплачен':a.invoice?'Счёт выставлен':a.status)} extra={<b>{rub(total(a))}</b>} onClick={()=>showOrder(a)}/>:<Line key={a.id} I={Store} title={a.name} sub={a.address} onClick={()=>point(a)}/>):<p>Записей пока нет</p>}
function start(){M('Новый визит')}
async function photos(e){const files=[...e.target.files].slice(0,4-(draft.photos||[]).length);e.target.value='';B(true);try{const pics=[];for(const f of files){const img=await createImageBitmap(f);const canvas=document.createElement('canvas'),k=Math.min(1,1200/Math.max(img.width,img.height));canvas.width=img.width*k;canvas.height=img.height*k;canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);pics.push(canvas.toDataURL('image/jpeg',.78));img.close()}R(d=>({...d,photos:[...d.photos||[],...pics]}))}catch{N('Не удалось открыть фото. Выберите JPEG или PNG.')}finally{B(false)}}
const actions=[['Новый визит',MapPin,start],['Оформить заказ',ShoppingBag,()=>go('catalog')],['Новая сделка',BriefcaseBusiness,()=>M('Новая сделка')],['Заказы и счета',ReceiptText,()=>go('orders')],['История визитов',Clock3,()=>go('visits')]]
const unread=s.notifications.some(x=>!x.read)
return <><header><div className="wrap"><Logo/><button className="deskProfile" onClick={()=>go("profile")}>Мой профиль</button><div className="right"><button className="bell" aria-label="Уведомления" onClick={()=>go('alerts')}><Bell size={21}/>{unread&&<i/>}</button><button className="person" onClick={()=>go('profile')}><img src={avatar}/><span><b>{user.name}</b><small>{s.user.role}</small></span></button></div></div></header>
<aside><Logo/>{[...nav.slice(0,3),['orders',ReceiptText,'Заказы и счета'],nav[3],['visits',Camera,'Отчёты']].map(([key,I,t])=><button className={page===key?'chosen':''} key={key} onClick={()=>go(key)}><I size={20} solid={page===key}/>{t}</button>)}<button className="blue" onClick={()=>M('Быстрые действия')}><Plus size={19}/>Создать</button><button className="sideuser" onClick={()=>go('profile')}><img src={avatar}/><span>{user.name}<small>Мой профиль</small></span></button></aside><main className="wrap" key={page}>{temp&&<p>Память браузера недоступна. Данные сохраняются только до перезагрузки.</p>}
<div className="heading"><h1>{page!=='home'&&<button onClick={()=>go('home')}><ChevronLeft/></button>}{pages[page]}</h1>{page==='home'?<span className="date"><CalendarDays size={17}/>{new Date().toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'})}</span>:page==='deals'?<button className="blue" onClick={()=>M('Новая сделка')}><Plus/>Сделка</button>:page==='alerts'?<button className="link" onClick={()=>save('notifications.read',{})}>Прочитать все</button>:null}</div>
{page==='home'&&<>
<div className="hero"><div><span>Добрый день, {user.name.split(' ')[0]}</span><h2>{done===5?'Маршрут пройден':<>Выполнено {done} из 5<br/>визитов на сегодня</>}</h2><button onClick={()=>next?point(next):go('visits')}>{next?'Следующая точка':'Посмотреть отчёты'}<ChevronRight size={17}/></button></div></div>
<div className="stats">{summary.map(([t,v,a,I,col,to],i)=><button onClick={()=>go(to)} key={t}><div className="statlabel"><I size={18}/>{t}</div><div className="number">{v}<span>{i===3?'':a}</span></div></button>)}</div>
<div className="split"><section><div className="head"><h2>Маршрут дня</h2><button className="link" onClick={()=>go('visits')}>История<ChevronRight size={16}/></button></div>
{route.map((x,i)=><button key={x.id} className={'stop '+(next?.id===x.id?'current':'')} onClick={()=>point(x)}><time>{times[i]}</time><span className={'dot '+x.status}>{x.status==='visited'?<Check size={14} strokeWidth={3}/>:i+1}</span><span className="grow"><b>{x.name}</b><small>{x.address}</small></span>{next?.id===x.id?<span className="tag">Далее</span>:<ChevronRight size={17} color="#b4bbc5"/>}</button>)}</section>
<section className="geo"><div className="head"><h2>Карта визитов</h2><button className="link" onClick={()=>go('map')}><Expand size={18}/> Открыть</button></div><MapView list={route} onPick={point}/></section></div>
<div className="head lower"><h2>Последние заказы</h2><button className="link" onClick={()=>go('orders')}>Все заказы<ChevronRight size={16}/></button></div><section>{rows(s.orders.slice(0,3),'order')}</section></>}
{page==='map'&&<>{search}<Tabs values={['Все','Спецмагазин','Мини-маркет']} value={filter} set={F}/><div className="split reverse"><section>{rows(filtered)}</section><MapView full list={filtered} onPick={point}/></div></>}
{page==='visits'&&<><button className="blue" onClick={start}><Plus/>Новый визит</button><section>{rows(s.visits,'visit')}</section></>}
{page==='catalog'&&<>{select}{search}<Tabs values={categories} value={filter} set={F}/><div className="grid">{s.products.filter(x=>(filter==='Все'||x.category===filter)&&match(x.name+x.sku)).map(p=><article key={p.id}><button className="product" onClick={()=>{U(p.id);M('Товар')}}>{image(p)}<small>{p.sku} · {p.stock} {p.unit}</small><b>{p.name}</b></button><div className="price"><strong>{rub(p.price)}</strong>{qty(p)}</div></article>)}</div>{!s.products.some(x=>(filter==='Все'||x.category===filter)&&match(x.name+x.sku))&&<p>Нет совпадений</p>}</>}
{page==='orders'&&<><Tabs values={['Все','Со счётом','Без счёта','Оплачены']} value={filter} set={F}/><section>{rows(s.orders.filter(o=>filter==='Все'||(filter==='Со счётом'?o.invoice:filter==='Без счёта'?!o.invoice:o.paid)),'order')}</section><button className="blue" onClick={()=>go('catalog')}>Новый заказ</button></>}
{page==='deals'&&<>{search}<Tabs values={['Все',...stages.map(x=>x.name)]} value={filter} set={F}/><section>{s.deals.filter(d=>match(d.title+client(d.clientId).name)&&(filter==='Все'||stages.find(x=>x.id===d.stage).name===filter)).map(d=><Line key={d.id} I={BriefcaseBusiness} title={d.title} sub={client(d.clientId).name} extra={<span className="end"><b>{rub(d.amount)}</b><small style={{color:stages.find(x=>x.id===d.stage).color}}>{stages.find(x=>x.id===d.stage).name}</small></span>} onClick={()=>showDeal(d)}/>)}</section></>}
{page==='alerts'&&<section>{s.notifications.map(n=><Line key={n.id} I={n.read?CheckCheck:Bell} title={n.title} sub={n.subtitle} extra={n.read?null:<i className="unread"/>} onClick={()=>{save('notifications.read',{id:n.id});go(n.type==='visit'?'visits':n.type==='deal'?'deals':'orders')}}/>)}</section>}
{page==='profile'&&<section className="profile"><div className="cover"/><div className="bio"><img src={avatar}/><button className="soft" onClick={()=>H(true)}>Настроить профиль</button></div><h2>{user.name}</h2><p>{user.role} · {user.region}</p>
<Tabs values={['Фотоотчёты','Визиты','Заказы','Настройки']} value={tab} set={J}/>
{tab==='Фотоотчёты'&&<div className="gallery">{s.visits.flatMap(v=>pictures(v).map((src,i)=><button key={v.id+i} onClick={()=>showVisit(v)}><img src={src}/><b>{client(v.clientId).name}</b><small>{shortDate(v.date)} · {v.time}</small></button>))}<button className="addphoto" onClick={start}><Camera/>Новый отчёт</button></div>}
{tab==='Визиты'&&rows(s.visits,'visit')}{tab==='Заказы'&&rows(s.orders,'order')}
{tab==='Настройки'&&<><Notify/><Line I={Bell} title="Уведомления" sub={'Непрочитанных · '+s.notifications.filter(n=>!n.read).length} onClick={()=>go('alerts')}/>{mode==='mock'&&<Line I={RotateCcw} title="Сбросить демоданные" onClick={()=>M('Сброс данных')}/>}<p>Деморежим · данные на устройстве</p></>}</section>}
</main>
<footer>{!!amount&&<button className="blue basket" onClick={()=>M('Корзина')}><ShoppingCart/>Корзина · {rub(amount)}</button>}<div className="dock"><nav>{nav.map(([key,I,t])=><button key={key} className={page===key?'here':''} onClick={()=>go(key)}><I size={22} solid={page===key}/><span>{t}</span></button>)}</nav><button className="add" aria-label="Создать" onClick={()=>M('Быстрые действия')}><Plus size={29}/></button></div></footer>
{modal&&<div className="shade" onMouseDown={e=>e.target===e.currentTarget&&M('')}><section className="sheet" key={modal} role="dialog" aria-modal="true"><div className="head"><h2>{modal}</h2><button className="close" onClick={()=>M('')}><X size={20}/></button></div>
{modal==='Быстрые действия'&&actions.map(([t,I,f])=><Line key={t} I={I} title={t} onClick={f}/>)}
{modal==='Торговая точка'&&<><h2>{c.name}</h2><p>{c.type} · {c.address}</p><small>{c.contact} · {c.phone}</small><div className="pair"><button className="blue" onClick={start}>Начать визит</button><button className="soft" onClick={()=>go('catalog')}>Новый заказ</button></div><Line I={BriefcaseBusiness} title="Сделки" sub={s.deals.find(d=>d.clientId===cid)?.title||'Создать сделку'} onClick={()=>{let d=s.deals.find(d=>d.clientId===cid);d?showDeal(d):M('Новая сделка')}}/><h3>История точки</h3>{rows(s.visits.filter(v=>v.clientId===cid),'visit')}{rows(s.orders.filter(o=>o.clientId===cid),'order')}</>}
{modal==='Новый визит'&&<>{select}<label>Результат встречи<select value={draft.result||'Заказ согласован'} onChange={e=>R({...draft,result:e.target.value})}>{['Заказ согласован','Проверка остатков','Повторный визит','Точка закрыта','Отказ'].map(v=><option key={v}>{v}</option>)}</select></label><label>Комментарий<textarea placeholder="Остатки, договорённости, замечания" value={draft.comment||''} onChange={e=>R({...draft,comment:e.target.value})}/></label>
<h3>Фотоотчёт · {draft.photos?.length||0}/4</h3><div className="pics">{draft.photos?.map((p,i)=><button key={i} onClick={()=>R({...draft,photos:draft.photos.filter((_,k)=>k!==i)})}><img src={p}/><X/></button>)}</div>
{!(draft.photos?.length>=4)&&<div className="pair">{['Камера','Галерея'].map((t,i)=><label className="soft" key={t}>{i?<Images/>:<Camera/>}{t}<input hidden type="file" accept="image/*" capture={i?undefined:'environment'} multiple={!!i} onChange={photos}/></label>)}</div>}
<button className="blue wide" disabled={busy} onClick={()=>save('visit.create',{clientId:cid,photos:[],comment:'',result:'Заказ согласован',...draft},n=>{R({});showVisit(n.visits[0]);N('Визит сохранён')})}>Завершить визит</button></>}
{modal==='Отчёт'&&<><h2>{c.name}</h2><p>{c.address} · {shortDate(visit.date)}, {visit.time}</p><b>{visit.result}</b><p>{visit.comment}</p>{pictures(visit).map((v,i)=><img key={i} className="photo" src={v}/>)}<button className="blue wide" onClick={()=>go('catalog')}>Оформить заказ</button><button className="soft wide" onClick={()=>go('home')}>К маршруту</button></>}
{modal==='Товар'&&s.products.filter(p=>p.id===product).map(p=><div key={p.id}>{image(p)}<h2>{p.name}</h2><p>{p.sku} · В наличии {p.stock} {p.unit}</p><div className="price">{rub(p.price)} / {p.unit}{qty(p)}</div></div>)}
{(modal==='Корзина'||modal==='Заказ')&&<>{modal==='Корзина'?select:<><h2>№ {order.number} · {c.name}</h2><p>{shortDate(order.date)} · {order.status}</p></>}{(modal==='Корзина'?cartItems:order.items).map(i=>{let p=s.products.find(x=>x.id===i.productId);return <div className="line" key={p.id}>{image(p)}<span className="grow"><b>{p.name}</b><small>{i.qty} × {rub(i.price)}</small></span>{modal==='Корзина'?qty(p):<b>{rub(i.qty*i.price)}</b>}</div>})}<h2 className="price">Итого <b>{rub(modal==='Корзина'?amount:total(order))}</b></h2>
{modal==='Корзина'?<button className="blue wide" disabled={!amount||busy} onClick={()=>save('order.create',{clientId:cid,items:cartItems},n=>{K({});showOrder(n.orders[0]);N('Заказ создан')})}>Создать заказ</button>:order.invoice?<><p>{order.paid?'Оплачен':'Ожидает оплаты'} · Демо, не для оплаты</p><button className="blue wide" onClick={()=>pdf(order,c,s.products)}><Download/>Скачать счёт PDF</button><button className="soft wide" onClick={()=>{const d=s.deals.find(x=>x.clientId===cid&&x.stage!=='won');d?showDeal(d):M('Новая сделка')}}>Перейти к сделке</button></>:<button className="blue wide" disabled={busy} onClick={()=>save('invoice.create',{id:oid},()=>N('Счёт сформирован'))}>Выставить счёт</button>}</>}
{modal==='Новая сделка'&&<form onSubmit={e=>{e.preventDefault();const p=Object.fromEntries(new FormData(e.target));save('deal.create',{...p,amount:+p.amount,clientId:cid,stage:'new'},n=>showDeal(n.deals[0]))}}>{select}<label>Название<input name="title" required defaultValue={'Поставка · '+c.name}/></label><label>Сумма, ₽<input type="number" required name="amount" min="1" defaultValue={order?.clientId===cid?total(order):amount||''}/></label><button className="blue wide" disabled={busy}>Создать сделку</button></form>}
{modal==='Сделка'&&<><h2>{deal.title}</h2><p>{c.name} · {rub(deal.amount)}</p><h3>Этап сделки</h3>{stages.map(x=><button key={x.id} className="line" disabled={busy} onClick={()=>save('deal.stage',{id:did,stage:x.id},()=>N('Этап сохранён'))}><i className="unread" style={{background:x.color}}/><span className="grow">{x.name}</span>{deal.stage===x.id&&<Check color="#ff6539"/>}</button>)}<button className="soft wide" onClick={()=>point(c)}>Карточка точки</button></>}
{modal==='Сброс данных'&&<><p>Созданные отчёты, фото, сделки и заказы будут удалены с этого устройства.</p><button className="blue wide" onClick={()=>save('reset',{},()=>{R({});K({});C('c3');go('home')})}>Вернуть исходные данные</button></>}
</section></div>}
{note&&<div className="toast">{note}</div>}</>}
createRoot(document.getElementById('root')).render(<App/>)
if(document.querySelector('link[rel=manifest]')&&import.meta.env.PROD&&location.protocol==='https:'&&'serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
