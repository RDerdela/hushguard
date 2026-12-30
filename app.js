/* PhoneGuard / Сигнализация — лендинг: переводы, демо и анимации */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var I18N = {
    ru: {
      meta: {
        title: 'Сигнализация — защита от кражи для Android и iPhone | PhoneGuard',
        description: 'Громкая сирена, если телефон подняли без вас. Тихая отмена, если вернули на место. Снять охрану может только владелец. Фото и видео нарушителя, оповещения в Telegram или на вебхук — по желанию. Без рекламы, слежки и сбора данных.'
      },
      'a11y.skip': 'Перейти к содержимому',
      'brand.name': 'Сигнализация',
      'brand.sub': 'PhoneGuard',
      'nav.aria': 'Основная навигация',
      'nav.threat': 'Угроза',
      'nav.features': 'Возможности',
      'nav.how': 'Как работает',
      'nav.return': 'Тихая отмена',
      'nav.video': 'Видео',
      'nav.alerts': 'Оповещения',
      'nav.pro': 'Pro',
      'nav.privacy': 'Приватность',
      'nav.faq': 'Вопросы',
      'nav.download': 'Скачать',
      'nav.menuOpen': 'Открыть меню',
      'nav.menuClose': 'Закрыть меню',
      'a11y.top': 'Наверх',

      'hero.badge': 'Защита от кражи · Android и iPhone',
      'hero.title1': 'Подняли телефон без вас —',
      'hero.title2': 'сирена.',
      'hero.sub': '«Сигнализация» превращает телефон в охраняемый предмет. Громкая сирена даже в беззвучном режиме, и снять её можете только вы — лицом, пальцем или своим PIN-кодом. В Pro — фото нарушителя с двух камер и оповещение в Telegram.',
      'hero.ctaPrimary': 'Скачать приложение',
      'hero.ctaSecondary': 'Как это работает',
      'hero.point1': 'Бесплатная основа',
      'hero.point2': 'Без рекламы и трекеров',
      'hero.point3': 'Данные — только на телефоне',
      'hero.phoneTitle': 'Сигнализация',
      'hero.phoneState': 'Охрана',
      'hero.phoneHint': 'Телефон под охраной',
      'hero.phoneBtn': 'Снять охрану (Face ID)',
      'hero.chip1': 'Датчик движения: покой',
      'hero.chip2': 'Сирена даже в беззвучном режиме',
      'hero.chip3': 'Только владелец снимет охрану',
      'hero.chip4': 'Оповещение в Telegram, если телефон взяли',

      'scene.modeTable': 'На столе',
      'scene.modePocket': 'В кармане / сумке',
      'scene.grace5': '5 с',
      'scene.graceHint': 'Положите телефон на место или разблокируйте его, иначе включится сирена',
      'scene.quietCancel': 'Тихая отмена',
      'scene.photoTitle': 'Фото (2)',
      'scene.proAndroid': 'Pro · Android',
      'scene.photoCaption': '09:41 · подняли со стола',
      'scene.photoNote': 'Хранятся только на телефоне',
      'scene.shareBtn': 'Поделиться',
      'scene.deleteAll': 'Удалить все фото',
      'scene.alertTitle': 'Оповещение',
      'scene.tgBot': 'Бот PhoneGuard',
      'scene.tgNow': 'сейчас · доставлено',
      'scene.tgMsgTitle': 'Тревога PhoneGuard',
      'scene.tgReason': 'Телефон подняли со стола',
      'scene.alertNote': 'На ваш Telegram или вебхук',
      'scene.alertSwitch': 'Оповещения в Telegram',
      'scene.logTitle': 'Журнал тревог',
      'scene.logMotion': 'подняли со стола',
      'scene.logSiren': 'сирена 14 с',
      'scene.logCharger': 'выдернули зарядку',
      'scene.logDisarmed': 'сняли через 4 с',
      'scene.logHeadphones': 'отключили наушники',
      'scene.logDisarmed3': 'сняли через 3 с',
      'scene.yesterday': 'вчера',
      'scene.logReturned': 'вернули на место',
      'scene.logReturnedFull': 'вернули на место через 5 с',
      'scene.logQuiet': 'без сирены · 5 с',
      'scene.logNote': 'Журнал хранится на телефоне',
      'scene.logClear': 'Очистить журнал',
      'scene.logShowAll': 'Показать все (12)',
      'scene.settingsTitle': 'Настройки',
      'scene.setMode': 'Где телефон',
      'scene.setSensitivity': 'Чувствительность',
      'scene.sensLow': 'Низкая',
      'scene.sensMedium': 'Средняя',
      'scene.sensHigh': 'Высокая',
      'scene.setGrace': 'Время на разблокировку',
      'scene.sec3': '3 с',
      'scene.sec5': '5 с',
      'scene.sec10': '10 с',
      'scene.sec20': '20 с',
      'scene.setDelay': 'Задержка перед включением',
      'scene.setSound': 'Звук сирены',
      'scene.setReturn': 'Тихая отмена',
      'scene.setCallPause': 'Пауза во время звонка',
      'scene.findTitle': 'Найти телефон хлопком',
      'scene.findClap': 'Хлопки',
      'scene.findWhistle': 'Свист',
      'scene.findHint': 'Микрофон слушает только хлопки и свист. Звук никуда не записывается и не отправляется.',
      'scene.findListen': 'Слушать',

      'ticker.1': 'Сирена даже в беззвучном режиме',
      'ticker.2': 'Снятие только владельцем',
      'ticker.3': 'Охрана работает без интернета',
      'ticker.4': 'Тихая отмена, если вернули',
      'ticker.5': 'Без рекламы и трекеров',
      'ticker.6': 'Данные остаются на телефоне',
      'ticker.7': 'Фото и видео нарушителя',
      'ticker.8': 'Оповещения в Telegram и на вебхук',
      'ticker.9': '14 языков интерфейса',

      'threat.eyebrow': 'Угроза',
      'threat.title': 'Пока вы отвернулись —',
      'threat.titleAccent': 'он уже в чужих руках.',
      'threat.sub': 'Вор не предупреждает. Он просто берёт телефон со стола в ту секунду, когда вы отвлеклись. «Сигнализация» превращает эту секунду в громкую, яркую и очень заметную тревогу.',
      'threat.vsBadge': 'Без охраны',
      'threat.vsBad': 'Телефон тихо уезжает в чужой карман. Вы узнаёте об этом, когда уже поздно.',
      'threat.vsGoodBadge': 'С «Сигнализацией»',
      'threat.vsGood': 'Сирена, которую слышит весь этаж. Вор бросает телефон и уходит ни с чем.',
      'threat.timelineTitle': 'Что происходит, когда телефон берут',
      'threat.s1time': '0.0 с',
      'threat.s1': 'Рука касается телефона — датчик движения сработал',
      'threat.s2time': '0.3 с',
      'threat.s2': 'Короткая вибрация: «Положите на место»',
      'threat.s3time': '3–10 с',
      'threat.s3': 'Отсчёт, чтобы вернуть телефон или подтвердить, что это вы',
      'threat.s4time': 'дальше',
      'threat.s4': 'Сирена на максимуме и запись в журнал',
      'threat.cta': 'Попробовать демо',

      'stats.1label': 'рекламы, аккаунтов и трекеров',
      'stats.2label': 'языков интерфейса',
      'stats.3label': 'на подтверждение, что это вы',
      'stats.4label': 'платформы: Android и iPhone',

      'features.eyebrow': 'Возможности',
      'features.title': 'Всё, чтобы телефон нельзя было взять незаметно',
      'features.sub': 'Сирена, тихая отмена, фото и видео нарушителя, оповещения в Telegram, журнал тревог и защита от выхватывания — в одном приложении, которое работает без интернета.',
      'f.siren.title': 'Громкая сирена',
      'f.siren.text': 'Звучит громко, даже если телефон в беззвучном режиме или включён «Не беспокоить». На Android — через динамик на максимальной громкости; на iPhone громкость зависит от системной, а звук идёт в подключённые наушники. Замолчит только после подтверждения владельца.',
      'f.owner.title': 'Только владелец',
      'f.owner.text': 'Снятие — по Face ID, отпечатку или своему PIN. В строгом режиме код разблокировки не поможет: его могли подсмотреть.',
      'f.modes.title': 'На столе и в кармане',
      'f.modes.text': 'На столе сирена сработает, если телефон поднимут. В кармане или сумке — если достанут. На iPhone режим «В кармане» работает, пока приложение открыто.',
      'f.proTag': 'Pro',
      'f.alerts.title': 'Оповещения в Telegram и на вебхук',
      'f.alerts.text': 'При тревоге придёт сообщение в ваш Telegram-бот или на вебхук; на Android — ещё и при неверном коде блокировки или отпечатке. По желанию — со ссылкой на карту. В Telegram-боте работают команды /find, /siren, /stop, /location и /help. Своего сервера у нас нет, адрес хранится только на телефоне.',
      'f.alerts.link': 'Как приходит тревога',
      'f.photo.title': 'Фото нарушителя с двух камер',
      'f.photo.text': 'На Android, когда телефон поднимают, передняя камера снимает лицо, а задняя — всё вокруг. Ещё один снимок можно получить при неверном коде или отпечатке. Снимки остаются в памяти приложения, пока вы сами не отправите их через «Поделиться». На iPhone камера в фоне недоступна — это ограничение iOS.',
      'f.video.title': 'Видео-улика 8 секунд',
      'f.video.text': 'На Android (Pro) при тревоге фронтальная камера записывает 8-секундный ролик со звуком, если вы разрешили микрофон. Ролик хранится в памяти приложения, пока вы сами не отправите его через «Поделиться». На iPhone фоновая камера недоступна, поэтому записи там нет.',
      'f.snatch.title': 'Защита от выхватывания и «Бег и спорт»',
      'f.snatch.text': 'Резкий рывок — сирена сразу, без отсчёта, даже с выключенным или заблокированным экраном. Ходьба, бег и тренировки с телефоном в руке тревогу не поднимают, а режим «Бег и спорт» запоминает ваш ритм между подходами. Работает, пока приложение запущено в фоне.',
      'f.profiles.title': 'Профили: «Дом», «Офис», «Кафе», «Карман»',
      'f.profiles.text': 'Один тап задаёт режим, чувствительность, время на разблокировку и задержку включения. Строгий режим, пауза на звонок и тихая отмена остаются включены. Активный профиль подсвечен, пока вы не смените параметр вручную.',
      'f.profiles.home': 'Дом',
      'f.profiles.office': 'Офис',
      'f.profiles.cafe': 'Кафе',
      'f.profiles.pocket': 'Карман',
      'f.autoprotect.title': 'Авто-продолжение охраны',
      'f.autoprotect.text': 'После снятия охрана сама вернётся через 10, 30 или 60 секунд. На экране виден отсчёт, его можно остановить кнопкой или выключить функцию. Сначала идёт обычная задержка включения, чтобы успеть положить телефон. По умолчанию выключено.',
      'f.autoprotect.ring': 'До охраны',
      'f.smart.title': 'Wi-Fi, ночной режим и низкий заряд',
      'f.smart.text': 'Pro: тревога, если пропал Wi-Fi, к которому телефон был подключён при постановке. Ночью сирена и вспышка молчат — событие пишется в журнал, фото сохраняются тихо, а оповещения уходят как обычно. Когда заряд упадёт до 15%, придёт одно уведомление.',
      'f.guard.title': 'Доверенное место, расписание и SIM',
      'f.guard.text': 'Pro: рядом с сохранённым местом (150 м) подъём телефона не поднимает тревогу. Расписание включает охрану само на Android; на iPhone оно только присылает напоминание. На Android ещё есть тревога при извлечении SIM и оповещения при выключении и включении.',
      'f.sound.title': 'Свой звук сирены, три встроенных и вспышка',
      'f.sound.text': 'Выберите «Вой», «Двухтон» или «Пульс», загрузите свой аудиофайл (до 10 МБ, хранится на телефоне) — и включите вспышку-стробоскоп во время тревоги.',
      'f.sound.aria': 'Звуки сирены',
      'f.sound.wail': 'Вой',
      'f.sound.two': 'Двухтон',
      'f.sound.pulse': 'Пульс',
      'f.charger.title': 'Зарядка, наушники и заряд',
      'f.charger.text': 'Тревога, если выдернули зарядку или отключились наушники. А когда заряд дойдёт до 80, 90 или 100%, придёт уведомление.',
      'f.pin.title': 'Свой PIN-код',
      'f.pin.text': 'Задайте PIN из 4–8 цифр для снятия охраны. Его можно сменить или удалить; после нескольких неверных попыток ввод временно блокируется. В строгом режиме работает только отпечаток или лицо.',
      'f.lang.title': '14 языков интерфейса',
      'f.lang.text': 'Русский, английский, украинский, испанский, португальский, немецкий, французский, итальянский, польский, турецкий, казахский, арабский, японский и китайский. Язык можно выбрать прямо в приложении.',
      'f.return.title': 'Тихая отмена',
      'f.return.text': 'Взяли посмотреть время и положили обратно? Если телефон вернулся на место, сирена не включится — только короткая вибрация.',
      'f.return.link': 'Как это работает',
      'f.clap.title': 'Поиск хлопком',
      'f.clap.text': 'Потеряли телефон дома? Включите прослушивание и хлопните или свистните — он ответит громким звуком. Запись не ведётся.',
      'f.tap.title': 'Включение в одно касание',
      'f.tap.text': 'Плитка в шторке и виджет на Android; Siri, «Быстрые команды», кнопка действия и виджет на iPhone.',
      'f.log.title': 'Журнал тревог',
      'f.log.text': 'Каждая тревога в одном списке: когда, почему и как быстро её сняли. Тихие возвраты, пропажа Wi-Fi, низкий заряд и события SIM — тоже здесь.',
      'f.nofalse.title': 'Без ложных тревог',
      'f.nofalse.text': 'Тест чувствительности покажет, что поднимет тревогу, без сирены. Звонок и вибрация телефона ставят охрану на паузу.',
      'f.privacy.title': 'Только на вашем телефоне',
      'f.privacy.text': 'Без аккаунтов, рекламы и аналитики. Фото и журнал хранятся в памяти устройства. Наружу — только если вы сами включите оповещения и укажете свой адрес.',

      'demo.eyebrow': 'Как это работает',
      'demo.title': 'Четыре шага до спокойствия',
      'demo.sub': 'Включите охрану, заблокируйте экран и положите телефон. Дальше он сам следит за датчиками движения. Нажмите на кнопки, чтобы увидеть, как это работает.',
      'demo.step1.title': 'Включите охрану',
      'demo.step1.text': 'Один тап в приложении, с плитки или виджета. Через 5–20 секунд телефон встанет под охрану.',
      'demo.step2.title': 'Положите телефон',
      'demo.step2.text': 'Экран можно заблокировать. Пока телефон лежит неподвижно, приложение следит за датчиками.',
      'demo.step3.title': 'Вас предупредят',
      'demo.step3.text': 'Телефон подняли — короткая вибрация и отсчёт 3, 5 или 10 секунд. Положите на место или подтвердите, что это вы.',
      'demo.step4.title': 'Сирена',
      'demo.step4.text': 'Не подтвердили — громкая сирена, которая не замолчит, пока владелец не снимет охрану.',
      'demo.btnThief': 'Сценарий: взяли и унесли',
      'demo.btnReturn': 'Сценарий: взяли и вернули',
      'demo.btnReset': 'Сброс',
      'demo.hint': 'Демонстрация без звука',
      'demo.live': 'Живая демонстрация',
      'demo.appTitle': 'Сигнализация',
      'demo.off': 'Выкл',
      'demo.offHint': 'Охрана выключена',
      'demo.armed': 'Охрана',
      'demo.armedHint': 'Телефон под охраной',
      'demo.graceHint': 'Положите телефон на место или разблокируйте его, иначе включится сирена',
      'demo.alarm': 'ТРЕВОГА',
      'demo.alarmHint': 'Подтвердите, что это вы, чтобы выключить',
      'demo.armBtn': 'Включить охрану',
      'demo.disarmBtn': 'Снять охрану (Face ID)',
      'demo.statusOff': 'Нажмите на кнопку, чтобы включить охрану',
      'demo.statusArming': 'Идёт постановка под охрану…',
      'demo.statusArmed': 'Охрана включена. Телефон лежит неподвижно.',
      'demo.statusPickup': 'Телефон подняли — идёт отсчёт, положите его на место.',
      'demo.statusAlarm': 'Тревога! Сирена звучит, пока владелец не подтвердит, что это он.',
      'demo.statusReturned': 'Телефон вернули на место — сирена промолчала, охрана снова включена.',
      'demo.statusDisarmed': 'Вы подтвердили, что это вы. Охрана снята.',
      'demo.toastArmed': 'Охрана включена',
      'demo.toastDisarmed': 'Охрана снята',
      'demo.toastReturned': 'Вернули на место — без сирены',
      'demo.tabsAria': 'Экраны приложения',
      'demo.tabGuard': 'Охрана',
      'demo.tabPhotos': 'Фото',
      'demo.tabLog': 'Журнал',
      'demo.tabSettings': 'Настройки',
      'demo.tabFind': 'Найти',

      'return.eyebrow': 'Новое в 1.1',
      'return.title': 'Взяли посмотреть время и положили обратно? Сирена промолчит.',
      'return.sub': 'Если телефон подняли, но через пару секунд вернули на место и он лежит неподвижно — охрана тихо возвращается, а в журнале появляется запись. Это защищает от ложных тревог, но не помогает вору.',
      'return.rule1.title': 'Положили обратно — тихо',
      'return.rule1.text': '5 секунд покоя в прежнем положении — сирена не включается, фото «нарушителя» удаляется.',
      'return.rule2.title': 'Унесли или держат — сирена',
      'return.rule2.text': 'Пока телефон в руках или его несут, покой не засчитывается. Вернуть можно только в первые 4 секунды.',
      'return.rule3.title': 'Пытались разблокировать — сирена',
      'return.rule3.text': 'Неверный код, отпечаток или разблокированный экран отменяют тихую отмену.',
      'return.rule4.title': 'Повторно — не раньше чем через 5 минут',
      'return.rule4.text': 'После тихой отмены телефон сразу снова под охраной, а повторная отмена временно недоступна.',
      'return.scenario': 'Сценарий: взяли посмотреть время',
      'return.t0': '0 с — телефон подняли',
      'return.t1': '1 с — положили на место',
      'return.t6': '6 с — охрана снова включена, сирены нет',
      'return.logLine': 'подняли со стола · вернули на место через 5 с',
      'return.toggleLabel': 'Отмена, если вернули на место',
      'return.pill': 'Сирена промолчала',

      'video.eyebrow': 'Видео',
      'video.title': 'Посмотрите, как телефон охраняет себя сам',
      'video.sub': 'Короткая запись с настоящего телефона: охрана включена, телефон лежит на столе, его поднимают — отсчёт, сирена и снятие владельцем.',
      'video.b1': 'Охрана работает в фоне — уведомление всегда на экране',
      'video.b2': 'Телефон взяли — пошёл отсчёт',
      'video.b3': 'Сирена даже в беззвучном режиме',
      'video.b4': 'Снятие отпечатком или лицом',
      'video.note': '28 секунд · запись с настоящего телефона',
      'video.fallback': 'Ваш браузер не поддерживает видео.',
      'video.badge': 'Реальная запись',

      'pro.eyebrow': 'Pro',
      'pro.title': 'Больше защиты — один раз и навсегда',
      'pro.sub': 'Основная охрана бесплатна. Pro открывает дополнительные функции разовой покупкой в Google Play или App Store. Без подписки и скрытых списаний.',
      'free.title': 'Бесплатно',
      'free.tag': 'Основная охрана',
      'free.price': 'навсегда',
      'free.f1': 'Громкая сирена даже в беззвучном режиме',
      'free.f2': 'Снятие по Face ID, отпечатку или своему PIN',
      'free.f3': 'Режимы «На столе» и «В кармане / сумке»',
      'free.f4': 'Тихая отмена, если вернули на место',
      'free.f5': 'Журнал тревог, задержка и чувствительность',
      'free.f6': 'Поиск телефона хлопком или свистом',
      'free.f7': '14 языков и выбор языка в приложении',
      'free.f8': 'Тест чувствительности без сирены и пауза на звонок',
      'free.f9': 'Профили «Дом», «Офис», «Кафе» и «Карман»',
      'pro.badge': 'Разово · без подписки',
      'pro.tag': 'Дополнительные функции',
      'pro.f1': 'Защита от выхватывания и режим «Бег и спорт»',
      'pro.f2': 'Wi-Fi-тревога, ночной тихий режим без сирены и уведомление о низком заряде',
      'pro.f3': 'Доверенное место (150 м), расписание и Telegram-команды; на Android — SIM и питание',
      'pro.f4': 'Три встроенных звука сирены («Вой», «Двухтон», «Пульс») и свой звук из аудиофайла',
      'pro.f5': 'Вспышка-стробоскоп во время тревоги',
      'pro.f6': 'Тревога при отключении зарядки или наушников; уведомление о заряде 80, 90 или 100%',
      'pro.f7': 'Фото с двух камер и при неверном коде или отпечатке (Android)',
      'pro.f8': 'Видео-улика 8 секунд со звуком с фронтальной камеры (Android)',
      'pro.f9': 'Оповещения в Telegram или на вебхук; геолокация в ссылке на карту',
      'pro.f10': 'Авто-продолжение охраны: повторный цикл через 10, 30 или 60 секунд',
      'pro.cta': 'Купить в Google Play',
      'pro.note': 'Фото и видео хранятся только на телефоне и отправляются куда-либо только через ваше «Поделиться». Оповещения уходят только на ваш адрес и только если вы их включили. На iPhone фоновой камеры нет — там только звук сирены.',

      'alerts.eyebrow': 'Оповещения · Pro',
      'alerts.title': 'Телефон подняли — вы узнаете об этом где угодно',
      'alerts.sub': 'Pro-функция: при тревоге приложение отправит сообщение в ваш Telegram-бот или на вебхук; на Android — ещё и при неверном коде блокировки или отпечатке. В настроенном Telegram-боте работают команды /find, /siren, /stop, /location и /help. Если включить геолокацию, в сообщении будет ссылка на карту с координатами.',
      'alerts.tabAria': 'Канал оповещения',
      'alerts.tabTelegram': 'Telegram',
      'alerts.tabWebhook': 'Вебхук',
      'alerts.live': 'Демонстрация',
      'alerts.botName': 'Бот PhoneGuard',
      'alerts.botStatus': 'только что',
      'alerts.msgTitle': 'Тревога PhoneGuard',
      'alerts.reasonMotion': 'Телефон подняли со стола',
      'alerts.reasonCharger': 'Отключили зарядку',
      'alerts.reasonWrong': 'Неверный код блокировки',
      'alerts.placeLabel': 'Место:',
      'alerts.webhookUrl': 'https://ваш-сервер/alert',
      'alerts.triggersLabel': 'Выберите причину тревоги',
      'alerts.triggersAria': 'Причины тревоги',
      'alerts.tapMotion': 'Подняли телефон',
      'alerts.tapCharger': 'Отключили зарядку',
      'alerts.tapWrong': 'Неверный код',
      'alerts.hint': 'Нажмите причину — сообщение и запрос обновятся.',
      'alerts.p1': 'Telegram-бот или вебхук на ваш выбор — можно указать оба адреса. В Telegram-боте работают команды /find, /siren, /stop, /location и /help.',
      'alerts.p2': 'В сообщении есть причина: подняли телефон, отключили зарядку или наушники; на Android — неверный код или отпечаток.',
      'alerts.p3': 'Геолокация — только по явному включению и с разрешением. Без неё сообщение уйдёт без координат.',
      'alerts.p4': 'Выключено по умолчанию, только в Pro. Данные уходят на ваш адрес, своего сервера у нас нет.',
      'alerts.note': 'Оповещения работают, пока телефон в сети. В Telegram-боте команды /find (сигнал 8 с), /siren (до 60 с), /stop, /location и /help принимаются только из указанного чата; пока охрана включена, приложение проверяет бота каждые 8 секунд. Снять охрану или стереть данные через Telegram нельзя. В release-сборке вебхук должен быть по HTTPS, Telegram работает через официальный Bot API.',

      'privacy.eyebrow': 'Приватность',
      'privacy.title': 'Никакой слежки. Только защита.',
      'privacy.sub': 'Обещание простое: приложение работает на вашем телефоне и не собирает данные. Ни аккаунтов, ни рекламы, ни аналитики.',
      'privacy.p1': 'Сеть нужна для покупки Pro и — только по вашему выбору — для оповещений в Telegram или на ваш вебхук. Своего сервера у нас нет.',
      'privacy.p2': 'Микрофон слушает хлопки и свист, а на Android пишет звук к видео-улике — только если вы включили видео и разрешили микрофон.',
      'privacy.p3': 'Фото, видео и журнал тревог хранятся в памяти устройства.',
      'privacy.p4': 'Камера и видео (Android), геолокация и Wi-Fi-тревога — только по явному включению, по умолчанию выключены.',
      'privacy.link': 'Политика конфиденциальности',
      'privacy.center': 'Только телефон',
      'privacy.d1': 'Облако',
      'privacy.d2': 'Трекеры',
      'privacy.d3': 'Реклама',

      'limits.eyebrow': 'Честно об ограничениях',
      'limits.title': 'Что не даёт сделать система телефона',
      'limits.sub': 'Обе версии поднимают сирену, когда телефон берут без вас. Часть возможностей зависит от Android и iOS — вот честная таблица без мелкого шрифта.',
      'limits.colWhat': 'Что это',
      'limits.colIos': 'iPhone',
      'limits.colAndroid': 'Android',
      'limits.r1q': 'Выключение телефона',
      'limits.r1ios': 'Сигнализация не мешает выключить телефон. Включите «Локатор» и «Защиту украденного устройства».',
      'limits.r1and': 'Сигнализация не мешает выключить телефон. Включите «Защиту от кражи» и «Найти устройство».',
      'limits.r2q': 'Камера и видео в фоне',
      'limits.r2ios': 'Недоступны: фото и видео нарушителя нет, камера работает только при открытом приложении.',
      'limits.r2and': 'Работает в Pro: фото с двух камер и видео 8 секунд со звуком, пока идёт охрана.',
      'limits.r3q': 'Режим «В кармане»',
      'limits.r3ios': 'Работает, пока приложение открыто и не усыплено.',
      'limits.r3and': 'Работает с погашенным экраном в фоновой службе.',
      'limits.r4q': 'Громкость сирены',
      'limits.r4ios': 'Системная громкость; звук уходит в подключённые наушники.',
      'limits.r4and': 'Сирена обходит беззвучный режим и «Не беспокоить» с вашего разрешения.',
      'limits.r5q': 'Расписание',
      'limits.r5ios': 'Только напоминание: iOS не запускает приложение в фоне.',
      'limits.r5and': 'Включает охрану сама; если система запретила запуск — присылает напоминание.',
      'limits.r6q': 'SIM и питание',
      'limits.r6ios': 'Тревоги при извлечении SIM нет; о выключении приложение не узнает.',
      'limits.r6and': 'Тревога при извлечении SIM, оповещения при выключении и после включения (Pro).',
      'limits.r7q': 'Чтобы охрана не уснула',
      'limits.r7ios': 'Не смахивайте приложение из списка запущенных: аудиосессия держит охрану.',
      'limits.r7and': 'Не отключайте уведомление охраны; исключите приложение из оптимизации батареи.',
      'limits.r8q': 'Защита от выхватывания',
      'limits.r8ios': 'Работает в Pro, пока PhoneGuard запущен и не выгружен: охрану держит аудиосессия.',
      'limits.r8and': 'Работает в Pro, даже с выключенным и заблокированным экраном.',
      'limits.r9q': 'Wi-Fi, ночь и доверенное место',
      'limits.r9ios': 'Wi-Fi-тревога, ночной режим и доверенное место (150 м) — в Pro, пока приложение живёт в фоне; расписание только напоминает.',
      'limits.r9and': 'Wi-Fi-тревога, ночной режим без сирены, низкий заряд и доверенное место (150 м) — в Pro.',

      'faq.eyebrow': 'Вопросы',
      'faq.title': 'Частые вопросы',
      'faq.q1': 'Может ли приложение помешать выключить телефон?',
      'faq.a1': 'Нет, ни одно приложение этого не может. Поэтому включите встроенную защиту: «Найти устройство» (Google) помогает на Android, а «Локатор» (Find My) — на iPhone. Вместе с «Сигнализацией» это надёжная защита.',
      'faq.q2': 'Что если телефон позвонит или придёт уведомление?',
      'faq.a2': 'Во время звонка охрана ставит себя на паузу, чтобы вибрация не подняла ложную тревогу. После звонка охрана включается снова.',
      'faq.q3': 'Почему сирена звучит, даже когда телефон на беззвучном?',
      'faq.a3': 'Это её главная задача. На Android приложение временно поднимает громкость тревоги и обходит «Не беспокоить», а после снятия возвращает настройки обратно. На iPhone сирена играет через аудиосессию и в беззвучном режиме, но громкость остаётся системной, а звук идёт в подключённые наушники.',
      'faq.q4': 'Что происходит с фото и видео нарушителя?',
      'faq.a4': 'На Android (Pro) фото и 8-секундный ролик снимаются только если вы сами включили эти функции. Они хранятся в личной памяти приложения на телефоне и никуда не отправляются, пока вы не нажмёте «Поделиться». Звук в ролике пишется, только если разрешён микрофон; без него видео будет без звука. Если тревогу тихо отменили, фото и ролик удаляются. На iPhone система не разрешает камере работать в фоне, поэтому таких фото и видео нет.',
      'faq.q5': 'Нужен ли интернет для работы?',
      'faq.a5': 'Для самой охраны — нет: сирена, датчики и журнал работают на устройстве. Интернет нужен магазину для покупки Pro и, если вы включите оповещения в Telegram или на вебхук, для их отправки.',
      'faq.q6': 'На каких языках доступно приложение?',
      'faq.a6': 'На 14 языках: русском, английском, украинском, испанском, португальском, немецком, французском, итальянском, польском, турецком, казахском, арабском, японском и китайском.',
      'faq.q7': 'Как работают оповещения в Telegram и на вебхук?',
      'faq.a7': 'Это функция Pro, по умолчанию выключена. Вы вписываете токен своего Telegram-бота и ID чата или адрес своего вебхука (в release — HTTPS), и при тревоге приложение отправляет туда сообщение; на Android — ещё и при неверном коде блокировки или отпечатке. В Telegram-боте работают команды /find, /siren, /stop, /location и /help; они принимаются только из указанного чата, а пока охрана включена, приложение проверяет бота каждые 8 секунд. Если включён пункт «Добавлять геолокацию» и выдано разрешение, в сообщение добавляется ссылка на карту с координатами. Своего сервера у приложения нет, адрес хранится только на телефоне.',
      'faq.q8': 'Чем отличаются Android и iPhone?',
      'faq.a8': 'Основная охрана, тихая отмена, защита от выхватывания, Wi-Fi-тревога, ночной режим, низкий заряд и доверенное место есть на обеих платформах. На Android дополнительно доступны фото с двух камер, фото при неверном коде и видео-улика 8 секунд (Pro), полностью тихий режим «В кармане» при заблокированном экране, расписание с самостоятельным включением охраны и тревога SIM/питания. На iPhone система не даёт камере работать в фоне (поэтому там нет фото и видео), режим «В кармане» работает при открытом приложении, расписание только присылает напоминание, а громкость сирены системная — звук идёт в подключённые наушники.',
      'faq.q9': 'Как работает защита от выхватывания?',
      'faq.a9': 'Это функция Pro. Резкий рывок включает сирену сразу, без отсчёта, даже с выключенным экраном. Ходьба, бег и тренировки с телефоном в руке тревогу не поднимают — «Бег и спорт» помнит ритм между подходами. На Android защита работает, пока служба охраны запущена в фоне, на iPhone — пока PhoneGuard не выгружен из списка запущенных: охрану держит аудиосессия.',

      'download.badge': 'Основная охрана бесплатна',
      'download.title1': 'Оставьте телефон —',
      'download.title2': 'и не переживайте',
      'download.sub': 'Защитите его от чужих рук уже сегодня. Основная охрана бесплатна, рекламы и подписок нет.',
      'download.gpSmall': 'Доступно в',
      'download.gp': 'Google Play',
      'download.asSmall': 'Скоро в',
      'download.note': 'Android · iPhone · 14 языков · без рекламы',

      'footer.privacy': 'Политика конфиденциальности',
      'footer.contact': 'Написать нам',
      'footer.copy': '© 2026 Derdela · PhoneGuard',
      'footer.disclaimer': 'Google Play и App Store — товарные знаки Google LLC и Apple Inc. Ни одно приложение не может помешать выключить телефон — включите встроенный поиск устройства.'
    },

    en: {
      meta: {
        title: 'PhoneGuard — Anti-Theft Alarm for Android & iPhone',
        description: 'A loud siren if someone picks up your phone. Quiet cancel if it is put back. Only the owner can disarm it. Intruder photos and video, optional Telegram or webhook alerts. No ads, tracking or data collection.'
      },
      'a11y.skip': 'Skip to content',
      'brand.name': 'PhoneGuard',
      'brand.sub': 'Anti-theft alarm',
      'nav.aria': 'Main navigation',
      'nav.threat': 'Threat',
      'nav.features': 'Features',
      'nav.how': 'How it works',
      'nav.return': 'Quiet cancel',
      'nav.video': 'Video',
      'nav.alerts': 'Alerts',
      'nav.pro': 'Pro',
      'nav.privacy': 'Privacy',
      'nav.faq': 'FAQ',
      'nav.download': 'Download',
      'nav.menuOpen': 'Open menu',
      'nav.menuClose': 'Close menu',
      'a11y.top': 'Back to top',

      'hero.badge': 'Anti-theft protection · Android & iPhone',
      'hero.title1': 'Someone picks up your phone —',
      'hero.title2': 'loud siren.',
      'hero.sub': 'PhoneGuard turns your phone into a guarded object. A loud siren plays even in silent mode, and only you can stop it — with Face ID, fingerprint or your own PIN. Pro adds intruder photos from both cameras and Telegram alerts.',
      'hero.ctaPrimary': 'Get the app',
      'hero.ctaSecondary': 'How it works',
      'hero.point1': 'Core protection is free',
      'hero.point2': 'No ads or trackers',
      'hero.point3': 'Data stays on your phone',
      'hero.phoneTitle': 'PhoneGuard',
      'hero.phoneState': 'Armed',
      'hero.phoneHint': 'Your phone is guarded',
      'hero.phoneBtn': 'Disarm (Face ID)',
      'hero.chip1': 'Motion sensor: stillness',
      'hero.chip2': 'Siren even in silent mode',
      'hero.chip3': 'Only the owner can disarm it',
      'hero.chip4': 'Telegram alert if the phone is taken',

      'scene.modeTable': 'On a table',
      'scene.modePocket': 'In a pocket / bag',
      'scene.grace5': '5 s',
      'scene.graceHint': 'Put the phone back or unlock it, or the siren will go off',
      'scene.quietCancel': 'Quiet cancel',
      'scene.photoTitle': 'Photos (2)',
      'scene.proAndroid': 'Pro · Android',
      'scene.photoCaption': '09:41 · picked up from the table',
      'scene.photoNote': 'Stored only on the phone',
      'scene.shareBtn': 'Share',
      'scene.deleteAll': 'Delete all photos',
      'scene.alertTitle': 'Alert',
      'scene.tgBot': 'PhoneGuard bot',
      'scene.tgNow': 'now · delivered',
      'scene.tgMsgTitle': 'PhoneGuard alarm',
      'scene.tgReason': 'Phone picked up from the table',
      'scene.alertNote': 'To your Telegram or webhook',
      'scene.alertSwitch': 'Telegram alerts',
      'scene.logTitle': 'Alarm log',
      'scene.logMotion': 'picked up from the table',
      'scene.logSiren': 'siren 14 s',
      'scene.logCharger': 'charger unplugged',
      'scene.logDisarmed': 'disarmed after 4 s',
      'scene.logHeadphones': 'headphones disconnected',
      'scene.logDisarmed3': 'disarmed after 3 s',
      'scene.yesterday': 'yesterday',
      'scene.logReturned': 'put back in place',
      'scene.logReturnedFull': 'put back after 5 s',
      'scene.logQuiet': 'no siren · 5 s',
      'scene.logNote': 'Log stays on the phone',
      'scene.logClear': 'Clear log',
      'scene.logShowAll': 'Show all (12)',
      'scene.settingsTitle': 'Settings',
      'scene.setMode': 'Where is the phone',
      'scene.setSensitivity': 'Sensitivity',
      'scene.sensLow': 'Low',
      'scene.sensMedium': 'Medium',
      'scene.sensHigh': 'High',
      'scene.setGrace': 'Time to unlock',
      'scene.sec3': '3 s',
      'scene.sec5': '5 s',
      'scene.sec10': '10 s',
      'scene.sec20': '20 s',
      'scene.setDelay': 'Arming delay',
      'scene.setSound': 'Siren sound',
      'scene.setReturn': 'Quiet cancel',
      'scene.setCallPause': 'Pause during calls',
      'scene.findTitle': 'Find phone by clapping',
      'scene.findClap': 'Claps',
      'scene.findWhistle': 'Whistle',
      'scene.findHint': 'The microphone listens only for claps and whistles. Sound is never recorded or sent anywhere.',
      'scene.findListen': 'Listen',

      'ticker.1': 'Siren even in silent mode',
      'ticker.2': 'Owner-only disarm',
      'ticker.3': 'The guard works offline',
      'ticker.4': 'Quiet cancel when put back',
      'ticker.5': 'No ads or trackers',
      'ticker.6': 'Data stays on your phone',
      'ticker.7': 'Intruder photos and video',
      'ticker.8': 'Telegram and webhook alerts',
      'ticker.9': '14 interface languages',

      'threat.eyebrow': 'The threat',
      'threat.title': 'While you look away —',
      'threat.titleAccent': 'it’s already in someone else’s hands.',
      'threat.sub': 'A thief gives no warning. They simply pick the phone up from the table the second you turn away. PhoneGuard turns that second into a loud, bright, impossible-to-miss alarm.',
      'threat.vsBadge': 'Unprotected',
      'threat.vsBad': 'The phone slips quietly into someone else’s pocket. You find out when it’s already too late.',
      'threat.vsGoodBadge': 'With PhoneGuard',
      'threat.vsGood': 'A siren the whole floor can hear. The thief drops the phone and walks away with nothing.',
      'threat.timelineTitle': 'What happens when someone picks up your phone',
      'threat.s1time': '0.0 s',
      'threat.s1': 'A hand touches the phone — the motion sensor triggers',
      'threat.s2time': '0.3 s',
      'threat.s2': 'A short vibration: “Put it back”',
      'threat.s3time': '3–10 s',
      'threat.s3': 'Countdown to put it back or confirm it’s you',
      'threat.s4time': 'then',
      'threat.s4': 'Maximum-volume siren and an entry in the alarm log',
      'threat.cta': 'Try the live demo',

      'stats.1label': 'ads, accounts and trackers',
      'stats.2label': 'interface languages',
      'stats.3label': 'to confirm it’s really you',
      'stats.4label': 'platforms: Android & iPhone',

      'features.eyebrow': 'Features',
      'features.title': 'Everything you need so nobody can take your phone unnoticed',
      'features.sub': 'A loud siren, quiet cancel, intruder photos and video, Telegram alerts, an alarm log and snatch protection — all in one app that works without an internet connection.',
      'f.siren.title': 'Loud siren',
      'f.siren.text': 'Plays loudly even when the phone is in silent mode or Do Not Disturb is on. On Android — through the speaker at maximum volume; on iPhone the volume follows the system and sound goes to connected headphones. It stops only after the owner confirms it’s them.',
      'f.owner.title': 'Owner only',
      'f.owner.text': 'Disarm with Face ID, fingerprint or your own PIN. In strict mode the unlock code won’t help: someone could have watched you type it.',
      'f.modes.title': 'On the table and in your pocket',
      'f.modes.text': 'On a table, the siren goes off if the phone is picked up. In a pocket or bag — if it’s taken out. On iPhone pocket mode works while the app is open.',
      'f.proTag': 'Pro',
      'f.alerts.title': 'Telegram and webhook alerts',
      'f.alerts.text': 'On an alarm, a message goes to your Telegram bot or webhook; on Android also on a wrong lock screen code or fingerprint. Optionally with a map link. Telegram bot commands: /find, /siren, /stop, /location and /help. We have no server of our own; the address stays on your phone.',
      'f.alerts.link': 'See how an alert arrives',
      'f.photo.title': 'Intruder photos from both cameras',
      'f.photo.text': 'On Android, when the phone is picked up, the front camera captures the face and the rear camera the surroundings. Another shot can be taken on a wrong lock code or fingerprint. Photos stay in the app’s storage until you share them yourself. On iPhone the camera is unavailable in the background — an iOS limitation.',
      'f.video.title': '8-second video evidence',
      'f.video.text': 'On Android (Pro) the front camera records an 8-second clip on an alarm — with sound if you allow the microphone. The clip stays in the app’s storage until you share it yourself. On iPhone the camera is unavailable in the background, so there is no recording there.',
      'f.snatch.title': 'Snatch protection and “Running and sports”',
      'f.snatch.text': 'A sharp yank starts the siren at once, with no countdown, even with the screen off or locked. Walking, running and workouts with the phone in hand don’t trigger it, and “Running and sports” remembers your rhythm between sets. Works while the app runs in the background.',
      'f.profiles.title': 'Profiles: “Home”, “Office”, “Café”, “Pocket”',
      'f.profiles.text': 'One tap sets the mode, sensitivity, unlock time and arm delay. Strict mode, pause during calls and quiet cancel stay on. The active profile is highlighted until you change any setting by hand.',
      'f.profiles.home': 'Home',
      'f.profiles.office': 'Office',
      'f.profiles.cafe': 'Café',
      'f.profiles.pocket': 'Pocket',
      'f.autoprotect.title': 'Auto-protect',
      'f.autoprotect.text': 'After you disarm, the guard comes back on its own in 10, 30 or 60 seconds. A countdown is shown on screen and can be stopped with a button or turned off. The usual arm delay comes first so you can put the phone down. Off by default.',
      'f.autoprotect.ring': 'Until armed',
      'f.smart.title': 'Wi-Fi, night mode and low battery',
      'f.smart.text': 'Pro: an alarm if the Wi-Fi the phone was connected to at arming disappears. At night the siren and flash stay silent — the event goes to the log, photos are saved quietly and alerts go out as usual. When the battery drops to 15%, you get one notification.',
      'f.guard.title': 'Trusted place, schedule and SIM',
      'f.guard.text': 'Pro: within 150 m of a saved place, picking up the phone doesn’t trigger the alarm. The schedule arms the guard by itself on Android; on iPhone it only sends a reminder. Android also has a SIM-removal alarm and alerts when the phone is turned off and back on.',
      'f.sound.title': 'Custom siren, three built-in sounds and a flash',
      'f.sound.text': 'Choose “Wail”, “Two-tone” or “Pulse”, pick your own audio file (up to 10 MB, stored on the phone) — and turn on the strobe flash during an alarm.',
      'f.sound.aria': 'Siren sounds',
      'f.sound.wail': 'Wail',
      'f.sound.two': 'Two-tone',
      'f.sound.pulse': 'Pulse',
      'f.charger.title': 'Charger, headphones and battery',
      'f.charger.text': 'An alarm if the charger is unplugged or headphones disconnect. And when the battery reaches 80, 90 or 100%, you get a notification.',
      'f.pin.title': 'Your own PIN',
      'f.pin.text': 'Set a 4–8 digit PIN to disarm. You can change or remove it; after several wrong attempts entry is temporarily locked. In strict mode only fingerprint or face works.',
      'f.lang.title': '14 interface languages',
      'f.lang.text': 'Russian, English, Ukrainian, Spanish, Portuguese, German, French, Italian, Polish, Turkish, Kazakh, Arabic, Japanese and Chinese. Pick the language right inside the app.',
      'f.return.title': 'Quiet cancel',
      'f.return.text': 'Picked it up to check the time and put it back? If the phone returns to its place, no siren — just a short vibration.',
      'f.return.link': 'How it works',
      'f.clap.title': 'Clap to find',
      'f.clap.text': 'Lost your phone at home? Turn on listening and clap or whistle — it answers with a loud sound. Nothing is recorded.',
      'f.tap.title': 'One-tap arming',
      'f.tap.text': 'Quick Settings tile and widget on Android; Siri, Shortcuts, Action Button and widget on iPhone.',
      'f.log.title': 'Alarm log',
      'f.log.text': 'Every alarm in one list: when, why and how fast it was dismissed. Quiet returns, Wi-Fi loss, low battery and SIM events are here too.',
      'f.nofalse.title': 'No false alarms',
      'f.nofalse.text': 'The sensitivity test shows what will trigger an alarm without the siren. Incoming calls and vibration pause the guard.',
      'f.privacy.title': 'Only on your phone',
      'f.privacy.text': 'No accounts, ads or analytics. Photos and the alarm log are stored on your device and leave it only if you turn on alerts and set your own address.',

      'demo.eyebrow': 'How it works',
      'demo.title': 'Four steps to peace of mind',
      'demo.sub': 'Arm the guard, lock the screen and put the phone down. From there it watches the motion sensors itself. Tap the buttons to see how it works.',
      'demo.step1.title': 'Arm the guard',
      'demo.step1.text': 'One tap in the app, from the tile or the widget. In 5–20 seconds the phone becomes guarded.',
      'demo.step2.title': 'Put the phone down',
      'demo.step2.text': 'You can lock the screen. While the phone lies still, the app keeps an eye on the sensors.',
      'demo.step3.title': 'You get a heads-up',
      'demo.step3.text': 'The phone is picked up — a short vibration and a 3, 5 or 10 second countdown. Put it back or confirm it’s you.',
      'demo.step4.title': 'Siren',
      'demo.step4.text': 'No confirmation — a loud siren that won’t stop until the owner disarms it.',
      'demo.btnThief': 'Scenario: picked up and taken',
      'demo.btnReturn': 'Scenario: picked up and returned',
      'demo.btnReset': 'Reset',
      'demo.hint': 'Silent demonstration',
      'demo.live': 'Live demo',
      'demo.appTitle': 'PhoneGuard',
      'demo.off': 'Off',
      'demo.offHint': 'Guard is off',
      'demo.armed': 'Armed',
      'demo.armedHint': 'Your phone is guarded',
      'demo.graceHint': 'Put the phone back or unlock it, or the siren will go off',
      'demo.alarm': 'ALARM',
      'demo.alarmHint': 'Confirm it’s you to turn it off',
      'demo.armBtn': 'Arm the guard',
      'demo.disarmBtn': 'Disarm (Face ID)',
      'demo.statusOff': 'Press the button to arm the guard',
      'demo.statusArming': 'Arming…',
      'demo.statusArmed': 'Guard is on. The phone is lying still.',
      'demo.statusPickup': 'The phone was picked up — countdown running. Put it back.',
      'demo.statusAlarm': 'Alarm! The siren plays until the owner confirms it’s them.',
      'demo.statusReturned': 'The phone was put back — no siren, and the guard is on again.',
      'demo.statusDisarmed': 'You confirmed it’s you. Guard is off.',
      'demo.toastArmed': 'Guard armed',
      'demo.toastDisarmed': 'Guard disarmed',
      'demo.toastReturned': 'Back in place — no siren',
      'demo.tabsAria': 'App screens',
      'demo.tabGuard': 'Guard',
      'demo.tabPhotos': 'Photos',
      'demo.tabLog': 'Log',
      'demo.tabSettings': 'Settings',
      'demo.tabFind': 'Find',

      'return.eyebrow': 'New in 1.1',
      'return.title': 'Picked it up to check the time and put it back? No siren.',
      'return.sub': 'If the phone is lifted but placed back within a couple of seconds and lies still, the guard quietly returns and a note appears in the log. It prevents false alarms without helping a thief.',
      'return.rule1.title': 'Put back — stay quiet',
      'return.rule1.text': '5 seconds of stillness in the original position — no siren, and the “intruder” photo is deleted.',
      'return.rule2.title': 'Carried away or held — siren',
      'return.rule2.text': 'While the phone is in someone’s hand or on the move, stillness doesn’t count. You can only put it back within the first 4 seconds.',
      'return.rule3.title': 'Tried to unlock — siren',
      'return.rule3.text': 'A wrong code, a fingerprint or an unlocked screen cancels the quiet cancel.',
      'return.rule4.title': 'Again — no sooner than 5 minutes',
      'return.rule4.text': 'After a quiet cancel the phone is guarded again right away, and another quiet cancel is temporarily unavailable.',
      'return.scenario': 'Scenario: picked up to check the time',
      'return.t0': '0 s — phone picked up',
      'return.t1': '1 s — put back in place',
      'return.t6': '6 s — guard is on again, no siren',
      'return.logLine': 'picked up from table · returned to place in 5 s',
      'return.toggleLabel': 'Cancel if put back in place',
      'return.pill': 'Siren stayed silent',

      'video.eyebrow': 'Video',
      'video.title': 'See the phone guard itself',
      'video.sub': 'A short clip from a real phone: guard armed, phone on the table, someone picks it up — countdown, siren and the owner disarming it.',
      'video.b1': 'The guard runs in the background — notification always on screen',
      'video.b2': 'Phone picked up — countdown starts',
      'video.b3': 'Siren even on silent',
      'video.b4': 'Disarm with fingerprint or face',
      'video.note': '28 seconds · recorded on a real phone',
      'video.fallback': 'Your browser does not support video.',
      'video.badge': 'Real footage',

      'pro.eyebrow': 'Pro',
      'pro.title': 'More protection — one time, yours forever',
      'pro.sub': 'Core protection is free. Pro unlocks extra features with a one-time purchase in Google Play or the App Store. No subscription and no hidden charges.',
      'free.title': 'Free',
      'free.tag': 'Core protection',
      'free.price': 'forever',
      'free.f1': 'Loud siren even in silent mode',
      'free.f2': 'Disarm with Face ID, fingerprint or your own PIN',
      'free.f3': '“On the table” and “In pocket / bag” modes',
      'free.f4': 'Quiet cancel if the phone is put back',
      'free.f5': 'Alarm log, delay and sensitivity',
      'free.f6': 'Find your phone by clapping or whistling',
      'free.f7': '14 languages and in-app language selection',
      'free.f8': 'Sensitivity test without the siren and pause during calls',
      'free.f9': 'Profiles “Home”, “Office”, “Café” and “Pocket”',
      'pro.badge': 'One-time · no subscription',
      'pro.tag': 'Extra features',
      'pro.f1': 'Snatch protection and “Running and sports” mode',
      'pro.f2': 'Wi-Fi alarm, night quiet mode without the siren and low-battery alert',
      'pro.f3': 'Trusted place (150 m), schedule and Telegram commands; SIM and power on Android',
      'pro.f4': 'Three built-in siren sounds (“Wail”, “Two-tone”, “Pulse”) and your own audio file',
      'pro.f5': 'Strobe flash during an alarm',
      'pro.f6': 'Alarm when the charger or headphones are unplugged; charge alerts at 80, 90 or 100%',
      'pro.f7': 'Photos from both cameras and on a wrong code or fingerprint (Android)',
      'pro.f8': '8-second video evidence with sound from the front camera (Android)',
      'pro.f9': 'Telegram or webhook alerts; location as a map link',
      'pro.f10': 'Auto-protect: the guard arms again in 10, 30 or 60 seconds',
      'pro.cta': 'Buy on Google Play',
      'pro.note': 'Photos and video are stored only on the phone and are shared only when you press “Share”. Alerts go only to your own address and only if you enable them. On iPhone there is no background camera — only the siren sound.',

      'alerts.eyebrow': 'Alerts · Pro',
      'alerts.title': 'Phone picked up — you’ll know wherever you are',
      'alerts.sub': 'A Pro feature: on an alarm, the app sends a message to your Telegram bot or webhook; on Android also on a wrong lock screen code or fingerprint. The configured Telegram bot accepts the commands /find, /siren, /stop, /location and /help. With location enabled, the message includes a map link with coordinates.',
      'alerts.tabAria': 'Alert channel',
      'alerts.tabTelegram': 'Telegram',
      'alerts.tabWebhook': 'Webhook',
      'alerts.live': 'Demo',
      'alerts.botName': 'PhoneGuard bot',
      'alerts.botStatus': 'just now',
      'alerts.msgTitle': 'PhoneGuard alarm',
      'alerts.reasonMotion': 'Phone picked up from the table',
      'alerts.reasonCharger': 'Charger unplugged',
      'alerts.reasonWrong': 'Wrong lock screen code',
      'alerts.placeLabel': 'Location:',
      'alerts.webhookUrl': 'https://your-server/alert',
      'alerts.triggersLabel': 'Pick an alarm reason',
      'alerts.triggersAria': 'Alarm reasons',
      'alerts.tapMotion': 'Phone picked up',
      'alerts.tapCharger': 'Charger unplugged',
      'alerts.tapWrong': 'Wrong code',
      'alerts.hint': 'Tap a reason — the message and request update.',
      'alerts.p1': 'A Telegram bot or a webhook — your choice, you can set both. The Telegram bot accepts /find, /siren, /stop, /location and /help.',
      'alerts.p2': 'The message states why: phone picked up, charger or headphones disconnected; on Android also a wrong code or fingerprint.',
      'alerts.p3': 'Location is opt-in and needs permission. Without it the alert is sent without coordinates.',
      'alerts.p4': 'Off by default, Pro only. Data goes to your own address; we have no server.',
      'alerts.note': 'Alerts work while the phone is online. In the Telegram bot, commands /find (8-second signal), /siren (up to 60 s), /stop, /location and /help are accepted only from the specified chat; while the guard is armed, the app checks the bot every 8 seconds. You cannot disarm the guard or erase data via Telegram. In release builds the webhook must use HTTPS; Telegram goes through the official Bot API.',

      'privacy.eyebrow': 'Privacy',
      'privacy.title': 'No spying. Just protection.',
      'privacy.sub': 'Our promise is simple: the app runs on your phone and does not collect data. No accounts, no ads, no analytics.',
      'privacy.p1': 'The internet is used to buy Pro and — only if you choose — for Telegram or webhook alerts. We have no server of our own.',
      'privacy.p2': 'The microphone listens for claps and whistles, and on Android records sound for video evidence — only if you enable video and allow the microphone.',
      'privacy.p3': 'Photos, video and the alarm log are stored in your device’s memory.',
      'privacy.p4': 'The camera and video (Android), location and the Wi-Fi alarm are opt-in only and off by default.',
      'privacy.link': 'Privacy policy',
      'privacy.center': 'Phone only',
      'privacy.d1': 'Cloud',
      'privacy.d2': 'Trackers',
      'privacy.d3': 'Ads',

      'limits.eyebrow': 'Honest limits',
      'limits.title': 'What the phone OS won’t let any app do',
      'limits.sub': 'Both versions sound the siren when someone picks up your phone. Some features depend on Android and iOS — here is the honest table, with no fine print.',
      'limits.colWhat': 'Feature',
      'limits.colIos': 'iPhone',
      'limits.colAndroid': 'Android',
      'limits.r1q': 'Turning the phone off',
      'limits.r1ios': 'The alarm can’t stop someone from turning the phone off. Turn on Find My and Stolen Device Protection.',
      'limits.r1and': 'The alarm can’t stop someone from turning the phone off. Turn on Theft Protection and Find My Device.',
      'limits.r2q': 'Camera and video in the background',
      'limits.r2ios': 'Not available: no intruder photos or video; the camera works only while the app is open.',
      'limits.r2and': 'Works in Pro: photos from both cameras and an 8-second video with sound while the alarm is armed.',
      'limits.r3q': 'Pocket mode',
      'limits.r3ios': 'Works while the app is open and not suspended.',
      'limits.r3and': 'Works with the screen off in a background service.',
      'limits.r4q': 'Siren volume',
      'limits.r4ios': 'System volume; sound goes to connected headphones.',
      'limits.r4and': 'The siren overrides silent mode and Do Not Disturb with your permission.',
      'limits.r5q': 'Schedule',
      'limits.r5ios': 'Reminder only: iOS doesn’t launch apps in the background.',
      'limits.r5and': 'Arms the alarm by itself; if the system blocks the launch, it sends a reminder.',
      'limits.r6q': 'SIM and power',
      'limits.r6ios': 'No SIM-removal alarm; the app won’t know the phone was turned off.',
      'limits.r6and': 'SIM-removal alarm, alerts on power off and after power on (Pro).',
      'limits.r7q': 'Keep the guard awake',
      'limits.r7ios': 'Don’t swipe the app away from the app switcher: the audio session keeps the guard alive.',
      'limits.r7and': 'Don’t dismiss the guard notification; exclude the app from battery optimization.',
      'limits.r8q': 'Snatch protection',
      'limits.r8ios': 'Works in Pro while PhoneGuard is running and not swiped away: the audio session keeps the guard alive.',
      'limits.r8and': 'Works in Pro even with the screen off and locked.',
      'limits.r9q': 'Wi-Fi, night mode and trusted place',
      'limits.r9ios': 'Wi-Fi alarm, night mode and trusted place (150 m) — in Pro while the app stays alive in the background; the schedule only reminds.',
      'limits.r9and': 'Wi-Fi alarm, night quiet mode without the siren, low-battery alert and trusted place (150 m) — in Pro.',

      'faq.eyebrow': 'FAQ',
      'faq.title': 'Frequently asked questions',
      'faq.q1': 'Can the app stop someone from turning the phone off?',
      'faq.a1': 'No app can do that. So turn on the built-in protection: Find My Device (Google) helps on Android, and Find My helps on iPhone. Together with PhoneGuard that’s solid protection.',
      'faq.q2': 'What if the phone rings or a notification arrives?',
      'faq.a2': 'During a call the guard pauses itself so vibration doesn’t trigger a false alarm. After the call the guard turns back on.',
      'faq.q3': 'Why does the siren play even when the phone is on silent?',
      'faq.a3': 'That’s its main job. On Android the app temporarily raises the alarm volume and bypasses Do Not Disturb, then restores your settings after disarming. On iPhone the siren plays through an audio session in silent mode too, but volume stays system-controlled and sound goes to connected headphones.',
      'faq.q4': 'What happens to the intruder photos and video?',
      'faq.a4': 'On Android (Pro) photos and the 8-second clip are taken only if you turned those features on yourself. They are stored in the app’s private storage on the phone and are never sent anywhere until you press “Share”. The clip records sound only if the microphone is allowed; otherwise it is silent. If an alarm is quietly cancelled, the photo and clip are deleted. On iPhone the system does not allow the camera to work in the background, so there are no such photos or video.',
      'faq.q5': 'Does the app need an internet connection?',
      'faq.a5': 'Not for guarding itself: the siren, sensors and log work on the device. The internet is needed by the app store to buy Pro and, if you enable Telegram or webhook alerts, to send them.',
      'faq.q6': 'Which languages does the app support?',
      'faq.a6': '14 languages: Russian, English, Ukrainian, Spanish, Portuguese, German, French, Italian, Polish, Turkish, Kazakh, Arabic, Japanese and Chinese.',
      'faq.q7': 'How do Telegram and webhook alerts work?',
      'faq.a7': 'This is a Pro feature, off by default. You enter your own Telegram bot token and chat ID or your webhook URL (HTTPS in release builds), and on an alarm the app sends a message there; on Android also on a wrong lock screen code or fingerprint. The Telegram bot accepts the commands /find, /siren, /stop, /location and /help only from the specified chat, and while the guard is armed the app checks the bot every 8 seconds. If “Add location” is on and permission is granted, a map link with coordinates is added. The app has no server of its own; the address stays on your phone.',
      'faq.q8': 'What is different between Android and iPhone?',
      'faq.a8': 'Core protection, quiet cancel, snatch protection, Wi-Fi alarm, night mode, low-battery alert and trusted place are available on both platforms. Android additionally has photos from both cameras, photos on a wrong code and 8-second video evidence (Pro), full pocket mode with the screen locked, a schedule that arms the guard by itself and SIM/power alarms. On iPhone the system does not allow the camera in the background (so there are no photos or video), “In pocket” works while the app is open, the schedule only sends a reminder, and siren volume follows the system — sound goes to connected headphones.',
      'faq.q9': 'How does snatch protection work?',
      'faq.a9': 'It is a Pro feature. A sharp yank starts the siren at once, with no countdown, even with the screen off. Walking, running and workouts with the phone in hand don’t trigger it — “Running and sports” remembers your rhythm between sets. On Android it works while the guard service runs in the background; on iPhone while PhoneGuard is not swiped away from the app switcher: the audio session keeps the guard alive.',

      'download.badge': 'Core protection is free',
      'download.title1': 'Leave your phone —',
      'download.title2': 'and relax',
      'download.sub': 'Protect it from other hands today. Core protection is free, with no ads or subscriptions.',
      'download.gpSmall': 'Get it on',
      'download.gp': 'Google Play',
      'download.asSmall': 'Coming soon to',
      'download.note': 'Android · iPhone · 14 languages · no ads',

      'footer.privacy': 'Privacy policy',
      'footer.contact': 'Contact us',
      'footer.copy': '© 2026 Derdela · PhoneGuard',
      'footer.disclaimer': 'Google Play and App Store are trademarks of Google LLC and Apple Inc. No app can stop someone from turning your phone off — enable the built-in device finder.'
    }
  };

  var STORAGE_KEY = 'pg-landing-lang';

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* приватный режим или file:// — просто игнорируем */
    }
  }

  function pickInitialLang() {
    var queryLang = null;
    try {
      queryLang = new URLSearchParams(window.location.search).get('lang');
    } catch (e) {
      queryLang = null;
    }
    if (queryLang && I18N[queryLang]) return queryLang;

    var saved = safeStorageGet(STORAGE_KEY);
    if (saved && I18N[saved]) return saved;

    var navLang = (navigator.language || 'ru').toLowerCase();
    return navLang.indexOf('ru') === 0 || navLang.indexOf('uk') === 0 || navLang.indexOf('be') === 0 || navLang.indexOf('kk') === 0
      ? 'ru'
      : 'en';
  }

  var currentLang = pickInitialLang();

  function t(key) {
    var pack = I18N[currentLang] || I18N.ru;
    return Object.prototype.hasOwnProperty.call(pack, key) ? pack[key] : key;
  }

  /* ── Элементы страницы ─────────────────────────────── */

  var i18nNodes = document.querySelectorAll('[data-i18n]');
  var i18nAriaNodes = document.querySelectorAll('[data-i18n-aria-label]');
  var langButtons = document.querySelectorAll('[data-lang-btn]');
  var metaDescription = document.querySelector('meta[name="description"]');
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var ogDescription = document.querySelector('meta[property="og:description"]');
  var videoNodes = document.querySelectorAll('.demo-video');

  var nav = document.getElementById('nav');

  /* ── Демо-телефон ──────────────────────────────────── */

  var demoPhone = document.getElementById('demoPhone');
  var demoCount = document.getElementById('demoCount');
  var demoToast = document.getElementById('demoToast');
  var demoStatus = document.getElementById('demoStatus');
  var demoAppBtn = document.getElementById('demoAppBtn');
  var demoThiefBtn = document.getElementById('demoThief');
  var demoReturnBtn = document.getElementById('demoReturn');
  var demoResetBtn = document.getElementById('demoReset');
  var demoSteps = Array.prototype.slice.call(document.querySelectorAll('#demoSteps .step'));
  var demoWrap = demoPhone ? demoPhone.closest('.how-phone-wrap') : null;
  var demoTabs = Array.prototype.slice.call(document.querySelectorAll('[data-demo-tab]'));
  var demoPanels = Array.prototype.slice.call(document.querySelectorAll('[data-demo-panel]'));
  var demoScene = 'guard';

  var currentState = 'off';
  var statusKey = 'demo.statusOff';
  var toastKey = null;
  var scenarioTimers = [];
  var graceInterval = null;
  var toastTimer = null;
  var isArming = false;

  function renderDemoScene(scene) {
    demoScene = scene;
    if (demoPhone) demoPhone.setAttribute('data-demo-scene', scene);
    if (demoWrap) demoWrap.setAttribute('data-scene', scene);
    demoPanels.forEach(function (panel) {
      panel.classList.toggle('is-active', panel.getAttribute('data-demo-panel') === scene);
    });
    demoTabs.forEach(function (tab) {
      var active = tab.getAttribute('data-demo-tab') === scene;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });
  }

  function setDemoScene(scene) {
    if (!scene || scene === demoScene) return;
    if (demoScene === 'guard') resetDemo();
    renderDemoScene(scene);
  }

  renderDemoScene('guard');

  demoTabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      setDemoScene(tab.getAttribute('data-demo-tab'));
    });
    tab.addEventListener('keydown', function (event) {
      var next = -1;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % demoTabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + demoTabs.length) % demoTabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = demoTabs.length - 1;
      if (next < 0) return;
      event.preventDefault();
      setDemoScene(demoTabs[next].getAttribute('data-demo-tab'));
      demoTabs[next].focus();
    });
  });

  function setStatus(key) {
    statusKey = key;
    if (demoStatus) demoStatus.textContent = t(key);
  }

  function hideToast() {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    toastKey = null;
    if (demoToast) demoToast.classList.remove('is-visible');
  }

  function showToast(key, duration) {
    if (!demoToast) return;
    hideToast();
    toastKey = key;
    demoToast.textContent = t(key);
    demoToast.classList.add('is-visible');
    toastTimer = setTimeout(function () {
      demoToast.classList.remove('is-visible');
      toastKey = null;
      toastTimer = null;
    }, duration || 1800);
  }

  function clearScenario() {
    scenarioTimers.forEach(function (id) {
      clearTimeout(id);
    });
    scenarioTimers = [];
    if (graceInterval) {
      clearInterval(graceInterval);
      graceInterval = null;
    }
    isArming = false;
  }

  function later(fn, ms) {
    var id = setTimeout(fn, ms);
    scenarioTimers.push(id);
    return id;
  }

  function setState(next) {
    currentState = next;
    if (demoPhone) demoPhone.setAttribute('data-state', next);
    if (demoWrap) demoWrap.setAttribute('data-state', next);
    updateActiveStep();
  }

  function updateActiveStep() {
    var index = 0;
    if (currentState === 'armed') index = 1;
    else if (currentState === 'grace') index = 2;
    else if (currentState === 'alarm') index = 3;
    else if (isArming) index = 0;
    demoSteps.forEach(function (step, i) {
      step.classList.toggle('is-active', i === index);
    });
  }

  function setGraceProgress(left, total) {
    if (!demoPhone) return;
    var ratio = total > 0 ? Math.max(0, Math.min(1, left / total)) : 0;
    demoPhone.style.setProperty('--grace-progress', (360 * ratio).toFixed(1) + 'deg');
  }

  function startGrace(seconds, onFinish) {
    setState('grace');
    var total = seconds;
    var left = seconds;
    if (demoCount) demoCount.textContent = String(left);
    setGraceProgress(left, total);
    setStatus('demo.statusPickup');
    if (graceInterval) clearInterval(graceInterval);
    graceInterval = setInterval(function () {
      left -= 1;
      if (left > 0) {
        if (demoCount) demoCount.textContent = String(left);
        setGraceProgress(left, total);
      } else {
        clearInterval(graceInterval);
        graceInterval = null;
        if (demoCount) demoCount.textContent = '0';
        setGraceProgress(0, total);
        if (onFinish) onFinish();
      }
    }, 1000);
  }

  function armGuardFromButton() {
    if (currentState !== 'off' || isArming) return;
    clearScenario();
    hideToast();
    isArming = true;
    updateActiveStep();
    setStatus('demo.statusArming');
    later(function () {
      isArming = false;
      setState('armed');
      setStatus('demo.statusArmed');
      showToast('demo.toastArmed');
    }, 700);
  }

  function disarmGuard() {
    clearScenario();
    setState('off');
    setStatus('demo.statusDisarmed');
    showToast('demo.toastDisarmed');
  }

  function resetDemo() {
    clearScenario();
    hideToast();
    setState('off');
    if (demoCount) demoCount.textContent = '5';
    setGraceProgress(5, 5);
    setStatus('demo.statusOff');
  }

  function runThiefScenario() {
    setDemoScene('guard');
    clearScenario();
    hideToast();
    setState('armed');
    setStatus('demo.statusArmed');
    later(function () {
      startGrace(5, function () {
        setState('alarm');
        setStatus('demo.statusAlarm');
      });
    }, 1100);
  }

  function runReturnScenario() {
    setDemoScene('guard');
    clearScenario();
    hideToast();
    setState('armed');
    setStatus('demo.statusArmed');
    later(function () {
      startGrace(5, function () {});
      later(function () {
        if (graceInterval) {
          clearInterval(graceInterval);
          graceInterval = null;
        }
        if (demoCount) demoCount.textContent = '5';
        setState('armed');
        setStatus('demo.statusReturned');
        showToast('demo.toastReturned', 2600);
      }, 1600);
    }, 1100);
  }

  if (demoAppBtn) {
    demoAppBtn.addEventListener('click', function () {
      if (currentState === 'off') armGuardFromButton();
      else disarmGuard();
    });
  }

  if (demoThiefBtn) demoThiefBtn.addEventListener('click', runThiefScenario);
  if (demoReturnBtn) demoReturnBtn.addEventListener('click', runReturnScenario);
  if (demoResetBtn) demoResetBtn.addEventListener('click', function () {
    setDemoScene('guard');
    resetDemo();
  });

  /* ── Язык ──────────────────────────────────────────── */

  function applyLang(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    var pack = I18N[lang];
    document.title = pack.meta.title;
    if (metaDescription) metaDescription.setAttribute('content', pack.meta.description);
    if (ogTitle) ogTitle.setAttribute('content', pack.meta.title);
    if (ogDescription) ogDescription.setAttribute('content', pack.meta.description);

    i18nNodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(pack, key)) {
        node.textContent = pack[key];
      }
    });

    i18nAriaNodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n-aria-label');
      if (Object.prototype.hasOwnProperty.call(pack, key)) {
        node.setAttribute('aria-label', pack[key]);
      }
    });

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === lang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    videoNodes.forEach(function (video) {
      var match = video.getAttribute('data-video-lang') === lang;
      if (!match && !video.paused) video.pause();
      video.hidden = !match;
    });

    if (demoStatus) demoStatus.textContent = t(statusKey);
    if (demoToast && toastKey) demoToast.textContent = t(toastKey);
    renderAlertDemo(false);

    safeStorageSet(STORAGE_KEY, lang);
    applyLangToLinks(lang);
    syncMenuLabel();
  }

  /* Ссылки на страницу политики: при английском языке открываем английскую половину страницы */
  function applyLangToLinks(lang) {
    document.querySelectorAll('a[href^="privacy.html"]').forEach(function (link) {
      var base = link.getAttribute('href').split('#')[0];
      link.setAttribute('href', lang === 'en' ? base + '#en' : base + '#ru');
    });
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang-btn');
      if (lang === currentLang) return;
      applyLang(lang);
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      } catch (e) {
        /* file:// в некоторых браузерах — не критично */
      }
    });
  });

  /* ── Появление блоков при прокрутке ────────────────── */

  var revealNodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  if ('IntersectionObserver' in window && revealNodes.length) {
    var groups = new Map();
    revealNodes.forEach(function (node) {
      var parent = node.parentElement;
      var index = groups.get(parent) || 0;
      groups.set(parent, index + 1);
      node.style.setProperty('--reveal-delay', Math.min(index * 70, 280) + 'ms');
    });

    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealNodes.forEach(function (node) {
      revealObserver.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add('is-in');
    });
  }

  /* ── Шапка и FAQ ───────────────────────────────────── */

  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  /* ── Меню разделов на планшетах и телефонах ─────────── */

  var navBurger = document.getElementById('navBurger');
  var navMenu = document.getElementById('navMenu');
  var navScrim = document.getElementById('navScrim');
  var menuOpen = false;

  function syncMenuLabel() {
    if (!navBurger) return;
    navBurger.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
    navBurger.setAttribute('aria-label', t(menuOpen ? 'nav.menuClose' : 'nav.menuOpen'));
  }

  function setMenu(open) {
    menuOpen = !!open;
    if (nav) nav.classList.toggle('is-menu-open', menuOpen);
    if (navScrim) navScrim.classList.toggle('is-visible', menuOpen);
    document.body.classList.toggle('menu-open', menuOpen);
    syncMenuLabel();
  }

  if (navBurger) {
    navBurger.addEventListener('click', function () {
      setMenu(!menuOpen);
    });
  }

  if (navScrim) {
    navScrim.addEventListener('click', function () {
      setMenu(false);
    });
  }

  if (navMenu) {
    navMenu.addEventListener('click', function (event) {
      var link = event.target && event.target.closest ? event.target.closest('a') : null;
      if (link) setMenu(false);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenu(false);
      if (navBurger) navBurger.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 1199 && menuOpen) setMenu(false);
  });

  /* ── Прогресс прокрутки и кнопка «наверх» ─────────── */

  var docEl = document.documentElement;
  var toTop = document.getElementById('toTop');
  var REDUCED_MOTION = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var FINE_POINTER = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  var scrollTicking = false;

  function updateScrollUI() {
    scrollTicking = false;
    var max = docEl.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    docEl.style.setProperty('--scroll', ratio.toFixed(4));
    var visible = window.scrollY > 520;
    if (toTop) {
      toTop.classList.toggle('is-visible', visible);
      toTop.setAttribute('tabindex', visible ? '0' : '-1');
    }
  }

  function requestScrollUI() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener('scroll', requestScrollUI, { passive: true });
  window.addEventListener('resize', requestScrollUI);
  updateScrollUI();

  /* ── Подсветка активного пункта меню ───────────────── */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));

  if ('IntersectionObserver' in window && navLinks.length) {
    var linkSections = [];
    navLinks.forEach(function (link) {
      var section = document.querySelector(link.getAttribute('href'));
      if (section) linkSections.push(section);
    });

    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var hash = '#' + entry.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === hash);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    linkSections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ── Анимированные счётчики статистики ─────────────── */

  var countNodes = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));

  if ('IntersectionObserver' in window && countNodes.length && !REDUCED_MOTION) {
    var countObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var node = entry.target;
        observer.unobserve(node);
        var target = parseFloat(node.getAttribute('data-count'));
        if (isNaN(target)) return;
        var startTime = null;
        var duration = 1100;
        function step(now) {
          if (startTime === null) startTime = now;
          var progress = Math.min(1, (now - startTime) / duration);
          var eased = 1 - Math.pow(1 - progress, 3);
          node.textContent = String(Math.round(target * eased));
          if (progress < 1) window.requestAnimationFrame(step);
        }
        node.textContent = '0';
        window.requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });

    countNodes.forEach(function (node) {
      countObserver.observe(node);
    });
  }

  /* ── Анимация таймлайна тихой отмены ───────────────── */

  var timelineCard = document.querySelector('.timeline-card');

  if (timelineCard) {
    if ('IntersectionObserver' in window) {
      var timelineObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            timelineCard.classList.add('is-playing');
            observer.disconnect();
          }
        });
      }, { threshold: 0.35 });
      timelineObserver.observe(timelineCard);
    } else {
      timelineCard.classList.add('is-playing');
    }
  }

  /* ── Демонстрация оповещений и выбор звука сирены ──── */

  var alertStage = document.getElementById('alertStage');
  var alertReason = document.getElementById('alertReason');
  var alertWebhookBody = document.getElementById('alertWebhookBody');
  var alertTriggerKeys = {
    motion: 'alerts.reasonMotion',
    charger: 'alerts.reasonCharger',
    wrong: 'alerts.reasonWrong'
  };
  var currentAlertTrigger = 'motion';
  var alertTypingTimer = 0;
  var alertSentTimer = 0;
  var alertTriggerButtons = Array.prototype.slice.call(document.querySelectorAll('[data-alert-trigger]'));
  var alertViewButtons = Array.prototype.slice.call(document.querySelectorAll('[data-alert-view]'));
  var alertViewPanels = Array.prototype.slice.call(document.querySelectorAll('[data-alert-panel]'));

  function updateAlertText() {
    var key = alertTriggerKeys[currentAlertTrigger] || alertTriggerKeys.motion;
    if (alertReason) {
      alertReason.setAttribute('data-i18n', key);
      alertReason.textContent = t(key);
    }
    if (alertWebhookBody) {
      var payload = {
        title: t('alerts.msgTitle'),
        reason: t(key),
        text: t('alerts.msgTitle') + ': ' + t(key),
        lat: 55.7558,
        lng: 37.6173
      };
      alertWebhookBody.textContent = JSON.stringify(payload, null, 2);
    }
  }

  function renderAlertDemo(animate) {
    if (!alertStage) return;
    if (!animate) {
      updateAlertText();
      return;
    }
    if (alertTypingTimer) window.clearTimeout(alertTypingTimer);
    if (alertSentTimer) window.clearTimeout(alertSentTimer);
    alertStage.classList.remove('is-sent');
    alertStage.classList.add('is-typing');
    var delay = REDUCED_MOTION ? 80 : 420;
    alertTypingTimer = window.setTimeout(function () {
      updateAlertText();
      alertStage.classList.remove('is-typing');
      alertStage.classList.add('is-sent');
      alertSentTimer = window.setTimeout(function () {
        alertStage.classList.remove('is-sent');
      }, 900);
    }, delay);
  }

  alertTriggerButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      if (!alertStage) return;
      var trigger = button.getAttribute('data-alert-trigger') || 'motion';
      currentAlertTrigger = trigger;
      alertStage.setAttribute('data-trigger', trigger);
      alertTriggerButtons.forEach(function (other) {
        var active = other === button;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderAlertDemo(true);
    });
  });

  alertViewButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var view = button.getAttribute('data-alert-view');
      alertViewButtons.forEach(function (other) {
        var active = other === button;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      alertViewPanels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-alert-panel') !== view;
      });
    });
  });

  var soundDemo = document.getElementById('soundDemo');

  if (soundDemo) {
    var soundButtons = Array.prototype.slice.call(soundDemo.querySelectorAll('[data-sound-btn]'));
    soundButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var sound = button.getAttribute('data-sound-btn') || 'wail';
        soundDemo.setAttribute('data-sound', sound);
        soundButtons.forEach(function (other) {
          var active = other === button;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });
  }

  /* ── Наклон карточек и магнитные кнопки ─────────────── */

  if (FINE_POINTER && !REDUCED_MOTION) {
    Array.prototype.slice.call(document.querySelectorAll('.card')).forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var px = (event.clientX - rect.left) / rect.width - 0.5;
        var py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--cry', (px * 6).toFixed(2) + 'deg');
        card.style.setProperty('--crx', (-py * 6).toFixed(2) + 'deg');
        card.style.setProperty('--shx', (-px * 22).toFixed(1) + 'px');
        card.style.setProperty('--shy', (-py * 18).toFixed(1) + 'px');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--cry', '0deg');
        card.style.setProperty('--crx', '0deg');
        card.style.setProperty('--shx', '0px');
        card.style.setProperty('--shy', '0px');
      });
    });

    Array.prototype.slice.call(document.querySelectorAll('.plan, .download-card, .alert-device, .demo-phone-tilt, .video-shell, .threat-card, .privacy-card, .timeline-card')).forEach(function (block) {
      var isScene = block.classList.contains('demo-phone-tilt') || block.classList.contains('video-shell');
      var isLarge = block.classList.contains('plan') || block.classList.contains('threat-card') || block.classList.contains('privacy-card') || block.classList.contains('timeline-card');
      var factor = isScene ? 4.2 : (isLarge ? 2.8 : 3.2);
      block.addEventListener('pointermove', function (event) {
        var rect = block.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var px = (event.clientX - rect.left) / rect.width - 0.5;
        var py = (event.clientY - rect.top) / rect.height - 0.5;
        block.style.setProperty('--cry', (px * factor).toFixed(2) + 'deg');
        block.style.setProperty('--crx', (-py * factor).toFixed(2) + 'deg');
        if (isScene) {
          block.style.setProperty('--glare-x', (68 + px * 70).toFixed(1) + '%');
          block.style.setProperty('--glare-y', (8 + py * 70).toFixed(1) + '%');
        }
      });
      block.addEventListener('pointerleave', function () {
        block.style.setProperty('--cry', '0deg');
        block.style.setProperty('--crx', '0deg');
        if (isScene) {
          block.style.setProperty('--glare-x', '68%');
          block.style.setProperty('--glare-y', '8%');
        }
      });
    });

    Array.prototype.slice.call(document.querySelectorAll('.btn-primary, .store-btn')).forEach(function (node) {
      if (node.classList.contains('is-soon')) return;
      node.addEventListener('pointermove', function (event) {
        var rect = node.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var mx = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        var my = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
        node.style.setProperty('--mag-x', mx.toFixed(2) + 'px');
        node.style.setProperty('--mag-y', my.toFixed(2) + 'px');
      });
      node.addEventListener('pointerleave', function () {
        node.style.removeProperty('--mag-x');
        node.style.removeProperty('--mag-y');
      });
    });
  }

  /* ── Свечение курсора и подсветка карточек ─────────── */

  var cursorGlow = document.getElementById('cursorGlow');
  var spotSelector = '.card, .threat-card, .timeline-card, .plan, .privacy-card, .download-card';

  if (FINE_POINTER && !REDUCED_MOTION) {
    var pointerRaf = 0;
    var pointerX = 0;
    var pointerY = 0;

    document.addEventListener('pointermove', function (event) {
      pointerX = event.clientX;
      pointerY = event.clientY;

      if (cursorGlow) {
        cursorGlow.classList.add('is-on');
        if (!pointerRaf) {
          pointerRaf = window.requestAnimationFrame(function () {
            pointerRaf = 0;
            cursorGlow.style.transform = 'translate3d(' + pointerX + 'px,' + pointerY + 'px,0)';
          });
        }
      }

      var target = event.target && event.target.closest ? event.target.closest(spotSelector) : null;
      if (target) {
        var rect = target.getBoundingClientRect();
        if (rect.width && rect.height) {
          target.style.setProperty('--mx', (((pointerX - rect.left) / rect.width) * 100).toFixed(1) + '%');
          target.style.setProperty('--my', (((pointerY - rect.top) / rect.height) * 100).toFixed(1) + '%');
        }
      }
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      if (cursorGlow) cursorGlow.classList.remove('is-on');
    });
  }

  /* ── Наклон и подсветка hero за курсором ───────────── */

  var heroSection = document.getElementById('hero');
  var heroStage = heroSection ? heroSection.querySelector('.hero-stage') : null;

  /* ── Сцены на экране hero-телефона ─────────────────── */

  var heroScenes = Array.prototype.slice.call(document.querySelectorAll('[data-hero-scene]'));
  var heroSceneDots = Array.prototype.slice.call(document.querySelectorAll('.hero-scene-dots span'));
  var heroSceneIndex = 0;
  var heroSceneTimer = null;

  function showHeroScene(index) {
    if (!heroScenes.length) return;
    heroSceneIndex = (index + heroScenes.length) % heroScenes.length;
    heroScenes.forEach(function (scene, i) {
      scene.classList.toggle('is-active', i === heroSceneIndex);
    });
    heroSceneDots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === heroSceneIndex);
    });
  }

  if (heroScenes.length > 1 && !REDUCED_MOTION) {
    var heroPhoneEl = document.querySelector('.hero-phone');
    var heroVisible = true;
    var heroHovered = false;

    var startHeroScenes = function () {
      if (heroSceneTimer || !heroVisible || heroHovered || document.hidden) return;
      heroSceneTimer = window.setInterval(function () {
        showHeroScene(heroSceneIndex + 1);
      }, 4200);
    };

    var stopHeroScenes = function () {
      if (!heroSceneTimer) return;
      window.clearInterval(heroSceneTimer);
      heroSceneTimer = null;
    };

    if (heroPhoneEl) {
      heroPhoneEl.addEventListener('pointerenter', function (event) {
        if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
          heroHovered = true;
          stopHeroScenes();
        }
      });
      heroPhoneEl.addEventListener('pointerleave', function () {
        heroHovered = false;
        startHeroScenes();
      });
    }

    if (heroSection && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible) startHeroScenes();
        else stopHeroScenes();
      }, { threshold: 0.05 }).observe(heroSection);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopHeroScenes();
      else startHeroScenes();
    });

    startHeroScenes();
  }

  if (heroSection && FINE_POINTER && !REDUCED_MOTION) {
    var heroRect = null;

    heroSection.addEventListener('pointerenter', function () {
      heroRect = heroSection.getBoundingClientRect();
    });

    heroSection.addEventListener('pointermove', function (event) {
      if (!heroRect) heroRect = heroSection.getBoundingClientRect();
      var hx = Math.min(1, Math.max(0, (event.clientX - heroRect.left) / heroRect.width));
      var hy = Math.min(1, Math.max(0, (event.clientY - heroRect.top) / heroRect.height));
      heroSection.style.setProperty('--hx', (hx * 100).toFixed(1) + '%');
      heroSection.style.setProperty('--hy', (hy * 100).toFixed(1) + '%');

      if (heroStage) {
        var sr = heroStage.getBoundingClientRect();
        if (sr.width && sr.height) {
          var sx = Math.min(1, Math.max(0, (event.clientX - sr.left) / sr.width)) - 0.5;
          var sy = Math.min(1, Math.max(0, (event.clientY - sr.top) / sr.height)) - 0.5;
          heroStage.style.setProperty('--ry', (sx * 12).toFixed(2) + 'deg');
          heroStage.style.setProperty('--rx', (-sy * 9).toFixed(2) + 'deg');
          heroStage.style.setProperty('--px', (sx * 26).toFixed(1) + 'px');
          heroStage.style.setProperty('--py', (sy * 18).toFixed(1) + 'px');
          heroStage.style.setProperty('--psx', (sx * -30).toFixed(1) + 'px');
          heroStage.style.setProperty('--pss', (1 - sx * 0.08).toFixed(3));
          var phoneEl = heroStage.querySelector('.hero-phone');
          if (phoneEl) {
            phoneEl.style.setProperty('--glare-x', (68 + sx * 58).toFixed(1) + '%');
            phoneEl.style.setProperty('--glare-y', (8 + sy * 58).toFixed(1) + '%');
          }
        }
      }
    }, { passive: true });

    heroSection.addEventListener('pointerleave', function () {
      heroRect = null;
      heroSection.style.setProperty('--hx', '72%');
      heroSection.style.setProperty('--hy', '32%');
      if (heroStage) {
        heroStage.style.setProperty('--ry', '0deg');
        heroStage.style.setProperty('--rx', '0deg');
        heroStage.style.setProperty('--px', '0px');
        heroStage.style.setProperty('--py', '0px');
        heroStage.style.setProperty('--psx', '0px');
        heroStage.style.setProperty('--pss', '1');
        var phoneReset = heroStage.querySelector('.hero-phone');
        if (phoneReset) {
          phoneReset.style.setProperty('--glare-x', '68%');
          phoneReset.style.setProperty('--glare-y', '8%');
        }
      }
    });
  }

  /* ── Частицы в hero ────────────────────────────────── */

  var heroCanvas = document.getElementById('heroParticles');

  if (heroCanvas && heroCanvas.getContext) {
    var canvasCtx = heroCanvas.getContext('2d');
    var canvasW = 0;
    var canvasH = 0;
    var particles = [];
    var canvasVisible = true;
    var canvasRaf = 0;
    var PARTICLE_COLORS = [[255, 110, 110], [255, 176, 32], [52, 199, 89], [190, 205, 255]];

    function sizeCanvas() {
      var rect = heroCanvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasW = Math.max(1, rect.width);
      canvasH = Math.max(1, rect.height);
      heroCanvas.width = Math.round(canvasW * dpr);
      heroCanvas.height = Math.round(canvasH * dpr);
      canvasCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var count = Math.min(48, Math.max(20, Math.round(canvasW / 28)));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvasW,
          y: Math.random() * canvasH,
          r: 0.8 + Math.random() * 2.1,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -0.12 - Math.random() * 0.34,
          phase: Math.random() * Math.PI * 2,
          color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
          alpha: 0.25 + Math.random() * 0.5
        });
      }
    }

    function drawCanvas(time) {
      canvasCtx.clearRect(0, 0, canvasW, canvasH);
      var t = time ? time * 0.001 : 0;

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        if (time) {
          p.x += p.vx + Math.sin(t + p.phase) * 0.12;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = canvasH + 12;
            p.x = Math.random() * canvasW;
          }
          if (p.x < -12) p.x = canvasW + 12;
          if (p.x > canvasW + 12) p.x = -12;
        }

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 118) {
            canvasCtx.strokeStyle = 'rgba(255,130,130,' + ((1 - dist / 118) * 0.09).toFixed(3) + ')';
            canvasCtx.lineWidth = 1;
            canvasCtx.beginPath();
            canvasCtx.moveTo(p.x, p.y);
            canvasCtx.lineTo(q.x, q.y);
            canvasCtx.stroke();
          }
        }

        var twinkle = 0.72 + Math.sin(t * 1.6 + p.phase) * 0.28;
        canvasCtx.beginPath();
        canvasCtx.fillStyle = 'rgba(' + p.color[0] + ',' + p.color[1] + ',' + p.color[2] + ',' + (p.alpha * twinkle).toFixed(3) + ')';
        canvasCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        canvasCtx.fill();
      }
    }

    function canvasLoop(time) {
      if (!canvasVisible || document.hidden) {
        canvasRaf = 0;
        return;
      }
      drawCanvas(time);
      canvasRaf = window.requestAnimationFrame(canvasLoop);
    }

    function startCanvas() {
      if (REDUCED_MOTION) {
        drawCanvas(0);
        return;
      }
      if (!canvasRaf) canvasRaf = window.requestAnimationFrame(canvasLoop);
    }

    sizeCanvas();
    drawCanvas(0);

    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        sizeCanvas();
        if (REDUCED_MOTION) drawCanvas(0);
      }).observe(heroCanvas);
    } else {
      window.addEventListener('resize', function () {
        sizeCanvas();
        if (REDUCED_MOTION) drawCanvas(0);
      });
    }

    if ('IntersectionObserver' in window) {
      var heroCanvasObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          canvasVisible = entry.isIntersecting;
          if (canvasVisible) startCanvas();
        });
      }, { threshold: 0.02 });
      heroCanvasObserver.observe(heroCanvas);
    } else {
      startCanvas();
    }

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && canvasVisible) startCanvas();
    });
  }

  /* ── Старт ─────────────────────────────────────────── */

  applyLang(currentLang);
  resetDemo();
})();
