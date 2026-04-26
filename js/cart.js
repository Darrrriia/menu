// Управление корзиной заказов
class Cart {
    constructor() {
        this.items = [];
        this.cookingCalculator = new CookingCalculator();
        this.storageKey = 'restaurant-cart';
        
        // Элементы DOM
        this.cartSidebar = Utils.getElement('#cart-sidebar');
        this.cartItems = Utils.getElement('#cart-items');
        this.cartEmpty = Utils.getElement('#cart-empty');
        this.totalPrice = Utils.getElement('#total-price');
        this.totalCookingTime = Utils.getElement('#total-cooking-time');
        this.cartCount = Utils.getElement('#cart-count');
        this.floatingCartCount = Utils.getElement('#floating-cart-count');
        this.placeOrderBtn = Utils.getElement('#place-order');
        
        this.loadFromStorage();
        this.bindEvents();
        this.updateDisplay();
    }
    
    // Привязка событий
    bindEvents() {
        // Кнопки открытия корзины
        Utils.getElement('#view-cart')?.addEventListener('click', () => this.show());
        Utils.getElement('#floating-cart-btn')?.addEventListener('click', () => this.show());
        
        // Кнопка закрытия корзины
        Utils.getElement('#close-cart')?.addEventListener('click', () => this.hide());
        
        // Кнопка оформления заказа
        this.placeOrderBtn?.addEventListener('click', () => this.placeOrder());
        
        // Закрытие по клику вне корзины
        this.cartSidebar?.addEventListener('click', (e) => {
            if (e.target === this.cartSidebar) {
                this.hide();
            }
        });
    }
    
    // Добавить товар в корзину
    addItem(dish, quantity = 1) {
        const existingItem = this.items.find(item => item.dish.id === dish.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                dish: dish,
                quantity: quantity,
                addedAt: new Date().toISOString()
            });
        }
        
        this.saveToStorage();
        this.updateDisplay();
        
        // Показываем уведомление
        notifications.addedToCart(dish.name, quantity);
        
        // Анимация добавления
        this.animateAddition();
    }
    
    // Удалить товар из корзины
    removeItem(dishId) {
        const itemIndex = this.items.findIndex(item => item.dish.id === dishId);
        
        if (itemIndex !== -1) {
            const removedItem = this.items[itemIndex];
            this.items.splice(itemIndex, 1);
            
            this.saveToStorage();
            this.updateDisplay();
            
            notifications.removedFromCart(removedItem.dish.name);
        }
    }
    
    // Обновить количество товара
    updateQuantity(dishId, newQuantity) {
        const item = this.items.find(item => item.dish.id === dishId);
        
        if (item) {
            if (newQuantity <= 0) {
                this.removeItem(dishId);
            } else {
                item.quantity = newQuantity;
                this.saveToStorage();
                this.updateDisplay();
            }
        }
    }
    
    // Очистить корзину
    clear() {
        this.items = [];
        this.saveToStorage();
        this.updateDisplay();
    }
    
    // Получить общее количество товаров
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
    
    // Получить общую стоимость
    getTotalPrice() {
        return this.items.reduce((total, item) => 
            total + (item.dish.price * item.quantity), 0
        );
    }
    
    // Получить общее время приготовления
    getTotalCookingTime() {
        return this.cookingCalculator.calculateTotalCookingTime(this.items);
    }
    
    // Показать корзину
    show() {
        this.cartSidebar.classList.add('show');
        document.body.classList.add('cart-open');
    }
    
    // Скрыть корзину
    hide() {
        this.cartSidebar.classList.remove('show');
        document.body.classList.remove('cart-open');
    }
    
    // Обновить отображение корзины
    updateDisplay() {
        this.updateCartCount();
        this.updateCartItems();
        this.updateCartSummary();
        this.updatePlaceOrderButton();
    }
    
    // Обновить счетчик товаров
    updateCartCount() {
        const count = this.getTotalItems();
        
        if (this.cartCount) {
            this.cartCount.textContent = count;
            this.cartCount.style.display = count > 0 ? 'block' : 'none';
        }
        
        if (this.floatingCartCount) {
            this.floatingCartCount.textContent = count;
        }
        
        // Показать/скрыть плавающую кнопку корзины на мобильных
        const floatingBtn = Utils.getElement('#floating-cart-btn');
        if (floatingBtn) {
            floatingBtn.style.display = count > 0 && Utils.isMobile() ? 'flex' : 'none';
        }
    }
    
    // Обновить список товаров в корзине
    updateCartItems() {
        if (!this.cartItems) return;
        
        if (this.items.length === 0) {
            this.cartItems.style.display = 'none';
            this.cartEmpty.style.display = 'block';
            return;
        }
        
        this.cartItems.style.display = 'block';
        this.cartEmpty.style.display = 'none';
        
        this.cartItems.innerHTML = this.items.map(item => 
            this.createCartItemHTML(item)
        ).join('');
        
        // Привязываем события к кнопкам
        this.bindCartItemEvents();
    }
    
    // Создать HTML для товара в корзине
    createCartItemHTML(item) {
        const { dish, quantity } = item;
        const totalPrice = dish.price * quantity;
        const cookingTime = this.cookingCalculator.calculateDishTime(dish, quantity);
        
        return `
            <div class="cart-item" data-dish-id="${dish.id}">
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${dish.name}</h4>
                    <p class="cart-item-price">${Utils.formatPrice(dish.price)}</p>
                    <div class="cart-item-details">
                        <span class="cooking-time">
                            <i class="fas fa-clock"></i>
                            ${Utils.formatTime(cookingTime)}
                        </span>
                    </div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease" data-dish-id="${dish.id}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity">${quantity}</span>
                        <button class="quantity-btn increase" data-dish-id="${dish.id}">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <div class="cart-item-total">
                        ${Utils.formatPrice(totalPrice)}
                    </div>
                    <button class="remove-item" data-dish-id="${dish.id}" title="Удалить">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }
    
    // Привязать события к элементам товаров в корзине
    bindCartItemEvents() {
        // Кнопки увеличения количества
        this.cartItems.querySelectorAll('.quantity-btn.increase').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dishId = parseInt(e.target.closest('.quantity-btn').dataset.dishId);
                const item = this.items.find(item => item.dish.id === dishId);
                if (item) {
                    this.updateQuantity(dishId, item.quantity + 1);
                }
            });
        });
        
        // Кнопки уменьшения количества
        this.cartItems.querySelectorAll('.quantity-btn.decrease').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dishId = parseInt(e.target.closest('.quantity-btn').dataset.dishId);
                const item = this.items.find(item => item.dish.id === dishId);
                if (item) {
                    this.updateQuantity(dishId, item.quantity - 1);
                }
            });
        });
        
        // Кнопки удаления товара
        this.cartItems.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dishId = parseInt(e.target.closest('.remove-item').dataset.dishId);
                this.removeItem(dishId);
            });
        });
    }
    
    // Обновить итоговую информацию
    updateCartSummary() {
        if (this.totalPrice) {
            this.totalPrice.textContent = Utils.formatPrice(this.getTotalPrice());
        }
        
        if (this.totalCookingTime) {
            this.totalCookingTime.textContent = Utils.formatTime(this.getTotalCookingTime());
        }
    }
    
    // Обновить кнопку оформления заказа
    updatePlaceOrderButton() {
        if (!this.placeOrderBtn) return;
        
        const hasItems = this.items.length > 0;
        this.placeOrderBtn.disabled = !hasItems;
        
        if (hasItems) {
            this.placeOrderBtn.textContent = `Оформить заказ (${Utils.formatPrice(this.getTotalPrice())})`;
        } else {
            this.placeOrderBtn.textContent = 'Оформить заказ';
        }
    }
    
    // Оформить заказ
    placeOrder() {
        if (this.items.length === 0) {
            notifications.emptyCart();
            return;
        }
        
        // Скрываем корзину
        this.hide();
        
        // Показываем модальное окно подтверждения заказа
        if (window.orderModal) {
            window.orderModal.show(this.items);
        }
    }
    
    // Анимация добавления товара
    animateAddition() {
        const cartBtn = Utils.getElement('#view-cart');
        if (cartBtn) {
            cartBtn.classList.add('bounce');
            setTimeout(() => {
                cartBtn.classList.remove('bounce');
            }, 600);
        }
        
        const floatingBtn = Utils.getElement('#floating-cart-btn');
        if (floatingBtn && floatingBtn.style.display !== 'none') {
            floatingBtn.classList.add('bounce');
            setTimeout(() => {
                floatingBtn.classList.remove('bounce');
            }, 600);
        }
    }
    
    // Сохранить в localStorage
    saveToStorage() {
        Utils.saveToStorage(this.storageKey, this.items);
    }
    
    // Загрузить из localStorage
    loadFromStorage() {
        const savedItems = Utils.loadFromStorage(this.storageKey, []);
        
        // Проверяем, что данные корректны
        this.items = savedItems.filter(item => 
            item.dish && 
            item.dish.id && 
            item.quantity > 0
        );
    }
    
    // Получить данные для заказа
    getOrderData() {
        const cookingDetails = this.cookingCalculator.getCookingTimeDetails(this.items);
        
        return {
            items: this.items.map(item => ({
                dishId: item.dish.id,
                dishName: item.dish.name,
                quantity: item.quantity,
                price: item.dish.price,
                totalPrice: item.dish.price * item.quantity,
                cookingTime: item.dish.cookingTime
            })),
            summary: {
                totalItems: this.getTotalItems(),
                totalPrice: this.getTotalPrice(),
                totalCookingTime: this.getTotalCookingTime(),
                estimatedDelivery: cookingDetails.estimatedDelivery
            },
            cookingDetails: cookingDetails
        };
    }
    
    // Проверить наличие товара в корзине
    hasItem(dishId) {
        return this.items.some(item => item.dish.id === dishId);
    }
    
    // Получить количество конкретного товара
    getItemQuantity(dishId) {
        const item = this.items.find(item => item.dish.id === dishId);
        return item ? item.quantity : 0;
    }
}

// Создаем глобальный экземпляр корзины
const cart = new Cart();