/** Краткие выдержки из опубликованных кейсов, без новых заявлений о результатах. */
export const featuredCases = [
  {
    slug: 'laser-tag-iot',
    name: 'WaterTag',
    subtitle: 'Сервер водного лазертага',
    contribution: 'Самостоятельно: сервер, интерфейсы, интеграция с датчиками, развёртывание.',
    evidence: 'Автомат состояний датчика, сериализация событий MQTT/HTTP, восстановление матча через Redis.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'WebSocket', 'Zigbee2MQTT'],
    galleryIndex: 1,
    metricIndexes: [0, 2],
  },
  {
    slug: 'samplit',
    name: 'Samplit',
    subtitle: 'Сервер лицензий и выпуски',
    contribution: 'Плагин, сервер, веб-панель и выпуск в совместном проекте со звукорежиссёром.',
    evidence: 'Лицензии, подписанные выпуски, временные ссылки на файлы и автоматизированный деплой с откатом.',
    stack: ['Python', 'FastAPI', 'SQLite', 'Docker', 'GitHub Actions', 'Preact'],
    galleryIndex: 5,
    metricIndexes: [0, 1],
  },
  {
    slug: 'tickets-and-entry',
    name: 'EventPass',
    subtitle: 'QR-билеты и контроль входа',
    contribution: 'Самостоятельно: бот, веб-панель, база данных и развёртывание.',
    evidence: 'Атомарное погашение билета, защита от двойной выдачи, роли и журнал действий.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'aiogram', 'Redis', 'Docker'],
    galleryIndex: 0,
    metricIndexes: [0, 1],
  },
] as const;
