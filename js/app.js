// Главное приложение ресторана
class RestaurantApp {
    constructor() {
        this.isInitialized = false;
        this.waiterCallCooldown = false;
        
        this.init();
    }
    
    // Инициализация приложения
    async init() {
        try {
            // Ждем загрузки DOM
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.initializeApp());
            } else {
                this.initializeApp();
            }
        } catch (error) {
            console.error('Error initializing app:', error);
            notifications.error('Ошибка инициализации приложения');
        }
    }
    
    // Инициализация компонентов приложения
    initializeApp() {
        if (this.isInitialized) return;
        
        console.log('Initializing Restaurant App...');
        
        // Инициализируем компоненты
        this.initializeHeader();
        this.initializeCategoryNavigation();
        this.initializeWaiterCall();
        this.initializeKeyboardShortcuts();
        this.initializeScrollEffects();
        this.initializeResponsiveFeatures();
        
        // Устанавливаем номер стола
        this.setTableNumber();
        
        // Показываем приветственное сообщение
        this.showWelcomeMessage();
        
        this.isInitialized = true;
        console.log('Restaurant App initialized successfully');
    }
    
    // Инициализация заголовка
    initializeHeader() {
        // Инициализация навигации
        this.initializeNavigation();
        
        // Обработка скролла для эффектов шапки
        this.initializeHeaderScroll();
    }
    
    // Инициализация навигации
    initializeNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Убираем активный класс у всех ссылок
                navLinks.forEach(l => l.classList.remove('active'));
                
                // Добавляем активный класс к текущей ссылке
                link.classList.add('active');
                
                // Обрабатываем переход к секции
                const href = link.getAttribute('href');
                this.handleNavigation(href);
            });
        });
    }
    
    // Обработка навигации
    handleNavigation(href) {
        switch(href) {
            case '#home':
                window.scrollTo({ top: 0, behavior: 'smooth' });
                break;
            case '#menu':
                const categoryNav = document.getElementById('category-nav');
                if (categoryNav) {
                    const headerHeight = document.querySelector('.app-header').offsetHeight;
                    const targetPosition = categoryNav.offsetTop - headerHeight;
                    window.scrollTo({ 
                        top: targetPosition, 
                        behavior: 'smooth' 
                    });
                }
                break;
            case '#contact':
                const footer = document.querySelector('.app-footer');
                if (footer) {
                    footer.scrollIntoView({ behavior: 'smooth' });
                }
                break;
        }
    }
    
    // Инициализация эффектов скролла для шапки
    initializeHeaderScroll() {
        let lastScrollY = window.scrollY;
        const header = document.querySelector('.app-header');
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            // Добавляем/убираем класс для эффекта blur при скролле
            if (currentScrollY > 50) {
                header.style.background = 'rgba(0, 0, 0, 0.98)';
                header.style.backdropFilter = 'blur(15px)';
            } else {
                header.style.background = 'rgba(0, 0, 0, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            }
            
            lastScrollY = currentScrollY;
        });
    }
    
    // Инициализация навигации по категориям
    initializeCategoryNavigation() {
        const categoryNav = Utils.getElement('#category-nav');
        if (!categoryNav) return;
        
        // Плавная прокрутка к меню при выборе категории
        categoryNav.addEventListener('click', (e) => {
            const categoryBtn = e.target.closest('.category-btn');
            if (categoryBtn) {
                const menuSection = Utils.getElement('.menu-section');
                if (menuSection) {
                    Utils.scrollToElement(menuSection, 20);
                }
            }
        });
        
        // Sticky эффект для навигации по категориям
        this.initializeCategorySticky(categoryNav);
    }
    
    // Инициализация sticky эффекта для категорий
    initializeCategorySticky(categoryNav) {
        const header = document.querySelector('.app-header');
        const headerHeight = header ? header.offsetHeight : 80;
        
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        categoryNav.classList.remove('sticky');
                    } else {
                        categoryNav.classList.add('sticky');
                    }
                });
            },
            {
                rootMargin: `-${headerHeight}px 0px 0px 0px`,
                threshold: 0
            }
        );
        
        // Наблюдаем за hero-блоком
        const heroSection = document.querySelector('.restaurant-hero');
        if (heroSection) {
            observer.observe(heroSection);
        }
    }
    
    // Инициализация вызова официанта
    initializeWaiterCall() {
        const callWaiterBtn = Utils.getElement('#call-waiter');
        const heroCallWaiterBtn = Utils.getElement('#hero-call-waiter');
        
        if (callWaiterBtn) {
            callWaiterBtn.addEventListener('click', () => {
                this.callWaiter();
            });
        }
        
        if (heroCallWaiterBtn) {
            heroCallWaiterBtn.addEventListener('click', () => {
                this.callWaiter();
            });
        }
    }
    
    // Вызвать официанта
    callWaiter() {
        if (this.waiterCallCooldown) {
            notifications.warning('Официант уже вызван. Ожидайте, пожалуйста.');
            return;
        }
        
        // Устанавливаем кулдаун на 2 минуты
        this.waiterCallCooldown = true;
        setTimeout(() => {
            this.waiterCallCooldown = false;
        }, 120000);
        
        // Анимация кнопки
        const callWaiterBtn = Utils.getElement('#call-waiter');
        if (callWaiterBtn) {
            callWaiterBtn.classList.add('calling');
            setTimeout(() => {
                callWaiterBtn.classList.remove('calling');
            }, 2000);
        }
        
        // Показываем уведомление
        notifications.waiterCalled();
        
        // Имитируем отправку запроса
        this.sendWaiterRequest();
    }
    
    // Отправить запрос официанту (имитация)
    async sendWaiterRequest() {
        try {
            // Имитируем API запрос
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            console.log('Waiter call sent successfully');
        } catch (error) {
            console.error('Error calling waiter:', error);
            notifications.error('Ошибка при вызове официанта');
        }
    }
    
    // Инициализация горячих клавиш
    initializeKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Игнорируем, если фокус на поле ввода
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }
            
            switch (e.key) {
                case 'Escape':
                    // Закрыть все модальные окна и корзину
                    cart.hide();
                    break;
                    
                case 'c':
                case 'C':
                    // Открыть/закрыть корзину
                    if (e.ctrlKey || e.metaKey) return; // Не перехватываем Ctrl+C
                    cart.toggle();
                    break;
                    
                case 's':
                case 'S':
                    // Фокус на поиске
                    if (e.ctrlKey || e.metaKey) return; // Не перехватываем Ctrl+S
                    const searchInput = Utils.getElement('#search-input');
                    if (searchInput) {
                        searchInput.focus();
                        e.preventDefault();
                    }
                    break;
                    
                case 'w':
                case 'W':
                    // Вызвать официанта
                    if (e.ctrlKey || e.metaKey) return;
                    this.callWaiter();
                    break;
                    
                case '1':
                case '2':
                case '3':
                case '4':
                case '5':
                case '6':
                    // Быстрый выбор категории
                    const categoryIndex = parseInt(e.key) - 1;
                    const categories = ['all', 'appetizers', 'soups', 'main', 'desserts', 'drinks'];
                    if (categories[categoryIndex] && window.menu) {
                        window.menu.selectCategory(categories[categoryIndex]);
                    }
                    break;
            }
        });
    }
    
    // Инициализация эффектов прокрутки
    initializeScrollEffects() {
        // Intersection Observer для анимаций при прокрутке
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        // Наблюдаем за элементами для анимации
        const animatedElements = document.querySelectorAll('.menu-section, .search-section');
        animatedElements.forEach(el => observer.observe(el));
    }
    
    // Инициализация адаптивных функций
    initializeResponsiveFeatures() {
        // Обработка изменения размера окна
        window.addEventListener('resize', Utils.debounce(() => {
            this.handleResize();
        }, 250));
        
        // Обработка изменения ориентации
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.handleResize();
            }, 100);
        });
        
        // Первоначальная настройка
        this.handleResize();
    }
    
    // Обработка изменения размера окна
    handleResize() {
        const isMobile = Utils.isMobile();
        
        // Обновляем класс для мобильных устройств
        document.body.classList.toggle('mobile', isMobile);
        
        // Обновляем отображение плавающей кнопки корзины
        const floatingBtn = Utils.getElement('#floating-cart-btn');
        if (floatingBtn) {
            const hasItems = cart.getTotalItems() > 0;
            floatingBtn.style.display = hasItems && isMobile ? 'flex' : 'none';
        }
    }
    
    // Установить номер стола
    setTableNumber() {
        const tableNumberElement = Utils.getElement('#table-number');
        if (tableNumberElement) {
            // Можно получать номер стола из URL параметров или localStorage
            const urlParams = new URLSearchParams(window.location.search);
            const tableNumber = urlParams.get('table') || CONFIG.restaurant.tableNumber;
            
            tableNumberElement.textContent = tableNumber;
        }
    }
    
    // Показать приветственное сообщение
    showWelcomeMessage() {
        setTimeout(() => {
            notifications.info(`Добро пожаловать в ресторан "${CONFIG.restaurant.name}"! ${CONFIG.restaurant.slogan}. Выберите блюда из меню.`, 5000);
        }, 1000);
    }
    
    // Получить информацию о приложении
    getAppInfo() {
        return {
            name: CONFIG.restaurant.name,
            tableNumber: CONFIG.restaurant.tableNumber,
            isInitialized: this.isInitialized,
            cartItems: cart.getTotalItems(),
            menuStats: window.menu ? window.menu.getMenuStats() : null
        };
    }
    
    // Сбросить приложение
    reset() {
        // Очищаем корзину
        cart.clear();
        
        // Закрываем все модальные окна
        cart.hide();
        if (window.dishModal) window.dishModal.hide();
        if (window.orderModal) window.orderModal.hide();
        if (window.successModal) window.successModal.hide();
        
        // Сбрасываем поиск и категорию
        if (window.menu) {
            window.menu.selectCategory('all');
            window.menu.clearSearch();
        }
        
        // Скрываем все уведомления
        notifications.hideAll();
        
        // Прокручиваем в начало страницы
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        notifications.info('Приложение сброшено');
    }
    
    // Обработка ошибок
    handleError(error, context = 'Unknown') {
        console.error(`Error in ${context}:`, error);
        
        // Показываем пользователю дружелюбное сообщение
        notifications.error('Произошла ошибка. Попробуйте обновить страницу.');
        
        // Можно отправить ошибку на сервер для логирования
        this.logError(error, context);
    }
    
    // Логирование ошибок
    logError(error, context) {
        // Здесь можно отправить ошибку на сервер
        const errorData = {
            message: error.message,
            stack: error.stack,
            context: context,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        console.log('Error logged:', errorData);
    }
}

// Глобальная обработка ошибок
window.addEventListener('error', (event) => {
    if (window.app) {
        window.app.handleError(event.error, 'Global Error Handler');
    }
});

window.addEventListener('unhandledrejection', (event) => {
    if (window.app) {
        window.app.handleError(event.reason, 'Unhandled Promise Rejection');
    }
});

// Создаем и запускаем приложение
const app = new RestaurantApp();

// Экспортируем для глобального доступа
window.app = app;

// Экспортируем основные компоненты для консольной отладки
window.restaurantDebug = {
    app,
    cart,
    menu: window.menu,
    notifications,
    config: CONFIG,
    utils: Utils
};