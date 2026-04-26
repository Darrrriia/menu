// Система уведомлений
class NotificationSystem {
    constructor() {
        this.container = Utils.getElement('#notifications');
        this.notifications = new Map();
        this.notificationId = 0;
    }
    
    // Показать уведомление
    show(message, type = 'info', duration = CONFIG.timing.notificationDuration) {
        const id = ++this.notificationId;
        const notification = this.createNotification(id, message, type);
        
        this.container.appendChild(notification);
        this.notifications.set(id, notification);
        
        // Анимация появления
        requestAnimationFrame(() => {
            notification.classList.add('show');
        });
        
        // Автоматическое скрытие
        if (duration > 0) {
            setTimeout(() => {
                this.hide(id);
            }, duration);
        }
        
        return id;
    }
    
    // Создать элемент уведомления
    createNotification(id, message, type) {
        const notification = Utils.createElement('div', ['notification', `notification-${type}`]);
        notification.dataset.id = id;
        
        const icon = this.getIcon(type);
        const closeBtn = Utils.createElement('button', ['notification-close']);
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.addEventListener('click', () => this.hide(id));
        
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    <i class="${icon}"></i>
                </div>
                <div class="notification-message">${message}</div>
            </div>
        `;
        
        notification.appendChild(closeBtn);
        
        return notification;
    }
    
    // Получить иконку для типа уведомления
    getIcon(type) {
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        return icons[type] || icons.info;
    }
    
    // Скрыть уведомление
    hide(id) {
        const notification = this.notifications.get(id);
        if (!notification) return;
        
        notification.classList.add('hide');
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
            this.notifications.delete(id);
        }, 300);
    }
    
    // Скрыть все уведомления
    hideAll() {
        this.notifications.forEach((notification, id) => {
            this.hide(id);
        });
    }
    
    // Показать уведомление об успехе
    success(message, duration) {
        return this.show(message, 'success', duration);
    }
    
    // Показать уведомление об ошибке
    error(message, duration) {
        return this.show(message, 'error', duration);
    }
    
    // Показать предупреждение
    warning(message, duration) {
        return this.show(message, 'warning', duration);
    }
    
    // Показать информационное уведомление
    info(message, duration) {
        return this.show(message, 'info', duration);
    }
    
    // Показать уведомление о добавлении в корзину
    addedToCart(dishName, quantity = 1) {
        const message = quantity === 1 
            ? `"${dishName}" добавлено в заказ`
            : `"${dishName}" (${quantity} шт.) добавлено в заказ`;
        return this.success(message);
    }
    
    // Показать уведомление об удалении из корзины
    removedFromCart(dishName) {
        return this.info(`"${dishName}" удалено из заказа`);
    }
    
    // Показать уведомление о вызове официанта
    waiterCalled() {
        return this.success('Официант вызван. Ожидайте, пожалуйста.');
    }
    
    // Показать уведомление о размещении заказа
    orderPlaced(orderNumber) {
        return this.success(`Заказ №${orderNumber} принят и передан на кухню`);
    }
    
    // Показать уведомление об ошибке сети
    networkError() {
        return this.error('Ошибка сети. Проверьте подключение к интернету.');
    }
    
    // Показать уведомление о пустой корзине
    emptyCart() {
        return this.warning('Добавьте блюда в заказ перед оформлением');
    }
}

// Создаем глобальный экземпляр системы уведомлений
const notifications = new NotificationSystem();