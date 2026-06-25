// ===========================
// CONFIG.JS - Главный конфигурационный файл
// ===========================

// Объединяем все конфигурации
const CONFIG = window.CONFIG || {};
const WEAPONS_DATA = window.WEAPONS_DATA || {};
const PASSIVES_DATA = window.PASSIVES_DATA || {};
const ASSETS = window.ASSETS || {};

// Экспортируем для глобального использования
window.GameConfig = {
    CONFIG,
    WEAPONS_DATA,
    PASSIVES_DATA,
    ASSETS
};

console.log('[Config] Загружен');