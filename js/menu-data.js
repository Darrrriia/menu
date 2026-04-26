// Данные меню ресторана
const MENU_DATA = {
    appetizers: [
        {
            id: 1,
            name: 'Брускетта с томатами',
            description: 'Хрустящий хлеб с сочными томатами, базиликом и моцареллой',
            price: 450,
            cookingTime: 10,
            weight: '150г',
            image: 'images/bruschetta-tomato.jpg',
            allergens: ['глютен', 'молочные продукты'],
            category: 'appetizers',
            popular: true
        },
        {
            id: 2,
            name: 'Салат Цезарь',
            description: 'Классический салат с курицей, пармезаном и соусом Цезарь',
            price: 680,
            cookingTime: 8,
            weight: '250г',
            image: 'images/caesar-salad.jpg',
            allergens: ['глютен', 'яйца', 'молочные продукты'],
            category: 'appetizers'
        },
        {
            id: 3,
            name: 'Тартар из лосося',
            description: 'Свежий лосось с авокадо, каперсами и лимонной заправкой',
            price: 890,
            cookingTime: 12,
            weight: '180г',
            image: 'images/salmon-tartare.jpg',
            allergens: ['рыба'],
            category: 'appetizers'
        },
        {
            id: 4,
            name: 'Сырная тарелка',
            description: 'Ассорти из французских сыров с орехами и виноградом',
            price: 750,
            cookingTime: 5,
            weight: '200г',
            image: 'images/cheese-plate.jpg',
            allergens: ['молочные продукты', 'орехи'],
            category: 'appetizers'
        }
    ],
    
    soups: [
        {
            id: 5,
            name: 'Том Ям с креветками',
            description: 'Острый тайский суп с креветками, грибами и кокосовым молоком',
            price: 620,
            cookingTime: 15,
            weight: '350мл',
            image: 'images/tom-yum.jpg',
            allergens: ['морепродукты'],
            category: 'soups',
            spicy: true
        },
        {
            id: 6,
            name: 'Крем-суп из тыквы',
            description: 'Нежный суп-пюре из запеченной тыквы с имбирем и сливками',
            price: 480,
            cookingTime: 12,
            weight: '300мл',
            image: 'images/pumpkin-soup.jpg',
            allergens: ['молочные продукты'],
            category: 'soups',
            vegetarian: true
        },
        {
            id: 7,
            name: 'Борщ',
            description: 'Традиционный борщ с говядиной и сметаной',
            price: 520,
            cookingTime: 20,
            weight: '400мл',
            image: 'images/borscht.jpg',
            allergens: ['молочные продукты'],
            category: 'soups'
        }
    ],
    
    main: [
        {
            id: 8,
            name: 'Стейк Рибай',
            description: 'Сочный стейк из мраморной говядины с овощами гриль',
            price: 1850,
            cookingTime: 25,
            weight: '300г',
            image: 'images/ribeye-steak.jpg',
            allergens: [],
            category: 'main',
            popular: true
        },
        {
            id: 9,
            name: 'Лосось на гриле',
            description: 'Филе лосося с лимонным маслом и спаржей',
            price: 1320,
            cookingTime: 18,
            weight: '250г',
            image: 'images/grilled-salmon.jpg',
            allergens: ['рыба'],
            category: 'main'
        },
        {
            id: 10,
            name: 'Паста Карбонара',
            description: 'Классическая паста с беконом, яйцом и пармезаном',
            price: 780,
            cookingTime: 15,
            weight: '350г',
            image: 'images/pasta-carbonara.jpg',
            allergens: ['глютен', 'яйца', 'молочные продукты'],
            category: 'main'
        },
        {
            id: 11,
            name: 'Утиная грудка',
            description: 'Конфи из утиной грудки с вишневым соусом',
            price: 1450,
            cookingTime: 30,
            weight: '280г',
            image: 'images/duck-breast.jpg',
            allergens: [],
            category: 'main'
        },
        {
            id: 12,
            name: 'Ризотто с грибами',
            description: 'Кремовое ризотто с белыми грибами и трюфельным маслом',
            price: 890,
            cookingTime: 22,
            weight: '300г',
            image: 'images/mushroom-risotto.jpg',
            allergens: ['молочные продукты'],
            category: 'main',
            vegetarian: true
        }
    ],
    
    desserts: [
        {
            id: 13,
            name: 'Тирамису',
            description: 'Классический итальянский десерт с маскарпоне и кофе',
            price: 420,
            cookingTime: 5,
            weight: '120г',
            image: 'images/tiramisu.jpg',
            allergens: ['глютен', 'яйца', 'молочные продукты'],
            category: 'desserts',
            popular: true
        },
        {
            id: 14,
            name: 'Шоколадный фондан',
            description: 'Теплый шоколадный кекс с жидкой начинкой и мороженым',
            price: 480,
            cookingTime: 12,
            weight: '150г',
            image: 'images/chocolate-fondant.jpg',
            allergens: ['глютен', 'яйца', 'молочные продукты'],
            category: 'desserts'
        },
        {
            id: 15,
            name: 'Чизкейк Нью-Йорк',
            description: 'Классический американский чизкейк с ягодным соусом',
            price: 390,
            cookingTime: 3,
            weight: '130г',
            image: 'images/cheesecake-ny.jpg',
            allergens: ['глютен', 'яйца', 'молочные продукты'],
            category: 'desserts'
        },
        {
            id: 16,
            name: 'Панна-котта',
            description: 'Нежный итальянский десерт с ванилью и ягодами',
            price: 350,
            cookingTime: 2,
            weight: '110г',
            image: 'images/panna-cotta.jpg',
            allergens: ['молочные продукты'],
            category: 'desserts'
        }
    ],
    
    drinks: [
        {
            id: 17,
            name: 'Эспрессо',
            description: 'Классический итальянский кофе',
            price: 180,
            cookingTime: 3,
            weight: '30мл',
            image: 'images/espresso.jpg',
            allergens: [],
            category: 'drinks'
        },
        {
            id: 18,
            name: 'Капучино',
            description: 'Эспрессо с взбитым молоком и молочной пенкой',
            price: 220,
            cookingTime: 5,
            weight: '180мл',
            image: 'images/cappuccino.jpg',
            allergens: ['молочные продукты'],
            category: 'drinks'
        },
        {
            id: 19,
            name: 'Свежевыжатый апельсиновый сок',
            description: 'Натуральный сок из спелых апельсинов',
            price: 280,
            cookingTime: 2,
            weight: '250мл',
            image: 'images/orange-juice.jpg',
            allergens: [],
            category: 'drinks'
        },
        {
            id: 20,
            name: 'Лимонад домашний',
            description: 'Освежающий лимонад с мятой и льдом',
            price: 250,
            cookingTime: 3,
            weight: '300мл',
            image: 'images/lemonade.jpg',
            allergens: [],
            category: 'drinks'
        },
        {
            id: 21,
            name: 'Чай Earl Grey',
            description: 'Ароматный черный чай с бергамотом',
            price: 200,
            cookingTime: 5,
            weight: '400мл',
            image: 'images/earl-grey-tea.jpg',
            allergens: [],
            category: 'drinks'
        }
    ]
};

// Функции для работы с данными меню
class MenuDataService {
    // Получить все блюда
    static getAllDishes() {
        const allDishes = [];
        Object.values(MENU_DATA).forEach(category => {
            allDishes.push(...category);
        });
        return allDishes;
    }
    
    // Получить блюда по категории
    static getDishesByCategory(category) {
        if (category === 'all') {
            return this.getAllDishes();
        }
        return MENU_DATA[category] || [];
    }
    
    // Найти блюдо по ID
    static getDishById(id) {
        const allDishes = this.getAllDishes();
        return allDishes.find(dish => dish.id === parseInt(id));
    }
    
    // Поиск блюд по названию или описанию
    static searchDishes(query) {
        if (!query || query.trim() === '') {
            return this.getAllDishes();
        }
        
        const searchTerm = query.toLowerCase().trim();
        const allDishes = this.getAllDishes();
        
        return allDishes.filter(dish => 
            dish.name.toLowerCase().includes(searchTerm) ||
            dish.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Получить популярные блюда
    static getPopularDishes() {
        const allDishes = this.getAllDishes();
        return allDishes.filter(dish => dish.popular);
    }
    
    // Получить вегетарианские блюда
    static getVegetarianDishes() {
        const allDishes = this.getAllDishes();
        return allDishes.filter(dish => dish.vegetarian);
    }
    
    // Получить острые блюда
    static getSpicyDishes() {
        const allDishes = this.getAllDishes();
        return allDishes.filter(dish => dish.spicy);
    }
    
    // Фильтрация по аллергенам
    static filterByAllergens(excludeAllergens = []) {
        if (excludeAllergens.length === 0) {
            return this.getAllDishes();
        }
        
        const allDishes = this.getAllDishes();
        return allDishes.filter(dish => {
            return !dish.allergens.some(allergen => 
                excludeAllergens.includes(allergen)
            );
        });
    }
    
    // Сортировка блюд
    static sortDishes(dishes, sortBy = 'name') {
        const sortedDishes = [...dishes];
        
        switch (sortBy) {
            case 'name':
                return sortedDishes.sort((a, b) => a.name.localeCompare(b.name));
            case 'price-asc':
                return sortedDishes.sort((a, b) => a.price - b.price);
            case 'price-desc':
                return sortedDishes.sort((a, b) => b.price - a.price);
            case 'cooking-time':
                return sortedDishes.sort((a, b) => a.cookingTime - b.cookingTime);
            case 'popular':
                return sortedDishes.sort((a, b) => {
                    if (a.popular && !b.popular) return -1;
                    if (!a.popular && b.popular) return 1;
                    return 0;
                });
            default:
                return sortedDishes;
        }
    }
    
    // Получить статистику меню
    static getMenuStats() {
        const allDishes = this.getAllDishes();
        
        return {
            totalDishes: allDishes.length,
            categories: Object.keys(MENU_DATA).length,
            averagePrice: Math.round(
                allDishes.reduce((sum, dish) => sum + dish.price, 0) / allDishes.length
            ),
            averageCookingTime: Math.round(
                allDishes.reduce((sum, dish) => sum + dish.cookingTime, 0) / allDishes.length
            ),
            popularDishes: allDishes.filter(dish => dish.popular).length,
            vegetarianDishes: allDishes.filter(dish => dish.vegetarian).length,
            spicyDishes: allDishes.filter(dish => dish.spicy).length
        };
    }
}