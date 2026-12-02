import {categories} from './categories'
import type {Product} from '@/types/store'

type Sample = [slug:string, name:string, price:number, feature:string]
const samples: Sample[][] = [
 [['laundry-powder','Стиральный порошок универсальный',289,'450 г'],['laundry-gel','Гель для стирки цветных тканей',359,'1 л'],['linen-rinse','Кондиционер для белья',245,'1 л'],['glass-cleaner','Средство для мытья стёкол',169,'500 мл'],['dish-gel','Гель для мытья посуды',139,'500 мл']],
 [['frying-pan','Сковорода с антипригарным покрытием',1290,'24 см'],['enamel-pot','Кастрюля эмалированная',1190,'2,5 л'],['baking-mold','Форма для выпечки',419,'22 см'],['spatula','Лопатка кухонная силиконовая',159,'28 см'],['cutting-board','Доска разделочная бамбуковая',349,'30 × 20 см']],
 [['flat-mop','Швабра с плоской насадкой',649,'120 см'],['dustpan-set','Щётка и совок для уборки',379,'2 предмета'],['floor-brush','Щётка для пола',279,'28 см'],['dish-sponges','Губки для мытья посуды',89,'5 шт.'],['microfiber','Салфетки из микрофибры',149,'3 шт.']],
 [['food-container','Контейнер для продуктов',219,'1,2 л'],['storage-box','Контейнер для хранения с крышкой',459,'7 л'],['glass-jar','Банка для сыпучих продуктов',329,'0,8 л'],['laundry-basket','Корзина для белья',749,'40 л'],['drawer-divider','Органайзер для ящика',259,'30 × 15 см']],
 [['plastic-bucket','Ведро пластиковое с ручкой',229,'10 л'],['clothes-pegs','Прищепки для белья',119,'20 шт.'],['washing-basin','Таз хозяйственный',299,'12 л'],['garbage-bags','Мешки для мусора с завязками',109,'30 л, 20 шт.'],['utility-gloves','Перчатки хозяйственные',99,'M']],
 [['garden-gloves','Перчатки садовые',139,'L'],['hand-rake','Грабли ручные садовые',249,'30 см'],['watering-can','Лейка садовая',499,'5 л'],['plant-ties','Подвязка для растений',129,'10 м'],['garden-spray','Опрыскиватель ручной',319,'1 л']],
 [['flower-pot','Цветочный горшок с поддоном',189,'1,5 л'],['ceramic-planter','Кашпо керамическое',389,'12 см'],['seedling-pots','Набор горшочков для рассады',159,'10 шт.'],['potting-mix','Грунт для комнатных растений',249,'5 л'],['drainage','Дренаж керамзитовый',119,'1 л']],
 [['hammer','Молоток слесарный',459,'300 г'],['screwdriver-set','Набор отвёрток',549,'4 шт.'],['tape-measure','Рулетка измерительная',249,'3 м'],['masking-tape','Лента малярная',129,'25 мм × 25 м'],['wall-hooks','Крючки самоклеящиеся',159,'4 шт.']],
 [['led-bulb','Лампа светодиодная E27',149,'9 Вт'],['led-bulb-e14','Лампа светодиодная E14',159,'6 Вт'],['night-light','Ночник с выключателем',289,'220 В'],['aa-batteries','Батарейки AA алкалиновые',229,'4 шт.'],['extension-cord','Удлинитель на три розетки',549,'3 м']],
 [['laundry-soap','Мыло хозяйственное',79,'200 г'],['liquid-soap','Мыло жидкое с дозатором',159,'300 мл'],['shower-sponge','Губка для душа',119,'1 шт.'],['soap-dish','Мыльница дорожная',89,'1 шт.'],['toothbrush-holder','Стакан для зубных щёток',179,'1 шт.']],
 [['snow-brush','Щётка-сметка для снега',319,'55 см'],['ice-scraper','Скребок для льда',129,'18 см'],['winter-mat','Коврик входной резиновый',599,'45 × 60 см'],['picnic-set','Набор посуды для пикника',459,'4 персоны'],['plant-shade','Сетка затеняющая',349,'2 × 3 м']],
 [['lint-roller','Ролик для чистки одежды',139,'60 листов'],['shoe-horn','Ложка для обуви',149,'42 см'],['sewing-kit','Набор для шитья',199,'12 предметов'],['shopping-bag','Сумка хозяйственная складная',219,'35 × 40 см'],['insulated-bag','Термосумка для покупок',589,'8 л']],
]
const roots = categories.filter(category => !category.parentId)
export const products: Product[] = samples.flatMap((group, groupIndex) => group.map(([slug,name,price,feature], index) => {
  const number = groupIndex*5 + index + 1
  const createdAt = new Date(Date.UTC(2026, 9 + Number(index === 4), index === 4 ? groupIndex + 1 : number % 28 + 1)).toISOString()
  const quantity = number % 7 === 0 ? 0 : 6 + number % 19
  return {
    id:'demo-'+number, slug, sku:'KL-'+String(number).padStart(4,'0'), barcode:'20000000'+String(number).padStart(5,'0'), name,
    categoryId:roots[groupIndex].id + (index < 3 ? '-1' : '-2'),
    description: name+'. Демонстрационная позиция раздела «'+roots[groupIndex].name+'».',
    price, stockStatus:quantity ? 'in' : 'out', quantity, images:[],
    characteristics:{'Размер или комплектация':feature},
    isNew:index === 4, isPopular:[6,14,16,21,31,44].includes(number), createdAt, updatedAt:createdAt, isPublished:true,
  }
}))
