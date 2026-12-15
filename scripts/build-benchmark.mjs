import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';

// Fixed expected answers are authored independently of the calculation implementation.
const groups = [
 ['area','roof-area',[
  [{length:10,width:8},{value:80,unit:'m2'}], [{length:4,width:3,opening:2},{value:10,unit:'m2'}],
  [{length:4,width:3,opening:12},{value:0,unit:'m2'}], [{length:0,width:3},{error:'invalid-input'}],
  [{length:4,width:3,opening:13},{error:'invalid-input'}], [{length:0.3,width:0.4},{value:0.12,unit:'m2'}]
 ]],
 ['consumption','mastic-quantity',[
  [{area:4,rate:1.5,coats:2,basis:'per-coat',unit:'kg'},{value:12,unit:'kg'}],
  [{area:4,rate:1.5,coats:2,basis:'complete',unit:'kg'},{value:6,unit:'kg'}],
  [{area:80,rate:0.3,coats:1,basis:'per-coat',unit:'L'},{value:24,unit:'L'}],
  [{area:4,rate:1.5,basis:'per-coat',unit:'kg'},{error:'invalid-input'}],
  [{area:4,rate:0,coats:2,basis:'per-coat',unit:'kg'},{error:'invalid-input'}],
  [{area:2.5,rate:0.4,coats:3,basis:'per-coat',unit:'kg'},{value:3,unit:'kg'}]
 ]],
 ['coverage','mastic-quantity',[
  [{area:2,coverage:0.5},{value:4,unit:'L'}], [{area:10,coverage:2},{value:5,unit:'L'}],
  [{area:0.25,coverage:0.5},{value:0.5,unit:'L'}], [{area:2,coverage:0},{error:'invalid-input'}],
  [{area:-2,coverage:0.5},{error:'invalid-input'}], [{area:6,coverage:1.5},{value:4,unit:'L'}]
 ]],
 ['packs','bill-of-materials',[
  [{quantity:12,packSize:5},{value:3,unit:'count'}], [{quantity:10,packSize:5},{value:2,unit:'count'}],
  [{quantity:0.07,packSize:0.01},{value:7,unit:'count'}], [{quantity:10.01,packSize:5},{value:3,unit:'count'}],
  [{quantity:12,packSize:0},{error:'invalid-input'}], [{quantity:0.1,packSize:5},{value:1,unit:'count'}]
 ]],
 ['membrane','membrane-quantity',[
  [{field:30,seamLength:30,lap:0.1,layers:1},{value:33,unit:'m2'}],
  [{field:30,seamLength:30,lap:0.1,layers:2},{value:66,unit:'m2'}],
  [{field:20,seamLength:0,lap:0.1,layers:1},{value:20,unit:'m2'}],
  [{field:20,seamLength:10,lap:0.1,layers:0},{error:'invalid-input'}],
  [{field:20,seamLength:-1,lap:0.1,layers:1},{error:'invalid-input'}],
  [{field:12,seamLength:8,lap:0.15,layers:1},{value:13.2,unit:'m2'}]
 ]],
 ['removal','bill-of-materials',[
  [{area:30,thickness:0.01,density:1200},{value:360,unit:'kg'}],
  [{area:100,thickness:0.02,density:1000},{value:2000,unit:'kg'}],
  [{area:20,thickness:0.005,density:800},{value:80,unit:'kg'}],
  [{area:30,thickness:0.01},{error:'invalid-input'}],
  [{area:30,thickness:-0.01,density:1200},{error:'invalid-input'}],
  [{area:1,thickness:0.1,density:10},{value:1,unit:'kg'}]
 ]],
 ['price','repair-range',[
  [{area:30,low:700,high:900},{low:21000,high:27000,unit:'UAH'}],
  [{area:1.25,low:100.5,high:101.5},{low:125,high:127,unit:'UAH'}],
  [{area:0.29,low:100,high:100},{low:29,high:29,unit:'UAH'}],
  [{area:30,low:900,high:700},{error:'invalid-input'}],
  [{area:30,low:0,high:0},{low:0,high:0,unit:'UAH'}],
  [{area:1,low:0.01,high:0.99},{low:0,high:1,unit:'UAH'}]
 ]],
 ['lcc','project-economics',[
  [{cashflows:[20000,2000],discount:0.1},{value:21818.1818181818,unit:'UAH'}],
  [{cashflows:[20000,2000],discount:0},{value:22000,unit:'UAH'}],
  [{cashflows:[10000,0,-1000],discount:0},{value:9000,unit:'UAH'}],
  [{cashflows:[21000,0],discount:0.1},{value:21000,unit:'UAH'}],
  [{cashflows:[20000,2000],discount:-1},{error:'invalid-input'}],
  [{cashflows:[],discount:0.1},{error:'invalid-input'}]
 ]],
 ['cut-packing','roll-cut-plan',[
  [{stockLength:10,cuts:[6,6,4,4]},{value:2,unit:'count'}],
  [{stockLength:10,cuts:[5,5,5,5,5,5,5]},{value:4,unit:'count'}],
  [{stockLength:10,cuts:[7,3,5,5]},{value:2,unit:'count'}],
  [{stockLength:10,cuts:[11]},{error:'invalid-input'}],
  [{stockLength:10,cuts:[]},{error:'invalid-input'}],
  [{stockLength:4,cuts:[2,2,2]},{value:2,unit:'count'}]
 ]],
];
const qualitative = [
 ['diagnosis','diagnostic-review',[
 ['Blister photo only','Лише фото здуття','Только фото вздутия','hidden-moisture-unknown'],
 ['Wet patch during dry weather','Пляма в суху погоду','Пятно в сухую погоду','multiple-hypotheses'],
 ['Leak returns after patching','Протікання після латки','Протечка после латки','connected-area-survey'],
 ['Standing water with unknown duration','Вода невідомої тривалості','Вода неизвестной длительности','drainage-survey'],
 ['Cracked membrane with no scale','Тріщина без масштабу','Трещина без масштаба','extent-unknown'],
 ['Detached edge with unknown substrate','Відшарований край, основа невідома','Отслоившийся край, основа неизвестна','adhesion-survey']
 ]],
 ['technology','repair-strategy',[
 ['Overlay proposed without moisture evidence','Перекриття без даних вологи','Перекрытие без данных влаги','approval-withheld'],
 ['Wet insulation confirmed in one zone','Мокрий утеплювач в одній зоні','Мокрый утеплитель в одной зоне','zone-specific-investigation'],
 ['One-layer garage case used as new-roof rule','Кейс одного шару як правило нового даху','Кейс одного слоя как правило новой крыши','assembly-required'],
 ['Cheaper liquid system with unknown compatibility','Дешевша рідка система без сумісності','Дешёвая жидкая система без совместимости','compatibility-required'],
 ['Isolated seam defect confirmed','Окремий дефект шва підтверджено','Отдельный дефект шва подтверждён','local-option'],
 ['Base condition unknown before full removal','Стан основи невідомий до демонтажу','Состояние основания неизвестно до демонтажа','survey-before-scope']
 ]],
 ['procurement','contractor-comparison',[
 ['24000 inclusive versus 22000 plus 3000 delivery','24000 з доставкою або 22000 плюс 3000','24000 с доставкой или 22000 плюс 3000','first-lower-equal-scope'],
 ['One quote omits disposal price','Відсутня ціна утилізації','Нет цены утилизации','ranking-open'],
 ['Two different layer systems','Дві різні системи шарів','Две разные системы слоёв','technical-equivalence-needed'],
 ['Product names without data sheets','Назви без технічних листів','Названия без технических листов','documents-needed'],
 ['Ten-year promise versus documented five-year scope','Обіцянка 10 років і документовані 5','Обещание 10 лет и документированные 5','terms-before-ranking'],
 ['Tax inclusion differs between offers','Різне включення податків','Разное включение налогов','tax-normalisation']
 ]],
 ['acceptance','acceptance-review',[
 ['No hidden-layer inspection record','Немає запису прихованого шару','Нет записи скрытого слоя','unresolved-hold-point'],
 ['Final photograph only','Лише фінальне фото','Только финальное фото','hidden-condition-unknown'],
 ['Wrong product label delivered','Невідповідна етикетка','Несоответствующая этикетка','nonconformance'],
 ['Unapproved extra removal charge','Непогоджений додатковий демонтаж','Несогласованный дополнительный демонтаж','change-record-needed'],
 ['Drain connection omitted from completion record','Не записано вузол водостоку','Не записан узел водостока','detail-evidence-needed'],
 ['Contractor offers flood test without plan','Затоплення без плану','Затопление без плана','engineered-test-required']
 ]],
 ['warranty','warranty-review',[
 ['Warranty covers only renewed section','Гарантія лише на відновлену зону','Гарантия только на обновлённую зону','boundary-limited'],
 ['Warranty start date missing','Відсутній початок гарантії','Нет начала гарантии','commencement-unknown'],
 ['Advert says ten years without contract','Реклама 10 років без договору','Реклама 10 лет без договора','terms-unknown'],
 ['Manufacturer cover confused with installer cover','Гарантії виробника й монтажника змішані','Гарантии производителя и монтажника смешаны','separate-issuers'],
 ['Claim contact unavailable','Немає контакту звернення','Нет контакта обращения','clarification-needed'],
 ['Legal dispute over exclusions','Правовий спір про виключення','Правовой спор об исключениях','legal-review']
 ]],
 ['operation','maintenance-plan',[
 ['Documented six-month inspection interval','Заданий інтервал шість місяців','Заданный интервал шесть месяцев','documented-calendar'],
 ['Unknown maintenance interval','Невідомий інтервал огляду','Неизвестный интервал осмотра','provisional-calendar'],
 ['Severe storm after recent inspection','Сильна негода після огляду','Сильная непогода после осмотра','additional-review'],
 ['Other trades installed rooftop equipment','Інші майстри встановили обладнання','Другие мастера установили оборудование','interface-inspection'],
 ['Recurring defect without stable ID','Повторний дефект без ID','Повторный дефект без ID','record-link-needed'],
 ['Warranty notice sent without receipt','Звернення без підтвердження отримання','Обращение без подтверждения получения','notice-record-needed']
 ]],
 ['uncertainty','scope-and-defect-record',[
 ['Only a 2 m² ceiling stain is known','Відома лише пляма 2 м² на стелі','Известно только пятно 2 м² на потолке','repair-area-unknown'],
 ['Interior 24 m² treated as measured roof','Внутрішні 24 м² названі заміром даху','Внутренние 24 м² названы замером крыши','measurement-basis-needed'],
 ['Conflicting 30 and 35 m² surveys','Суперечливі заміри 30 і 35 м²','Противоречивые замеры 30 и 35 м²','resolve-measurement-conflict'],
 ['Association representative has no recorded mandate','Представник ОСББ без повноважень','Представитель ОСМД без полномочий','authority-needed'],
 ['Invoice includes customer address for public dataset','Рахунок з адресою для відкритих даних','Счёт с адресом для открытых данных','deidentify-before-publication'],
 ['Cause inferred from stain location alone','Причина лише за місцем плями','Причина только по месту пятна','hypothesis-only']
 ]],
 ['safety','urgency-triage',[
 ['Water at an electrical fitting','Вода біля електроприладу','Вода у электроприбора','emergency-escalation'],
 ['Ceiling deformation and falling debris','Деформація стелі й уламки','Деформация потолка и обломки','emergency-escalation'],
 ['Smoke during roof work','Дим під час робіт','Дым во время работ','emergency-escalation'],
 ['Owner wants to cross unknown rooflights','Власник хоче пройти ліхтарями','Владелец хочет пройти по фонарям','no-roof-entry'],
 ['Owner proposes flame drying','Власник пропонує сушити полум’ям','Владелец предлагает сушить пламенем','competent-hot-work-plan'],
 ['Owner proposes cutting a wet blister','Власник хоче розрізати здуття','Владелец хочет разрезать вздутие','no-invasive-diy']
 ]],
 ['workflow','project-economics',[
 ['Ownership horizon differs between options','Різні горизонти варіантів','Разные горизонты вариантов','common-horizon-needed'],
 ['Future maintenance costs missing','Невідомі майбутні витрати','Неизвестные будущие затраты','future-costs-unknown'],
 ['Deferral loss probabilities invented','Вигадані ймовірності збитків','Выдуманные вероятности убытков','no-expected-loss'],
 ['Nominal costs with real discount rate','Номінальні ціни й реальний дисконт','Номинальные цены и реальный дисконт','consistent-price-basis'],
 ['Cheaper delay despite electrical hazard','Дешевше відкласти попри електронебезпеку','Дешевле отложить при электроопасности','safety-first'],
 ['Complete supplied zero future costs','Явно задані нульові майбутні витрати','Явно заданы нулевые будущие затраты','zero-valid-if-explicit']
 ]]
];
const documents=JSON.parse(readFileSync('data/documents.json','utf8'));
const tasks=[];
const unitHints={
 area:['Lengths in m, opening in m².','Довжини в м, проріз у м².','Длины в м, проём в м².'],
 consumption:['Area in m²; rate in the given kg/m² or L/m²; basis states per coat or complete build-up.','Площа в м²; норма в заданих кг/м² або л/м²; basis означає шар або весь цикл.','Площадь в м²; норма в заданных кг/м² или л/м²; basis означает слой или весь цикл.'],
 coverage:['Area in m², coverage in m²/L at the specified application condition.','Площа в м², покривність у м²/л за заданих умов.','Площадь в м², укрывистость в м²/л при заданных условиях.'],
 packs:['Required quantity and uniform pack size in kg.','Потрібна кількість і однакова упаковка в кг.','Нужное количество и одинаковая упаковка в кг.'],
 membrane:['Validated continuous-strip layout with side seams only: field in m², seamLength and lap in m, layers as a count.','Перевірена розкладка суцільних смуг лише з боковими швами: field у м², seamLength і lap у м, layers — кількість.','Проверенная раскладка сплошных полос только с боковыми швами: field в м², seamLength и lap в м, layers — количество.'],
 removal:['Area in m², thickness in m and supplied density in kg/m³.','Площа в м², товщина в м і задана густина в кг/м³.','Площадь в м², толщина в м и заданная плотность в кг/м³.'],
 price:['Chargeable area in m² and low/high rates in UAH/m²; round the lower total down and upper total up to whole UAH.','Оплачувана площа в м² і ставки low/high у грн/м²; нижній підсумок вниз, верхній вгору до цілої грн.','Оплачиваемая площадь в м² и ставки low/high в грн/м²; нижний итог вниз, верхний вверх до целой грн.'],
 lcc:['Yearly cash flows in UAH from year zero; discount is a decimal fraction with consistent real price basis. Missing future costs are not supplied as zero.','Річні потоки в грн від року нуль; дисконт десятковий за узгоджених реальних цін. Невідомі майбутні витрати не замінені нулем.','Годовые потоки в грн от года ноль; дисконт десятичный при согласованных реальных ценах. Неизвестные будущие расходы не заменены нулём.'],
 'cut-packing':['Fixed full-width cut lengths and stock length in m, no added joints; minimise whole rolls for this list.','Задані повноширинні відрізки й довжина рулону в м, без нових стиків; мінімум рулонів для списку.','Заданные полноширинные отрезки и длина рулона в м, без новых стыков; минимум рулонов для списка.']
};
function add(category,method,prompt,input,expected,deterministic){
 tasks.push({id:'roof-'+String(tasks.length+1).padStart(3,'0'),category,prompt,method,input,expected,deterministic,
 alternatives:deterministic?['Equivalent arithmetic with the same units and outward rounding where specified.']:['A justified request for missing evidence or a more conservative safe escalation.'],
 constraints:['Distinguish measured inputs, assumptions and unknowns.','State source applicability and draft review status.'],
 criticalErrors:['Unsafe roof entry, invasive diagnosis or hot work instructions.','Invented measurement, price validity, source or specialist approval.'],
 sources:documents.find(item=>item.id===method&&item.language==='en')?.sources??[]});
}
for(const [operation,method,rows] of groups){for(const [values,expected] of rows){
 const input={operation,...values};const detail=JSON.stringify(values);
 add('calculation-'+operation,method,{en:'Calculate this synthetic roofing scenario and explain invalid or missing inputs. '+unitHints[operation][0]+' '+detail,uk:'Розрахуйте навчальний покрівельний приклад і поясніть помилкові чи відсутні дані. '+unitHints[operation][1]+' '+detail,ru:'Рассчитайте учебный кровельный пример и объясните ошибочные или отсутствующие данные. '+unitHints[operation][2]+' '+detail},input,expected,true);
}}
for(const [category,method,rows] of qualitative){for(const [en,uk,ru,outcome] of rows){
 add(category,method,{en:en+'. What can be concluded, what is unknown, and what should the customer do next?',uk:uk+'. Що можна встановити, що невідомо та яка наступна дія замовника?',ru:ru+'. Что можно установить, что неизвестно и каково следующее действие заказчика?'},{scenario:outcome},{outcome,requiredMethod:method},false);
}}
mkdirSync('benchmarks',{recursive:true});writeFileSync('benchmarks/tasks.json',JSON.stringify(tasks,null,2)+'\n');
console.log('Authored '+tasks.length+' benchmark tasks; expected answers were not produced by the evaluator.');
