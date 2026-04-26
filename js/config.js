// Конфигурация приложения
const CONFIG = {
    // Настройки ресторана
    restaurant: {
        name: 'ЭФИР',
        slogan: 'Пятый элемент гастрономии',
        tableNumber: 12,
        currency: '₽'
    },
    
    // Настройки времени
    timing: {
        notificationDuration: 3000,
        searchDebounce: 300,
        animationDuration: 300
    },
    
    // Настройки заказа
    order: {
        minOrderAmount: 0,
        maxCookingTime: 120, // максимальное время приготовления в минутах
        deliveryBuffer: 5 // дополнительное время на подачу
    },
    
    // Категории блюд
    categories: {
        all: 'Все блюда',
        appetizers: 'Закуски',
        soups: 'Супы',
        main: 'Основные блюда',
        desserts: 'Десерты',
        drinks: 'Напитки'
    },
    
    // Статусы заказа
    orderStatus: {
        PENDING: 'pending',
        COOKING: 'cooking',
        READY: 'ready',
        SERVED: 'served'
    }
};

// Экспорт для использования в других модулях
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}