// Управление меню ресторана
class Menu {
    constructor() {
        this.currentCategory = 'all';
        this.currentSearchQuery = '';
        this.isLoading = false;
        
        // Элементы DOM
        this.menuGrid = Utils.getElement('#menu-grid');
        this.loadingState = Utils.getElement('#loading-state');
        this.emptyState = Utils.getElement('#empty-state');
        this.searchInput = Utils.getElement('#search-input');
        this.clearSearchBtn = Utils.getElement('#clear-search');
        this.categoryNav = Utils.getElement('#category-nav');
        
        this.bindEvents();
        this.loadMenu();
    }
    
    // Привязка событий
    bindEvents() {
        // Поиск блюд
        if (this.searchInput) {
            const debouncedSearch = Utils.debounce((query) => {
                this.searchDishes(query);
            }, CONFIG.timing.searchDebounce);
            
            this.searchInput.addEventListener('input', (e) => {
                debouncedSearch(e.target.value);
            });
            
            this.searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchDishes(e.target.value);
                }
            });
        }
        
        // Очистка поиска
        if (this.clearSearchBtn) {
            this.clearSearchBtn.addEventListener('click', () => {
                this.clearSearch();
            });
        }
        
        // Навигация по категориям
        if (this.categoryNav) {
            this.categoryNav.addEventListener('click', (e) => {
                const categoryBtn = e.target.closest('.category-btn');
                if (categoryBtn) {
                    const category = categoryBtn.dataset.category;
                    this.selectCategory(category);
                }
            });
        }
        
        // Прокрутка категорий на мобильных
        this.setupCategoryScroll();
    }
    
    // Загрузить меню
    async loadMenu() {
        this.showLoading();
        
        try {
            // Имитируем загрузку данных
            await this.simulateLoading();
            
            const dishes = this.getCurrentDishes();
            this.renderDishes(dishes);
            
        } catch (error) {
            console.error('Error loading menu:', error);
            notifications.error('Ошибка загрузки меню');
            this.showEmptyState();
        }
    }
    
    // Получить текущие блюда (с учетом фильтров)
    getCurrentDishes() {
        let dishes;
        
        if (this.currentSearchQuery) {
            dishes = MenuDataService.searchDishes(this.currentSearchQuery);
        } else {
            dishes = MenuDataService.getDishesByCategory(this.currentCategory);
        }
        
        return MenuDataService.sortDishes(dishes, 'popular');
    }
    
    // Отрендерить блюда
    renderDishes(dishes) {
        if (!this.menuGrid) return;
        
        this.hideLoading();
        
        if (dishes.length === 0) {
            this.showEmptyState();
            return;
        }
        
        this.hideEmptyState();
        
        this.menuGrid.innerHTML = dishes.map(dish => 
            this.createDishHTML(dish)
        ).join('');
        
        // Привязываем события к карточкам блюд
        this.bindDishEvents();
        
        // Анимация появления карточек
        this.animateDishCards();
    }
    
    // Создать HTML для карточки блюда
    createDishHTML(dish) {
        const isInCart = cart.hasItem(dish.id);
        const cartQuantity = cart.getItemQuantity(dish.id);
        
        const badges = [];
        if (dish.popular) badges.push('<span class="dish-badge popular">Популярное</span>');
        if (dish.vegetarian) badges.push('<span class="dish-badge vegetarian">Вегетарианское</span>');
        if (dish.spicy) badges.push('<span class="dish-badge spicy">Острое</span>');
        
        return `
            <div class="dish-card" data-dish-id="${dish.id}">
                <div class="dish-image">
                    <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                    <div class="dish-badges">
                        ${badges.join('')}
                    </div>
                    ${isInCart ? `<div class="in-cart-indicator">В заказе: ${cartQuantity}</div>` : ''}
                </div>
                <div class="dish-content">
                    <div class="dish-header">
                        <h3 class="dish-name">${dish.name}</h3>
                        <div class="dish-price">${Utils.formatPrice(dish.price)}</div>
                    </div>
                    <p class="dish-description">${dish.description}</p>
                    <div class="dish-meta">
                        <div class="dish-meta-item">
                            <i class="fas fa-clock"></i>
                            <span>${Utils.formatTime(dish.cookingTime)}</span>
                        </div>
                        <div class="dish-meta-item">
                            <i class="fas fa-weight"></i>
                            <span>${dish.weight}</span>
                        </div>
                        ${dish.allergens.length > 0 ? `
                            <div class="dish-meta-item allergens" title="Аллергены: ${dish.allergens.join(', ')}">
                                <i class="fas fa-exclamation-triangle"></i>
                                <span>Аллергены</span>
                            </div>
                        ` : ''}
                    </div>
                    <div class="dish-actions">
                        <button class="btn-secondary dish-info-btn" data-dish-id="${dish.id}">
                            <i class="fas fa-info-circle"></i>
                            Подробнее
                        </button>
                        <button class="btn-primary add-to-cart-btn" data-dish-id="${dish.id}">
                            <i class="fas fa-plus"></i>
                            В заказ
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Привязать события к карточкам блюд
    bindDishEvents() {
        // Кнопки "Подробнее"
        this.menuGrid.querySelectorAll('.dish-info-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dishId = parseInt(e.target.closest('.dish-info-btn').dataset.dishId);
                this.showDishDetails(dishId);
            });
        });
        
        // Кнопки "В заказ"
        this.menuGrid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dishId = parseInt(e.target.closest('.add-to-cart-btn').dataset.dishId);
                this.addToCart(dishId);
            });
        });
        
        // Клик по карточке (показать детали)
        this.menuGrid.querySelectorAll('.dish-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Игнорируем клики по кнопкам
                if (e.target.closest('.dish-actions')) return;
                
                const dishId = parseInt(card.dataset.dishId);
                this.showDishDetails(dishId);
            });
        });
    }
    
    // Показать детали блюда
    showDishDetails(dishId) {
        const dish = MenuDataService.getDishById(dishId);
        if (dish && window.dishModal) {
            window.dishModal.show(dish);
        }
    }
    
    // Добавить блюдо в корзину
    addToCart(dishId, quantity = 1) {
        const dish = MenuDataService.getDishById(dishId);
        if (dish) {
            cart.addItem(dish, quantity);
            
            // Обновляем отображение карточки
            this.updateDishCard(dishId);
        }
    }
    
    // Обновить карточку блюда
    updateDishCard(dishId) {
        const dishCard = this.menuGrid.querySelector(`[data-dish-id="${dishId}"]`);
        if (!dishCard) return;
        
        const dish = MenuDataService.getDishById(dishId);
        if (!dish) return;
        
        const isInCart = cart.hasItem(dishId);
        const cartQuantity = cart.getItemQuantity(dishId);
        
        // Обновляем индикатор "в корзине"
        let indicator = dishCard.querySelector('.in-cart-indicator');
        
        if (isInCart) {
            if (!indicator) {
                indicator = document.createElement('div');
                indicator.className = 'in-cart-indicator';
                dishCard.querySelector('.dish-image').appendChild(indicator);
            }
            indicator.textContent = `В заказе: ${cartQuantity}`;
        } else if (indicator) {
            indicator.remove();
        }
    }
    
    // Выбрать категорию
    selectCategory(category) {
        if (this.currentCategory === category) return;
        
        this.currentCategory = category;
        
        // Обновляем активную кнопку категории
        this.updateCategoryButtons();
        
        // Очищаем поиск при смене категории
        this.clearSearch();
        
        // Загружаем блюда новой категории
        this.loadMenu();
    }
    
    // Обновить кнопки категорий
    updateCategoryButtons() {
        if (!this.categoryNav) return;
        
        this.categoryNav.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === this.currentCategory);
        });
    }
    
    // Поиск блюд
    searchDishes(query) {
        this.currentSearchQuery = query.trim();
        
        // Показываем/скрываем кнопку очистки
        if (this.clearSearchBtn) {
            this.clearSearchBtn.style.display = this.currentSearchQuery ? 'block' : 'none';
        }
        
        // Загружаем результаты поиска
        this.loadMenu();
    }
    
    // Очистить поиск
    clearSearch() {
        this.currentSearchQuery = '';
        
        if (this.searchInput) {
            this.searchInput.value = '';
        }
        
        if (this.clearSearchBtn) {
            this.clearSearchBtn.style.display = 'none';
        }
        
        this.loadMenu();
    }
    
    // Показать состояние загрузки
    showLoading() {
        this.isLoading = true;
        
        if (this.loadingState) {
            this.loadingState.style.display = 'block';
        }
        
        if (this.menuGrid) {
            this.menuGrid.style.display = 'none';
        }
        
        this.hideEmptyState();
    }
    
    // Скрыть состояние загрузки
    hideLoading() {
        this.isLoading = false;
        
        if (this.loadingState) {
            this.loadingState.style.display = 'none';
        }
        
        if (this.menuGrid) {
            this.menuGrid.style.display = 'grid';
        }
    }
    
    // Показать пустое состояние
    showEmptyState() {
        if (this.emptyState) {
            this.emptyState.classList.remove('hidden');
        }
        
        if (this.menuGrid) {
            this.menuGrid.style.display = 'none';
        }
    }
    
    // Скрыть пустое состояние
    hideEmptyState() {
        if (this.emptyState) {
            this.emptyState.classList.add('hidden');
        }
    }
    
    // Имитация загрузки
    simulateLoading() {
        return new Promise(resolve => {
            setTimeout(resolve, 500);
        });
    }
    
    // Анимация появления карточек
    animateDishCards() {
        const cards = this.menuGrid.querySelectorAll('.dish-card');
        
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }
    
    // Настройка прокрутки категорий
    setupCategoryScroll() {
        if (!this.categoryNav) return;
        
        const scrollContainer = this.categoryNav.querySelector('.category-scroll');
        if (!scrollContainer) return;
        
        let isScrolling = false;
        let startX = 0;
        let scrollLeft = 0;
        
        scrollContainer.addEventListener('mousedown', (e) => {
            isScrolling = true;
            startX = e.pageX - scrollContainer.offsetLeft;
            scrollLeft = scrollContainer.scrollLeft;
            scrollContainer.style.cursor = 'grabbing';
        });
        
        scrollContainer.addEventListener('mouseleave', () => {
            isScrolling = false;
            scrollContainer.style.cursor = 'grab';
        });
        
        scrollContainer.addEventListener('mouseup', () => {
            isScrolling = false;
            scrollContainer.style.cursor = 'grab';
        });
        
        scrollContainer.addEventListener('mousemove', (e) => {
            if (!isScrolling) return;
            e.preventDefault();
            const x = e.pageX - scrollContainer.offsetLeft;
            const walk = (x - startX) * 2;
            scrollContainer.scrollLeft = scrollLeft - walk;
        });
    }
    
    // Обновить все карточки блюд (например, после изменения корзины)
    updateAllDishCards() {
        const dishCards = this.menuGrid.querySelectorAll('.dish-card');
        
        dishCards.forEach(card => {
            const dishId = parseInt(card.dataset.dishId);
            this.updateDishCard(dishId);
        });
    }
    
    // Получить статистику меню
    getMenuStats() {
        return MenuDataService.getMenuStats();
    }
}

// Создаем глобальный экземпляр меню
const menu = new Menu();