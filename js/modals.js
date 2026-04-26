// Управление модальными окнами
class Modal {
    constructor(modalId) {
        this.modal = Utils.getElement(modalId);
        this.isOpen = false;
        
        if (this.modal) {
            this.bindEvents();
        }
    }
    
    // Привязка базовых событий
    bindEvents() {
        // Закрытие по клику на overlay
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.hide();
            }
        });
        
        // Закрытие по Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.hide();
            }
        });
        
        // Кнопки закрытия
        const closeButtons = this.modal.querySelectorAll('.close-modal');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => this.hide());
        });
    }
    
    // Показать модальное окно
    show() {
        if (!this.modal) return;
        
        this.modal.classList.add('show');
        document.body.classList.add('modal-open');
        this.isOpen = true;
        
        // Фокус на модальном окне для доступности
        this.modal.focus();
    }
    
    // Скрыть модальное окно
    hide() {
        if (!this.modal) return;
        
        this.modal.classList.remove('show');
        document.body.classList.remove('modal-open');
        this.isOpen = false;
    }
    
    // Переключить видимость
    toggle() {
        if (this.isOpen) {
            this.hide();
        } else {
            this.show();
        }
    }
}

// Модальное окно блюда
class DishModal extends Modal {
    constructor() {
        super('#dish-modal');
        this.currentDish = null;
        this.quantity = 1;
        
        this.bindDishEvents();
    }
    
    // Привязка событий для модального окна блюда
    bindDishEvents() {
        if (!this.modal) return;
        
        // Кнопки изменения количества
        const decreaseBtn = this.modal.querySelector('#modal-decrease');
        const increaseBtn = this.modal.querySelector('#modal-increase');
        const addToCartBtn = this.modal.querySelector('#modal-add-to-cart');
        
        decreaseBtn?.addEventListener('click', () => this.decreaseQuantity());
        increaseBtn?.addEventListener('click', () => this.increaseQuantity());
        addToCartBtn?.addEventListener('click', () => this.addToCart());
    }
    
    // Показать модальное окно с блюдом
    show(dish) {
        if (!dish || !this.modal) return;
        
        this.currentDish = dish;
        this.quantity = 1;
        
        this.updateContent();
        super.show();
    }
    
    // Обновить содержимое модального окна
    updateContent() {
        if (!this.currentDish) return;
        
        const dish = this.currentDish;
        
        // Основная информация
        this.setElementContent('#modal-dish-name', dish.name);
        this.setElementContent('#modal-dish-description', dish.description);
        this.setElementContent('#modal-dish-price', Utils.formatPrice(dish.price));
        this.setElementContent('#modal-cooking-time', Utils.formatTime(dish.cookingTime));
        this.setElementContent('#modal-dish-weight', dish.weight);
        
        // Изображение
        const image = this.modal.querySelector('#modal-dish-image');
        if (image) {
            image.src = dish.image;
            image.alt = dish.name;
        }
        
        // Аллергены
        const allergensContainer = this.modal.querySelector('#modal-allergens');
        const allergensList = this.modal.querySelector('#modal-allergens-list');
        
        if (dish.allergens && dish.allergens.length > 0) {
            allergensContainer.style.display = 'flex';
            allergensList.textContent = dish.allergens.join(', ');
        } else {
            allergensContainer.style.display = 'none';
        }
        
        // Количество
        this.updateQuantityDisplay();
        
        // Кнопка добавления в корзину
        this.updateAddToCartButton();
    }
    
    // Установить содержимое элемента
    setElementContent(selector, content) {
        const element = this.modal.querySelector(selector);
        if (element) {
            element.textContent = content;
        }
    }
    
    // Увеличить количество
    increaseQuantity() {
        if (this.quantity < 10) { // Максимум 10 порций
            this.quantity++;
            this.updateQuantityDisplay();
            this.updateAddToCartButton();
        }
    }
    
    // Уменьшить количество
    decreaseQuantity() {
        if (this.quantity > 1) {
            this.quantity--;
            this.updateQuantityDisplay();
            this.updateAddToCartButton();
        }
    }
    
    // Обновить отображение количества
    updateQuantityDisplay() {
        const quantityElement = this.modal.querySelector('#modal-quantity');
        if (quantityElement) {
            quantityElement.textContent = this.quantity;
        }
    }
    
    // Обновить кнопку добавления в корзину
    updateAddToCartButton() {
        const button = this.modal.querySelector('#modal-add-to-cart');
        if (!button || !this.currentDish) return;
        
        const totalPrice = this.currentDish.price * this.quantity;
        const quantityText = this.quantity > 1 ? ` (${this.quantity} шт.)` : '';
        
        button.innerHTML = `
            <i class="fas fa-plus"></i>
            Добавить в заказ${quantityText} - ${Utils.formatPrice(totalPrice)}
        `;
    }
    
    // Добавить в корзину
    addToCart() {
        if (this.currentDish) {
            cart.addItem(this.currentDish, this.quantity);
            this.hide();
            
            // Обновляем карточку блюда в меню
            if (window.menu) {
                window.menu.updateDishCard(this.currentDish.id);
            }
        }
    }
}

// Модальное окно подтверждения заказа
class OrderModal extends Modal {
    constructor() {
        super('#order-modal');
        this.orderItems = [];
        
        this.bindOrderEvents();
    }
    
    // Привязка событий для модального окна заказа
    bindOrderEvents() {
        if (!this.modal) return;
        
        const cancelBtn = this.modal.querySelector('#cancel-order');
        const confirmBtn = this.modal.querySelector('#confirm-order');
        
        cancelBtn?.addEventListener('click', () => this.hide());
        confirmBtn?.addEventListener('click', () => this.confirmOrder());
    }
    
    // Показать модальное окно с заказом
    show(cartItems) {
        if (!cartItems || cartItems.length === 0) return;
        
        this.orderItems = cartItems;
        this.updateContent();
        super.show();
    }
    
    // Обновить содержимое модального окна
    updateContent() {
        this.updateOrderItems();
        this.updateOrderTotals();
    }
    
    // Обновить список заказанных блюд
    updateOrderItems() {
        const container = this.modal.querySelector('#order-items-list');
        if (!container) return;
        
        container.innerHTML = this.orderItems.map(item => `
            <div class="order-item">
                <div class="order-item-info">
                    <span class="order-item-name">${item.dish.name}</span>
                    <span class="order-item-quantity">× ${item.quantity}</span>
                </div>
                <div class="order-item-price">
                    ${Utils.formatPrice(item.dish.price * item.quantity)}
                </div>
            </div>
        `).join('');
    }
    
    // Обновить итоговую информацию
    updateOrderTotals() {
        const totalPrice = this.orderItems.reduce((sum, item) => 
            sum + (item.dish.price * item.quantity), 0
        );
        
        const totalTime = cart.getTotalCookingTime();
        const estimatedDelivery = Utils.getEstimatedTime(totalTime + CONFIG.order.deliveryBuffer);
        
        this.setElementContent('#order-total-price', Utils.formatPrice(totalPrice));
        this.setElementContent('#order-total-time', Utils.formatTime(totalTime));
    }
    
    // Подтвердить заказ
    async confirmOrder() {
        const comment = this.modal.querySelector('#order-comment')?.value || '';
        
        try {
            // Имитируем отправку заказа
            await this.submitOrder(comment);
            
            // Генерируем номер заказа
            const orderNumber = Utils.generateOrderNumber();
            
            // Показываем модальное окно успеха
            if (window.successModal) {
                window.successModal.show(orderNumber, cart.getTotalCookingTime());
            }
            
            // Очищаем корзину
            cart.clear();
            
            // Обновляем меню
            if (window.menu) {
                window.menu.updateAllDishCards();
            }
            
            this.hide();
            
        } catch (error) {
            console.error('Error submitting order:', error);
            notifications.error('Ошибка при оформлении заказа. Попробуйте еще раз.');
        }
    }
    
    // Отправить заказ (имитация)
    submitOrder(comment) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Имитируем случайную ошибку (5% вероятность)
                if (Math.random() < 0.05) {
                    reject(new Error('Network error'));
                } else {
                    resolve();
                }
            }, 1000);
        });
    }
    
    // Установить содержимое элемента
    setElementContent(selector, content) {
        const element = this.modal.querySelector(selector);
        if (element) {
            element.textContent = content;
        }
    }
}

// Модальное окно успешного заказа
class SuccessModal extends Modal {
    constructor() {
        super('#success-modal');
        this.trackingInterval = null;
        
        this.bindSuccessEvents();
    }
    
    // Привязка событий для модального окна успеха
    bindSuccessEvents() {
        if (!this.modal) return;
        
        const closeBtn = this.modal.querySelector('#close-success-modal');
        closeBtn?.addEventListener('click', () => this.hide());
    }
    
    // Показать модальное окно успеха
    show(orderNumber, cookingTime) {
        if (!this.modal) return;
        
        this.updateContent(orderNumber, cookingTime);
        this.startOrderTracking();
        super.show();
    }
    
    // Обновить содержимое модального окна
    updateContent(orderNumber, cookingTime) {
        this.setElementContent('#order-number', orderNumber);
        this.setElementContent('#final-cooking-time', Utils.formatTime(cookingTime));
        
        const estimatedDelivery = Utils.getEstimatedTime(cookingTime + CONFIG.order.deliveryBuffer);
        this.setElementContent('#estimated-delivery', estimatedDelivery);
        
        // Сбрасываем состояние отслеживания
        this.resetTrackingSteps();
    }
    
    // Запустить отслеживание заказа
    startOrderTracking() {
        this.resetTrackingSteps();
        
        // Первый шаг уже активен
        setTimeout(() => {
            this.activateTrackingStep(1); // Готовится
        }, 2000);
        
        setTimeout(() => {
            this.activateTrackingStep(2); // Готов к подаче
        }, 5000);
    }
    
    // Сбросить шаги отслеживания
    resetTrackingSteps() {
        const steps = this.modal.querySelectorAll('.tracking-steps .step');
        steps.forEach((step, index) => {
            step.classList.toggle('active', index === 0);
        });
    }
    
    // Активировать шаг отслеживания
    activateTrackingStep(stepIndex) {
        const steps = this.modal.querySelectorAll('.tracking-steps .step');
        if (steps[stepIndex]) {
            steps[stepIndex].classList.add('active');
        }
    }
    
    // Скрыть модальное окно
    hide() {
        if (this.trackingInterval) {
            clearInterval(this.trackingInterval);
            this.trackingInterval = null;
        }
        super.hide();
    }
    
    // Установить содержимое элемента
    setElementContent(selector, content) {
        const element = this.modal.querySelector(selector);
        if (element) {
            element.textContent = content;
        }
    }
}

// Создаем глобальные экземпляры модальных окон
const dishModal = new DishModal();
const orderModal = new OrderModal();
const successModal = new SuccessModal();

// Экспортируем для использования в других модулях
window.dishModal = dishModal;
window.orderModal = orderModal;
window.successModal = successModal;