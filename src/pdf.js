import {jsPDF} from 'jspdf'
import font from './font.ttf?inline'
import {rub,total} from './data'
export function pdf(o,c,products){
const d=new jsPDF();d.addFileToVFS('Inter.ttf',font.split(',')[1]);d.addFont('Inter.ttf','Inter','normal');d.setFont('Inter')
function t(s,x,y,size=11,align='left'){d.setFontSize(size);d.text(String(s),x,y,{align})}
d.setTextColor('#2656ea');t('METROPOL',17,23,19);t('ДЕМО • НЕ ДЛЯ ОПЛАТЫ',193,23,11,'right');d.setTextColor('#172136');t('Счёт № '+o.number+' от '+new Date(o.date).toLocaleDateString('ru-RU'),17,45,21)
t('Поставщик    ООО «Метрополь Демо»',17,61);t('Покупатель   '+c.name,17,70);t(c.address,17,78)
t('Наименование',17,98);t('Кол-во',111,98);t('Цена',153,98,11,'right');t('Сумма',193,98,11,'right');d.line(17,102,193,102)
let y=112;for(const i of o.items){const p=products.find(x=>x.id===i.productId);t(p.name,17,y,10);t(i.qty+' '+p.unit,111,y,10);t(rub(i.price),153,y,10,'right');t(rub(i.qty*i.price),193,y,10,'right');y+=10}
d.line(17,y,193,y);t('Итого   '+rub(total(o)),193,y+13,16,'right');t('Тестовый документ. Реквизиты и платёжные данные отсутствуют.',17,278,10);d.save('Metropol-'+o.number+'.pdf')}
