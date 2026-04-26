// Генератор placeholder изображений для блюд
class ImageGenerator {
    constructor() {
        this.gradients = {
            bruschetta: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
            caesar: 'linear-gradient(135deg, #2ed573, #1e90ff)',
            'salmon-tartare': 'linear-gradient(135deg, #ff9ff3, #f368e0)',
            'cheese-plate': 'linear-gradient(135deg, #feca57, #ff9f43)',
            'tom-yam': 'linear-gradient(135deg, #ff6348, #e55039)',
            'pumpkin-soup': 'linear-gradient(135deg, #ff9500, #ff6348)',
            borscht: 'linear-gradient(135deg, #8b0000, #dc143c)',
            ribeye: 'linear-gradient(135deg, #8b4513, #a0522d)',
            'grilled-salmon': 'linear-gradient(135deg, #ff7675, #fd79a8)',
            carbonara: 'linear-gradient(135deg, #fdcb6e, #e17055)',
            'duck-breast': 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
            'mushroom-risotto': 'linear-gradient(135deg, #00b894, #00cec9)',
            tiramisu: 'linear-gradient(135deg, #d63031, #74b9ff)',
            fondant: 'linear-gradient(135deg, #2d3436, #636e72)',
            cheesecake: 'linear-gradient(135deg, #fab1a0, #e84393)',
            'panna-cotta': 'linear-gradient(135deg, #fd79a8, #fdcb6e)',
            espresso: 'linear-gradient(135deg, #2d3436, #636e72)',
            cappuccino: 'linear-gradient(135deg, #a0522d, #ddd6fe)',
            'orange-juice': 'linear-gradient(135deg, #ff7675, #fdcb6e)',
            lemonade: 'linear-gradient(135deg, #00b894, #55efc4)',
            'earl-grey': 'linear-gradient(135deg, #2d3436, #74b9ff)'
        };
        
        this.emojis = {
            bruschetta: '🍞',
            caesar: '🥗',
            'salmon-tartare': '🐟',
            'cheese-plate': '🧀',
            'tom-yam': '🍲',
            'pumpkin-soup': '🎃',
            borscht: '🍲',
            ribeye: '🥩',
            'grilled-salmon': '🐟',
            carbonara: '🍝',
            'duck-breast': '🦆',
            'mushroom-risotto': '🍄',
            tiramisu: '🍰',
            fondant: '🍫',
            cheesecake: '🍰',
            'panna-cotta': '🍮',
            espresso: '☕',
            cappuccino: '☕',
            'orange-juice': '🍊',
            lemonade: '🍋',
            'earl-grey': '🫖'
        };
    }
    
    // Генерировать SVG изображение
    generateSVG(dishKey, dishName, width = 400, height = 300) {
        const gradient = this.gradients[dishKey] || 'linear-gradient(135deg, #d4af37, #b8941f)';
        const emoji = this.emojis[dishKey] || '🍽️';
        
        // Извлекаем цвета из градиента
        const colors = this.extractColorsFromGradient(gradient);
        
        const lines = dishName.split(' ');
        const yStart = height / 2 - (lines.length * 10);
        
        return `
            <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="grad-${dishKey}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:${colors[0]};stop-opacity:1" />
                        <stop offset="100%" style="stop-color:${colors[1]};stop-opacity:1" />
                    </linearGradient>
                </defs>
                <rect width="${width}" height="${height}" fill="url(#grad-${dishKey})" rx="12"/>
                <text x="${width/2}" y="${yStart - 20}" font-family="Arial, sans-serif" font-size="48" fill="white" text-anchor="middle">${emoji}</text>
                ${lines.map((line, index) => 
                    `<text x="${width/2}" y="${yStart + index * 20}" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="white" text-anchor="middle">${line}</text>`
                ).join('')}
            </svg>
        `.trim();
    }
    
    // Извлечь цвета из CSS градиента
    extractColorsFromGradient(gradient) {
        const matches = gradient.match(/#[a-fA-F0-9]{6}|#[a-fA-F0-9]{3}/g);
        if (matches && matches.length >= 2) {
            return [matches[0], matches[1]];
        }
        return ['#d4af37', '#b8941f']; // Цвета по умолчанию
    }
    
    // Создать data URL для изображения
    createDataURL(dishKey, dishName) {
        const svg = this.generateSVG(dishKey, dishName);
        const encoded = btoa(unescape(encodeURIComponent(svg)));
        return `data:image/svg+xml;base64,${encoded}`;
    }
    
    // Создать blob URL для изображения
    createBlobURL(dishKey, dishName) {
        const svg = this.generateSVG(dishKey, dishName);
        const blob = new Blob([svg], { type: 'image/svg+xml' });
        return URL.createObjectURL(blob);
    }
    
    // Заменить изображения на странице
    replaceImages() {
        const dishImages = document.querySelectorAll('.dish-image img');
        
        dishImages.forEach(img => {
            const dishCard = img.closest('.dish-card');
            if (!dishCard) return;
            
            const dishId = dishCard.dataset.dishId;
            const dish = MenuDataService.getDishById(parseInt(dishId));
            
            if (dish) {
                const dishKey = this.getDishKey(dish.name);
                const dataURL = this.createDataURL(dishKey, dish.name);
                
                // Заменяем src на сгенерированное изображение
                img.src = dataURL;
                img.alt = dish.name;
            }
        });
    }
    
    // Получить ключ блюда из названия
    getDishKey(dishName) {
        const keyMap = {
            'Брускетта с томатами': 'bruschetta',
            'Салат Цезарь': 'caesar',
            'Тартар из лосося': 'salmon-tartare',
            'Сырная тарелка': 'cheese-plate',
            'Том Ям с креветками': 'tom-yam',
            'Крем-суп из тыквы': 'pumpkin-soup',
            'Борщ': 'borscht',
            'Стейк Рибай': 'ribeye',
            'Лосось на гриле': 'grilled-salmon',
            'Паста Карбонара': 'carbonara',
            'Утиная грудка': 'duck-breast',
            'Ризотто с грибами': 'mushroom-risotto',
            'Тирамису': 'tiramisu',
            'Шоколадный фондан': 'fondant',
            'Чизкейк Нью-Йорк': 'cheesecake',
            'Панна-котта': 'panna-cotta',
            'Эспрессо': 'espresso',
            'Капучино': 'cappuccino',
            'Свежевыжатый апельсиновый сок': 'orange-juice',
            'Лимонад домашний': 'lemonade',
            'Чай Earl Grey': 'earl-grey'
        };
        
        return keyMap[dishName] || 'default';
    }
}

// Создаем глобальный экземпляр генератора изображений
const imageGenerator = new ImageGenerator();