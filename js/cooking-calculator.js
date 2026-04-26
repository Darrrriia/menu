// Калькулятор времени приготовления
class CookingCalculator {
    constructor() {
        this.parallelCookingRules = {
            // Блюда, которые можно готовить параллельно
            parallel: [
                ['appetizers', 'drinks'], // Закуски и напитки готовятся быстро
                ['soups', 'desserts'], // Супы и десерты можно готовить одновременно
            ],
            // Блюда, которые должны готовиться последовательно
            sequential: [
                ['main'], // Основные блюда требуют полного внимания
            ]
        };
        
        this.categoryPriority = {
            'drinks': 1,      // Напитки готовятся первыми
            'appetizers': 2,  // Затем закуски
            'soups': 3,       // Супы
            'main': 4,        // Основные блюда
            'desserts': 5     // Десерты в конце
        };
    }
    
    // Рассчитать общее время приготовления заказа
    calculateTotalCookingTime(cartItems) {
        if (!cartItems || cartItems.length === 0) {
            return 0;
        }
        
        // Группируем блюда по категориям
        const dishesByCategory = this.groupDishesByCategory(cartItems);
        
        // Рассчитываем время для каждой категории
        const categoryTimes = this.calculateCategoryTimes(dishesByCategory);
        
        // Определяем параллельные и последовательные группы
        const cookingGroups = this.organizeCookingGroups(categoryTimes);
        
        // Рассчитываем общее время
        return this.calculateFinalTime(cookingGroups);
    }
    
    // Группировка блюд по категориям
    groupDishesByCategory(cartItems) {
        const grouped = {};
        
        cartItems.forEach(item => {
            const category = item.dish.category;
            if (!grouped[category]) {
                grouped[category] = [];
            }
            grouped[category].push(item);
        });
        
        return grouped;
    }
    
    // Расчет времени для каждой категории
    calculateCategoryTimes(dishesByCategory) {
        const categoryTimes = {};
        
        Object.entries(dishesByCategory).forEach(([category, items]) => {
            categoryTimes[category] = this.calculateCategoryTime(items);
        });
        
        return categoryTimes;
    }
    
    // Расчет времени для одной категории
    calculateCategoryTime(items) {
        if (items.length === 0) return 0;
        
        // Для одинаковых блюд время не увеличивается пропорционально
        const uniqueDishes = new Map();
        
        items.forEach(item => {
            const dishId = item.dish.id;
            if (!uniqueDishes.has(dishId)) {
                uniqueDishes.set(dishId, {
                    dish: item.dish,
                    totalQuantity: 0
                });
            }
            uniqueDishes.get(dishId).totalQuantity += item.quantity;
        });
        
        let maxTime = 0;
        
        uniqueDishes.forEach(({ dish, totalQuantity }) => {
            // Базовое время приготовления
            let dishTime = dish.cookingTime;
            
            // Увеличиваем время для больших количеств
            if (totalQuantity > 1) {
                // Каждая дополнительная порция добавляет 20% времени
                const additionalTime = Math.ceil(dishTime * 0.2 * (totalQuantity - 1));
                dishTime += additionalTime;
            }
            
            maxTime = Math.max(maxTime, dishTime);
        });
        
        return maxTime;
    }
    
    // Организация групп приготовления
    organizeCookingGroups(categoryTimes) {
        const groups = [];
        const processedCategories = new Set();
        
        // Сначала обрабатываем параллельные группы
        this.parallelCookingRules.parallel.forEach(parallelGroup => {
            const groupCategories = parallelGroup.filter(cat => 
                categoryTimes[cat] && !processedCategories.has(cat)
            );
            
            if (groupCategories.length > 0) {
                const groupTime = Math.max(
                    ...groupCategories.map(cat => categoryTimes[cat])
                );
                
                groups.push({
                    type: 'parallel',
                    categories: groupCategories,
                    time: groupTime
                });
                
                groupCategories.forEach(cat => processedCategories.add(cat));
            }
        });
        
        // Затем обрабатываем последовательные группы
        this.parallelCookingRules.sequential.forEach(sequentialGroup => {
            sequentialGroup.forEach(category => {
                if (categoryTimes[category] && !processedCategories.has(category)) {
                    groups.push({
                        type: 'sequential',
                        categories: [category],
                        time: categoryTimes[category]
                    });
                    processedCategories.add(category);
                }
            });
        });
        
        // Обрабатываем оставшиеся категории
        Object.entries(categoryTimes).forEach(([category, time]) => {
            if (!processedCategories.has(category)) {
                groups.push({
                    type: 'sequential',
                    categories: [category],
                    time: time
                });
            }
        });
        
        // Сортируем группы по приоритету
        return this.sortGroupsByPriority(groups);
    }
    
    // Сортировка групп по приоритету
    sortGroupsByPriority(groups) {
        return groups.sort((a, b) => {
            const aPriority = Math.min(...a.categories.map(cat => 
                this.categoryPriority[cat] || 999
            ));
            const bPriority = Math.min(...b.categories.map(cat => 
                this.categoryPriority[cat] || 999
            ));
            
            return aPriority - bPriority;
        });
    }
    
    // Расчет финального времени
    calculateFinalTime(cookingGroups) {
        let totalTime = 0;
        let parallelTime = 0;
        
        cookingGroups.forEach(group => {
            if (group.type === 'parallel') {
                // Параллельные группы выполняются одновременно
                parallelTime = Math.max(parallelTime, group.time);
            } else {
                // Добавляем накопленное параллельное время
                if (parallelTime > 0) {
                    totalTime += parallelTime;
                    parallelTime = 0;
                }
                // Последовательные группы добавляются к общему времени
                totalTime += group.time;
            }
        });
        
        // Добавляем оставшееся параллельное время
        if (parallelTime > 0) {
            totalTime += parallelTime;
        }
        
        // Добавляем буферное время для координации
        const bufferTime = Math.ceil(totalTime * 0.1); // 10% буфер
        totalTime += Math.min(bufferTime, 5); // Максимум 5 минут буфера
        
        return Math.max(totalTime, 1); // Минимум 1 минута
    }
    
    // Получить детальную информацию о времени приготовления
    getCookingTimeDetails(cartItems) {
        if (!cartItems || cartItems.length === 0) {
            return {
                totalTime: 0,
                breakdown: [],
                estimatedDelivery: null
            };
        }
        
        const dishesByCategory = this.groupDishesByCategory(cartItems);
        const categoryTimes = this.calculateCategoryTimes(dishesByCategory);
        const cookingGroups = this.organizeCookingGroups(categoryTimes);
        const totalTime = this.calculateFinalTime(cookingGroups);
        
        const breakdown = cookingGroups.map(group => ({
            type: group.type,
            categories: group.categories.map(cat => CONFIG.categories[cat]),
            time: group.time,
            dishes: group.categories.flatMap(cat => 
                dishesByCategory[cat]?.map(item => ({
                    name: item.dish.name,
                    quantity: item.quantity,
                    cookingTime: item.dish.cookingTime
                })) || []
            )
        }));
        
        return {
            totalTime,
            breakdown,
            estimatedDelivery: Utils.getEstimatedTime(totalTime + CONFIG.order.deliveryBuffer)
        };
    }
    
    // Рассчитать время для конкретного блюда с учетом количества
    calculateDishTime(dish, quantity) {
        let baseTime = dish.cookingTime;
        
        if (quantity > 1) {
            // Каждая дополнительная порция добавляет 20% времени
            const additionalTime = Math.ceil(baseTime * 0.2 * (quantity - 1));
            baseTime += additionalTime;
        }
        
        return baseTime;
    }
    
    // Проверить, можно ли готовить блюда параллельно
    canCookInParallel(category1, category2) {
        return this.parallelCookingRules.parallel.some(group => 
            group.includes(category1) && group.includes(category2)
        );
    }
    
    // Получить рекомендации по оптимизации времени
    getOptimizationSuggestions(cartItems) {
        const suggestions = [];
        
        if (!cartItems || cartItems.length === 0) {
            return suggestions;
        }
        
        const dishesByCategory = this.groupDishesByCategory(cartItems);
        
        // Проверяем на большое количество основных блюд
        if (dishesByCategory.main && dishesByCategory.main.length > 3) {
            suggestions.push({
                type: 'warning',
                message: 'Большое количество основных блюд может увеличить время ожидания',
                recommendation: 'Рассмотрите возможность разделить заказ на несколько частей'
            });
        }
        
        // Проверяем на отсутствие быстрых блюд
        const hasQuickDishes = cartItems.some(item => item.dish.cookingTime <= 5);
        if (!hasQuickDishes && cartItems.length > 1) {
            suggestions.push({
                type: 'tip',
                message: 'Добавьте напитки или закуски для более быстрого начала трапезы',
                recommendation: 'Напитки и некоторые закуски подаются в течение 5 минут'
            });
        }
        
        return suggestions;
    }
}