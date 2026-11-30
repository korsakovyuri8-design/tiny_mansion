/* Русский словарь. Ключом служит английская строка из разметки, слово в
   слово: меняется английский текст, меняется и ключ, иначе перевод молча
   отваливается. Файл кладётся в корень сайта сборкой и подтягивается
   загрузчиком в <head> только для того языка, который выбран.

   text: узлы и переводимые атрибуты
   html: заголовки, где порядок слов отличается и нужна разметка целиком */
window.DICT = window.DICT || {};
window.DICT.ru = {
  text: {
  "Homes from €60,000.": "Цена дома от €60 000.",
  "Tiny Mansion bars": "Бары Tiny Mansion",
  "Bars and homes on wheels, built for one owner. A Korsakov Group project.": "Бары и дома на колёсах под конкретного владельца. Проект Korsakov Group.",
  "Nothing on this site is a booking or an offer of one. Writing to us registers your interest and starts a conversation. Prices shown are indicative and are not confirmed until we have agreed what we are building.": "Ничто на этом сайте не является бронированием или предложением забронировать. Письмо нам фиксирует ваш интерес и начинает разговор. Цены на сайте ориентировочные и подтверждаются только тогда, когда мы договорились, что строим.",
  "Only what you send us yourself. There is no form on this site: you write to us on WhatsApp, on Telegram or by email, and we hold what is in that message. We ask for nothing else and we set no tracking cookies.": "Только то, что вы прислали сами. Формы на сайте нет: вы пишете нам в WhatsApp, в Telegram или на почту, и у нас остаётся то, что было в сообщении. Больше мы ничего не спрашиваем и не ставим отслеживающих куки.",
  "A message on WhatsApp or Telegram passes through that service before it reaches us. Email goes through Google. Fonts load from Google Fonts, which sees your IP address as part of serving them. Each has its own privacy policy.": "Сообщение в WhatsApp или Telegram проходит через эту службу, прежде чем дойти до нас. Почта идёт через Google. Шрифты загружаются с Google Fonts, который при этом видит ваш IP-адрес. У каждого своя политика конфиденциальности.",
  /* Страница резиденций и контакт вместо формы, 30 ноября 2026 */
  "Let’s talk about your bar": "Обсудим ваш бар",
  "Let’s talk about your home": "Обсудим ваш дом",
  "Tell us what and where. We reply ourselves.": "Напишите, что и где хотите поставить. Отвечаем сами.",
  "Email": "Почта",
  "Format": "Формат",
  "Bars": "Бары",
  "Residences": "Резиденции",
  "Korsakov Group · Residences": "Korsakov Group · Резиденции",
  "We build an off-grid home on wheels for your land, winery or farm.": "Строим автономный дом на колёсах под ваш участок, винодельню или ферму.",
  "Talk about your home": "Обсудить свой дом",
  "Two sizes, one chassis": "Два размера, одно шасси",
  "Residence 21ft: for two.": "Residence 21ft: для двоих.",
  "Grand Residence 24ft: up to four guests.": "Grand Residence 24ft: до четырёх гостей.",
  "Off-grid: its own power and water, no foundation.": "Автономный дом: своя энергия и вода, без фундамента.",
  "Designed for your place: stone, wood, tile.": "Дизайн под ваше место: камень, дерево, черепица.",
  "A home among the vines, and on the farm": "Дом среди лоз и на ферме",
  "The estate brings the land and its produce, the guest gets a night among the vines. We build the home.": "Хозяйство даёт место и свой продукт, гость получает ночь среди лоз. Мы строим дом.",
  "France · Winery": "Франция · Винодельня",
  "Australia · Winery": "Австралия · Винодельня",
  "France · Goat farm": "Франция · Козья ферма",
  "France · Farm brewery": "Франция · Ферма-пивоварня",
  "Australia · Farm": "Австралия · Ферма",
  "France · Model": "Франция · Модель",
  "The Bourrigaud family has owned the château since the 18th century. An off-grid home stands among their vines, with an estate tasting included.": "Семья Бурриго владеет шато с XVIII века. Среди их лоз стоит автономный дом, в проживание входит дегустация вин поместья.",
  "Two tiny homes at the winery. Add a tasting, a cellar door lunch and a bottle of wine to your night.": "Два маленьких дома у винодельни. К ночёвке можно добавить дегустацию, обед в погребе и бутылку вина.",
  "A home among Beaujolais vines. The estate sells guests breakfast, wine, cellar tours and a tasting workshop.": "Дом среди виноградников Божоле. Хозяйство отдельно продаёт гостям завтрак, вино, экскурсию в погреб и винный мастер-класс.",
  "Dinny, a tiny house on wheels, sits by the Riesling vines and welcomes guests even in winter.": "Дом на колёсах Dinny стоит у виноградника рислинга и принимает гостей даже зимой.",
  "Alexandra keeps about 50 goats and makes organic cheese. Guests stay in a tiny house right on the farm.": "Александра держит около 50 коз и делает органический сыр. Гости живут в маленьком доме прямо на ферме.",
  "The farm brews its own beer. The home sits by a mirabelle orchard and runs on solar.": "Ферма варит своё пиво, дом стоит у сада мирабели и работает от солнца.",
  "Peter and Kate Munns run a regenerative farm. Their off-grid cabin Ottessa sits by the creek.": "Питер и Кейт Маннс восстанавливают землю на своей ферме. Автономный дом Ottessa стоит на берегу ручья, без подключения к сетям.",
  "They place homes on farms, and the farmer earns a commission on every night. In 2025 the 40-home network was acquired by Pierre & Vacances group.": "Ставят дома на фермах, фермер получает комиссию с каждой ночи. В 2025 году сеть из 40 домов купила группа Pierre & Vacances.",
  "Real projects. Estates’ stories and operators’ materials, checked November 2026.": "Реальные проекты. Истории хозяйств и материалы операторов, проверено в ноябре 2026.",
  "For estates": "Хозяйству",
  "A night turns a two-hour visit into a full day.": "Ночёвка превращает визит на пару часов в целый день.",
  "Guests buy your wine, cheese and dinner.": "Гость покупает ваше вино, сыр и ужин.",
  "No hotel to build.": "Не нужно строить отель.",
  "The home isn’t tied to one plot and can move.": "Дом не привязан к одному участку и может переехать.",
  "The “home on someone else’s land” model has already been bought by a major hospitality group.": "Модель «дом на чужой земле» уже купил крупный гостиничный холдинг.",
  "Your own home": "Ваш собственный дом",
  "We build it for your place, you own it and host the guests.": "Создаём дом под ваше место, вы владеете им и принимаете гостей сами.",
  "In selected countries we can co-own the home with a local estate. Terms discussed one-on-one.": "В отдельных странах можем стать совладельцами дома вместе с местным хозяйством. Условия обсуждаем лично.",
  "Site and configuration.": "Место и конфигурация.",
  "Delivery and setup.": "Доставка и установка.",
  "Tiny Mansion: a home that stands where the view is": "Tiny Mansion: дом, который встаёт там, где красиво",
  "We build an off-grid home on wheels for your land, winery or farm. Residence 21ft for two, Grand Residence 24ft for four. Homes from €60,000.": "Строим автономный дом на колёсах под ваш участок, винодельню или ферму. Residence 21ft для двоих, Grand Residence 24ft для четверых. Цена от €60 000.",
  "A home that stands where the view is. Built for your land, winery or farm.": "Дом, который встаёт там, где красиво. Под ваш участок, винодельню или ферму.",
  "A home that stands where the view is.": "Дом, который встаёт там, где красиво.",
  /* Два способа работать и строка под столбцами, правка 30 ноября 2026 */
  "One bar, many venues. Festivals, weddings, resorts and private events: you choose where to work.": "Один бар, разные площадки. Фестивали, свадьбы, курорты и частные события: выбирайте, где работать.",
  "Your own bar": "Ваш собственный бар",
  "We build it around your brand, you own and run it.": "Создаём бар под ваш бренд, вы владеете им и управляете сами.",
  "Joint project": "Совместный проект",
  "In selected countries we can co-own the bar with a local operator. Terms discussed one-on-one.": "В отдельных странах можем стать совладельцами бара вместе с местным оператором. Условия обсуждаем лично.",
  /* Лента «Как это работает в мире», восемь проектов, ноябрь 2026 */
  "USA · Beer bar": "США · Пивной бар",
  "USA · Pub": "США · Паб",
  "USA, Chicago · Pub": "США, Чикаго · Паб",
  "Ireland · Pub": "Ирландия · Паб",
  "Canada · Coffee": "Канада · Кофейня",
  "Italy, Canada · Wine": "Италия, Канада · Вино",
  "Europe · Brand": "Европа · Бренд",
  "USA · Hotel": "США · Отель",
  "Two friends started by restoring old panel trucks and pickups in San Diego. By 2023 the brand had 100+ licensees.": "Два друга начали с реставрации старых фургонов и пикапов в Сан-Диего. К 2023 году у бренда было больше 100 лицензиатов.",
  "Two lads from Doolin hand-built a mobile pub that recreates the pubs they grew up with.": "Двое ирландцев из Дулина своими руками построили передвижной паб, воссоздав атмосферу пабов своего детства.",
  "Two families dreamed up a pub at the kitchen table and built it themselves: taps, fireplace, heat and AC.": "Две семьи придумали паб за кухонным столом и построили его сами: пивные краны, камин, отопление и кондиционер.",
  "Jonny McGeough took a battered festival caravan and turned it into a cottage-style Irish pub.": "Джонни Макгью взял потрёпанный фестивальный караван и превратил его в ирландский коттедж-паб.",
  "A 22-ft coffee barn. The La Marzocco inside runs on batteries, no generator.": "Кофейня в виде амбара длиной 22 фута. Профессиональная La Marzocco внутри работает от аккумуляторов, без генератора.",
  "An Italian winery turned a 16-ft Airstream into a tasting bar for festivals and corporate events.": "Итальянская винодельня превратила 16-футовый Airstream в дегустационный бар для фестивалей и корпоративов.",
  "For its 100th birthday Aperol built a bar on a Piaggio Ape and sent it touring Europe’s streets.": "К своему 100-летию Aperol собрал бар на Piaggio Ape и отправил его по улицам Европы.",
  "The hotel commissioned a draft beer trailer in its own branding to serve guests outdoors.": "Отель заказал пивной бар-трейлер в своём фирменном стиле для обслуживания гостей на улице.",
  "Project story": "История проекта",
  "Real projects. Founders’ stories and builders’ case studies, checked November 2026.": "Реальные проекты. Истории основателей и материалы изготовителей, проверено в ноябре 2026.",
  /* Галерея юнитов, декабрь 2026 */
  "Built to order": "Под заказ",
  "What yours could look like": "Каким может быть ваш",
  "The images are renders: the outside is drawn to the owner’s brief.": "Изображения рендерные: внешний вид рисуется под бриф владельца.",
  /* Заголовок и описание главной: их подставляет setHead */
  "Tiny Mansion: a bar that moves with the season": "Tiny Mansion: бар, который переезжает за сезоном",
  "We design and build a mobile bar around your brand and your country. An 18-ft bar on wheels: beach in summer, slopes in winter. Units from €25,000.": "Проектируем и строим мобильный бар под ваш бренд и вашу страну. Бар на колёсах 5,5 метра: летом на пляже, зимой у подъёмника. Цена от €25 000.",
  "A bar that moves with the season. Built around your brand and your country.": "Бар, который переезжает за сезоном. Под ваш бренд и вашу страну.",
  "A bar that moves with the season.": "Бар, который переезжает за сезоном.",
  /* Одностраничник: бары на колёсах, ноябрь 2026 */
    "Korsakov Group · Mobile bars": "Korsakov Group · Мобильные бары",
  "We design and build a mobile bar around your brand and your country.": "Проектируем и строим мобильный бар под ваш бренд и вашу страну.",
  "Talk about your bar": "Обсудить свой бар",
  "The format": "Формат",
  "One bar, two seasons": "Один бар, два сезона",
  "An 18-ft bar on wheels, built around you and your brand.": "Бар на колёсах длиной 5,5 метра. Строим под вас и ваш бренд.",
  "Beach in summer, slopes in winter. One bar, two seasons.": "Летом на пляже, зимой у подъёмника. Один бар, два сезона.",
  "Plug into the venue or go fully off-grid with its own power and water.": "Два исполнения: от сети площадки или полностью автономный, со своей энергией и водой.",
  "Pick your modules: beer taps, coffee, kitchen. Built for heat or frost.": "Модули на выбор: пивные краны, кофе, кухня. Исполнение под жару или мороз.",
  "Units from €25,000.": "Цена юнита от €25 000.",
  "Elsewhere": "В мире",
  "How this works in the world": "Как это работает в мире",
  "Italy, Europe": "Италия, Европа",
  "Aperol marked its 100th birthday with a Piaggio Ape bar touring Europe’s streets.": "Aperol отметил 100-летие баром на Piaggio Ape, который ездил по улицам Европы.",
  "USA": "США",
  "Since 2016 Tap Truck has turned vintage pickups into beer bars, now in 60+ locations by its own count.": "Tap Truck с 2016 года превращает винтажные пикапы в пивные бары, по данным компании уже больше 60 локаций.",
  "UK": "Великобритания",
  "The horsebox bar is a wedding classic: 597 of them listed on Poptop alone.": "Бар в конском прицепе стал классикой свадеб: на одной только площадке Poptop их 597.",
  "Moët & Chandon pours from silver Airstreams at tournaments and parties.": "Moët & Chandon наливает шампанское из серебряных Airstream на турнирах и вечеринках.",
  "The Alps": "Альпы",
  "Après-ski bars arrive at the lift on a trailer and unfold on the spot.": "Апре-ски бар приезжает к подъёмнику на прицепе и раскладывается на месте.",
  "Hotels add a branded bar trailer as a second outlet.": "Отели ставят бар-трейлер со своим логотипом как вторую точку.",
  "Public sources, November 2026": "Данные из открытых источников, ноябрь 2026",
  "Why it is interesting": "Почему это интересно",
  "For owners": "Владельцу",
  "Your own bar with no lease: go where the crowd is today.": "Свой бар без аренды помещения: едете туда, где сегодня люди.",
  "Weddings, festivals, corporate events and a seasonal spot in one unit.": "Свадьбы, фестивали, корпоративы и сезонная точка в одном объекте.",
  "Your brand on a bar that guests photograph.": "Ваш бренд на баре, который фотографируют гости.",
  "For investors": "Инвестору",
  "A fraction of the cost of a bricks-and-mortar bar, with no fixed address.": "Мобильный бар стоит в разы меньше стационарного и не привязан к одному адресу.",
  "If a location underperforms, the asset moves to another city or country.": "Если место не сработало, актив переезжает в другой город или страну.",
  "Brands rent bars like this for their events.": "Бренды арендуют такие бары под свои события.",
  "Almost nobody in our region has one yet.": "В нашем регионе таких баров почти нет.",
  "Two ways to work": "Два способа работать",
  "Own and operate": "Вы владелец и оператор",
  "Buy the bar and run it yourself.": "Покупаете бар и работаете сами.",
  "Partnership": "Партнёрство",
  "If your country fits our plans, we help launch the bar for a share.": "Если нам интересна страна, помогаем запустить бар за долю.",
  "How it goes": "Как это происходит",
  "A call.": "Разговор.",
  "Configuration and numbers for your country.": "Конфигурация и расчёт под вашу страну.",
  "Production.": "Производство.",
  "Delivery and launch.": "Доставка и запуск.",
  "Georgia, Azerbaijan, Uzbekistan, Armenia": "Грузия, Азербайджан, Узбекистан, Армения",
  "Other countries on request.": "Другие страны по запросу.",
  "Tell us what you want to put where": "Расскажите, что и где хотите поставить",
  "WhatsApp or Telegram": "WhatsApp или Telegram",
  "What do you want to set up, and where": "Что хотите поставить и где",
  "A green bar unit lettered in gold on a barrel roof, barrels and stools set out on the gravel beside it": "Зелёный бар-юнит с золотой надписью под бочкообразной крышей, рядом на гравии бочки и табуреты",
  "Also by us": "Ещё у нас",
  "Bars on wheels, built for one owner. A Korsakov Group project.": "Бары на колёсах под конкретного владельца. Проект Korsakov Group.",
  'Units': 'Юниты',
  'Units and numbers': 'Юниты и цифры',
  'Mobile bars, coffee units and salons on an 18ft trailer, and off-grid residences. A Korsakov Group project.': 'Мобильные бары, кофейные юниты и салоны на прицепе 18 футов, а также автономные резиденции. Проект Korsakov Group.',
  'Buy it, or bring us in for a share': 'Купить самому или взять нас в долю',
  'We come in for a share': 'Мы входим за долю',
  'Tiny Mansion residences': 'Резиденции Tiny Mansion',
  '€52,000 to €80,000': '€52 000 - €80 000',
  '€45,000': '€45 000',
  'Above two and a half, this is a bet rather than a piece of equipment.': 'Больше двух с половиной это ставка, а не оборудование.',
  'Consumables on a drink': 'Расходники на напиток',
  'On these figures it does not pay for itself at all.': 'На этих цифрах он не окупается вовсе.',
  'The weak case, on quiet demand:': 'Слабый сценарий, при низком спросе:',
  'a season': 'за сезон',
  'a year': 'в год',
  'a year, in all': 'за год, всего',
  'break-even, drinks a day': 'безубыточность, напитков в день',
  'less the move between seasons': 'минус переезд между сезонами',
  'never': 'никогда',
  'never on these figures': 'никогда на этих цифрах',
  'years': 'года',
  'seasons': 'сезона',
  'to': 'до',
  'Korsakov Group  ·  Mobile units': 'Korsakov Group  ·  Мобильные юниты',
  'to one euro': 'за один евро',
  '1% for small business, but VAT of 18% becomes compulsory above 100,000 GEL of turnover in twelve months, so the base and high cases are run at 13%.':
    '1% для малого бизнеса, но НДС 18% становится обязательным после 100 000 GEL оборота за двенадцать месяцев, поэтому базовый и высокий сценарии считаются по 13%.',
  'A bar on a trailer does not. That is the whole argument, and it comes in three parts.':
    'Бар на прицепе так не делает. В этом весь довод, и он состоит из трёх частей.',
  'A building picks one season and stays in it':
    'Здание выбирает один сезон и остаётся в нём',
  'A figure marked as a fact is one we can point at: a menu, a code, an auction. A figure marked as an assumption is our estimate, and most of the cost side is ours. Labour, running costs and how many drinks a day the unit sells are all assumptions, and they are the figures that decide the answer.':
    'Цифра с меткой «факт» это та, на которую мы можем показать пальцем: меню, кодекс, аукцион. Цифра с меткой «допущение» это наша оценка, и почти вся расходная часть наша. Труд, текущие расходы и число напитков в день все до одного допущения, и именно они решают ответ.',
  'A share only adds up on the numbers when the unit works two seasons in a year, at 30% to 40% of the profit. On one season it does not, for either side, and we will say so.':
    'Долевое участие сходится по цифрам только когда юнит работает два сезона в году, при доле 30-40% прибыли. На одном сезоне оно не сходится ни для одной из сторон, и мы об этом скажем.',
  'A year, base case':
    'Год, базовый сценарий',
  'A year, the weak case':
    'Год, слабый сценарий',
  'Alcohol was taken off the largest ski resort, on data from December 2024.':
    'На крупнейшем горнолыжном курорте убран алкоголь, по данным декабря 2024 года.',
  'An alcohol permit in catering may require premises with a store room; whether that applies to a trailer is not confirmed.':
    'Для разрешения на алкоголь в общепите может требоваться помещение со складом; применимо ли это к прицепу, не подтверждено.',
  'Armenia':
    'Армения',
  'Armenia · Tiny Mansion':
    'Армения · Tiny Mansion',
  'At two and a half or under, this is a piece of equipment rather than a bet.':
    'Два с половиной и меньше это оборудование, а не ставка.',
  'Average check as a share of the cocktail price':
    'Средний чек как доля цены коктейля',
  'Average cocktail':
    'Средний коктейль',
  'Average cocktail price':
    'Средняя цена коктейля',
  'Azerbaijan':
    'Азербайджан',
  'Azerbaijan · Tiny Mansion':
    'Азербайджан · Tiny Mansion',
  'Back to the countries':
    'Назад к странам',
  'Bars, coffee units and salons on an 18ft trailer. By the water in summer, in the mountains in winter. Work out whether one pays for itself in your country, on figures you can argue with.':
    'Бары, кофейные юниты и салоны на прицепе 18 футов. Летом у воды, зимой в горах. Посчитайте, окупится ли такой юнит в вашей стране, на цифрах, с которыми можно спорить.',
  'Base':
    'Базовый',
  'Busy':
    'Высокий',
  'By the water':
    'У воды',
  'By the water through the summer, in the mountains through the winter. The same equipment and the same staff earn across two peaks a year rather than standing shut through the off months.':
    'Летом у воды, зимой в горах. То же оборудование и те же люди зарабатывают на двух пиках в году, вместо того чтобы стоять закрытыми в межсезонье.',
  'By the water, summer':
    'У воды, лето',
  'Calculator':
    'Калькулятор',
  'Card acquiring':
    'Эквайринг',
  'Central bank rates, late November 2026.':
    'Курсы национальных банков, конец ноября 2026 года.',
  'Cheap pitch on the edge':
    'Недорогое место на окраине',
  'Cheap, on the edge':
    'Недорогое, на окраине',
  'City':
    'Город',
  'Cocktail prices are read off the menus of working bars in each country, published between 2023 and 2026. Tax rates come from the national tax codes. Pitch fees come from municipal auction results. Everything is converted at central bank rates.':
    'Цены коктейлей сняты с меню действующих баров каждой страны, опубликованных с 2023 по 2026 год. Ставки налогов из национальных налоговых кодексов. Плата за место из результатов муниципальных аукционов. Всё пересчитано по курсам национальных банков.',
  'Coffee unit':
    'Кофейный юнит',
  'Cost of goods':
    'Себестоимость',
  'Counted: what you charge, less the cost of goods, card acquiring, tax, consumables, labour, running costs and the pitch. Not counted: delivery and customs clearance of the unit, the tow vehicle, insurance, and alcohol licences.':
    'Учтено: то, что вы берёте с гостя, минус себестоимость, эквайринг, налог, расходники, труд, текущие расходы и место. Не учтено: доставка и растаможка юнита, тягач, страховка и лицензии на алкоголь.',
  'Countries · Tiny Mansion':
    'Страны · Tiny Mansion',
  'Days in the season':
    'Дней в сезоне',
  'Delivery and customs clearance of the unit, the tow vehicle, insurance, and alcohol licences are all outside the calculation. They are real money and they differ too much by country and by buyer for a figure on a web page to mean anything.':
    'Доставка и растаможка юнита, тягач, страховка и лицензии на алкоголь остаются за рамками расчёта. Это настоящие деньги, но они слишком сильно расходятся по странам и покупателям, чтобы цифра на странице что-то значила.',
  'Delivery runs through Georgia only: the border with Turkey is closed.':
    'Доставка идёт только через Грузию: граница с Турцией закрыта.',
  'Draft & Craft Bar · Tiny Mansion':
    'Draft & Craft Bar · Tiny Mansion',
  'Drinks sold a day':
    'Напитков в день',
  'Espresso & Cocktail Lounge · Tiny Mansion':
    'Espresso & Cocktail Lounge · Tiny Mansion',
  'Espresso, filter and a short cold list. A two-group machine, two grinders, under-counter cold. The quiet one: it works mornings and it works in winter.':
    'Эспрессо, фильтр и короткий холодный лист. Двухгрупповая машина, две кофемолки, холод под стойкой. Тихий вариант: работает по утрам и работает зимой.',
  'Every one of them can be changed. The label says whether we have a source for it or whether it is our estimate.':
    'Любое из них можно изменить. Метка говорит, есть ли у нас источник или это наша оценка.',
  'First':
    'Первое',
  'Fixed costs a day':
    'Постоянные расходы в день',
  'Four countries where we have collected menu prices, season lengths and tax rates. The figure beside each one is a year of two seasons, by the water in summer and in the mountains in winter, on the base case and a working build.':
    'Четыре страны, по которым мы собрали цены меню, длину сезонов и ставки налогов. Цифра рядом с каждой это год из двух сезонов, летом у воды и зимой в горах, базовый сценарий и рабочая сборка.',
  'Four nail stations or three barber chairs, with extraction at every seat. Sold to people who already do the work and want it to move.':
    'Четыре маникюрных места или три барберских кресла, с вытяжкой у каждого. Продаётся тем, кто уже делает эту работу и хочет, чтобы она ездила.',
  'Full specification':
    'Полная спецификация',
  'Georgia · Tiny Mansion':
    'Грузия · Tiny Mansion',
  'Georgia, Azerbaijan, Uzbekistan and Armenia: menu prices, season lengths, tax rates and what a year of two seasons leaves. Kyrgyzstan and Turkey on request.':
    'Грузия, Азербайджан, Узбекистан и Армения: цены меню, длина сезонов, ставки налогов и что оставляет год из двух сезонов. Кыргызстан и Турция по запросу.',
  'How busy':
    'Спрос',
  'How many drinks a day you sell is the main unknown. Payback moves three to ten times across the range we show, which is why the weak case is printed beside the base one everywhere on this site rather than hidden behind a tab.':
    'Сколько напитков в день вы продаёте, это главный неизвестный параметр. Окупаемость меняется в три-десять раз на том диапазоне, который мы показываем, и поэтому слабый сценарий стоит рядом с базовым везде на этом сайте, а не прячется за вкладкой.',
  'How the day is counted':
    'Как считается день',
  'In a country we want to be in, Korsakov Group puts up part of the unit and takes a share of the profit instead of the full price. Which countries those are changes, so this is a conversation rather than a form.':
    'В стране, где мы хотим быть, Korsakov Group вкладывает часть стоимости юнита и берёт долю прибыли вместо полной цены. Список таких стран меняется, поэтому это разговор, а не форма на сайте.',
  'In the mountains, winter':
    'В горах, зима',
  'It is built in your own livery at the factory rather than wrapped afterwards, and a bar with a face gets photographed where a folding counter does not. We do not put a number on that, and neither should anyone selling you one.':
    'Он делается в вашей раскраске на заводе, а не оклеивается потом, и бар с лицом фотографируют там, где складную стойку не фотографируют. Мы не ставим на это цифру, и никто из продающих вам юнит ставить не должен.',
  'Kind of place':
    'Тип места',
  'Kyrgyzstan':
    'Кыргызстан',
  'Labour a day':
    'Труд в день',
  'Labour a day, two people, ten hours':
    'Труд в день, два человека, десять часов',
  'Left out of all of it: delivery and customs clearance of the unit, the tow vehicle, insurance, and alcohol licences. How many drinks a day you sell is the one figure nobody can hand you, and payback moves three to ten times on it.':
    'За рамками всего этого: доставка и растаможка юнита, тягач, страховка и лицензии на алкоголь. Сколько напитков в день вы продаёте, это единственная цифра, которую вам никто не выдаст, и окупаемость меняется на ней в три-десять раз.',
  'Less the move between them':
    'Минус переезд между ними',
  'Menu prices, season lengths and the tax rate we count with. Every figure carries the label of what it is.':
    'Цены меню, длина сезонов и ставка налога, по которой мы считаем. У каждой цифры стоит метка, что это такое.',
  'Menus of working bars from 2023 to 2026, national tax codes, municipal auctions and central bank rates. What is a fact, what is our assumption, and what is left out.':
    'Меню действующих баров с 2023 по 2026 год, налоговые кодексы, муниципальные аукционы и курсы национальных банков. Что факт, что наше допущение и что осталось за рамками.',
  'Method':
    'Методика',
  'Most people buy the unit outright and run it themselves. The second way exists because some countries interest us enough to put our own money in.':
    'Большинство покупает юнит целиком и работает на нём само. Второй способ существует потому, что некоторые страны интересны нам настолько, что мы готовы вложить свои деньги.',
  'Mountains':
    'Горы',
  'Moving between the two seasons':
    'Переезд между двумя сезонами',
  'Moving between the two seasons, once a year':
    'Переезд между двумя сезонами, раз в год',
  'Moving between the two seasons is budgeted at €750, once a year, and that figure is in the calculator rather than hidden in a footnote.':
    'Переезд между двумя сезонами заложен в €750 раз в год, и эта цифра стоит в калькуляторе, а не спрятана в сноске.',
  'No figures collected yet. Ask and we will go and get them.':
    'Цифр пока не собрано. Спросите, и мы их соберём.',
  'No foundations, no connections, no building permit on your side, and no capital locked into a place you may want to leave. A pitch that stops working is a tow away from one that does.':
    'Ни фундамента, ни подключений, ни разрешения на строительство с вашей стороны, и никакого капитала, запертого в месте, из которого вы захотите уйти. Место, которое перестало работать, на один переезд отстоит от того, которое работает.',
  'Nothing is built':
    'Ничего не строится',
  'Nothing we have found so far that you would want to hear about late.':
    'Пока не нашли ничего такого, о чём вы захотели бы узнать поздно.',
  'On request':
    'По запросу',
  'One season':
    'Один сезон',
  'Open the calculator':
    'Открыть калькулятор',
  'Ours does not stand on one. It is a trailer on an 18ft platform, so when the season moves, it moves with it: the water in summer, the slopes in winter, and nothing left behind in either place.':
    'Наш ни на одном не стоит. Это прицеп на платформе 18 футов, и когда сезон переезжает, он переезжает вместе с ним: вода летом, склоны зимой, и ни в одном месте ничего после себя.',
  'Paid pitch in the centre':
    'Платное место в центре',
  'Paid, in the centre':
    'Платное, в центре',
  'Pays back a working build in':
    'Рабочая сборка окупается за',
  'Pick a country, a kind of place and how busy you expect to be. Profit a day, profit a season, payback and the break-even number of drinks, on figures you can edit.':
    'Выберите страну, тип места и ожидаемый спрос. Прибыль в день, прибыль за сезон, окупаемость и безубыточность в напитках, на цифрах, которые можно править.',
  'Pick a country, a kind of place and how busy you expect to be. The calculator runs the same arithmetic we run, on figures you can edit, and shows the weak case beside the base one.':
    'Выберите страну, тип места и ожидаемый спрос. Калькулятор считает ту же арифметику, что и мы, на цифрах, которые можно править, и показывает слабый сценарий рядом с базовым.',
  'Pick the case below, then correct any figure that is wrong for you. It is counted in your browser and nothing is sent anywhere.':
    'Выберите случай ниже, потом поправьте любую цифру, которая у вас другая. Считается в вашем браузере, никуда ничего не уходит.',
  'Pick the country, the kind of place and how busy you expect to be, and the calculator gives you profit a day, profit a season, the payback and the number of drinks a day that covers the costs. Every figure in it is editable and labelled as a fact or as our assumption.':
    'Выберите страну, тип места и ожидаемый спрос, и калькулятор даст прибыль в день, прибыль за сезон, окупаемость и число напитков в день, которое покрывает расходы. Любую цифру в нём можно править, и у каждой стоит метка: факт или наше допущение.',
  'Pitch fees in the centre of resort towns rose three to seven times at the 2026 municipal auctions.':
    'Плата за место в центре курортных городов выросла в три-семь раз на муниципальных аукционах 2026 года.',
  'Profit a day is the number of drinks times what is left of the average check after the cost of goods, card acquiring, tax and the consumables on each drink, less labour, running costs and the pitch. The average check is taken at three quarters of the cocktail price, because people order beer and coffee as well. A season is that figure times the number of days. Two seasons are the two added together, less the cost of moving the unit once.':
    'Прибыль в день это число напитков, умноженное на то, что остаётся от среднего чека после себестоимости, эквайринга, налога и расходников на каждый напиток, минус труд, текущие расходы и место. Средний чек берётся в три четверти цены коктейля, потому что люди заказывают ещё и пиво с кофе. Сезон это та же цифра, умноженная на число дней. Два сезона это их сумма минус один переезд юнита.',
  'Profit a season, base case':
    'Прибыль за сезон, базовый сценарий',
  'Quiet':
    'Низкий',
  'Red flags':
    'Красные флаги',
  'Run the numbers for your country':
    'Посчитать для своей страны',
  'Run this country in the calculator':
    'Посчитать эту страну в калькуляторе',
  'Running costs a day':
    'Прочие расходы в день',
  'Salon':
    'Салон',
  'Season, days':
    'Сезон, дней',
  'Second':
    'Второе',
  'Simplified tax, and the rate depends on where the unit stands.':
    'Упрощённый налог, и ставка зависит от того, где стоит юнит.',
  'Six taps as standard, a glycol chiller and a cooled cellar for six to eighteen kegs. The unit every figure in the calculator is run on.':
    'Шесть кранов в стандарте, гликолевый охладитель и охлаждаемый подвал на шесть-восемнадцать кег. Юнит, на котором посчитана каждая цифра в калькуляторе.',
  'Summer by the water, winter in the mountains. One trailer works two seasons in a year, where a built bar works one.':
    'Летом у воды, зимой в горах. Один прицеп работает два сезона в году там, где построенный бар работает один.',
  'Talk to us':
    'Поговорить с нами',
  'Tax':
    'Налог',
  'Tax, % of the check':
    'Налог, % от чека',
  'The average check is three quarters of the cocktail price, because people order beer and coffee too. Fixed costs are labour, running costs and a cheap pitch on the edge of town.':
    'Средний чек это три четверти цены коктейля, потому что люди заказывают ещё пиво и кофе. Постоянные расходы это труд, текущие расходы и недорогое место на окраине.',
  'The bar and the coffee unit':
    'Бар и кофейный юнит',
  'The calculator':
    'Калькулятор',
  'The countries':
    'Страны',
  'The figures it is counting with':
    'Цифры, по которым он считает',
  'The four countries':
    'Четыре страны',
  'The line-up':
    'Линейка',
  'The menu prices behind these figures are from 2023.':
    'Цены меню за этими цифрами взяты за 2023 год.',
  'The mountain premium over the city is about 6%.':
    'Горная надбавка к городу около 6%.',
  'The one that matters':
    'Та, что решает',
  'The other half of what we build':
    'Вторая половина того, что мы строим',
  'The pitch':
    'Место',
  'The pitch a day':
    'Место в день',
  'The rules for selling alcohol from a mobile point are not confirmed.':
    'Правила продажи алкоголя с мобильной точки не подтверждены.',
  'The salon':
    'Салон',
  'The same 18ft chassis and shell, fitted out three ways. Prices are what the unit costs you, delivered.':
    'Одно и то же шасси 18 футов и один корпус, три варианта начинки. Цены это то, во что юнит обходится вам с доставкой.',
  'The same workshop builds stone-clad residences to stay in: two sizes, seven days off any grid, on their own wheels. A separate product with its own pages.':
    'Тот же цех делает резиденции в каменной облицовке, чтобы в них жить: два размера, семь дней без всякой сети, на своих колёсах. Отдельный продукт со своими страницами.',
  'The sources':
    'Источники',
  'The unit is the advertisement':
    'Юнит и есть реклама',
  'The unit is yours, on your company, with an invoice and a serial number. You choose the pitch, the menu and the staff, and you keep everything it makes. We build it, deliver it and answer the phone afterwards.':
    'Юнит ваш, на вашей компании, со счётом и серийным номером. Место, меню и людей выбираете вы, и всё, что он зарабатывает, остаётся вам. Мы его строим, привозим и потом берём трубку.',
  'The venue\'s own ground':
    'Своя площадка заведения',
  'The whole point of this site':
    'Ради чего этот сайт',
  'There is no bill of materials behind the salon figure yet, and the two prices above it are built up from component costs rather than from quotations. Read them as estimates, which is what the label says.':
    'За цифрой салона пока нет спецификации материалов, а две цены над ней собраны из стоимости компонентов, а не из коммерческих предложений. Читайте их как оценки, о чём и говорит метка.',
  'There is no single figure for what a unit takes in a day: a cocktail is €6.26 by the water in Uzbekistan and €12.25 in the Georgian mountains, and the season is 75 days in one place and 150 in another. So the arithmetic is a calculator rather than a number, and it runs on figures you can edit and a source label on every one of them.':
    'Единой цифры выручки за день не существует: коктейль стоит €6,26 у воды в Узбекистане и €12,25 в горах Грузии, а сезон длится 75 дней в одном месте и 150 в другом. Поэтому арифметика это калькулятор, а не число, и он считает по цифрам, которые можно править, с меткой источника у каждой.',
  'Third':
    'Третье',
  'Three kinds of place':
    'Три типа места',
  'Three units, one platform':
    'Три юнита, одна платформа',
  'Tiny Mansion: a mobile bar that works two seasons a year':
    'Tiny Mansion: мобильный бар, который работает два сезона в году',
  'Turkey':
    'Турция',
  'Turnover tax taken at 6%, an assumption inside a range of 3.5% to 12%.':
    'Налог с оборота взят в 6%, это допущение внутри диапазона 3,5-12%.',
  'Turnover tax, taken at 4%, which is an assumption rather than a confirmed rate for this activity.':
    'Налог с оборота взят в 4%, и это допущение, а не подтверждённая ставка для такой деятельности.',
  'Two seasons a year':
    'Два сезона в году',
  'Two seasons a year, one trailer':
    'Два сезона в году, один прицеп',
  'Two seasons in a year':
    'Два сезона в году',
  'Two seasons instead of one':
    'Два сезона вместо одного',
  'Two ways to own one':
    'Два способа владеть',
  'Uzbekistan':
    'Узбекистан',
  'Uzbekistan · Tiny Mansion':
    'Узбекистан · Tiny Mansion',
  'VAT of 18% becomes compulsory above 100,000 GEL of turnover in twelve months.':
    'НДС 18% становится обязательным после 100 000 GEL оборота за двенадцать месяцев.',
  'We name the country and the kind of place, never a town, a resort or a venue. The arithmetic does not depend on which beach it is, and a page that names one is selling you a daydream.':
    'Мы называем страну и тип места, но никогда город, курорт или заведение. Арифметика не зависит от того, какой это пляж, а страница, которая его называет, продаёт вам мечту.',
  'What a pitch costs':
    'Сколько стоит место',
  'What is a fact and what is ours':
    'Что факт, а что наше',
  'What is left out':
    'Что не входит в расчёт',
  'What it earns is a question about your country':
    'Сколько он зарабатывает, это вопрос про вашу страну',
  'What it leaves depends on where it stands':
    'Сколько он оставляет, зависит от того, где он стоит',
  'Where the figures come from':
    'Откуда взяты цифры',
  'Where the figures come from · Tiny Mansion':
    'Откуда взяты цифры · Tiny Mansion',
  'Where we have the numbers':
    'Где у нас есть цифры',
  'Which of these are facts and which are assumptions':
    'Что здесь факт, а что допущение',
  'Why on wheels':
    'Почему на колёсах',
  'Will a mobile bar pay for itself? · Tiny Mansion':
    'Окупится ли мобильный бар? · Tiny Mansion',
  'Will it pay for itself where you are?':
    'Окупится ли он там, где вы находитесь?',
  'Work out your own case':
    'Посчитать свой случай',
  'You buy it and you run it':
    'Вы покупаете и работаете сами',
  'a year, two seasons, base case':
    'в год, два сезона, базовый сценарий',
  'assumption':
    'допущение',
  'fact':
    'факт',
  'profit a day':
    'прибыль в день',
  'profit a day = drinks × (average check × (1 − cost of goods − acquiring − tax) − consumables) − labour − running costs − pitch':
    'прибыль в день = напитки × (средний чек × (1 − себестоимость − эквайринг − налог) − расходники) − труд − прочие расходы − место',
  'profit a season':
    'прибыль за сезон',
  'the season, in all':
    'за сезон, всего',
  'the weak case':
    'слабый сценарий',
  '€52,000 to €79,500, working build €66,000':
    '€52 000 - €79 500, рабочая сборка €66 000',
  'Grand Residence 24ft · Tiny Mansion':
    'Grand Residence 24ft · Tiny Mansion',
  'Residence 21ft · Tiny Mansion':
    'Residence 21ft · Tiny Mansion',
  'Korsakov Group  ·  Mobile units':
    'Korsakov Group  ·  Мобильные юниты',
  'Tiny Mansion is a project of Korsakov Group d.o.o., a company registered in Budva, Montenegro.':
    'Tiny Mansion это проект компании Korsakov Group d.o.o., зарегистрированной в Будве, Черногория.',
  'Tiny Mansion is a project of Korsakov Group d.o.o., a limited liability company registered in Montenegro.':
    'Tiny Mansion это проект компании Korsakov Group d.o.o., общества с ограниченной ответственностью, зарегистрированного в Черногории.',
  'Registered office':
    'Юридический адрес',
  'Bjelastica 6, 85310 Budva, Montenegro':
    'Bjelastica 6, 85310 Budva, Montenegro',
  'Company registration number (CRPS)':
    'Регистрационный номер (CRPS)',
  'Tax identification number (PIB)':
    'Налоговый номер (PIB)',
  'Date of registration':
    'Дата регистрации',
  '22 October 2026':
    '22 октября 2026 года',
  'Contact':
    'Контакт',
  'These details are taken from a CRPS extract dated 29 October 2026. The entry as it stands today can be looked up by tax number in the Montenegrin business register.':
    'Эти сведения взяты из выписки CRPS от 29 октября 2026 года. Актуальную запись можно проверить по налоговому номеру в реестре предприятий Черногории.',
  'Montenegro business register':
    'Реестр предприятий Черногории',
  'Korsakov Group d.o.o., Bjelastica 6, 85310 Budva, Montenegro,':
    'Korsakov Group d.o.o., Bjelastica 6, 85310 Budva, Montenegro,',
  '© 2026 Korsakov Group d.o.o. · Budva, Montenegro · PIB 04438256':
    '© 2026 Korsakov Group d.o.o. · Будва, Черногория · PIB 04438256',
  'Only what you type into a form. Both forms ask for your name, your email and a message. The enquiry form also asks which country you are interested in, which unit, and roughly when you would want it; the farm form asks the name of the farm, the country and region it is in, and a website or Instagram. We ask for nothing else and we set no tracking cookies.':
    'Только то, что вы вписали в форму. Обе формы спрашивают имя, почту и сообщение. Форма заявки спрашивает ещё страну, которая вас интересует, какой юнит и примерно когда; форма для фермеров спрашивает название фермы, страну и регион и ссылку на сайт или Instagram. Больше мы ничего не спрашиваем и не ставим следящих куки.',
  /* Chrome and navigation */
  'Residences': 'Резиденции',
  'Farms': 'Фермы',
  'About': 'О нас',
  'Invest': 'Инвесторам',
  'Enquire': 'Заявка',
  'Home': 'Главная',
  'Countries': 'Страны',
  'Country': 'Страна',
  'Farm': 'Ферма',
  'Residence': 'Резиденция',
  'Language': 'Язык',
  'Main': 'Основная',
  'Stay': 'Проживание',
  'Partners': 'Партнёрам',
  'Legal': 'Документы',
  'Terms': 'Условия',
  'Privacy': 'Конфиденциальность',
  'Host a residence': 'Разместить резиденцию',
  /* Живут только в HEAD_META, поэтому на экране их не видно и обычная
     проверка перевода до них не достаёт. */
  'Every component we costed, what each one adds to the price, and the arithmetic of a season, separately for the draft bar and for the espresso bar.':
    'Каждый узел, который мы посчитали, сколько каждый из них добавляет к цене, и арифметика сезона, отдельно для разливного бара и отдельно для эспрессо-бара.',
  'Booking is not open yet for the residences. Tell us which country and which residence interests you, and we will write when dates open. Trade enquiries about a bar or coffee unit are answered with a quotation.':
    'Бронирование резиденций ещё не открыто. Напишите, какая страна и какая резиденция вам интересны, и мы напишем, когда откроются даты. На запросы по бару или кофейне отвечаем расчётом.',
  /* The footer's own label for /bars/economics/. The home page button says
     'Read the financial model' and is a separate key: changing one does
     not translate the other, which is how this one stayed in English. */
  'The financial model': 'Финансовая модель',
  /* First thing a keyboard reaches on every page, so it is chrome too. */
  'Skip to content': 'Перейти к содержимому',
  'Off-grid residences on working farms. A Korsakov Group project. First deployment Montenegro, Q1 2027.':
    'Автономные резиденции на действующих фермах. Проект Korsakov Group. Первое развёртывание: Черногория, I квартал 2027.',
  'Write to us': 'Напишите нам',

  /* Hero and ticker */
  'First residences deploy Q1 2027': 'Первые резиденции: I квартал 2027',
  'Off-grid stone-clad residences placed on working farms. Seven days without a single connection to anything.':
    'Автономные резиденции в каменной облицовке на действующих фермах. Семь дней без единого подключения.',
  'Choose a country': 'Выбрать страну',
  'See the residences': 'Смотреть резиденции',
  'Korsakov Group  ·  Montenegro': 'Korsakov Group  ·  Черногория',
  'Seven days off-grid': 'Семь дней автономии',
  'Two to four guests': 'От двух до четырёх гостей',
  'On a working farm': 'На действующей ферме',
  'No septic, no mains': 'Ни септика, ни сетей',
  'Moves with the season': 'Едет вслед за сезоном',
  'Montenegro, Q1 2027': 'Черногория, I кв. 2027',

  /* Manifesto and home sections */
  'The idea': 'Идея',
  "Ours isn't built on one. It is engineered like a yacht and registered as a vehicle, so it can be lifted off one farm and set down on another in a matter of hours. When the mountains go quiet, it is already somewhere else.":
    'Наш ни на одном не построен. Он спроектирован как яхта и зарегистрирован как транспортное средство, поэтому его можно снять с одной фермы и за несколько часов поставить на другую. Когда в горах становится тихо, он уже в другом месте.',
  'Step one': 'Шаг первый',
  'Step two': 'Шаг второй',
  'Choose a residence': 'Выбрать резиденцию',
  'Montenegro opens first. The rest follow as each farm network is built, one country at a time.':
    'Первой открывается Черногория. Остальные открываются по мере того, как собирается сеть ферм, страна за страной.',
  'Two sizes, the same systems inside. Both run a full week with nothing connected.':
    'Два размера, внутри одни и те же системы. Обе держат полную неделю без подключений.',
  'The signature': 'Главное',
  'One residence, three seasons, one country': 'Одна резиденция, три сезона, одна страна',
  'Montenegro is small enough that the mountains, the wine country and the sea are a few hours apart. So the same house stands in all three across a year, and it is never the one that sits empty.':
    'Черногория достаточно мала, чтобы горы, винный край и море оказались в нескольких часах друг от друга. Поэтому один и тот же дом стоит за год во всех трёх и никогда не оказывается тем, что пустует.',
  'June to September': 'С июня по сентябрь',
  'April, May, October': 'Апрель, май, октябрь',
  'Selected weeks': 'Отдельные недели',
  'The north': 'Север',
  'The centre': 'Центр',
  'The south': 'Юг',
  'Durmitor, the Tara canyon, Biogradska Gora. Mountain pastures at 1,450m where the summer katun season runs.':
    'Дурмитор, каньон Тары, Биоградска-Гора. Горные пастбища на 1450 м, где идёт летний сезон катунов.',
  'Skadar Lake, Cetinje, the Crmnica wine valleys. The shoulder months, when the coast is cold and the mountains are wet.':
    'Скадарское озеро, Цетине, винные долины Црмницы. Межсезонье, когда на побережье холодно, а в горах сыро.',
  'A short, deliberately small stretch of coast. Kotor, Bar, Ulcinj, and only where a farm sits behind the water.':
    'Короткая, намеренно небольшая полоса побережья. Котор, Бар, Улцинь, и только там, где за водой стоит ферма.',
  'The residence travels on its own American chassis, by ordinary road, with nothing to dismantle and nothing to reconnect at the other end. It carries its own power, water and sanitation, which is what makes any of this possible.':
    'Резиденция едет на собственном американском шасси, по обычной дороге: ничего не нужно разбирать и ничего подключать на месте. Она везёт с собой электричество, воду и канализацию, и это делает возможным всё остальное.',
  'It runs on nothing': 'Ей ничего не нужно',
  'It stands on a working farm': 'Она стоит на действующей ферме',
  'It leaves nothing behind': 'Она не оставляет следа',
  'Four lithium banks, seven solar panels, a shower that recycles most of its water and a toilet that needs no septic. Marine-grade climate control from -10°C to 40°C.':
    'Четыре литиевых блока, семь солнечных панелей, душ, возвращающий в оборот большую часть воды, и туалет без септика. Климат морского класса, от −10 °C до 40 °C.',
  'Not a resort, not an empty field. You wake up on a farm that was already there, with the food, the animals and the people that come with it.':
    'Не курорт и не пустое поле. Вы просыпаетесь на ферме, которая была здесь и до вас, с её едой, животными и людьми.',
  'No foundations, no groundwork, no connection to any mains. When it goes, the field is a field again.':
    'Ни фундамента, ни земляных работ, ни подключения к сетям. Уезжает, и поле снова просто поле.',
  'Not open yet': 'Пока не открыто',
  'Be there for the first season': 'Быть здесь в первый сезон',
  'The first residences deploy in Montenegro in Q1 2027. Leave your details and we write to you when dates open, before anything goes public.':
    'Первые резиденции встанут в Черногории в I квартале 2027. Оставьте контакты, и мы напишем, когда откроются даты, раньше любых публичных анонсов.',
  'Register your interest': 'Оставить заявку',

  /* Countries */
  'Montenegro': 'Черногория',
  'Three residences standing on a working farm in Montenegro, vineyard and olive terraces below a limestone massif':
    'Три резиденции на действующей ферме в Черногории: виноградник и оливковые террасы под известняковым массивом',
  'Highland pasture in northern Montenegro, mountain huts on the meadow and the snow-covered Durmitor range behind':
    'Горное пастбище на севере Черногории: катуны на покосе, за ними заснеженный Дурмитор',
  'Croatia': 'Хорватия',
  'Greece': 'Греция',
  'Switzerland': 'Швейцария',
  'this country': 'эта страна',
  'Opening Q1 2027': 'Открытие: I квартал 2027',
  'Planned 2028': 'План на 2028',
  'Planned 2029': 'План на 2029',
  '25 residences planned': '25 резиденций в плане',
  'The first country. Mountains in the north, wine country and a lake in the middle, a short and selective stretch of coast in the south. Small enough that a residence moves between all three in a few hours, which is the whole point.':
    'Первая страна. Горы на севере, винный край и озеро посередине, короткая и придирчиво выбранная полоса побережья на юге. Достаточно компактно, чтобы резиденция переезжала между всеми тремя за несколько часов, и в этом весь смысл.',
  'Istria and the Dalmatian interior, after Montenegro has run a full season.':
    'Истрия и далматинская глубинка, после того как Черногория отработает полный сезон.',
  'Croatia is not open': 'Хорватия ещё не открыта',
  'Istria and the Dalmatian interior come after Montenegro is running. We are looking for farms there now.':
    'Истрия и далматинская глубинка, следом за тем как заработает Черногория. Фермы там мы ищем уже сейчас.',
  'The Peloponnese and a small number of island hubs.': 'Пелопоннес и несколько островных точек.',
  'Greece is not open': 'Греция ещё не открыта',
  'The Peloponnese and island hubs are on the map for 2029. Nothing is confirmed there yet.':
    'Пелопоннес и островные точки, в планах на 2029. Там пока ничего не подтверждено.',
  'Alpine valleys and lake regions.': 'Альпийские долины и озёрные районы.',
  'Switzerland is not open': 'Швейцария ещё не открыта',
  'Alpine valleys and lake regions are on the map for 2029. Nothing is confirmed there yet.':
    'Альпийские долины и озёрные районы, в планах на 2029. Там пока ничего не подтверждено.',
  'Tell us you want in': 'Скажите, что хотите участвовать',
  'Offer your farm': 'Предложить свою ферму',
  'Do you run a farm in': 'Держите ферму в стране',
  'All regions': 'Все регионы',
  'North': 'Север',
  'Center': 'Центр',
  'South': 'Юг',
  'Experiences': 'Впечатления',
  'What is in this country': 'Что есть в этой стране',
  'No farms listed here yet': 'Ферм здесь пока нет',
  'No farms listed in this region yet': 'В этом регионе ферм пока нет',
  'ALL': 'ВСЕ',

  /* Residences */
  'Two sizes': 'Два размера',
  'The same American chassis, the same systems, built to the same specification.':
    'То же американское шасси, те же системы, та же спецификация.',
  'Unit 01': 'Юнит 01',
  'Unit 02': 'Юнит 02',
  'price on application': 'цена по запросу',
  'Residence 01': 'Резиденция 01',
  'Residence 02': 'Резиденция 02',
  'Two guests, one long week, nothing plugged in.': 'Двое гостей, одна долгая неделя, ничего не подключено.',
  'Up to four guests, with room to stay longer.': 'До четырёх гостей и запас, чтобы остаться подольше.',
  'The smaller of the two. Six and a half metres on an American Trailer Made chassis, stone-clad, with a bed, a bathroom and a kitchen that all work at the end of a dirt track. It runs seven days with no power, water or drainage connected, so it can stand where nothing else can.':
    'Меньшая из двух. Шесть с половиной метров на американском шасси Trailer Made, в каменной облицовке, с кроватью, ванной и кухней, которые работают в конце грунтовой дороги. Держит семь дней без подключённых электричества, воды и канализации, поэтому встаёт там, где не встанет ничто другое.',
  'Seven and a third metres, the same systems and the same chassis, with space for up to four and enough storage to stay a fortnight without thinking about it. Built for the longer stay, and for the farms furthest from a road.':
    'Семь с третью метров, те же системы и то же шасси, место для четверых и достаточно хранения, чтобы прожить две недели, не задумываясь. Сделана для долгой поездки и для ферм, до которых дальше всего ехать.',
  'See the residence': 'Смотреть резиденцию',
  'See Residence 21ft': 'Смотреть Residence 21ft',
  'See Draft & Craft Bar': 'Смотреть Разливной бар',
  'See Espresso & Cocktail Lounge': 'Смотреть Кофейно-коктейльный лаунж',
  'Which unit': 'Какой юнит',
  '11 m²': '11 м²',
  /* Russian groups thousands with a space. Table cells are literal markup,
     so each figure needs its own key or it stays comma-grouped in Russian. */
  '€8,870': '€8 870',
  '−€6,565': '−€6 565',
  '€2,305': '€2 305',
  '€10,770': '€10 770',
  '−€7,630': '−€7 630',
  '€3,140': '€3 140',
  '€12,670': '€12 670',
  '−€8,690': '−€8 690',
  '€3,980': '€3 980',
  '€4,350': '€4 350',
  '€7,990': '€7 990',
  'See Grand Residence 24ft': 'Смотреть Grand Residence 24ft',
  'Width': 'Ширина',
  'Length': 'Длина',
  'Guests': 'Гости',
  'Autonomy': 'Автономность',
  'Chassis': 'Шасси',
  'Climate': 'Климат',
  '21 ft / 6.4 m': '21 фут / 6,4 м',
  '24 ft / 7.3 m': '24 фута / 7,3 м',
  '100" / 2.54 m': '100″ / 2,54 м',
  '7 days off-grid': '7 дней без подключений',
  /* Собирается в карточке резиденции из двух ячеек спецификации:
     `${r.specs[2][1]} guests · ${r.specs[3][1]}`. В разметке такой
     строки нет, поэтому её легко счесть мёртвой. Она не мёртвая. */
  '2 guests \u00B7 7 days off-grid': '2 гостя \u00B7 7 дней без подключений',
  '2\u20134 guests \u00B7 7+ days off-grid': '2\u20134 гостя \u00B7 7+ дней без подключений',
  '7+ days off-grid': '7+ дней без подключений',
  '-10°C to 40°C': 'от −10 °C до 40 °C',
  'from €280 / night': 'от €280 / ночь',
  'from €320 / night': 'от €320 / ночь',
  '€280 / night': '€280 / ночь',
  '€320 / night': '€320 / ночь',
  '/ night, indicative': '/ ночь, ориентировочно',
  'Indicative opening rate': 'Ориентировочная цена на старте',
  'Register interest in this residence': 'Оставить заявку на эту резиденцию',
  'Booking is not open. Rates are indicative and confirmed when the first season opens, Q1 2027.':
    'Бронирование ещё не открыто. Цены ориентировочные и подтверждаются к открытию первого сезона, I квартал 2027.',
  'Specification': 'Спецификация',
  'What is inside': 'Что внутри',
  'Systems': 'Системы',
  'Marine and expedition grade, chosen to run unattended for a week.':
    'Морской и экспедиционный класс, выбранный так, чтобы неделю работать без присмотра.',
  'Electricity': 'Электричество',
  'Victron inverter, four 200Ah LiFePO₄ banks (~38 kWh), seven 400W solar panels. Seven days off-grid.':
    'Инвертор Victron, четыре блока LiFePO₄ по 200 А·ч (~38 кВт·ч), семь панелей по 400 Вт. Семь дней автономии.',
  'Dual-zone heat pump in an R-40 envelope. Quiet, marine grade, four seasons from -10°C to 40°C.':
    'Двухзонный тепловой насос в оболочке R-40. Тихий, морского класса, все четыре сезона, от −10 °C до 40 °C.',
  'Water and sanitation': 'Вода и канализация',
  'An Orbital shower recycling around 90% of its water. An incineration toilet: no blackwater, no septic tank.':
    'Душ Orbital, возвращающий в оборот около 90% воды. Сжигающий туалет: ни стоков, ни септика.',
  'Access': 'Доступ',
  'A Nuki smart lock, so you let yourself in. Cerbo GX watches every system so nothing runs out while you sleep.':
    'Умный замок Nuki, заселяетесь сами. Cerbo GX следит за всеми системами, чтобы ничего не кончилось, пока вы спите.',

  /* ── Экономика ── */
  /* Числа в таблицах экономики: по-русски разряды отбиваются
     пробелом, а дробь запятой. */
  '1.4': '1,4',
  '1.6': '1,6',
  '1.8': '1,8',
  '1.9': '1,9',
  '2.2': '2,2',
  '2.4': '2,4',
  '2.6': '2,6',
  '2.7': '2,7',
  '3.0': '3,0',
  '3.1': '3,1',
  '3.5': '3,5',
  '3.6': '3,6',
  '3.7': '3,7',
  '4.0': '4,0',
  '4.4': '4,4',
  '4.9': '4,9',
  '5.8': '5,8',
  '€1,237': '€1 237',
  '€1,306': '€1 306',
  '€1,610': '€1 610',
  '€110,000': '€110 000',
  '€130,000': '€130 000',
  '€70,000': '€70 000',
  '€80,000': '€80 000',
  '€90,000': '€90 000',
  'The numbers': 'Цифры',
  'What it earns, and when it is paid off': 'Что он приносит и когда окупается',
  'The rates below are not our projections. They are the published price lists of two working operators, a mobile pub in Ohio and a mobile coffee bar in Alberta, converted at $1 = €0.92. We do not model at that rate: every figure on the unit pages uses €1,450, our middle estimate for a European diary, which is below what these two charge.':
    'Ставки ниже взяты не из наших прогнозов. Это опубликованные прайсы двух работающих операторов: мобильного паба в Огайо и мобильной кофейни в Альберте, пересчитано по курсу $1 = €0,92. По этой ставке мы не считаем: все цифры на страницах юнитов берут €1 450, нашу среднюю оценку для европейского календаря, а она ниже того, что берут эти двое.',
  'What one outing brings in': 'Что приносит один выезд',
  'Line': 'Строка', 'Coffee': 'Кофе', 'Bar': 'Бар',
  'Charged for the outing': 'Ставка за выезд',
  'Staff': 'Персонал',
  'Cost of what is served': 'Себестоимость того, что подаёте',
  'Fuel and towing': 'Топливо и буксировка',
  'Cleaning, consumables, line service': 'Уборка, расходники, обслуживание линии',
  'Left over': 'Остаётся',
  'The coffee figure covers three hours and 150 drinks with one barista, the package the Alberta operator sells. The bar has no drinks cost because the client brings the kegs, which is how the Ohio operator writes it; in exchange the outing costs more to run, since a pub has to be towed, set up and taken down by two people.':
    'Цифра по кофе покрывает три часа и 150 напитков с одним бариста, ровно тот пакет, который продаёт оператор в Альберте. У бара нет себестоимости напитков, потому что кегу привозит заказчик, так это устроено у оператора в Огайо; зато дороже сам выезд: паб надо привезти, поставить и забрать вдвоём.',
  'Seasons to earn the unit back, at €1,237 left over per outing':
    'Сезонов до возврата вложенного, при €1 237 остатка с выезда',
  'Price of the unit': 'Цена юнита',
  '18 outings': '18 выездов',
  'Taken at the coffee figure, the lower of the two; the bar pays back a little faster. Read it against your own diary rather than ours. A season of private events in Europe is roughly twenty weekends, so a busy operator lands between 24 and 40 outings. Anything at two and a half seasons or under is marked: that is the point at which the unit is a piece of equipment rather than a bet.':
    'Считано по кофейной цифре, она ниже; у бара выходит чуть быстрее. Смотрите по своему календарю, а не по нашему. Сезон частных мероприятий в Европе занимает примерно двадцать выходных, поэтому загруженный оператор укладывается в 24–40 выездов. Отмечено всё, что укладывается в два с половиной сезона и быстрее: с этого места юнит становится оборудованием, а не ставкой.',
  'Counted: what you charge, less staff, stock, fuel and the running of the unit. Not counted: VAT, insurance, the cost of borrowing, the vehicle that tows it, or what the unit is still worth when it is paid off. The first four lengthen the payback and the last one shortens it. Every figure is at €18 an hour for labour.':
    'Учтено: ваша ставка минус персонал, продукт, топливо и обслуживание юнита. Не учтено: НДС, страховка, стоимость денег, тягач и остаточная стоимость самого юнита. Первые четыре удлиняют срок, последняя укорачивает. Труд везде посчитан по €18 в час.',


/* ── Автономность и вопросы ── */
  'At the pitch': 'На площадке',
  'Its own refrigeration, holding temperature while the unit is towed and while it stands.':
    'Своё холодильное оборудование: держит температуру и в движении, и на стоянке.',

  'Before you ask the price': 'До вопроса о цене',
  'Questions we are asked first': 'Вопросы, которые задают первыми',
  'Whose name is on the outside?': 'Чьё имя снаружи?',
  'Yours. The unit is delivered unbranded, or finished in your own livery at the factory, painted into the build rather than wrapped over it afterwards. Nothing of ours appears on it.':
    'Ваше. Юнит приезжает либо без брендинга, либо уже в вашей ливрее, покрашенной на производстве, а не оклеенной сверху потом. Ничего нашего на нём нет.',
  'Can I tow it with the vehicle I already have?': 'Потяну ли я его тем, что уже есть?',
  'Both units are built within European towing dimensions, and the loaded weight is confirmed in writing before the build starts. You know which vehicle and which licence it needs before you commit to anything.':
    'Оба юнита собираются в европейских габаритах для буксировки, а снаряжённая масса подтверждается письменно до начала сборки. Какой тягач и какая категория прав нужны, вы знаете до того, как на что-то подписались.',
  'Can the layout be changed?': 'Можно ли поменять планировку?',
  'Inside the shell, yes: which side the counter faces, how many taps, which machine, where the till sits. The chassis, the shell and the services are fixed, and that is what holds the price where it is.':
    'Внутри корпуса да: в какую сторону смотрит стойка, сколько кранов, какая машина, где касса. Шасси, корпус и инженерия зафиксированы, и именно это держит цену на месте.',
  'How long does it take to build?': 'Сколько идёт сборка?',
  'A build slot is reserved against your order and the date comes with the quotation. We would rather give you a date we can hold than a lead time that reads well in an email.':
    'Слот на производстве резервируется под ваш заказ, и дата приходит вместе с расчётом. Нам важнее назвать срок, который мы удержим, чем срок, который хорошо выглядит в письме.',
  'What is not in the price?': 'Что не входит в цену?',
  'The vehicle that tows it, your insurance, and whatever your own municipality asks of a business serving food or drink. The unit, its fit-out and delivery to your gate are in it.':
    'Тягач, ваша страховка и всё, что ваш муниципалитет спрашивает с бизнеса, который наливает и кормит. Сам юнит, его начинка и доставка до ваших ворот входят.',
  'What happens when something breaks?': 'Что делать, если что-то сломается?',
  'The fit-out is commercial equipment you can already get parts for in Europe, not fittings of our own design. A machine, a tap or a fridge is replaced by whoever services the rest of your bar.':
    'Начинка собрана из серийного профессионального оборудования, на которое в Европе и так есть запчасти, а не наши собственные узлы. Машину, кран или холодильник меняет тот же сервис, который обслуживает остальной ваш бар.',

  'Buying a bar or a coffee unit is a different conversation, and that one is open now. Say which unit in the box below and you get a quotation rather than a place on a list.':
    'Покупка бара или кофейного юнита идёт отдельным разговором, и он открыт уже сейчас. Напишите в поле ниже, какой юнит, и вы получите расчёт, а не место в списке.',

/* ── Цифры на странице юнита ── */
  'What one outing leaves you': 'Что остаётся с одного выезда',
  'At €1,450 an outing, our middle estimate for a European diary, this unit leaves about {n} once staff, stock, fuel and its own running are paid. A season of twenty-four outings is roughly {s24}; thirty is roughly {s30}.':
    'При €1 450 за выезд, по нашей средней оценке для европейского календаря, юнит оставляет около {n} после персонала, продукта, топлива и собственного обслуживания. Сезон из двадцати четырёх выездов даёт примерно {s24}, из тридцати примерно {s30}.',
  '\u20AC1,450 is an estimate, and we say so. The rate we can actually cite is North American: two working operators publish \u20AC1,610 for a booking of this kind, converted from dollars. We model below what they charge rather than at it, and your own diary decides how many outings a season holds.':
    '\u20AC1 450 остаётся оценкой, и мы говорим об этом прямо. Ставка, на которую мы можем сослаться, североамериканская: два работающих оператора публикуют \u20AC1 610 за такую бронь, пересчитано с долларов. Мы считаем ниже того, что берут они, а не вровень; сколько выездов помещается в сезон, решает ваш календарь.',
  'See how that is worked out': 'Как это посчитано',

  /* ── Как устроена покупка бара ── */
  'How it works': 'Как это устроено',
  'You buy it. You run it. That is the whole arrangement.':
    'Вы покупаете. Вы работаете. Это вся схема.',
  'What you get': 'Что вы получаете',
  'A finished unit in your own livery, delivered to your gate with its documents. Ours is the build and the delivery; after that the diary is yours.':
    'Готовый юнит в вашей ливрее, доставленный до ваших ворот с документами. За нами сборка и доставка; дальше календарь ваш.',
  'What we keep doing': 'Что остаётся за нами',
  'This is the opposite of how the residences work, and the difference is deliberate. There we place the house on a farm and run the guests, because the owner is buying an income. Here you already have a business, a name and customers. You are buying equipment for it, not a service from us.':
    'С резиденциями всё устроено наоборот, и это сделано намеренно. Там мы ставим дом на ферму и занимаемся гостями, потому что владелец покупает доход. Здесь у вас уже есть бизнес, имя и клиенты. Вы покупаете оборудование для него, а не услугу от нас.',

  /* ── Дверь для коммерческого покупателя и ссылки на расчёт ──
     Живёт ВЫШЕ генерируемого блока: gen_bars.py заменяет всё от
     «Финмодель» до «Мобильные бары», и записи, лежащие на границе,
     он однажды уже стёр. */
  'A different buyer': 'Другой покупатель',
  'Built the same way, fitted out to serve': 'Собраны так же, но начинка под выдачу',
  'Bars and coffee units are the other half of what we build. They go to venues that already have a name, they carry that name on the outside rather than ours, and they are sold with the arithmetic written out instead of a promise. If you run a bar rather than book one, start here.':
    'Бары и кофейные юниты составляют вторую половину того, что мы строим. Они уходят заведениям, у которых уже есть имя, везут снаружи это имя, а не наше, и продаются с посчитанной арифметикой, а не с обещанием. Если вы держите бар, а не бронируете его, начинайте отсюда.',
  'See the units': 'Смотреть юниты',
  'Read the financial model': 'Читать финмодель',
  'See the whole working': 'Смотреть весь расчёт',

  /* ── Финмодель: /bars/economics/ ── */
  '1.4': '1,4',
  '1.5': '1,5',
  '1.9': '1,9',
  '18 outings': '18 выездов',
  '2.0': '2,0',
  '2.4': '2,4',
  '2.6': '2,6',
  '24 outings': '24 выездов',
  '3.2': '3,2',
  '3.4': '3,4',
  '30 outings': '30 выездов',
  '40 outings': '40 выездов',
  'A buffer battery, not autonomy. A bar at an event stands on shore power; it does not need the week of independence a residence is built for, and it is not paying for it.':
    'Буферная батарея, а не автономность. Бар на мероприятии стоит у розетки: недельная независимость, ради которой строится резиденция, ему не нужна, и он за неё не платит.',
  'A season, and when the unit is paid off at €66,000': 'Сезон и окупаемость при цене €66 000',
  'Amount': 'Сумма',
  'Assembly, labour': 'Сборка, работа',
  'At €1,450 an outing and €18 an hour for labour, a middle estimate for western Europe. The one rate we can point at is North American: the Ohio and Alberta operators who publish theirs.':
    'При ставке €1 450 за выезд и €18 в час за труд, по средней оценке для Западной Европе. Единственная ставка, на которую мы можем показать пальцем, североамериканская: операторы в Огайо и Альберте публикуют свою.',
  'Back bar: shelving, lighting': 'Бэк-бар: полки, свет',
  'Back counter, shelving, lighting, POS stand': 'Бэк, полки, свет, POS-стойка',
  'Back to the units': 'Назад к юнитам',
  'Bar station: speed rail, ice well, gastronorm inserts':
    'Барная станция: спидрейл, ванна, гастроёмкости',
  'Barista, six hours including travel': 'Бариста, шесть часов с дорогой',
  'Beans, milk, cups: 150 drinks': 'Зерно, молоко, стаканы: 150 напитков',
  'Blender and shaker station': 'Блендер и станция шейкера',
  'Buffer battery, 5 kWh, and inverter': 'Буфер 5 кВт·ч и инвертор',
  'Built around the glycol line, because that is what decides whether the last pour at midnight is the same temperature as the first one at noon.':
    'Собирается вокруг гликолевой линии, и именно она решает, будет ли последняя кружка в полночь той же температуры, что первая в полдень.',
  'CO₂ and nitrogen: cylinders, regulators, gas line':
    'CO₂ и азот: баллоны, редукторы, обвязка',
  'Charged for the outing': 'Ставка за выезд',
  'Cleaning and consumables': 'Уборка и расходники',
  'Cleaning, consumables, line service': 'Уборка, расходники, обслуживание линии',
  'Component': 'Узел',
  'Component prices here are market estimates, not quotations we have been given. The rate of €1,450 an outing is an estimate for western Europe; the only rates we can point at are the two North American operators who publish theirs. Both will move when we have invoices and European operators to compare against, and we will publish what changes.':
    'Цены узлов здесь рыночные, а не выставленные нам счета. Ставка €1 450 за выезд взята оценка по Западной Европе; единственные ставки, на которые можно показать пальцем, стоят у двух североамериканских операторов, публикующих свои прайсы. И то и другое сдвинется, когда появятся счета и европейские операторы для сравнения, и мы опубликуем, что изменилось.',
  'Delivered price': 'Цена с доставкой',
  'Delivered to your gate, in your own livery, with the papers. The spread inside each line is the equipment, not our margin, which stays the same across the whole range.':
    'До ваших ворот, в вашей ливрее, с документами. Разброс внутри каждой строки даёт оборудование, а не наша маржа: она одинакова по всему диапазону.',
  'Door, glazing, lock': 'Дверь, остекление, замок',
  'Draft bar': 'Разливной бар',
  'Electrics: consumer unit, CEE inlet, sockets, lighting':
    'Электрика: щит, ввод CEE, розетки, свет',
  'Espresso bar, mid-range equipment': 'Кофейня, оборудование среднего класса',
  'Espresso bar, top-tier equipment': 'Кофейня, оборудование верхнего класса',
  'Every component we costed, what each one adds, and the arithmetic of a season, separately for the bar and for the coffee bar. Disagree with a line rather than with the conclusion.':
    'Каждый узел, который мы посчитали, сколько каждый из них добавляет, и арифметика сезона, отдельно для бара и отдельно для кофейни. Спорьте со строкой, а не с выводом.',
  'Font tower, six taps': 'Башня-колонна, шесть кранов',
  'Frame and insulated sandwich panels, body': 'Каркас и утеплённые сэндвич-панели, корпус',
  'Fuel and towing': 'Топливо и буксировка',
  'Glass wash sink, hand basin, water heater': 'Мойка для посуды, раковина, водонагреватель',
  'Glycol chiller': 'Гликолевый чиллер',
  'Homologation, registration, documents': 'Омологация, регистрация, документы',
  'Ice well and speed rail': 'Ванна для льда и спидрейл',
  'If you bring your own equipment, its line simply comes out of the quotation. What stays is the shell, the services and the fitting, and we will say plainly whether what you have will work in a trailer that moves.':
    'Если оборудование у вас своё, его строка просто уходит из расчёта. Остаётся корпус, инженерия и монтаж, и мы прямо скажем, будет ли то, что у вас есть, работать в прицепе, который ездит.',
  'Interior finish: stainless steel, food-grade floor':
    'Внутренняя отделка: нержавейка, пищевой пол',
  'Left over': 'Остаётся',
  'Line': 'Строка',
  'Not in the price: VAT, the vehicle that tows it, your insurance, and whatever your own municipality asks of a business serving food or drink.':
    'Не входит в цену: НДС, тягач, ваша страховка и всё, что ваш муниципалитет спрашивает с бизнеса, который наливает и кормит.',
  'One barista, three hours on site, a hundred and fifty drinks: the package the Alberta operator sells. Here the drinks do cost something, because you are the one supplying them.':
    'Один бариста, три часа на площадке, полтораста напитков: тот пакет, который продаёт оператор в Альберте. Здесь напитки уже чего-то стоят, потому что поставляете их вы.',
  'One outing': 'Один выезд',
  'Paint and the customer\'s livery': 'Покраска и ливрея заказчика',
  'Pouring counter, drip tray, glass rinser': 'Стойка розлива, каплесборник, ополаскиватель',
  'Price': 'Цена',
  'Price and economics': 'Цена и экономика',
  'Python line and fittings for six taps': 'Питон и фитинги на шесть кранов',
  'Quoted per order against the specification you approve. Bring your own equipment and those lines come out; specify something we have not costed and we will price it before you commit.':
    'Считается под заказ по спецификации, которую вы утверждаете. Со своим оборудованием строки уходят из расчёта; то, чего мы не считали, посчитаем до того, как вы на что-то подпишетесь.',
  'Refrigeration unit for the keg room': 'Холодильный агрегат кегового отсека',
  'Season': 'Сезон',
  'Seasons to pay off': 'Сезонов до возврата',
  'Serving hatch, roller shutter, awning': 'Окно выдачи, роллета, маркиза',
  'Six taps is the common configuration; four and twelve are both possible and both move the chiller, the python and the tower.':
    'Шесть кранов считаются обычной конфигурацией. Четыре и двенадцать тоже возможны, и оба варианта двигают чиллер, питон и колонну.',
  'Staff, two people for four hours': 'Персонал, двое по четыре часа',
  'Taken at €66,000, the mid-range build. The top-tier machine adds about twelve thousand to the price and nothing to the revenue. It buys queue speed and the look of the counter, not a higher rate.':
    'Считано по €66 000, по сборке среднего класса. Машина верхнего класса добавляет к цене около двенадцати тысяч и ничего к выручке: она покупает скорость очереди и вид стойки, а не ставку.',
  'Taken at €66,000, the middle of the range. A cheaper build pays back sooner, a dearer one later, and the arithmetic is the same either way.':
    'Считано по €66 000, по середине диапазона. Сборка дешевле окупается быстрее, дороже медленнее, арифметика та же.',
  'Tamper, knock box, tools': 'Темпер, нок-бокс, инструмент',
  'The bar fit-out': 'Барная начинка',
  'The bar fit-out, line by line': 'Барная начинка по строкам',
  'The bar, in numbers': 'Бар в цифрах',
  'The client brings the kegs, so there is no drinks cost on our side. In exchange the outing costs more to run: a pub has to be towed, set up and taken down by two people.':
    'Кегу привозит заказчик, поэтому себестоимости напитков здесь нет. Зато дороже сам выезд: паб надо привезти, поставить и забрать вдвоём.',
  'The coffee bar, in numbers': 'Кофейня в цифрах',
  'The coffee fit-out': 'Кофейная начинка',
  'The coffee fit-out, line by line': 'Кофейная начинка по строкам',
  'The draft bar': 'Разливной бар',
  'The edges': 'Границы',
  'The espresso bar': 'Кофейня',
  'The espresso machine and the grinders are the single largest variable in the whole quotation. A mid-range two-group and a La Marzocco Linea are eight thousand euro apart, and the trailer around them is identical.':
    'Эспрессо-машина и кофемолки остаются самой большой переменной во всём расчёте. Между двухгруппной машиной среднего класса и La Marzocco Linea восемь тысяч евро разницы, а прицеп вокруг них одинаковый.',
  'The price': 'Цена',
  'The same, with top-tier machine and grinders':
    'То же, с машиной и кофемолками верхнего класса',
  'The shell is ours. The equipment is your choice.': 'Корпус наш. Оборудование выбираете вы.',
  'The shell, and everything that makes it road-legal': 'Корпус и всё, что делает его дорожным',
  'The shell, complete': 'Корпус целиком',
  'The shell, line by line': 'Корпус по строкам',
  'The top-tier line replaces the machine and the grinders and leaves the rest untouched. That is the whole difference between the two figures.':
    'Верхний класс меняет только машину и кофемолки, всё остальное остаётся тем же. В этом и вся разница между двумя цифрами.',
  'The working': 'Расчёт',
  'This part does not change with the fit-out. It is the same trailer under a draft bar and under an espresso counter: the chassis, the body, the services, the paint and the papers.':
    'Эта часть не зависит от начинки. Под разливным баром и под эспрессо-стойкой один и тот же прицеп: шасси, корпус, инженерия, покраска и документы.',
  'Twin-axle braked chassis, 18 ft, EU type approval':
    'Шасси двухосное с тормозами, 18 футов, допуск ЕС',
  'Two on-demand grinders, mid-range': 'Две кофемолки on-demand, средний класс',
  'Two under-counter fridges': 'Два подстоечных холодильника',
  'Two units off the same drawing can differ by twenty thousand euro, and all of that difference sits in the equipment. Some buyers already own machines. Some have a supplier they have worked with for years. Some want one particular espresso machine and nothing else. We build the trailer around whatever you decide, and the price follows that decision rather than a price list of ours.':
    'Два юнита по одному чертежу могут отличаться на двадцать тысяч евро, и вся эта разница сидит в оборудовании. У кого-то машины уже есть. У кого-то поставщик, с которым работают годами. Кто-то хочет одну конкретную кофемашину и никакую другую. Мы строим прицеп вокруг вашего решения, и цена идёт за этим решением, а не за нашим прайсом.',
  'Two-group espresso machine, mid-range': 'Эспрессо-машина двухгруппная, средний класс',
  'Under-counter milk fridge': 'Холодильник для молока подстоечный',
  'Unit': 'Юнит',
  'Water treatment, softener, pump': 'Водоподготовка, умягчение, помпа',
  'Water: tanks, pump, water heater, two sinks': 'Вода: баки, насос, бойлер, две мойки',
  'What a draft bar earns': 'Что зарабатывает разливной бар',
  'What a unit comes to': 'Во что обходится юнит',
  'What an espresso bar earns': 'Что зарабатывает кофейня',
  'What goes into pouring': 'Из чего собирается розлив',
  'What the price is made of, and when it comes back':
    'Из чего складывается цена и когда она возвращается',
  'What these numbers rest on': 'На чём эти цифры стоят',
  'What we build': 'Что делаем мы',
  'Where the choice of machine changes everything': 'Здесь выбор машины меняет всё',
  'Why the price moves': 'Почему цена не одна',
  '€1,000 – €1,500': '€1 000 – €1 500',
  '€1,000 – €2,000': '€1 000 – €2 000',
  '€1,077': '€1 077',
  '€1,146': '€1 146',
  '€1,450': '€1 450',
  '€1,500 – €2,500': '€1 500 – €2 500',
  '€1,500 – €3,000': '€1 500 – €3 000',
  '€1,500 – €3,500': '€1 500 – €3 500',
  '€16,000 – €27,000': '€16 000 – €27 000',
  '€16,500 – €26,000': '€16 500 – €26 000',
  '€19,386': '€19 386',
  '€2,000 – €3,000': '€2 000 – €3 000',
  '€2,000 – €3,500': '€2 000 – €3 500',
  '€2,500 – €4,000': '€2 500 – €4 000',
  '€20,628': '€20 628',
  '€25,848': '€25 848',
  '€27,504': '€27 504',
  '€28,500 – €39,000': '€28 500 – €39 000',
  '€3,000 – €4,000': '€3 000 – €4 000',
  '€3,500 – €5,000': '€3 500 – €5 000',
  '€32,310': '€32 310',
  '€34,380': '€34 380',
  '€36,000 – €53,500': '€36 000 – €53 500',
  '€43,080': '€43 080',
  '€45,840': '€45 840',
  '€500 – €1,000': '€500 – €1 000',
  '€500 – €1,500': '€500 – €1 500',
  '€52,000 – €79,500': '€52 000 – €79 500',
  '€52,000 – €80,000': '€52 000 – €80 000',
  '€6,500 – €8,500': '€6 500 – €8 500',
  '€64,000 – €92,000': '€64 000 – €92 000',
  '€7,000 – €10,000': '€7 000 – €10 000',
  '€7,000 – €10,500': '€7 000 – €10 500',
  '€8,500 – €12,500': '€8 500 – €12 500',

  /* ── Мобильные бары и кухни ── */
  'Bars': 'Бары',
  'Salons': 'Салоны',
  'Mobile bars': 'Мобильные бары',
  'For the trade': 'Для бизнеса',
  'Mobile bars and coffee units': 'Мобильные бары и кофейни',
  'Mobile bars and coffee units · Tiny Mansion': 'Мобильные бары и кофейни · Tiny Mansion',
  'A draft bar and an espresso bar on a trailer built to European towing dimensions, carrying your own brand. Delivered to your yard anywhere in the EU, with the economics written out.':
    'Разливной бар и эспрессо-бар на прицепе в европейских габаритах для буксировки, под вашим собственным брендом. Доставка на вашу площадку в любую точку ЕС, с посчитанной экономикой.',
  'Built to the same discipline as the residences, on a shorter chassis of its own and fitted out to serve. Within European towing dimensions, delivered to your pitch anywhere in the EU.':
    'Собран с той же строгостью, что и резиденции, но на своём, более коротком шасси и с начинкой под выдачу. В европейских габаритах для буксировки, с доставкой на вашу площадку в любую точку ЕС.',
  'See the unit': 'Смотреть юнит',
  'Ask for a quotation': 'Запросить расчёт',
  'What is in it': 'Что внутри',
  'Fitted with': 'Оснащение',
  'price on application': 'цена по запросу',

  'Draft & Craft Bar': 'Разливной бар',
  'Beer, cider and wine on tap, cold from the first pour to the last.':
    'Пиво, сидр и вино на кранах, холодные от первой кружки до последней.',
  'A pouring bar built around a glycol line, so what comes out of the last tap at midnight is the same temperature as the first one at noon. Sized for a festival queue rather than a kitchen.':
    'Разливной бар, построенный вокруг гликолевой линии: то, что наливается из последнего крана в полночь, той же температуры, что и первое в полдень. Рассчитан на фестивальную очередь, а не на кухню.',
  'Espresso & Cocktail Lounge': 'Кофейно-коктейльный лаунж',
  'Coffee in the morning, cocktails by the evening, one unit.':
    'Утром кофе, к вечеру коктейли, и всё это один юнит.',
  'Two services in one trailer, because a wedding needs coffee at eleven and negronis at seven. The machine side and the bar station are separated so neither waits on the other.':
    'Две подачи в одном прицепе: свадьбе нужен кофе в одиннадцать и негрони в семь. Кофейная сторона и барная станция разведены, чтобы одна не ждала другую.',

  'Taps': 'Краны', 'Six as standard, four to twelve possible': 'шесть в базе, возможно от четырёх до двенадцати',
  'Cooling': 'Охлаждение', 'Glycol chiller, insulated python': 'гликолевый чиллер, изолированный питон',
  'Cellar': 'Кегератор', 'Refrigerated keg room, 6 to 18 kegs': 'холодильный отсек, от 6 до 18 кег',
  'Counter': 'Стойка', 'Food-grade stainless steel': 'пищевая нержавеющая сталь',
  'Power': 'Питание', '230 V 16 A single phase, generator input': '230 В 16 А одна фаза, ввод для генератора',
  'Water': 'Вода', 'Food-grade tanks, pressurised rinse': 'пищевые танки, ополаскиватель под давлением',
  'Coffee': 'Кофе', 'Two-group commercial machine': 'двухгруппная профессиональная машина',
  'Grinders': 'Кофемолки', 'Two, on-demand': 'две, по требованию',
  'Bar station': 'Барная станция', 'Speed rail, ice well, gastronorm inserts': 'спидрейл, ванна для льда, гастроёмкости',
  'Cold': 'Холод', 'Under-counter fridge and freezer': 'подстоечный холодильник и морозильник',

  'Glycol chiller and insulated python to every tap': 'Гликолевый чиллер и изолированный питон к каждому крану',
  'Refrigerated keg room with its own door': 'Холодильный кегератор с отдельной дверью',
  'Stainless pouring counter with a drip tray and rinser': 'Нержавеющая стойка розлива с каплесборником и ополаскивателем',
  'Under-counter bottle fridges': 'Подстоечные холодильники для бутылок',
  'Ice well and speed rail': 'Ванна для льда и спидрейл',
  'Glass wash sink and a separate hand-wash basin': 'Мойка для посуды и отдельная раковина для рук',
  'Two-group espresso machine with a water treatment line': 'Двухгруппная эспрессо-машина с водоподготовкой',
  'Two on-demand grinders and a knock box': 'Две кофемолки по требованию и нок-бокс',
  'Professional bar station: speed rail, ice well, gastronorm inserts': 'Профессиональная барная станция: спидрейл, ванна для льда, гастроёмкости',
  'Under-counter refrigeration and a freezer drawer': 'Подстоечный холод и морозильный ящик',
  'Blender and shaker station on a sound-damped worktop': 'Блендер и шейкерная станция на шумопоглощающей столешнице',

  /* Подписи к рендерам юнитов. Ключом служит английский alt, слово в слово. */
  'A green public-house unit lettered in gold on a barrel roof, whiskey barrels and stools set out on the gravel beside it':
    'Зелёный паб-юнит с золотыми буквами под бочкообразной крышей, рядом на гравии выставлены бочки и табуреты',
  'A black and green Victorian bar unit with etched glass, brass fittings and a brick skirt, standing on a lane':
    'Чёрно-зелёный барный юнит в викторианском стиле: травлёное стекло, латунная фурнитура, кирпичный цоколь, стоит на просёлке',
  'A pale wine bar unit with a burgundy awning over the serving hatch, cases and a bottle rack behind the counter, vines behind it':
    'Светлый винный юнит с бордовым маркизом над окном выдачи, ящики и бутылочная стойка за прилавком, позади виноградник',
  'A weathered timber coffee unit under a curved roof, canvas awning rolled out over the hatch and two rattan stools at the counter':
    'Кофейный юнит из выбеленного дерева под изогнутой крышей, парусиновый маркиз раскатан над окном, у стойки два ротанговых табурета',
  'A red barn-boarded unit with the serving hatch propped open and a timber counter run along the side':
    'Юнит, обшитый красной амбарной доской, с поднятым окном выдачи и деревянной стойкой вдоль борта',
  'A stone-clad serving unit lettered konoba, shuttered windows, herbs hung by the door, standing on its own trailer':
    'Юнит выдачи в каменной облицовке с надписью konoba, ставни на окнах, травы у двери, стоит на собственном прицепе',
  'A dark timber coffee unit lit from inside at dusk, the hatch open over a counter of coffee gear, snow and mountains behind it':
    'Кофейный юнит из тёмного дерева, подсвеченный изнутри в сумерках, окно выдачи поднято над стойкой с кофейным оборудованием, позади снег и горы',
  'A dark timber coffee unit standing on snow at dusk, string lights along the eaves, a fire bowl and a sheepskin bench beside the steps':
    'Кофейный юнит из тёмного дерева стоит на снегу в сумерках, гирлянда по свесу крыши, у ступеней чаша с огнём и скамья с овчиной',

  'The images are renders. Livery, timber and signwriting are drawn to a customer\'s own brief, which is what they are for; the chassis, the counter line and the equipment behind them are the specification below.':
    'Изображения здесь рендерные. Ливрея, дерево и вывеска рисуются под бриф заказчика, для того они и нужны; шасси, линия стойки и оборудование за ними идут по спецификации ниже.',



  /* ── Интерьеры юнитов и внутренние размеры ── */
  'Inside the bar fitted out as a Victorian public house: dark green walls, a panelled back bar of glasses and bottles, a wood stove and a pew along one wall, with dimensions marked':
    'Бар в отделке под викторианский паб: тёмно-зелёные стены, филёнчатый бэк-бар со стеклом и бутылками, дровяная печь и церковная скамья вдоль стены, с проставленными размерами',
  'The public-house counter seen along its length, tall stools at the front and the fitted back bar behind, with dimensions marked':
    'Барная стойка паба вдоль всей длины, высокие табуреты с фасада и встроенный бэк-бар позади, с проставленными размерами',
  'The same shell fitted out in white boarding: a zinc bar with two stools, a bench and table down one wall and a small wood stove':
    'Тот же корпус в отделке белой доской: цинковая стойка с двумя табуретами, скамья со столом вдоль стены и небольшая дровяная печь',
  'The white fit-out with its dimensions marked: bar and stool heights, bench and table sizes, and the width of the working aisle':
    'Белая отделка с проставленными размерами: высота стойки и табуретов, размеры скамьи и стола, ширина рабочего прохода',
  'The coffee unit in mint green and cream under a striped awning, standing on a stone piazza with the hatch open and the machine visible inside':
    'Кофейный юнит в мятно-кремовом цвете под полосатым маркизом стоит на каменной площади, окно выдачи поднято, внутри видна кофемашина',
  'Inside the coffee unit in mint green and brass: counters down both sides, a herringbone splashback and the espresso machine at the open hatch, with dimensions marked':
    'Кофейный юнит внутри, мята и латунь: стойки по обеим сторонам, фартук «ёлочкой» и эспрессо-машина у открытого окна выдачи, с проставленными размерами',
  'The coffee unit fitted out in pale oak and zinc: wine racks at the far end, a chalkboard menu and the espresso machine at the hatch, with dimensions marked':
    'Кофейный юнит в отделке светлым дубом и цинком: винные стеллажи в торце, меловое меню и эспрессо-машина у окна выдачи, с проставленными размерами',
  'The pale oak fit-out seen from the door: zinc counters down both sides, cups and a grinder to the right and a wine rack filling the end wall':
    'Отделка светлым дубом от двери: цинковые стойки по обеим сторонам, чашки и кофемолка справа, торцевую стену занимает винный стеллаж',

  'Inside': 'Внутри',
  'The room you work in': 'Помещение, в котором вы работаете',
  'Two of the pictures above are the same shell. One is a public house in dark green with a pew and a stove, the other is white boarding with a zinc bar. What does not change is the room, and the room is what decides whether a service works.':
    'Две картинки выше показывают один и тот же корпус. В одной паб в тёмно-зелёном со скамьёй и печью, в другой белая доска и цинковая стойка. Не меняется помещение, а именно оно решает, работает подача или нет.',
  'Counters down both sides, the machine at the hatch and the till by the door, so a barista turns rather than walks. The aisle between them is the figure that decides whether two people can work a queue without standing on each other.':
    'Стойки по обеим сторонам, машина у окна выдачи, касса у двери, так что бариста поворачивается, а не ходит. Проход между ними и есть та цифра, которая решает, смогут ли двое работать на очередь, не мешая друг другу.',
  'Drawn for the 18 ft platform. The finish is yours to specify and every one of these pictures is a different brief; the shell, the aisle and the standing height are the same unit underneath. Confirmed against the manufacturer\'s drawing before an order is placed.':
    'Начерчено для платформы 18 футов. Отделку задаёте вы, и каждая из этих картинок идёт по отдельному брифу; корпус, проход и высота в полный рост под ними одни и те же. Сверяется с чертежом производителя до размещения заказа.',
  'One shell, two briefs. Nothing structural differs between these two rooms: the chassis, the width, the aisle and the standing height are the same unit. What changes is everything a customer of yours will actually notice.':
    'Один корпус, два брифа. Конструктивно между этими двумя помещениями нет никакой разницы: шасси, ширина, проход и высота у них одни. Меняется всё то, что ваш гость как раз и замечает.',

  'Height at the ridge': 'Высота в коньке',
  'Height at the wall': 'Высота у стены',
  'Working aisle': 'Рабочий проход',
  'Bar counter': 'Барная стойка',
  'Back bar': 'Бэк-бар',
  'Bar stools': 'Барные табуреты',
  'Wall bench': 'Скамья вдоль стены',
  'Tables': 'Столы',
  'Door': 'Дверь',
  'Counters': 'Стойки',
  'Serving hatch': 'Окно выдачи',
  'Exterior shelf': 'Наружная полка',
  'Windows': 'Окна',
  '2.20 m': '2,20 м',
  '2.35 m': '2,35 м',
  '2.10 m': '2,10 м',
  '0.70\u20130.85 m': '0,70\u20130,85 м',
  '0.90 m high, 0.60 m deep': 'высота 0,90 м, глубина 0,60 м',
  'three shelf bands to 1.65 m': 'три полочных яруса до 1,65 м',
  '0.75 m seat, 0.35 m across': 'сиденье 0,75 м, диаметр 0,35 м',
  '0.60 \u00D7 0.45 m': '0,60 \u00D7 0,45 м',
  '0.75 \u00D7 1.95 m': '0,75 \u00D7 1,95 м',
  '0.60 m deep, both sides': 'глубина 0,60 м, с обеих сторон',
  '1.20 m wide': 'ширина 1,20 м',
  '0.60 m deep': 'глубина 0,60 м',
  '0.50 \u00D7 0.50 m': '0,50 \u00D7 0,50 м',

  /* ── Первый сезон: комплект, а не железо ── */
  'Included': 'Входит в поставку',
  'You are not buying a trailer': 'Вы покупаете не прицеп',
  'The unit is handed over with the first season written down: the permits for the countries you name, this arithmetic redone on your own rates, the suppliers behind the fit-out, and how the diary actually fills. It costs nothing extra and it is the part of this you cannot weld.':
    'Юнит передаётся с расписанным первым сезоном: разрешения по тем странам, которые вы назовёте, этот расчёт, пересчитанный на ваши ставки, поставщики под эту начинку и то, как на самом деле заполняется календарь. Это ничего не стоит сверху и это как раз та часть, которую нельзя сварить.',
  'See what is in it': 'Посмотреть, что внутри',
  'The unit, and the first season with it': 'Юнит и первый сезон вместе с ним',
  'A trailer is a trailer. Anyone with a welder and a chassis can build one, and the ones that fail do not fail because the steel was wrong. They fail on the year that follows: the licence that took four months, the event whose calendar had closed in January, the supplier found in week nine. So the unit is handed over with that year written down.':
    'Прицеп есть прицеп. Собрать его может любой, у кого есть сварка и шасси, и те, кто прогорает, прогорают не из-за металла. Они прогорают на следующем годе: разрешение, которое заняло четыре месяца; мероприятие, у которого календарь закрылся ещё в январе; поставщик, найденный на девятой неделе. Поэтому юнит передаётся вместе с этим годом, расписанным на бумаге.',
  'Permits, for the countries you name': 'Разрешения по странам, которые вы назовёте',
  'Which licence the unit needs where you intend to trade, who issues it, what it costs and how long it takes end to end. Written for the countries you give us rather than as a general page, because the answer in Croatia is not the answer in Austria.':
    'Какая лицензия нужна юниту там, где вы собираетесь работать, кто её выдаёт, сколько она стоит и сколько занимает от начала до конца. Пишется под те страны, которые назовёте вы, а не общей страницей: ответ по Хорватии не годится для Австрии.',
  'What an outing is worth to you': 'Сколько выезд стоит именно вам',
  'The arithmetic further down this page, redone on your rates, your wages, your fuel and your season length, so when you quote a client you are quoting your own numbers, not ours.':
    'Расчёт ниже на этой странице, пересчитанный на ваши ставки, ваши зарплаты, ваше топливо и вашу длину сезона, чтобы, называя клиенту цену, вы называли свои цифры, а не наши.',
  'Who to buy from': 'У кого покупать',
  'The suppliers behind the fit-out: kegs and cellar gas, glassware, coffee, consumables, and, which matters more, who services the machine in your region when it stops on a Saturday.':
    'Поставщики под эту начинку: кеги и газ, стекло, кофе, расходники, и, что важнее, кто обслуживает машину в вашем регионе, когда она встала в субботу.',
  'How the diary fills': 'Как заполняется календарь',
  'Where the bookings actually come from: which organisers to approach, when their calendars close, what a deposit and a weather clause should look like, and what to charge for the outing that runs long.':
    'Откуда на самом деле берутся брони: к каким организаторам идти, когда у них закрывается календарь, как выглядят предоплата и оговорка о погоде и сколько брать за выезд, который затянулся.',
  'It comes with the unit at no separate charge, and it is a document rather than a service: we are not running your diary, taking a share or standing between you and your customer. It is not legal advice either: your own lawyer signs the licence off. It is the list of things you would otherwise spend a first season finding out one at a time.':
    'Идёт вместе с юнитом без отдельной платы, и это документ, а не услуга: мы не ведём ваш календарь, не берём долю и не встаём между вами и вашим клиентом. Это и не юридическая консультация: лицензию подписывает ваш юрист. Это перечень того, что иначе вы будете выяснять по одному пункту весь первый сезон.',

  /* ── Платформа, спецификация и разрешения ── */
  'The platform': 'Платформа',
  'One platform: 18 ft': 'Одна платформа: 18 футов',
  'Bars and coffee units are built on an 18 ft twin-axle chassis. It is the size where a full working unit stops being a compromise, and it stays an ordinary road trailer rather than a heavy-transport job.':
    'Бары и кофейни строятся на двухосном шасси 18 футов. Это размер, на котором полноценный рабочий юнит перестаёт быть компромиссом и при этом остаётся обычным дорожным прицепом, а не негабаритом.',
  'Body length': 'Длина корпуса',
  'Body width': 'Ширина корпуса',
  'Total height': 'Габаритная высота',
  'Internal floor': 'Внутренний пол',
  'Internal area': 'Внутренняя площадь',
  'Internal ceiling': 'Высота внутри',
  '5.5 m': '5,5 м',
  '2.55 m': '2,55 м',
  'about 3.4 m': 'около 3,4 м',
  'about 5.10 × 2.20 m': 'около 5,10 × 2,20 м',
  'about 11 m²': 'около 11 м²',
  '2.10 m at the walls, 2.35 m at the ridge': '2,10 м у стен, 2,35 м в коньке',
  'Why not shorter': 'Почему не короче',
  'Why not longer': 'Почему не длиннее',
  'A two-group machine, two grinders, a sink, under-counter refrigeration, water tanks and the battery bank all have to live in the same box. At 16 ft they compete for the same space and a second barista has nowhere to stand. The extra half metre gives the tanks and batteries their own compartment and keeps the working line clear.':
    'Двухгруппная машина, две кофемолки, мойка, подстоечный холод, баки для воды и батарейный блок должны поместиться в одну коробку. На 16 футах они дерутся за одно и то же место, а второму бариста негде встать. Лишние полметра дают бакам и батареям свой отсек и оставляют рабочую линию свободной.',
  '21 ft is our house platform, sized for living space. For a serving unit the extra length adds weight and cost without adding anything you serve from.':
    '21 фут это длина нашей домовой платформы, рассчитанной под жильё. Юниту выдачи лишняя длина добавляет вес и стоимость, но не добавляет ничего, с чего подают.',
  'Width and height are within road-legal limits, so the unit moves on public roads without an escort or a special movement permit. Layouts, both service-only and service with guest seating, are drawn to this footprint and adapted to your equipment.':
    'Ширина и высота в пределах дорожных норм, поэтому юнит едет по дорогам общего пользования без сопровождения и без спецразрешения на перевозку. Планировки, и только выдача, и выдача с посадкой гостей, рисуются под этот габарит и подгоняются под ваше оборудование.',
  'It brings its own water. It expects power.':
    'Воду везёт с собой. Электричество ждёт на месте.',
  'A pitch needs to be level ground with a socket or a generator on it, and nothing else. Water and waste travel with the unit, which is what makes a field, a courtyard or a car park bookable at the same rate as a venue with services already in it.':
    'Площадкой мы называем ровную землю, на которой есть розетка или генератор, и больше ничего. Вода и стоки едут вместе с юнитом, и именно поэтому поле, двор или парковка бронируются по той же ставке, что и площадка с уже подведёнными сетями.',
  'A 150 litre fresh tank, pump, filtration and softening sized for espresso equipment. It travels empty and fills on site, so no standpipe is needed at the pitch.':
    'Бак чистой воды на 150 литров, насос, фильтрация и умягчение под кофейное оборудование. Едет пустым и наполняется на месте, поэтому колонка на площадке не нужна.',
  'A 180 litre grey tank, deliberately larger than the fresh one, so it cannot overflow before the fresh runs out. Emptied at any standard point.':
    'Бак серой воды на 180 литров намеренно больше чистого, чтобы он не мог переполниться раньше, чем кончится чистая. Сливается в любой обычной точке.',
  'Shore power, 230 V 16 A single phase, with a distribution board, RCD protection and an external socket.':
    'Береговое питание 230 В 16 А, одна фаза, со щитом, УЗО и наружной розеткой.',
  'Generator input as standard, so the unit works at a festival site with no mains at all.':
    'Ввод для генератора в базе, поэтому юнит работает на фестивальной площадке, где сети нет вовсе.',
  'Everything the unit serves with travels with it; the ground supplies level and electricity, and nothing else.':
    'Всё, чем юнит подаёт, едет с ним; от земли нужны только ровность и электричество.',
  'Power is the one thing the standard unit does not carry. If you need it to work where there is neither mains nor a generator, that is the off-grid build: solar, a lithium bank and an inverter, sized to your equipment and priced separately.':
    'Электричество остаётся единственным, чего базовый юнит с собой не везёт. Если нужно работать там, где нет ни сети, ни генератора, это автономная сборка: солнце, литиевый блок и инвертор под ваше оборудование, за отдельные деньги.',
  'The specification page sets out what that costs you in weight.':
    'На странице спецификации написано, чего это стоит по весу.',
  'A field in the snow with no standpipe, no drain and no building on it, with a generator behind the camera or a socket on the fence. That is the pitch the specification above is written for, and it is why a unit like this can be booked where a catering tent cannot. The images on these pages are renders: the outside is drawn to a customer\'s brief, the chassis and the equipment behind it are the specification.':
    'Поле в снегу, где нет ни колонки, ни слива, ни строения, зато генератор за кадром или розетка на заборе. Именно под такую площадку написана спецификация выше, и именно поэтому такой юнит можно поставить там, где кейтеринговый шатёр не поставить. Изображения на этих страницах рендерные: внешний вид рисуется под бриф заказчика, шасси и оборудование за ним идут по спецификации.',
  'The unit is sold outright to your company. No leasing, no revenue share, no franchise. You decide what it serves, where it goes, what it charges and who works in it, because it is yours.':
    'Юнит продаётся вашей компании в собственность. Ни лизинга, ни доли в выручке, ни франшизы. Что подавать, куда ехать, сколько брать и кто там работает, решаете вы, потому что он ваш.',
  'Every unit is built to order. The prices on these pages are for the configurations we have specified; yours is designed around what it actually has to do, so the final figure moves with it in both directions. A shell finished to look right and pour at an event costs considerably less than a fully equipped coffee bar. A custom exterior, a particular machine, an interior matched to a venue you already run: all of it changes the number. Tell us what the unit has to do and we price that, not a catalogue item.':
    'Каждый юнит строится под заказ. Цены на этих страницах стоят за те конфигурации, которые мы описали; ваш проектируется под то, что он должен делать, и итоговая цифра идёт за этим в обе стороны. Корпус, отделанный так, чтобы хорошо выглядеть и наливать на мероприятии, стоит заметно меньше полностью укомплектованной кофейни. Свой экстерьер, конкретная машина, интерьер под заведение, которое у вас уже есть: всё это меняет число. Скажите, что юнит должен делать, и мы посчитаем это, а не позицию из каталога.',
  'We are not a reseller. We specify the unit, control the build at every stage and hand it over ourselves, so the warranty is ours and you deal with us for the life of it.':
    'Мы не перепродавцы. Мы задаём спецификацию, ведём сборку на каждом этапе и передаём юнит сами, поэтому гарантия наша, и всё это время вы имеете дело с нами.',
  'What is covered, and for how long.': 'Что покрыто и на сколько.',
  'The full specification': 'Полная спецификация',
  'Permits, country by country': 'Разрешения по странам',
  'Permits': 'Разрешения',
  'The build': 'Сборка',
  'The unit, specified': 'Юнит в спецификации',
  'The unit, specified · Tiny Mansion': 'Юнит в спецификации · Tiny Mansion',
  'Chassis, weight, power, water, insulation and climate for the 18 ft unit, the off-grid option, lead time, the documents it is handed over with and what the warranty covers.':
    'Шасси, вес, электрика, вода, утепление и климат для юнита 18 футов, автономная опция, срок изготовления, документы при передаче и что покрывает гарантия.',
  'One platform, 18 ft, twin-axle. Everything below is the standard build; the fit-out on top of it is drawn to your brief and priced with it.':
    'Одна платформа, 18 футов, две оси. Всё ниже это базовая сборка; начинка поверх неё рисуется под ваш бриф и считается вместе с ним.',
  'Technical': 'Техника',
  'What it is made of': 'Из чего он сделан',
  'Weight': 'Вес',
  'Power, standard': 'Электропитание, база',
  'Waste': 'Стоки',
  'Insulation': 'Утепление',
  'Capacity': 'Вместимость',
  'Crew': 'Персонал',
  'Set-up on site': 'Установка на месте',
  'Twin-axle, braked, EU type approval, registration plates and papers included':
    'Двухосное, с тормозами, европейский допуск, номера и документы включены',
  'Built to stay under 3,500 kg gross. The final figure depends on the configuration you order':
    'Собирается так, чтобы уложиться в 3 500 кг полной массы. Итоговая цифра зависит от заказанной конфигурации',
  'Shore connection, 230 V 16 A single phase, full distribution board, RCD protection, external socket. Generator input as standard':
    'Береговое подключение 230 В 16 А, одна фаза, полный щит, УЗО, наружная розетка. Ввод для генератора в базе',
  '150 litre fresh tank, pump, filtration and softening sized for espresso equipment. Tanks travel empty and fill on site':
    'Бак чистой воды 150 л, насос, фильтрация и умягчение под кофейное оборудование. Баки едут пустыми и наполняются на месте',
  '180 litre grey tank, larger than the fresh one so it cannot overflow first. Emptied at any standard point':
    'Бак серой воды 180 л, больше чистого, чтобы не переполнился первым. Сливается в любой обычной точке',
  '60 mm PIR in the walls, 80 mm in the roof, 50 mm in the floor, a thermal break at the frame, double glazing':
    '60 мм PIR в стенах, 80 мм в крыше, 50 мм в полу, терморазрыв по каркасу, двойное остекление',
  'Inverter split heat pump, heating and cooling from one unit, sized to the interior':
    'Инверторная сплит-система, тепло и холод от одного блока, подобрана под объём',
  'Up to 8 guests inside. Served through the hatch there is no limit beyond how fast the equipment pours':
    'До 8 гостей внутри. При подаче через окно предел только один: как быстро наливает оборудование',
  'Comfortable for one, workable for two at peak':
    'Удобно одному, рабочее место для двоих на пике',
  'Four drop-leg stabilisers, level ground, no foundation, no groundworks':
    'Четыре опоры, ровная земля, без фундамента и земляных работ',
  'The weight line is the one that decides how you live with the unit. Under 3,500 kg gross it is an ordinary braked trailer, towed by a suitable pickup or van on a BE or B96 licence and moved by you or by any local haulier. Above it, every single move needs a specialised heavy carrier. That is why the figure is a budget we manage rather than a number we quote loosely.':
    'Строка веса решает, как вы будете с этим юнитом жить. До 3 500 кг полной массы это обычный прицеп с тормозами: тянется подходящим пикапом или фургоном по категории BE или B96, и перевозите его вы сами или любой местный перевозчик. Выше этой массы каждый переезд требует специализированного тяжеловоза. Поэтому вес у нас бюджет, которым управляют, а не число, которое называют на глаз.',
  'Optional': 'Опция',
  'Off-grid, if you need it': 'Автономность, если она нужна',
  'The standard unit expects a power connection or a generator. If you want it to work where there is neither, we build it off-grid: solar array, LiFePO4 battery bank, inverter and charge controller, sized to the equipment you have chosen.':
    'Базовый юнит рассчитан на подключение или генератор. Если нужно, чтобы он работал там, где нет ни того, ни другого, делаем автономную сборку: солнечные панели, литиевый блок LiFePO4, инвертор и контроллер заряда под то оборудование, которое вы выбрали.',
  'This is priced separately and it is not a small line. Espresso machines and refrigeration are heavy consumers, so the pack has to be built around your actual equipment list rather than a standard figure. Tell us the machine and the hours you want to run, and we size it and quote it, including how long the unit works on a full charge and how fast it recovers.':
    'Это считается отдельно, и строка немаленькая. Кофемашины и холод относятся к тяжёлым потребителям, поэтому блок собирается под ваш реальный список оборудования, а не под усреднённую цифру. Назовите машину и часы работы, и мы посчитаем и назовём цену, вместе с тем, сколько юнит проживёт на полном заряде и как быстро восстановится.',
  'Worth knowing before you ask for it: the pack adds weight, and weight on this platform is the budget above. In practice an off-grid build and a maximum-equipment build pull against each other, and we tell you where that trade sits for your case rather than discovering it at the weighbridge.':
    'Что стоит знать заранее: блок добавляет вес, а вес на этой платформе упирается в тот самый бюджет выше. На практике автономная сборка и сборка с максимумом оборудования тянут в разные стороны, и мы говорим, где проходит размен в вашем случае, а не выясняем это на весах.',
  'Lead time': 'Срок',
  'Two to three months, plus about a week to deliver':
    'Два-три месяца плюс около недели на доставку',
  'The build slot is confirmed when the order is placed. Delivery takes roughly a week to the countries we currently serve.':
    'Слот в производстве подтверждается при размещении заказа. Доставка в страны, куда мы возим сейчас, занимает примерно неделю.',
  'Handover': 'Передача',
  'The documents it comes with': 'С какими документами он приезжает',
  'We are not a reseller. We specify the unit, we control the build at every stage, and we hand it over ourselves.':
    'Мы не перепродавцы. Мы задаём спецификацию, ведём сборку на каждом этапе и передаём юнит сами.',
  'Chassis registration documents and plates.': 'Регистрационные документы на шасси и номера.',
  'EU type approval for the chassis.': 'Европейский допуск на шасси.',
  'Declaration of conformity for the body.': 'Декларация соответствия на корпус.',
  'CE documentation and manuals for every installed item: machine, grinders, refrigeration, water system, electrical.':
    'Документы CE и инструкции на каждую установленную позицию: машина, кофемолки, холод, водяная система, электрика.',
  'Electrical certificate for the on-board installation.':
    'Электротехнический протокол на бортовую установку.',
  'Full technical file: drawings, weights, tank capacities, wiring and plumbing diagrams.':
    'Полное техническое досье: чертежи, веса, объёмы баков, схемы электрики и водоснабжения.',
  'A written permit guide for the country where the unit will operate.':
    'Письменный разбор разрешений по той стране, где юнит будет работать.',
  'Warranty': 'Гарантия',
  'Given by us, not passed along': 'Даём мы, а не переадресуем',
  'Body, structure and joinery': 'Корпус, конструкция и столярка',
  'Chassis, axles and brakes': 'Шасси, оси и тормоза',
  'Water, electrical and, where fitted, solar':
    'Вода, электрика и, если ставилась, солнечная система',
  'Installed equipment': 'Установленное оборудование',
  '3 years': '3 года',
  '2 years': '2 года',
  'The manufacturer\'s own warranty, registered in your name and handled by us if anything goes wrong':
    'Заводская гарантия производителя, оформленная на вас, а разбираемся с ней мы',
  'Wear items, damage from misuse, and equipment serviced by third parties are excluded, as with any equipment warranty.':
    'Расходники, повреждения от неправильной эксплуатации и оборудование, которое обслуживали посторонние, не покрываются, как и в любой гарантии на оборудование.',
  'Where it may stand, and on what paperwork': 'Где он может стоять и по каким бумагам',
  'Legal status': 'Правовой статус',
  'A unit is not a building': 'Юнит не является строением',
  'Permits for a mobile unit · Tiny Mansion': 'Разрешения для мобильного юнита · Tiny Mansion',
  'A unit on wheels is movable property, not a building. What that changes, what you need instead, and how it works in Montenegro, Croatia and Georgia.':
    'Юнит на колёсах остаётся движимым имуществом, а не строением. Что это меняет, что нужно вместо этого и как это устроено в Черногории, Хорватии и Грузии.',
  'It is a registered trailer on a twin-axle chassis with plates and papers, and for as long as it stands on its wheels it remains movable property.':
    'Это зарегистрированный прицеп на двухосном шасси с номерами и документами, и пока он стоит на своих колёсах, он остаётся движимым имуществом.',
  'The principle': 'Принцип',
  'What that one fact changes': 'Что меняет один этот факт',
  'You are not applying for a building permit, you are not going through a design and construction approval, and the unit does not become part of the land it stands on. You keep the right to move it, sell it or take it with you.':
    'Вы не подаёте на разрешение на строительство, не проходите проектно-строительное согласование, и юнит не становится частью земли, на которой стоит. За вами остаётся право его перевезти, продать или забрать с собой.',
  'The line to respect is the same everywhere: a unit on wheels, without foundations and without hard connections to mains services, is a vehicle. A unit set on blocks, with the wheels removed and pipes buried into the ground, starts to look like a building to an inspector, whatever the paperwork says.':
    'Граница везде одна и та же: юнит на колёсах, без фундамента и без жёстких подключений к сетям считается транспортным средством. Юнит, поставленный на блоки, со снятыми колёсами и трубами, закопанными в землю, начинает выглядеть для инспектора строением, что бы ни было написано в бумагах.',
  'Instead': 'Вместо этого',
  'What you do need': 'Что нужно на самом деле',
  'The right to be on the land: your own property, or a written agreement with the owner. On public ground, a lease or a placement approval from the municipality.':
    'Право находиться на земле: своя собственность или письменное соглашение с владельцем. На публичной земле нужна аренда или разрешение муниципалитета на размещение.',
  'A registered business and a hospitality or trade licence, with the food-safety requirements that apply to any mobile serving point.':
    'Зарегистрированный бизнес и лицензия на общепит или торговлю, с требованиями пищевой безопасности, которые распространяются на любую мобильную точку выдачи.',
  'A local placement approval, where the municipality requires one for a unit standing on the same spot through a season.':
    'Местное разрешение на размещение нужно там, где муниципалитет его требует для юнита, стоящего на одном месте весь сезон.',
  'Registered chassis and insurance for towing on public roads.':
    'Зарегистрированное шасси и страховка для буксировки по дорогам общего пользования.',
  'Temporary objects, decided by the municipality': 'Временные объекты, решает муниципалитет',
  'Montenegrin municipalities regulate this through their own decisions on temporary objects, adopted under the national planning and construction law. Each municipality has a Programme of Temporary Objects setting out where they may stand and under what urban conditions, and it covers private land as well as municipal land.':
    'Черногорские муниципалитеты регулируют это своими решениями о временных объектах, принятыми на основании национального закона о планировании и строительстве. У каждого муниципалитета есть Программа временных объектов: где они могут стоять и на каких градостроительных условиях, и она распространяется как на муниципальную землю, так и на частную.',
  'Placement is approved by the municipality, not through a construction procedure.':
    'Размещение согласует муниципалитет, а не строительная процедура.',
  'On private land the approval typically runs up to one year and not less than two months, renewable, and is tied to the land keeping its current planned use.':
    'На частной земле разрешение обычно даётся на срок до года и не менее двух месяцев, продлевается и привязано к тому, что назначение земли не меняется.',
  'A local communal fee is payable for placing a temporary object, on private land as well as municipal land.':
    'За размещение временного объекта платится местный коммунальный сбор, и на частной земле тоже, не только на муниципальной.',
  'An approval to carry out the activity is required alongside the placement approval.':
    'Помимо разрешения на размещение нужно разрешение на осуществление деятельности.',
  'The coastal strip is Morsko dobro and sits under a separate regime with its own authority. A unit standing on the coast is a different procedure from one standing inland.':
    'Прибрежная полоса относится к Morsko dobro, это отдельный режим со своим управлением. Юнит на побережье проходит другую процедуру, чем юнит в глубине страны.',
  'The wheels are the whole argument': 'Колёса и есть весь аргумент',
  'Croatian practice draws the distinction sharply. A mobile unit on wheels is a movable object, not permanently attached to the ground, so it does not fall under the Construction Act and no building permit is issued for it. A kiosk or a prefabricated structure built on private land does need one, which is exactly why the wheels matter.':
    'Хорватская практика проводит границу жёстко. Мобильный юнит на колёсах остаётся движимой вещью, не связанной с землёй постоянно, поэтому он не подпадает под Закон о строительстве и разрешение на строительство на него не выдаётся. А вот киоску или сборной конструкции на частной земле оно нужно, и именно поэтому колёса важны.',
  'The unit may be placed where the spatial plan for that location allows it, and the local planning department is the office to ask.':
    'Юнит можно поставить там, где это допускает пространственный план для конкретного места, и спрашивать надо местный отдел планирования.',
  'What turns a mobile unit into a building in the eyes of an inspector is permanence: foundations, buried service connections, and continuous use as fixed premises.':
    'Мобильный юнит превращается в глазах инспектора в строение из-за постоянства: фундамент, закопанные подключения и непрерывное использование как стационарного помещения.',
  'Agricultural land is the strictest category. It is intended for agricultural production and the buildings that serve it, so anything permanent there is a separate and much harder conversation. A unit on wheels avoids that conversation as long as it stays mobile.':
    'Сельхозземля относится к самой строгой категории. Она предназначена для сельхозпроизводства и обслуживающих его построек, поэтому что-либо постоянное там требует отдельного и куда более тяжёлого разговора. Юнит на колёсах этого разговора избегает, пока остаётся мобильным.',
  'Serving guests requires the hospitality activity to be registered, with the food-safety requirements that go with it.':
    'Для обслуживания гостей нужно зарегистрировать деятельность в сфере общепита со всеми сопутствующими требованиями пищевой безопасности.',
  'Georgia': 'Грузия',
  'A category built for exactly this': 'Категория, придуманная ровно под это',
  'Georgian law has a non-stationary trading place: a temporary structure made of assembled elements or a mobile system, as opposed to a permanent building. Building permits in Georgia are tied to building classes, and a mobile serving unit is not treated as a construction project in the way a permanent café building is.':
    'В грузинском праве есть нестационарное торговое место: временная конструкция из сборных элементов или мобильная система, в противоположность постоянному строению. Разрешения на строительство в Грузии привязаны к классам зданий, и мобильный юнит выдачи не считается строительным проектом так, как считается постоянное здание кафе.',
  'The unit is registered and operated as a vehicle plus a registered business, not as construction.':
    'Юнит регистрируется и эксплуатируется как транспортное средство плюс зарегистрированный бизнес, а не как стройка.',
  'Placement is agreed with the landowner on private land and with the municipality on public land.':
    'Размещение согласуется с владельцем земли на частной территории и с муниципалитетом на публичной.',
  'Local rules on trading objects and their placement are set at municipal level, so Tbilisi and Batumi are asked separately.':
    'Местные правила по торговым объектам и их размещению задаются на уровне муниципалитета, поэтому Тбилиси и Батуми спрашивают отдельно.',
  'Food-safety registration with the National Food Agency applies to serving, as it does to any mobile point.':
    'Регистрация по пищевой безопасности в Национальном агентстве продовольствия нужна для выдачи, как и для любой мобильной точки.',
  'This page describes the framework we build to and the questions we help you answer. It is not legal advice. The requirements on your specific plot are confirmed by your own lawyer or your municipality before the unit is placed, and we give you the written guide to take to them.':
    'Эта страница описывает рамку, в которой мы строим, и вопросы, ответить на которые мы помогаем. Это не юридическая консультация. Требования по вашему конкретному участку подтверждает ваш юрист или ваш муниципалитет до того, как юнит поставлен; письменный разбор, с которым к ним идти, даём вам мы.',
  'Six as standard, four to twelve possible': 'Шесть в базе, возможно от четырёх до двенадцати',
  '230 V 16 A single phase, generator input': '230 В 16 А одна фаза, ввод для генератора',
  '5.10 × 2.20 m': '5,10 × 2,20 м',
  'up to 5.00 m long, 0.45 m high': 'длина до 5,00 м, высота 0,45 м',

  /* ── Мобильные салоны ── */
  'Mobile salons': 'Мобильные салоны',
  'Mobile salons · Tiny Mansion': 'Мобильные салоны · Tiny Mansion',
  'A nail studio of four stations and a three-chair barbershop on the same 18 ft platform. Off-grid as standard, sold outright, built to your specification.':
    'Ногтевая студия на четыре места и барбершоп на три кресла на той же платформе 18 футов. Автономность в базе, продажа в собственность, сборка под вашу спецификацию.',
  'A nail studio of four stations and a three-chair barbershop, on the same 18 ft platform as the bars. Both run off the grid as standard, which the bars do not, because a salon\'s load is light enough to carry.':
    'Ногтевая студия на четыре места и барбершоп на три кресла, на той же платформе 18 футов, что и бары. Обе конфигурации в базе автономны, чего у баров нет: нагрузка салона достаточно лёгкая, чтобы возить её с собой.',
  'The deal': 'Условия',
  'We build it and sell it': 'Мы его строим и продаём',
  'We do not rent it, we do not take a share of what you earn, and we do not operate it for you.':
    'Мы не сдаём его в аренду, не берём долю с вашей выручки и не управляем им за вас.',
  'Each unit is built to your specification: your layout within the platform, your finishes, your equipment. Prices move with the build, so the figures here are ranges rather than a fixed list.':
    'Каждый юнит собирается под вашу спецификацию: ваша планировка в пределах платформы, ваша отделка, ваше оборудование. Цена идёт за сборкой, поэтому здесь диапазоны, а не прайс.',
  'The same 18 ft chassis': 'То же шасси 18 футов',
  'One platform for both configurations, and the same one the bars are built on.':
    'Одна платформа для обеих конфигураций, и та же, на которой строятся бары.',
  'Gross weight': 'Полная масса',
  'under 3,500 kg': 'до 3 500 кг',
  'Under 3,500 kg the unit is an ordinary braked trailer: towed by a pickup or van on a BE or B96 licence, moved by you or by any local haulier, with no heavy-transport carrier and no special movement permit. Width and height are within road-legal limits.':
    'До 3 500 кг это обычный прицеп с тормозами: тянется пикапом или фургоном по категории BE или B96, перевозите его вы сами или любой местный перевозчик, без тяжеловоза и без спецразрешения на перевозку. Ширина и высота остаются в пределах дорожных норм.',
  'Entry is on the short end wall. That is not a styling choice: a side door costs a metre of usable length and breaks the line of workstations, and without it the fourth station does not fit.':
    'Вход сделан в торцевой стене. Это не про стиль: боковая дверь съедает метр полезной длины и разрывает линию рабочих мест, а без неё четвёртое место не помещается.',
  'Nail studio': 'Ногтевая студия',
  'Four working stations in 11 m²': 'Четыре рабочих места на 11 м²',
  'Along the length of the unit': 'По длине юнита',
  'Zone': 'Зона',
  'Entry': 'Вход',
  'Manicure': 'Маникюр',
  'Pedicure': 'Педикюр',
  'Service': 'Служебная зона',
  'Chairs': 'Кресла',
  'Backwash': 'Мойка',
  'Storage': 'Хранение',
  '0.6 m': '0,6 м',
  '1.9 m': '1,9 м',
  '1.8 m': '1,8 м',
  '0.8 m': '0,8 м',
  '3.3 m': '3,3 м',
  '1.0 m': '1,0 м',
  '0.2 m': '0,2 м',
  'Door in the end wall, coat hooks, no vestibule':
    'Дверь в торце, крючки для одежды, без тамбура',
  'Two stations across the width: table, client chair, technician stool, task lamp, extraction at the table edge. Walkway 0.85 m':
    'Два места поперёк ширины: стол, кресло клиента, стул мастера, лампа, вытяжка по краю стола. Проход 0,85 м',
  'Two stations, chairs offset by 0.5 m so technicians are not back to back. Walkway 0.6 m':
    'Два места, кресла со сдвигом 0,5 м, чтобы мастера не сидели спина к спине. Проход 0,6 м',
  'Sterilisation cabinet, sink, closed storage, payment counter':
    'Сухожар, мойка, закрытое хранение, касса',
  'Eight people are in this room at full occupancy: four technicians and four clients. Climate control and extraction are not options here: they are what makes that possible.':
    'При полной загрузке в помещении восемь человек: четыре мастера и четыре клиента. Климат и вытяжка здесь не опции: именно они это и делают возможным.',
  'Barbershop': 'Барбершоп',
  'Three chairs and a backwash': 'Три кресла и мойка',
  'Four chairs do not fit on this platform. A barber needs clear floor around the chair, and a backwash unit is not optional.':
    'Четыре кресла на эту платформу не встают. Барберу нужен свободный пол вокруг кресла, а мойка не опция.',
  'Door in the end wall, coat rail': 'Дверь в торце, вешалка',
  'Three chairs along one wall, mirror and console at each, 1.1 m per chair':
    'Три кресла вдоль одной стены, у каждого зеркало и консоль, 1,1 м на кресло',
  'Reclining chair, basin, water heater in a closed cabinet behind':
    'Откидное кресло, раковина, водонагреватель в закрытом шкафу за ней',
  'Closed storage at the end wall': 'Закрытое хранение у торцевой стены',
  'Off the grid as standard, and no generator': 'Автономно в базе и без генератора',
  'Both configurations run off-grid as standard and both accept shore power where it exists. This is where a salon differs from a bar: an espresso machine and a keg fridge draw continuously, so those units expect a socket. A salon\'s load is light and comes in pulses, so it can carry its own.':
    'Обе конфигурации в базе работают автономно и обе принимают береговое питание там, где оно есть. Здесь салон и отличается от бара: эспрессо-машина и кегератор потребляют непрерывно, поэтому те юниты ждут розетку. Нагрузка салона лёгкая и импульсная, её можно возить с собой.',
  'LiFePO4 battery, 15 kWh. Inverter 3 kW. Solar 1.5 to 2 kW on the roof. Typical draw 0.6 to 0.9 kW; a shift takes 6 to 9 kWh, or 10 to 15 with air conditioning in summer.':
    'Батарея LiFePO4 на 15 кВт·ч. Инвертор 3 кВт. Солнце 1,5–2 кВт на крыше. Обычное потребление 0,6–0,9 кВт; смена берёт 6–9 кВт·ч, летом с кондиционером 10–15.',
  'Curing lamps run in pulses and a dust extractor draws 60 to 100 W. The unit charges overnight at base and works the day on the battery, with solar covering most of the cooling in summer.':
    'Лампы полимеризации работают импульсами, пылесос берёт 60–100 Вт. Юнит заряжается ночью на базе и весь день работает от батареи, а летом солнце закрывает бо́льшую часть охлаждения.',
  'The same 15 kWh battery and 1.5 to 2 kW of solar, but a 5 kW inverter with 10 kW of peak. Dryers are brushless, 1.0 to 1.2 kW each. Water and cabin heat come from a diesel heater rather than an element.':
    'Та же батарея 15 кВт·ч и те же 1,5–2 кВт солнца, но инвертор 5 кВт с пиком 10 кВт. Фены бесщёточные, по 1,0–1,2 кВт. Воду и салон греет дизельный отопитель, а не ТЭН.',
  'Hair dryers are the hard part, and they are solved in layers rather than with a generator.':
    'Фены остаются самым трудным местом, и решается оно слоями, а не генератором.',
  'Brushless dryers do the same work at half the draw, because the air speed does the drying rather than the heat: three of them peak at 3.0 to 3.6 kW instead of 6 to 7.':
    'Бесщёточные фены делают ту же работу вдвое меньшим потреблением, потому что сушит скорость воздуха, а не нагрев: три штуки дают пик 3,0–3,6 кВт вместо 6–7.',
  'A load manager stops all three running at full power at once, which brings the peak down again.':
    'Менеджер нагрузки не даёт всем трём выйти на полную мощность одновременно, и пик падает ещё раз.',
  'Dryers run for minutes, not hours. Over a full shift, drying accounts for 2 to 3 kWh. What matters is the peak, and that is what the 10 kW of inverter headroom is for.':
    'Фены работают минутами, а не часами. За полную смену сушка съедает 2–3 кВт·ч. Важен пик, и ради него оставлен запас инвертора в 10 кВт.',
  'The larger consumer is not the dryers but hot water. An electric instant heater would draw 5 to 7 kW for as long as the basin runs, so the water is heated with diesel instead: the same fuel as the tow vehicle, almost no electricity, and cabin heat in winter as well.':
    'Больше фенов потребляет горячая вода. Электрический проточник тянул бы 5–7 кВт всё время, пока работает мойка, поэтому воду греет дизель: то же топливо, что у тягача, электричества почти ноль, а зимой ещё и тепло в салоне.',
  'Small tanks, because the water goes round': 'Баки маленькие, потому что вода ходит по кругу',
  'A closed-loop recirculation system filters and returns the water, so the tanks are there for make-up and the first fill rather than for a full day\'s supply.':
    'Замкнутая система рециркуляции фильтрует и возвращает воду, поэтому баки нужны на подпитку и первый залив, а не на запас на весь день.',
  'Tank': 'Бак',
  'Fresh': 'Чистая',
  'Grey': 'Серая',
  '60 l': '60 л',
  '80 l': '80 л',
  '100 l': '100 л',
  '120 l': '120 л',
  'Grey capacity is always larger than fresh, so the waste tank cannot overflow before the fresh water runs out. Tanks travel empty and fill on site.':
    'Серый бак всегда больше чистого, поэтому он не переполнится раньше, чем кончится чистая вода. Баки едут пустыми и наполняются на месте.',
  'Against the conventional 400 and 500 litre arrangement this saves roughly 700 kg, and that saving is precisely what makes the off-grid pack fit under 3,500 kg.':
    'Против привычной схемы на 400 и 500 литров это экономит около 700 кг, и ровно эта экономия позволяет автономному блоку уложиться в 3 500 кг.',
  'Climate and air': 'Климат и воздух',
  'More air handling than a coffee unit, not less':
    'Воздуха здесь больше, чем в кофейне, а не меньше',
  'Inverter split heat pump, heating and cooling from one unit.':
    'Инверторная сплит-система: тепло и холод от одного блока.',
  'Insulation: 60 mm PIR in the walls, 80 mm in the roof, 50 mm in the floor, a thermal break at the frame, double glazing.':
    'Утепление: 60 мм PIR в стенах, 80 мм в крыше, 50 мм в полу, терморазрыв по каркасу, двойное остекление.',
  'Nail studio: source extraction at every station plus ridge ducting. Acetone vapour and filing dust are the reason this configuration carries more air handling than a unit that serves coffee.':
    'Ногтевая студия: местная вытяжка на каждом месте плюс воздуховод по коньку. Пары ацетона и пыль от опила и есть причина, по которой здесь воздуха больше, чем в юните, который наливает кофе.',
  'Barbershop: ridge extraction, with the diesel heater providing cabin heat.':
    'Барбершоп: вытяжка по коньку, тепло в салоне даёт дизельный отопитель.',
  'A budget, and every option spends from it': 'Это бюджет, и каждая опция его тратит',
  'Approximately': 'Примерно',
  'Recirculation instead of large tanks': 'Рециркуляция вместо больших баков',
  'Off-grid pack: battery, inverter, solar': 'Автономный блок: батарея, инвертор, солнце',
  'Lifting side panel and tent, if specified': 'Подъёмный борт с тентом, если заказан',
  'saves 700 kg': 'экономит 700 кг',
  '200 to 250 kg': '200–250 кг',
  '150 to 200 kg': '150–200 кг',
  'The consequence is worth stating plainly: a maximum-equipment build and a maximum-autonomy build pull against each other. We tell you where the trade sits for your configuration rather than discovering it at handover.':
    'Следствие стоит назвать прямо: сборка с максимумом оборудования и сборка с максимумом автономности тянут в разные стороны. Мы говорим, где проходит размен в вашей конфигурации, а не выясняем это при передаче.',
  'Options': 'Опции',
  'Three things worth deciding early': 'Три вещи, которые лучше решить заранее',
  'Lifting side panel': 'Подъёмный борт',
  'The long side is hinged at the roof line and lifts on gas struts to form a canopy, with a tent enclosing three sides and a deck at floor level. In summer it adds two working stations outdoors; in winter it stays shut and the unit works on its internal stations alone. Available on all configurations.':
    'Длинная сторона на петлях по линии крыши поднимается на газовых упорах и образует навес, тент закрывает три стороны, снизу настил на уровне пола. Летом это два дополнительных рабочих места на улице; зимой борт закрыт, и юнит работает только на внутренних местах. Доступно во всех конфигурациях.',
  'Mirrored glazing': 'Зеркальное остекление',
  'One-way mirror film on the side windows, and worth knowing how it behaves: the effect depends on the light being brighter outside than in, so it reverses after dark when the interior is lit. If evening privacy matters, specify switchable glass or blinds alongside it. It also cuts solar gain noticeably, which is a real saving on cooling in an Adriatic summer.':
    'Зеркальная плёнка на боковых окнах, и стоит знать, как она себя ведёт: эффект держится, пока снаружи светлее, чем внутри, поэтому после темноты при включённом свете он разворачивается. Если приватность нужна вечером, заказывайте вместе с ней переключаемое стекло или шторы. Она же заметно срезает солнечный нагрев, а это реальная экономия на охлаждении адриатическим летом.',
  'Shore power package': 'Пакет берегового питания',
  '230 V 16 A inlet, distribution board and external socket, for sites where mains is available.':
    'Ввод 230 В 16 А, щит и наружная розетка для площадок, где сеть есть.',
  'Lead time, documents, warranty': 'Срок, документы, гарантия',
  'Two to three months from deposit to a finished unit, plus about a week for delivery. The build slot is confirmed when the order is placed.':
    'Два-три месяца от предоплаты до готового юнита плюс около недели на доставку. Слот в производстве подтверждается при размещении заказа.',
  'We are not a reseller. We specify the unit, control the build at every stage, and hand it over ourselves. The warranty is ours.':
    'Мы не перепродавцы. Мы задаём спецификацию, ведём сборку на каждом этапе и передаём юнит сами. Гарантия наша.',
  'Chassis registration documents and plates, and EU type approval.':
    'Регистрационные документы на шасси и номера, европейский допуск.',
  'CE documentation and manuals for every installed item.':
    'Документы CE и инструкции на каждую установленную позицию.',
  'Technical file: drawings, weights, tank capacities, wiring and plumbing diagrams.':
    'Техническое досье: чертежи, веса, объёмы баков, схемы электрики и водоснабжения.',
  'Water, electrical and solar': 'Вода, электрика и солнечная система',
  'The manufacturer\'s own warranty, registered in your name and handled by us':
    'Заводская гарантия производителя, оформленная на вас, а разбираемся с ней мы',
  'A unit on wheels is still not a building': 'Юнит на колёсах по-прежнему не строение',
  'The principle is the same as for the bars: movable property rather than construction, so there is no building permit. What you need instead is the right to be on the land, a registered business, a local placement approval where the municipality requires one, and registered chassis and insurance.':
    'Принцип тот же, что у баров: движимое имущество, а не стройка, поэтому разрешения на строительство нет. Нужны право находиться на земле, зарегистрированный бизнес, местное разрешение на размещение там, где муниципалитет его требует, и зарегистрированное шасси со страховкой.',
  'One difference matters for a salon. A beauty or barbering service carries its own sanitary and hygiene licensing, separate from the food rules that apply to bars and coffee units, and it is usually the sterilisation and waste requirements an inspector looks at first. The unit is built to meet them: a sterilisation cabinet, a hand basin separate from the service basins, and closed waste storage. The licence itself is issued to you as the operator, and your municipality or health authority confirms what it requires.':
    'Для салона важно одно отличие. У бьюти- и барбер-услуг своё санитарно-гигиеническое лицензирование, отдельное от пищевых правил для баров и кофеен, и инспектор обычно первым делом смотрит на стерилизацию и обращение с отходами. Юнит собран под эти требования: сухожар, раковина для рук отдельно от рабочих моек, закрытое хранение отходов. Саму лицензию получаете вы как оператор, а что именно требуется, подтверждает ваш муниципалитет или орган здравоохранения.',
  'This describes the framework we build to. It is not legal advice, and the requirements on your specific plot are confirmed by your own lawyer or your municipality before the unit is placed.':
    'Это описание рамки, в которой мы строим. Это не юридическая консультация, и требования по вашему конкретному участку подтверждает ваш юрист или ваш муниципалитет до того, как юнит поставлен.',
  'The legal status in full, country by country': 'Правовой статус целиком, по странам',
  'What the unit earns': 'Что зарабатывает юнит',
  'What a mobile salon earns · Tiny Mansion': 'Что зарабатывает мобильный салон · Tiny Mansion',
  'Four stations, eighteen shifts a month, three levels of occupancy: revenue, costs, the owner\'s profit, how long the unit takes to pay for itself, and what the table leaves out.':
    'Четыре места, восемнадцать смен в месяц, три уровня загрузки: выручка, расходы, прибыль владельца, за сколько окупается юнит и что таблица не учитывает.',
  'What it earns': 'Что зарабатывает',
  'What a nail studio earns': 'Что зарабатывает ногтевая студия',
  'These are our working assumptions, not a promise. They are set out line by line so you can argue with them rather than take them on faith.':
    'Это наши рабочие допущения, а не обещание. Они расписаны по строкам, чтобы с ними можно было спорить, а не принимать на веру.',
  'The model is a nail studio: four stations, eighteen shifts a month, an average ticket in line with current Montenegrin pricing. A unit at €45,000.':
    'Модель взята как ногтевая студия: четыре места, восемнадцать смен в месяц, средний чек на уровне текущих черногорских цен. Юнит за €45 000.',
  'One month, three levels of occupancy': 'Один месяц, три уровня загрузки',
  'Occupancy': 'Загрузка',
  'Revenue': 'Выручка',
  'Costs, technicians included': 'Расходы, вместе с мастерами',
  'Owner\'s profit': 'Прибыль владельца',
  'Pays the unit back in': 'Окупает юнит за',
  '20 months': '20 месяцев',
  '14 months': '14 месяцев',
  '11 months': '11 месяцев',
  'Revenue moves in proportion to occupancy; costs do not, because about €1,600 a month of them is there whether the chairs are full or empty.':
    'Выручка идёт пропорционально загрузке, расходы нет: около €1 600 в месяц есть независимо от того, полны кресла или пусты.',
  'Where it goes': 'Куда уходит',
  'The technician is the product': 'Мастер и есть продукт',
  'At 85% occupancy the technicians take 45% of revenue, about €4,850 of €10,770. Materials are 10 to 12%, and fuel and local fees are most of the rest.':
    'При загрузке 85% мастера забирают 45% выручки, около €4 850 из €10 770. Материалы 10–12%, остальное в основном топливо и местные сборы.',
  'Technician pay is the largest line by a wide margin, and it is a share of revenue rather than of profit. That is how this trade works: the person is what the client is booking.':
    'Оплата мастеров идёт самой крупной строкой с большим отрывом, и это доля от выручки, а не от прибыли. Так устроен этот бизнес: клиент записывается к человеку.',
  'Before you use these': 'Прежде чем этим пользоваться',
  'What the table leaves out': 'Чего в таблице нет',
  'Payroll taxes are not in it. If technicians are employed, contributions sit on top; if they are registered as sole traders working for a percentage, which is the norm in this trade, the picture is different. Your accountant decides which applies to you.':
    'Зарплатных налогов в ней нет. Если мастера в штате, взносы ложатся сверху; если они оформлены как ИП и работают за процент, а в этом бизнесе так принято, картина другая. Что применимо к вам, решает ваш бухгалтер.',
  'The tow vehicle is not in the unit price, and a return should be worked out on what you actually spend rather than on the unit alone.':
    'Тягача в цене юнита нет, и доходность надо считать от того, что вы реально потратили, а не от одного юнита.',
  'The first two or three months will not reach 70%. A new format takes time to fill a diary, and six months to working occupancy is the realistic assumption.':
    'Первые два-три месяца до 70% не дотянут. Новому формату нужно время, чтобы наполнить запись, и полгода до рабочей загрузки выглядят реалистичным допущением.',
  'The case that changes it': 'Случай, который меняет расчёт',
  'If you are the technician': 'Если вы и есть мастер',
  'Most buyers of a unit like this work in it. Then the 45% is not paid out, and the arithmetic looks quite different, but exactly how different depends on how many of the four stations are worked by someone on a percentage.':
    'Большинство покупателей такого юнита сами в нём работают. Тогда эти 45% не уходят наружу, и расчёт выглядит совсем иначе, но насколько иначе, зависит от того, сколько из четырёх мест занимают люди на проценте.',
  'At 85% occupancy, monthly, to the owner': 'При загрузке 85%, в месяц, владельцу',
  'Who works the four stations': 'Кто работает на четырёх местах',
  'To you': 'Вам',
  'Four technicians, each on a share': 'Четыре мастера, каждый на проценте',
  'You at one station, three on a share': 'Вы на одном месте, трое на проценте',
  'Nobody on a share: you and people who are not paid a percentage':
    'Никто не на проценте: вы и люди, которым процент не платится',
  'The last line is the one worth reading carefully. One person cannot work four stations, so it only holds where the others are family or partners rather than technicians on 45%. It is the ceiling of this model, not its expected case.':
    'Последнюю строку стоит читать внимательно. Один человек не отработает четыре места, поэтому она верна только там, где остальные это семья или партнёры, а не мастера на 45%. Это потолок модели, а не её ожидаемый случай.',
  'Bars and coffee': 'Бары и кофе',
  'Nails and barbering': 'Ногти и барбер',
  'The same platform as a nail studio or a barbershop':
    'Та же платформа, что у ногтевой студии и барбершопа',

  /* ── Калькулятор окупаемости ── */
  'Price, €': 'Цена, €',
  'Cost, €': 'Себестоимость, €',
  'Staff for the outing, €': 'Персонал на выезд, €',
  'Fuel and towing, €': 'Топливо и перегон, €',
  'Cleaning, consumables, line service, €': 'Уборка, расходники, обслуживание линии, €',
  'What the unit costs you, €': 'Во что вам обходится юнит, €',
  'Run it on your own menu': 'Посчитать на своём меню',
  'Your own numbers': 'Ваши цифры',
  'Your menu': 'Ваше меню',
  'Your numbers': 'Ваши цифры',
  'Put your own prices in': 'Подставьте свои цены',
  'Your menu, your payback · Tiny Mansion': 'Ваше меню, ваша окупаемость · Tiny Mansion',
  'Put your own menu in, every line with your prices and your cost of goods, and see what an outing leaves and how many seasons the unit takes to pay for itself.':
    'Введите своё меню: каждую позицию, свои цены, свою себестоимость, и увидите, сколько оставляет выезд и за сколько сезонов окупается юнит.',
  'Type in below every line you would actually serve, and the same arithmetic that is published on the economics page runs on your numbers instead of ours.':
    'Введите ниже своё меню, каждую позицию, которую вы реально подаёте, и тот же расчёт, что опубликован на странице экономики, посчитается на ваших цифрах вместо наших.',
  'One difference worth naming before you start. The figures we publish are a':
    'Одно различие, которое стоит назвать сразу. Цифры, которые мы публикуем, это',
  'hire': 'аренда',
  ': an organiser books the unit for a fixed fee, and on a draft bar they often bring the stock themselves. This page is the other way of earning:':
    ': организатор бронирует юнит за фиксированную сумму, а на разливном баре нередко привозит товар сам. Эта страница про другой способ зарабатывать,',
  'the till': 'про кассу',
  ', where guests buy from you and the stock is yours. Most operators do both, and the two give different paybacks on the same unit, which is exactly why it is worth putting your own numbers in.':
    ': гости покупают у вас, и товар ваш. Большинство операторов делают и то и другое, и на одном и том же юните это даёт разную окупаемость, потому и стоит подставить свои цифры.',
  'Espresso bar': 'Эспрессо-бар',
  'What you sell': 'Что вы продаёте',
  'One outing, line by line': 'Один выезд, по строкам',
  'Price is what the guest pays. Cost is what the contents cost you: the beer, the beans, the milk, the cup. Quantity is how many of that line go out in a single outing.':
    'Цена означает то, что платит гость. Себестоимость означает то, во что содержимое обходится вам: пиво, зерно, молоко, стакан. Количество означает, сколько таких позиций уходит за один выезд.',
  'Item': 'Позиция',
  'Cost': 'Себестоимость',
  'Per outing': 'За выезд',
  'Leaves': 'Оставляет',
  'Remove': 'Удалить',
  'Remove this line': 'Удалить эту строку',
  'Add a line': 'Добавить строку',
  'Start again': 'Начать заново',
  'Kept in this browser, not sent anywhere.':
    'Хранится в этом браузере и никуда не отправляется.',
  'What the outing costs you': 'Во что вам обходится выезд',
  'The lines that do not come off the menu': 'Строки, которых нет в меню',
  'These start at the figures behind the economics page. Change any of them to your own.':
    'Здесь подставлены цифры, стоящие за страницей экономики. Любую можно заменить своей.',
  'Staff for the outing': 'Персонал на выезд',
  'Outings you can fill in a season': 'Сколько выездов вы наберёте за сезон',
  'What the unit costs you': 'Во что вам обходится юнит',
  'What it comes to': 'Что получается',
  'One outing, one season, and the payback': 'Выезд, сезон и окупаемость',
  'What the menu takes': 'Сколько берёт меню',
  'Staff, fuel, running': 'Персонал, топливо, обслуживание',
  'One outing leaves': 'Выезд оставляет',
  'A season of {n} outings': 'Сезон из {n} выездов',
  'Payback': 'Окупаемость',
  '{n} seasons': '{n} сезона',
  'Never, on these numbers': 'На этих цифрах никогда',
  'An outing costs more than it takes. Raise a price, cut a cost line, or serve more of something: the sum above shows which line is doing it.':
    'Выезд обходится дороже, чем приносит. Поднимите цену, срежьте расход или подавайте чего-то больше: расчёт выше показывает, какая строка это делает.',
  'At two and a half seasons or under, the unit is a piece of equipment rather than a bet. That is the line we hold ourselves to.':
    'Два с половиной сезона и меньше это уже оборудование, а не ставка. Эту границу мы держим для себя.',
  'Above two and a half seasons we would rather talk before you order. Either the diary needs more outings in it, or the unit needs less equipment in it. Both are things we can change.':
    'Выше двух с половиной сезонов мы предпочтём поговорить до заказа. Либо в календаре не хватает выездов, либо в юните слишком много оборудования, и то и другое поправимо.',
  'This is your arithmetic, not our promise. It assumes every outing sells the quantities you typed and nothing spoils, and it leaves out what your own business already costs you: the vehicle that tows it, insurance, your accountant, the diary you have to fill. Nothing is sent anywhere: the numbers stay in this browser.':
    'Это ваш расчёт, а не наше обещание. Он исходит из того, что каждый выезд продаёт вбитые вами количества и ничего не пропадает, и не учитывает того, во что вам уже обходится ваш бизнес: тягач, страховку, бухгалтера, календарь, который надо заполнять. Никуда ничего не уходит: цифры остаются в этом браузере.',
  'Where our own figures come from': 'Откуда наши собственные цифры',
  'Send us your numbers and we will price the unit around them':
    'Пришлите свои цифры, и мы посчитаем юнит под них',
  'Pint of lager': 'Пинта лагера',
  'Craft beer, 0.4': 'Крафт, 0,4',
  'Glass of wine': 'Бокал вина',
  'Cider': 'Сидр',
  'Soft drink': 'Безалкогольное',
  'Cappuccino': 'Капучино',
  'Espresso': 'Эспрессо',
  'Filter coffee': 'Фильтр-кофе',
  'Pastry': 'Выпечка',
  'Cold drink': 'Холодный напиток',

  'Delivery': 'Доставка',
  'To your yard, not to a port': 'На вашу площадку, а не в порт',
  'The unit is built in Istanbul and delivered to the address you give us anywhere in the EU: Germany, France, the Netherlands, Spain. Customs clearance and the import paperwork are handled as part of the delivery, and the price we quote is the price at your gate.':
    'Юнит строится в Стамбуле и доставляется по любому адресу в ЕС, который вы назовёте: Германия, Франция, Нидерланды, Испания. Таможенная очистка и импортные документы входят в доставку, а названная цена и есть цена у ваших ворот.',
  'It arrives ready to work: on its own wheels, within towing dimensions, tested and cleaned down before it leaves the yard.':
    'Приезжает готовым к работе: на своих колёсах, в габаритах для буксировки, проверенным и вымытым до выхода с площадки.',


  'Buying it': 'Как купить',
  'Leasing and fleet terms': 'Лизинг и условия для парка',
  'Leasing for an EU company': 'Лизинг для компании в ЕС',
  'A unit is movable equipment with a serial number and an invoice, which is what a leasing company writes against. We prepare the invoice and the full build specification, and work with the provider you already bank with. Tell us what else your lessor wants to see and we put it together.':
    'Юнит считается движимым оборудованием с серийным номером и счётом, а это ровно то, подо что оформляет лизинговая компания. Мы готовим счёт и полную спецификацию сборки и работаем с тем провайдером, с которым вы уже работаете: скажите, что ещё хочет видеть ваш лизингодатель, и мы это соберём.',
  'Fleets and white label': 'Парк и white label',
  'Caterers and event agencies ordering more than one unit get fleet terms and a build slot reserved across the order. Units can be delivered unbranded, or finished in your own livery from the factory rather than wrapped afterwards.':
    'Кейтеринги и ивент-агентства, заказывающие больше одного юнита, получают условия для парка и забронированные слоты производства на весь заказ. Юниты поставляются без брендинга или сразу в вашей ливрее с завода, а не оклеенными потом.',
  'Terms are agreed per order, in writing. Tell us the number of units and the country the company is registered in, and you get a quotation rather than a range.':
    'Условия согласуются под заказ и письменно. Назовите количество юнитов и страну регистрации компании, и получите расчёт, а не вилку.',

  /* Farms */
  /* Every farm's own copy. It only ever appears on that farm's own page, so
     none of it showed up in a sweep of the pages a visitor lands on first,
     which is how seven of the eight came to be sitting there in English.
     The composed lines (city + country, name + city) are keyed whole because
     that is the single text node applyLang sees. */
  'Nikšić': 'Никшич',
  'Durmitor National Park': 'Национальный парк Дурмитор',
  'Durmitor National Park, Montenegro': 'Национальный парк Дурмитор, Черногория',
  'Žabljak': 'Жабляк',
  'Žabljak, Montenegro': 'Жабляк, Черногория',
  'High-mountain katun': 'Высокогорный катун',
  'High-mountain katun, Montenegro': 'Высокогорный катун, Черногория',
  'Bijelo Polje': 'Биело-Поле',
  'Bijelo Polje, Montenegro': 'Биело-Поле, Черногория',
  'Durmitor plateau': 'Плато Дурмитор',
  'Durmitor plateau, Montenegro': 'Плато Дурмитор, Черногория',
  'Mojkovac': 'Мойковац',
  'Mojkovac, Montenegro': 'Мойковац, Черногория',
  'Dobrilovina, Tara canyon': 'Добриловина, каньон Тары',
  'Dobrilovina, Tara canyon, Montenegro': 'Добриловина, каньон Тары, Черногория',

  /* The one farm whose listing name is a description rather than a family
     name. Replace this if the household calls itself something in Russian. */
  'Charming Pony Village House': 'Деревенский дом с пони',

  /* Photograph alt text: name, then where it stands. */
  'Ethno Household Đedovina, Nikšić': 'Этно-усадьба Đedovina, Никшич',
  'Household Karadžić, Durmitor National Park': 'Усадьба Karadžić, национальный парк Дурмитор',
  'Charming Pony Village House, Žabljak': 'Деревенский дом с пони, Жабляк',
  'Etno Katun Đedov Do, High-mountain katun': 'Этно-катун Đedov Do, высокогорный катун',
  'Household Pešić, Bijelo Polje': 'Усадьба Pešić, Биело-Поле',
  'Household Pavićević, Durmitor plateau': 'Усадьба Pavićević, плато Дурмитор',
  'Household Medojević, Ravni, Mojkovac': 'Усадьба Medojević, Равни, Мойковац',
  'Eko Oaza "Tear of Europe", Dobrilovina, Tara canyon':
    'Eko Oaza «Слеза Европы», Добриловина, каньон Тары',

  'A thirteen-bed working household inside Durmitor National Park, a UNESCO World Heritage site.':
    'Действующее подворье на тринадцать спальных мест внутри национального парка Дурмитор, объекта Всемирного наследия ЮНЕСКО.',
  'Horse riding and cooking classes are already on offer. The hosts speak English and Italian.':
    'Верховая езда и кулинарные занятия уже работают. Хозяева говорят по-английски и по-итальянски.',

  'A mountain household at 1,450m on the Durmitor plateau, in the park buffer zone.':
    'Горное подворье на высоте 1450 м на плато Дурмитор, в буферной зоне парка.',
  'A working pony farm with a long history of hosting guests, run by Bogdan.':
    'Действующая пони-ферма с долгой историей приёма гостей. Хозяина зовут Богдан.',

  'An authentic katun, the centuries-old high-mountain summer pasture settlement, run today as a heritage stay.':
    'Настоящий катун, вековое высокогорное летнее пастбищное поселение, сегодня принимающее гостей с сохранённым укладом.',
  'Traditional cooking and horses on site, in a place that has been used the same way for generations.':
    'Традиционная кухня и лошади на месте, там, где поколениями всё устроено одинаково.',

  'A working-farm gastronomy destination on the national Gastro Route, with a fifty-person dining hall.':
    'Гастрономическая точка на действующей ферме, включённая в национальный гастромаршрут, с залом на пятьдесят человек.',
  'Homemade brandy production and a monthly calendar of farm activities. A large family operation, English spoken.':
    'Собственное производство ракии и ежемесячный календарь занятий на ферме. Большое семейное хозяйство, говорят по-английски.',

  'A working organic farm at 1,450m inside Durmitor National Park.':
    'Действующая органическая ферма на высоте 1450 м внутри национального парка Дурмитор.',
  'Multi-certified: Gastro Route, organic, specialized and protected zone. Russian and English spoken.':
    'Несколько сертификатов: гастромаршрут, органика, специализированное хозяйство и охраняемая зона. Говорят по-русски и по-английски.',

  'A working organic farm in Bojna Njiva with commercial chokeberry juice production.':
    'Действующая органическая ферма в Бойна-Ниве с промышленным производством сока из аронии.',
  'Seven kilometres from Biogradska Gora National Park and its UNESCO beech forests. Good for families.':
    'В семи километрах от национального парка Биоградска Гора с буковыми лесами под охраной ЮНЕСКО. Хорошо с детьми.',

  'On the Tara, the deepest canyon in Europe, in the Durmitor buffer zone.':
    'На Таре, самом глубоком каньоне Европы, в буферной зоне Дурмитора.',
  'Already running off-grid and to sustainability standards close to our own specification.':
    'Уже работает автономно и по экологическим стандартам, близким к нашей спецификации.',
  'The network': 'Сеть',
  'Working households and highland pastures that host our residences. Each one was already there, doing its own work.':
    'Действующие подворья и горные пастбища, которые принимают наши резиденции. Каждое было здесь и раньше и делало свою работу.',
  'A corner of the yard, and nothing built for us': 'Угол двора, и ничего, построенного под нас',
  'A residence standing at the edge of a working farmyard: stone house, timber barn, tractor, vegetable beds and grazing goats':
    'Резиденция на краю действующего фермерского двора: каменный дом, деревянный амбар, трактор, грядки и пасущиеся козы',
  'Ethno Household Đedovina': 'Этно-усадьба Đedovina',
  'Household Karadžić': 'Усадьба Karadžić',
  'Etno Katun Đedov Do': 'Этно-катун Đedov Do',
  'Household Pešić': 'Усадьба Pešić',
  'Household Pavićević': 'Усадьба Pavićević',
  'Household Medojević, Ravni': 'Усадьба Medojević, Равни',
  'Eko Oaza "Tear of Europe"': 'Eko Oaza «Слеза Европы»',
  'Heritage farm': 'Историческая усадьба',
  'Inside a national park': 'Внутри национального парка',
  'Working pony farm': 'Действующая пони-ферма',
  'Traditional summer pasture': 'Традиционное летнее пастбище',
  'Gastronomy and working farm': 'Гастрономия и действующая ферма',
  'Certified organic farm': 'Сертифицированная органическая ферма',
  'Organic farm and food destination': 'Органическая ферма и гастрономическая точка',
  'Eco-camping concept': 'Экокемпинг',
  'Year-round': 'Круглый год',
  'Summer season': 'Летний сезон',
  'April to December': 'С апреля по декабрь',
  'Where': 'Где',
  'Type': 'Тип',
  'Open': 'Открыто',
  'Framework agreement signed': 'Рамочное соглашение подписано',
  'Register interest': 'Оставить заявку',
  '← Back to the country': '← Назад к стране',
  'Nikšić · Year-round': 'Никшич · Круглый год',
  'Nikšić, Montenegro': 'Никшич, Черногория',
  'Nikšić, Montenegro · Year-round': 'Никшич, Черногория · Круглый год',
  'Durmitor National Park · Year-round': 'Национальный парк Дурмитор · Круглый год',
  'Durmitor National Park, Montenegro · Year-round': 'Национальный парк Дурмитор, Черногория · Круглый год',
  'Žabljak · Summer season': 'Жабляк · Летний сезон',
  'Žabljak, Montenegro · Summer season': 'Жабляк, Черногория · Летний сезон',
  'High-mountain katun · Summer season': 'Высокогорный катун · Летний сезон',
  'High-mountain katun, Montenegro · Summer season': 'Высокогорный катун, Черногория · Летний сезон',
  'Bijelo Polje · Year-round': 'Биело-Поле · Круглый год',
  'Bijelo Polje, Montenegro · Year-round': 'Биело-Поле, Черногория · Круглый год',
  'Durmitor plateau · April to December': 'Плато Дурмитор · С апреля по декабрь',
  'Durmitor plateau, Montenegro · April to December': 'Плато Дурмитор, Черногория · С апреля по декабрь',
  'Mojkovac · Year-round': 'Мойковац · Круглый год',
  'Mojkovac, Montenegro · Year-round': 'Мойковац, Черногория · Круглый год',
  'Dobrilovina, Tara canyon · Summer season': 'Добриловина, каньон Тары · Летний сезон',
  'Dobrilovina, Tara canyon, Montenegro · Summer season': 'Добриловина, каньон Тары, Черногория · Летний сезон',
  'A traditional stone-built household in the central Montenegrin highlands, run by the same family all year.':
    'Традиционная каменная усадьба в центральном нагорье Черногории, круглый год её ведёт одна семья.',
  'Certified organic, with culinary classes and a seasonal calendar of farm activities already in place. English spoken.':
    'Сертифицированная органика, кулинарные классы и уже готовый сезонный календарь работ на ферме. Говорят по-английски.',

  /* Experiences */
  'Farm dinner': 'Ужин на ферме',
  'Cooked by the household you are staying with, from what the farm produced that week.':
    'Готовит семья, у которой вы остановились, из того, что ферма собрала на этой неделе.',
  'Wine tasting': 'Дегустация вина',
  'In the cellar, with the person who made it. Central Montenegro, Crmnica.':
    'В погребе, с тем, кто это вино сделал. Центральная Черногория, Црмница.',
  'Riding and mountain walks': 'Верховая езда и горные прогулки',
  'Horses on the farm, and routes into Durmitor and the Tara canyon.':
    'Лошади на ферме и маршруты в Дурмитор и каньон Тары.',
  'Cooking and craft classes': 'Кулинарные и ремесленные классы',
  'Traditional cooking, brandy, cheese and handwork, taught in the kitchen where it happens.':
    'Традиционная кухня, ракия, сыр и ремёсла прямо на той кухне, где всё это и делается.',
  'Run by the farm · price on request': 'Проводит ферма · цена по запросу',

  /* Enquiry, host and thanks */
  'Q1 2027': 'I квартал 2027',
  "Booking is not open. The first residences deploy in Montenegro in Q1 2027, and we contact this list before anything else. Tell us roughly when you'd want to come and we'll write when those dates exist.":
    'Бронирование ещё не открыто. Первые резиденции встанут в Черногории в I квартале 2027, и мы пишем по этому списку раньше, чем куда-либо ещё. Скажите примерно, когда хотели бы приехать, и мы напишем, как только даты появятся.',
  'Your name': 'Ваше имя',
  "Country you're interested in": 'Интересующая страна',
  'What you are asking about': 'О чём спрашиваете',
  'Residence, bar or coffee unit': 'Резиденция, бар или кофейный юнит',
  'Roughly when (e.g. late summer 2027)': 'Примерно когда (например, конец лета 2027)',
  'Roughly when you would want it': 'Примерно когда это нужно',
  'Anything else we should know': 'Что ещё нам стоит знать',
  'Send': 'Отправить',
  'We answer every message ourselves, from': 'Мы отвечаем на каждое сообщение сами, с адреса',
  'For farm owners': 'Владельцам ферм',
  'Host a residence on your farm': 'Разместите резиденцию на своей ферме',
  'You keep farming. We put a residence on a corner of your land and bring the guests to it.':
    'Вы продолжаете хозяйствовать. Мы ставим резиденцию на краю вашей земли и привозим к ней гостей.',
  'No rent, in either direction': 'Никакой аренды ни в одну сторону',
  'There is no lease and no site fee either way. What you get instead is guests: people who arrive, eat, buy and book what you already offer.':
    'Ни договора аренды, ни платы за площадку ни в одну сторону. Вместо этого вы получаете гостей: людей, которые приезжают, едят, покупают и бронируют то, что вы уже предлагаете.',
  'You sell your own produce': 'Вы продаёте свои продукты',
  'Farm Store sales run through the platform and you keep 85%. Dinners, tastings, riding, walks and classes are yours to price and yours to run.':
    'Продажи Farm Store идут через платформу, вам остаётся 85%. Ужины, дегустации, верховые прогулки, походы и классы остаются за вами: ваша цена и ваше ведение.',
  'Nothing to build': 'Строить ничего не нужно',
  'The residence brings its own power, water and sanitation. No connections, no groundwork, no building permit on your side.':
    'Резиденция привозит с собой электричество, воду и канализацию. Ни подключений, ни земляных работ, ни разрешения на строительство с вашей стороны.',
  'Where we actually are': 'Где мы на самом деле',
  'No residence has been built to production specification yet. There is one prototype, from 2023, and the first units are due in Montenegro in Q1 2027.':
    'Ни одна резиденция ещё не построена в серийной спецификации. Есть один прототип 2023 года, первые серийные встанут в Черногории в I квартале 2027.',
  "So we can't promise you a number of guests or a season's income. What exists today is signed framework agreements with farms, a confirmed manufacturer, and terms that cost you nothing until a residence is actually standing on your land.":
    'Поэтому мы не можем обещать вам ни числа гостей, ни дохода за сезон. Сегодня есть подписанные рамочные соглашения с фермами, утверждённый производитель и условия, которые ничего вам не стоят, пока резиденция реально не встанет на вашей земле.',
  'Write to us': 'Напишите нам',
  'Tell us where the farm is and what you already do there.':
    'Расскажите, где ферма и что вы на ней уже делаете.',
  'Farm name': 'Название фермы',
  'Country and region': 'Страна и регион',
  'Website or Instagram': 'Сайт или Instagram',
  'What you do on the farm today': 'Чем вы занимаетесь на ферме сейчас',
  'We read every message and answer ourselves.': 'Мы читаем каждое сообщение и отвечаем сами.',
  'Received': 'Получено',
  'Thank you': 'Спасибо',
  'We have your message. We answer from': 'Мы получили ваше сообщение. Отвечаем с адреса',
  ', usually within a few days.': ', обычно в течение нескольких дней.',
  'Back to the start': 'Вернуться в начало',

  /* About */
  'About Tiny Mansion': 'О Tiny Mansion',
  'It started with a trailer built by hand, over two years, mostly wrongly.':
    'Всё началось с прицепа, который два года собирали руками, и по большей части неправильно.',
  'What came out of it was a simple observation: the trouble with a beautiful place to stay is that it can only ever be in one place.':
    'Из этого вышло простое наблюдение: беда красивого места для жизни в том, что оно всегда только в одном месте.',
  'So we built the other thing. A residence engineered like a yacht, registered as a vehicle, able to run a full week with no power, water or drainage connected to it. It stands on a farm for a season and then it goes somewhere else.':
    'Поэтому мы сделали другое. Резиденцию, спроектированную как яхта и зарегистрированную как транспортное средство, способную неделю работать без подключённых электричества, воды и канализации. Она стоит на ферме сезон, а потом уезжает дальше.',
  "We don't own land and don't intend to. Across Europe there are farms with owners, with land, and with almost no income, and they are better places to wake up than anything we could buy. We work with them instead.":
    'Мы не владеем землёй и не собираемся. По всей Европе есть фермы с хозяевами, с землёй и почти без дохода, и просыпаться там лучше, чем в чём угодно, что мы могли бы купить. Мы работаем с ними.',
  'The first twenty-five residences deploy across Montenegro from Q1 2027: the mountains of the north, the wine country in the middle, and a small number of coastal sites in the south. Croatia follows, then further afield.':
    'Первые двадцать пять резиденций встанут по Черногории с I квартала 2027: горы на севере, винный край посередине и несколько площадок на побережье юга. Следом Хорватия, а дальше шире.',
  'The people': 'Люди',
  'Who we are': 'Кто мы',
  'Yuri Korsakov': 'Юрий Корсаков',
  'Sergei Ermakov': 'Сергей Ермаков',
  'Nana Tabidze': 'Нана Табидзе',
  'Aleksan Vartapetyan': 'Алексан Вартапетян',
  'Founder · Operations': 'Основатель · Операции',
  'Co-founder · Brand': 'Сооснователь · Бренд',
  'Advisor · Guest experience': 'Советник · Гостевой опыт',
  'Platform engineering': 'Разработка платформы',
  'Six years across architecture and hospitality. Designed the concept, moved to Montenegro to run production and deployment on the ground.':
    'Шесть лет в архитектуре и гостеприимстве. Придумал концепцию, переехал в Черногорию, чтобы вести производство и развёртывание на месте.',
  'Ten years in hospitality and real estate marketing, including Wyndham, Best Western and Radisson Individuals.':
    'Десять лет в маркетинге гостеприимства и недвижимости, включая Wyndham, Best Western и Radisson Individuals.',
  'Thirty years of executive leadership, and founder of an award-winning Georgian destination operator.':
    'Тридцать лет на руководящих позициях, основательница отмеченного наградами грузинского туроператора.',
  'Five years full-stack. Builds the booking engine and the farm-partner platform.':
    'Пять лет full-stack. Делает движок бронирования и платформу для ферм-партнёров.',
  'Aleksan Vartapetyan, no portrait yet': 'Алексан Вартапетян, портрета пока нет',

  /* Page titles and descriptions. Not in the markup: setHead pulls these
     through T() when the language changes, so the browser tab and anything
     reading the head follow the page rather than the site. */
  'Tiny Mansion: off-grid residences on working farms':
    'Tiny Mansion: автономные резиденции на действующих фермах',
  'Premium off-grid residences placed on working farms. Seven-day autonomy, yacht-class systems. First residences deploy in Montenegro, Q1 2027.':
    'Автономные резиденции премиум-класса на действующих фермах. Семь дней автономии, системы яхтенного класса. Первые резиденции: Черногория, I квартал 2027.',
  'Seven days off-grid, on a working farm. First residences deploy in Montenegro, Q1 2027.':
    'Семь дней автономии, на действующей ферме. Первые резиденции: Черногория, I квартал 2027.',
  'Seven days off-grid, on a working farm.':
    'Семь дней автономии, на действующей ферме.',
  'The residences · Tiny Mansion': 'Резиденции · Tiny Mansion',
  'Two residences, 21ft and 24ft: stone-clad, road-legal, seven days off any grid. Full specification, layout and photography.':
    'Две резиденции, 21ft и 24ft: в камне, с допуском на дорогу, семь дней без всяких сетей. Полные характеристики, планировка и съёмка.',
  'The farms · Tiny Mansion': 'Фермы · Tiny Mansion',
  'The working farms hosting the residences: national parks, high-mountain pastures, organic smallholdings and heritage households.':
    'Действующие фермы, принимающие резиденции: национальные парки, высокогорные пастбища, органические хозяйства и родовые усадьбы.',
  'Register your interest · Tiny Mansion': 'Оставить заявку · Tiny Mansion',
  'Host a residence on your farm · Tiny Mansion': 'Разместить резиденцию на своей ферме · Tiny Mansion',
  'We place residences on working farms and share the revenue. No construction, no permits, no capital from you.':
    'Мы ставим резиденции на действующие фермы и делим выручку. Без стройки, без разрешений, без ваших вложений.',
  'About us · Tiny Mansion': 'О нас · Tiny Mansion',
  'A Korsakov Group project. Who builds the residences, who places them, and why the farm comes before the house.':
    'Проект Korsakov Group. Кто строит резиденции, кто их размещает и почему ферма важнее дома.',
  'Terms · Tiny Mansion': 'Условия · Tiny Mansion',
  'Who you are dealing with, what an enquiry is and is not, rates, cancellation and the law these terms run under.':
    'С кем вы имеете дело, что такое заявка и чем она не является, цены, отмена и применимое право.',
  'Privacy · Tiny Mansion': 'Конфиденциальность · Tiny Mansion',
  'What we collect from a form, what we do with it, who else sees it, and how to have it corrected or deleted.':
    'Что мы собираем из формы, что с этим делаем, кто ещё это видит и как это исправить или удалить.',
  'Thank you · Tiny Mansion': 'Спасибо · Tiny Mansion',
  'We have your message and will come back to you by email.':
    'Ваше сообщение у нас, мы ответим по email.',

  /* Terms and privacy */
  'Who you are dealing with': 'С кем вы имеете дело',
  'Enquiries and bookings': 'Заявки и бронирование',
  'Nothing on this site is a booking or an offer of one. Sending the form registers your interest and starts a conversation by email. Rates shown are indicative and are not confirmed until booking opens.':
    'Ничто на этом сайте не является бронированием или офертой. Отправка формы фиксирует ваш интерес и начинает переписку по email. Указанные цены ориентировочные и не подтверждены до открытия бронирования.',
  'Rates and payment': 'Цены и оплата',
  'All rates are in euro and carry no VAT. Payment terms, deposits and cancellation windows will be stated in full when booking opens.':
    'Все цены указаны в евро, без НДС. Условия оплаты, депозиты и сроки отмены будут описаны полностью при открытии бронирования.',
  'On site': 'На месте',
  "Residences stand on private working farms. The farm is someone's home and workplace, and we ask guests to treat it that way. Arrival hours, access, and whether children and dogs are welcome differ from farm to farm, and we confirm all of it in writing for your farm before you commit to dates.":
    'Резиденции стоят на частных действующих фермах. Ферма это чей-то дом и место работы, и мы просим гостей относиться к ней именно так. Часы заезда, доступ, можно ли с детьми и собаками, у каждой фермы по-своему; всё это мы подтверждаем письменно по вашей ферме до того, как вы зафиксируете даты.',
  'Cancellation': 'Отмена',
  'Booking is not open yet, so there is nothing to cancel. The free-cancellation window, the deposit and what happens if we are the ones to cancel will be published here before we take a first booking.':
    'Бронирование ещё не открыто, поэтому отменять нечего. Срок бесплатной отмены, депозит и то, что происходит, если отменяем мы, будут опубликованы здесь до первого принятого бронирования.',
  'Law': 'Право',
  'These terms are governed by the law of Montenegro.':
    'Настоящие условия регулируются правом Черногории.',
  'What we collect': 'Что мы собираем',
  'What we do with it': 'Что мы с этим делаем',
  "We answer you, and we write to you when dates open if that is what you asked for. We don't sell your details and we don't add you to anything you didn't ask for.":
    'Мы отвечаем вам и пишем, когда откроются даты, если вы об этом просили. Мы не продаём ваши данные и не подписываем вас ни на что, о чём вы не просили.',
  'Who else sees it': 'Кто ещё это видит',
  'Form submissions pass through FormSubmit, which forwards them to our inbox. Email goes through Google. Fonts load from Google Fonts, which sees your IP address as part of serving them. Each has its own privacy policy.':
    'Отправленные формы проходят через FormSubmit, который пересылает их нам на почту. Почта работает через Google. Шрифты загружаются с Google Fonts, который при этом видит ваш IP-адрес. У каждого из них своя политика конфиденциальности.',
  'Your rights': 'Ваши права',
  'Write to': 'Напишите на',
  "and we'll tell you what we hold about you, correct it, or delete it.":
    'и мы расскажем, что о вас храним, исправим это или удалим.',
  ', decides how your data is used on this site.':
    ' определяет, как используются ваши данные на этом сайте.',

  /* Photography */
  'Residence 21ft standing on a working farm, tiled roof and sage shutters, olive trees and the mountains behind it':
    'Residence 21ft на действующей ферме: черепичная крыша, шалфейные ставни, оливы и горы позади',
  'Residence 21ft from the front, arched oak door and a timber deck over the trailer bed':
    'Residence 21ft спереди: арочная дубовая дверь и деревянная терраса над платформой прицепа',
  'Residence 21ft from the gable end at dusk, stone cladding and lit windows':
    'Residence 21ft с торца в сумерках: каменная облицовка и освещённые окна',
  'Inside Residence 21ft: the living end, the loft ladder, and the bathroom door beyond the kitchen':
    'Внутри Residence 21ft: гостиная часть, лестница на антресоль и дверь ванной за кухней',
  'The galley kitchen in Residence 21ft, sage cabinetry under a beamed vaulted ceiling':
    'Кухня-камбуз в Residence 21ft: шалфейные фасады под балочным сводом',
  'The shower in Residence 21ft, a brass rain head against a stacked stone wall':
    'Душ в Residence 21ft: латунная тропическая лейка на фоне каменной кладки',
  'The bathroom in Residence 21ft, recessed shelves, terracotta floor and a small window':
    'Ванная в Residence 21ft: встроенные полки, терракотовый пол и небольшое окно',
  'Grand Residence 24ft on an olive terrace, glazed double doors between green shutters':
    'Grand Residence 24ft на оливковой террасе: остеклённые двустворчатые двери между зелёными ставнями',

  /* Interpolated in JS */
  'Show photo %1 of %2': 'Фото %1 из %2'
  },
  html: {
  'hero-title': 'Бар, который переезжает за <em>сезоном</em>',
  'res-hero-title': 'Дом, который встаёт там, <em>где красиво</em>',
  'manifesto': 'Бар хорош ровно настолько, насколько хорошо <em>место, где он стоит</em>.'
  }
};
