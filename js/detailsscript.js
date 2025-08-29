// Cookie functions
const cookieManager = {
    // Set a cookie with name, value, and expiration days
    setCookie: function(name, value, days) {
        const expires = new Date();
        expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
        document.cookie = `${name}=${encodeURIComponent(value)};expires=${expires.toUTCString()};path=/`;
    },
    
    // Get a cookie by name
    getCookie: function(name) {
        const nameEQ = name + "=";
        const cookies = document.cookie.split(';');
        for(let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i];
            while (cookie.charAt(0) === ' ') {
                cookie = cookie.substring(1);
            }
            if (cookie.indexOf(nameEQ) === 0) {
                return decodeURIComponent(cookie.substring(nameEQ.length));
            }
        }
        return null;
    },
    
    // Initialize user visit tracking
    initVisitTracking: function() {
        let visitCount = parseInt(this.getCookie('visitCount')) || 0;
        visitCount++;
        this.setCookie('visitCount', visitCount, 365);
        
        return visitCount;
    },
    
    // Track recently viewed foods
    trackFoodView: function(foodId, foodName) {
        // Get current recently viewed foods or initialize empty array
        let recentFoods = [];
        const recentFoodsCookie = this.getCookie('recentFoods');
        
        if (recentFoodsCookie) {
            try {
                recentFoods = JSON.parse(recentFoodsCookie);
            } catch (e) {
                console.error('Error parsing recentFoods cookie:', e);
            }
        }
        
        // Remove if already exists to avoid duplicates
        recentFoods = recentFoods.filter(food => food.id !== foodId);
        
        // Add new food to beginning of array
        recentFoods.unshift({
            id: foodId,
            name: foodName,
            timestamp: new Date().toISOString()
        });
        
        // Keep only the 5 most recent items
        if (recentFoods.length > 5) {
            recentFoods = recentFoods.slice(0, 5);
        }
        
        // Save back to cookie
        this.setCookie('recentFoods', JSON.stringify(recentFoods), 30);
        
        return recentFoods;
    },
    
    // Get visit message based on visit count
    getVisitMessage: function(visitCount) {
        if (visitCount === 1) {
            return "Welcome to the Malaysian Food World! 🍴";
        } else if (visitCount <= 3) {
            return `You've explored ${visitCount} times! Malaysian food is amazing, right? 😊`;
        } else if (visitCount <= 7) {
            return `You've explored ${visitCount} times! Becoming a Malaysian food expert! 🍜`;
        } else if (visitCount <= 10) {
            return `Wow! ${visitCount} explorations! You're a true Malaysian food lover! ❤️`;
        } else {
            return `${visitCount} visits! You're officially a Malaysian food connoisseur! 👑`;
        }
    }
};

// Display visit notification
function showVisitNotification(visitCount) {
    const message = cookieManager.getVisitMessage(visitCount);
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'visit-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Show notification with animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Set up close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Display recently viewed foods
function displayRecentlyViewed() {
    const recentFoodsCookie = cookieManager.getCookie('recentFoods');
    if (!recentFoodsCookie) return;
    
    try {
        const recentFoods = JSON.parse(recentFoodsCookie);
        if (recentFoods.length === 0) return;
        
        // Create recently viewed section
        const recentHtml = `
            <div class="recently-viewed-section mt-5">
                <h3 class="section-title">
                    <i class="fas fa-history"></i> Recently Viewed Foods
                </h3>
                <div class="recent-foods-grid">
                    ${recentFoods.map(food => {
                        const foodData = findFoodById(food.id);
                        if (!foodData) return '';
                        return `
                            <div class="recent-food-item">
                                <a href="details.html?id=${food.id}">
                                    <img src="${foodData.image}" alt="${foodData.name}">
                                    <span>${foodData.name}</span>
                                </a>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
        
        // Add to page
        const foodDetailContent = document.getElementById('foodDetailContent');
        if (foodDetailContent) {
            foodDetailContent.insertAdjacentHTML('beforeend', recentHtml);
        }
    } catch (e) {
        console.error('Error displaying recently viewed foods:', e);
    }
}

// Modify the $(document).ready function to include visit tracking
$(document).ready(function() {
    const foodId = getFoodIdFromUrl();
    
    // Initialize visit tracking
    const visitCount = cookieManager.initVisitTracking();
    
    if (foodId) {
        // Show loading state
        $('#foodDetailContent').html(`
            <div class="text-center py-5">
                <div class="spinner-border text-warning" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-3">Loading food details...</p>
            </div>
        `);
        
        // Fetch food data (simulated API call)
        setTimeout(() => {
            const food = findFoodById(foodId);
            displayFoodDetails(food);
            
            // Track this food view
            if (food) {
                cookieManager.trackFoodView(food.id, food.name);
                
                // Show visit notification
                showVisitNotification(visitCount);
                
                // Display recently viewed foods
                displayRecentlyViewed();
            }
            
            // Update page title
            document.title = `${food.name} - Jalan-Jalan Cari Makan`;
        }, 500);
    } else {
        $('#foodDetailContent').html(`
            <div class="alert alert-warning text-center">
                <h2>No Food Selected</h2>
                <p>Please select a food item from the list to view details.</p>
                <a href="foodlist.html" class="btn btn-primary">Back to Food List</a>
            </div>
        `);
        
        // Still show visit notification even if no specific food
        showVisitNotification(visitCount);
    }
    
    // Set up scroll animations for new sections
    setupScrollAnimations();
    
    // Initialize the food explorer panel
    foodExplorerPanel.init();
});

// Food Exploration Tracker
const foodExplorer = {
    // Initialize exploration data
    init: function() {
        if (!localStorage.getItem('food_exploration_journey')) {
            const initialData = {
                journeyStart: new Date().toISOString(),
                totalFoodsDiscovered: 0,
                totalExplorationTime: 0,
                foods: {},
                cuisineMastery: {},
                achievements: [],
                lastDiscovery: null
            };
            localStorage.setItem('food_exploration_journey', JSON.stringify(initialData));
        }
        
        if (!sessionStorage.getItem('current_exploration_session')) {
            const sessionData = {
                sessionStart: new Date().toISOString(),
                foodsExplored: [],
                timeSpent: 0,
                currentFood: null
            };
            sessionStorage.setItem('current_exploration_session', JSON.stringify(sessionData));
        }
    },
    
    // Record discovery of a new food
    discoverFood: function(foodId, foodName, foodOrigin) {
        const journey = JSON.parse(localStorage.getItem('food_exploration_journey'));
        const session = JSON.parse(sessionStorage.getItem('current_exploration_session'));
        
        // Check if this is a new discovery
        const isNewDiscovery = !journey.foods[foodId];
        
        if (isNewDiscovery) {
            journey.totalFoodsDiscovered++;
            journey.foods[foodId] = {
                name: foodName,
                origin: foodOrigin,
                firstDiscovered: new Date().toISOString(),
                timesExplored: 0,
                totalTime: 0
            };
            
            // Check for achievements
            this.checkAchievements(journey);
        }
        
        // Update current session
        if (!session.foodsExplored.includes(foodId)) {
            session.foodsExplored.push(foodId);
        }
        
        session.currentFood = {
            id: foodId,
            name: foodName,
            startTime: new Date().toISOString()
        };
        
        journey.lastDiscovery = {
            id: foodId,
            name: foodName,
            timestamp: new Date().toISOString()
        };
        
        localStorage.setItem('food_exploration_journey', JSON.stringify(journey));
        sessionStorage.setItem('current_exploration_session', JSON.stringify(session));
        
        return {
            isNewDiscovery: isNewDiscovery,
            stats: journey.foods[foodId] || { timesExplored: 0, totalTime: 0, firstDiscovered: null }
        };
    },
    
    // Record time spent exploring a food
    recordExplorationTime: function(foodId, minutes) {
        const journey = JSON.parse(localStorage.getItem('food_exploration_journey'));
        const session = JSON.parse(sessionStorage.getItem('current_exploration_session'));
        
        // Update food stats
        if (journey.foods[foodId]) {
            journey.foods[foodId].timesExplored++;
            journey.foods[foodId].totalTime += minutes;
            
            // Update cuisine mastery
            const cuisineType = this.getCuisineType(foodId);
            journey.cuisineMastery[cuisineType] = (journey.cuisineMastery[cuisineType] || 0) + minutes;
        }
        
        // Update overall stats
        journey.totalExplorationTime += minutes;
        session.timeSpent += minutes;
        
        localStorage.setItem('food_exploration_journey', JSON.stringify(journey));
        sessionStorage.setItem('current_exploration_session', JSON.stringify(session));
        
        return journey.foods[foodId];
    },
    
    // Get exploration statistics
    getExplorationStats: function() {
        const journey = JSON.parse(localStorage.getItem('food_exploration_journey'));
        const session = JSON.parse(sessionStorage.getItem('current_exploration_session'));
        
        return {
            totalFoods: journey.totalFoodsDiscovered,
            totalTime: journey.totalExplorationTime,
            sessionTime: session.timeSpent,
            sessionFoods: session.foodsExplored.length,
            lastDiscovery: journey.lastDiscovery,
            cuisineMastery: journey.cuisineMastery
        };
    },
    
    // Get stats for a specific food
    getFoodStats: function(foodId) {
        const journey = JSON.parse(localStorage.getItem('food_exploration_journey'));
        return journey.foods[foodId] || { timesExplored: 0, totalTime: 0, firstDiscovered: null };
    },
    
    // Determine cuisine type based on food ID
    getCuisineType: function(foodId) {
        const cuisineMap = {
            'nasi_lemak': 'malay',
            'laksa': 'nonya',
            'roti_canai': 'indian',
            'satay': 'malay',
            'char_kway_teow': 'chinese',
            'apam_balik': 'traditional',
            'cendol': 'dessert',
            'bak_kut_teh': 'chinese',
            'nasi_kerabu': 'kelantanese',
            'ramly_burger': 'modern_malaysian'
        };
        
        return cuisineMap[foodId] || 'malaysian';
    },
    
    // Check and unlock achievements
    checkAchievements: function(journey) {
        const achievements = [];
        const totalFoods = journey.totalFoodsDiscovered;
        
        if (totalFoods >= 5 && !journey.achievements.includes('food_explorer')) {
            achievements.push('food_explorer');
        }
        if (totalFoods >= 10 && !journey.achievements.includes('gourmet_explorer')) {
            achievements.push('gourmet_explorer');
        }
        if (totalFoods >= 15 && !journey.achievements.includes('culinary_master')) {
            achievements.push('culinary_master');
        }
        
        // Add new achievements
        journey.achievements = [...journey.achievements, ...achievements];
        return achievements;
    },
    
    // Get all achievements
    getAchievements: function() {
        const journey = JSON.parse(localStorage.getItem('food_exploration_journey'));
        return journey.achievements;
    },
    
    // Format time for display
    formatTime: function(minutes) {
        if (minutes < 60) {
            return `${minutes} min`;
        } else {
            const hours = Math.floor(minutes / 60);
            const mins = minutes % 60;
            return `${hours}h ${mins}m`;
        }
    },
    
    // Format date for display
    formatDate: function(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }
};

// Initialize the food explorer
foodExplorer.init();

// Food data
const foods = [
    {
        id: 'apam_balik',
        name: 'Apam Balik',
        origin: "Traditional Malaysian Dessert",
        description: 'Sweet Peanut Pancake',
        image: 'images/ApamBalik.jpg',
        history: 'Apam Balik is believed to have originated from Fujian, China, brought to Southeast Asia by Chinese immigrants, especially the Hokkien community. Over time, it was adapted with local ingredients and flavor in Malaysia, Singapore, Indonesia, and Brunei. In Malaysia, it\'s now a popular street food, especially at night markets (pasar malam).',
        ingredients: [
            {name: 'Flour', amount: '220g'},
            {name: 'Baking Soda', amount: '1/2 teaspoon'},
            {name: 'Dry Yeast', amount: '1/2 cup'},
            {name: 'Sugar', amount: '50g'},
            {name: 'Water', amount: '310ml'},
            {name: 'Egg', amount: '2'},
            {name: 'Raw Peanuts', amount: '120g'}
        ],
        preparation: [
            'Roast raw peanuts in an oven at 175â„ƒ for 15 to 20 minutes.',
            'Mix flour, dry yeast, sugar, and baking soda together.',
            'Add water and eggs to the mixed flour and stir well.',
            'Cover the batter with plastic wrap and let it sit for 30 minutes.',
            'Remove the roasted peanuts from the oven, then crush them after shelling them.',
            'Melt some unsalted butter in a non-stick pan.',
            'Pour a spoonful of batter into the pan and cook for 2-3 minutes until bubbles form.',
            'Add toppings and fold in half before serving.'
        ],
        video: 'https://www.bing.com/videos/riverview/relatedvideo?q=apam+balik&&mid=66ADE03E2EE26283746366ADE03E2EE262837463&FORM=VCGVRP',
        location: {
            name: 'Apam Balik Nusantara', 
            address: 'Depan Eco Shop, Jalan Bahru, Taman Rona, 86400 Parit Raja, Johor', 
            hours: '3:00PM - 7:00PM', 
            price: "RM 6-12",
            rating: 4.5,
            reviews: 128,
            badge: 'bg-success',
            mapLink: 'maps.html'
        },
        nutrition: [
            {name: 'Calories', value: '275 kcal'},
            {name: 'Protein', value: '8.32g'},
            {name: 'Carbohydrates', value: '51.5g'},
            {name: 'Fat', value: '3.59g'}
        ]
    },
    {
        id: 'bak_kut_teh',
        name: 'Bak Kut Teh',
        origin: "Hokkien Heritage Dish",
        description: 'Herbal Pork Rib Soup',
        image: 'images/BakKutTeh.webp',
        history: 'Bak Kut Teh, which translates to "meat bone tea", is a popular Chinese-Malaysian dish. It originated from the Fujian province in China and was brought to Malaysia by Hokkien immigrants. The dish consists of pork ribs simmered in a complex broth of herbs and spices for hours. In Malaysia, it has become a national favorite, especially as a breakfast dish or late-night supper.',
        ingredients: [
            {name: 'Pork Ribs', amount: '1 kg'},
            {name: 'Garlic', amount: '1 whole bulb'},
            {name: 'Chinese Herbs', amount: '1 packet'},
            {name: 'Soy Sauce', amount: '3 tbsp'},
            {name: 'Dark Soy Sauce', amount: '1 tbsp'},
            {name: 'Rock Sugar', amount: '20g'},
            {name: 'Water', amount: '2 liters'},
            {name: 'Star Anise', amount: '3 pieces'},
            {name: 'Cinnamon Stick', amount: '1 stick'}
        ],
        preparation: [
            'Blanch pork ribs in boiling water for 5 minutes to remove impurities.',
            'Rinse the ribs and set aside.',
            'In a large pot, add water, garlic, herbs, star anise, and cinnamon stick.',
            'Bring to a boil, then reduce heat and simulate for 30 minutes.',
            'Add pork ribs, soy sauces, and rock sugar.',
            'Simmer on low heat for 2-3 hours until meat is tender.',
            'Serve hot with steamed rice and Chinese tea.'
        ],
        video: 'https://www.bing.com/videos/riverview/relatedvideo?q=bak+kut+teh&mid=66098BA9645F77A109A466098BA9645F77A109A4&FORM=VIRE',
        location: {
            name: 'Teluk Pulai Bak Kut Teh', 
            address: '32-2, Jalan Batai Laut 5, Taman Intan, 41300 Klang, Selangor', 
            hours: '7:00AM - 3:30PM', 
            price: "RM15–RM25",
            rating: 4.7,
            reviews: 320,
            badge: 'bg-success',
            mapLink: 'maps.html'
        },
        nutrition: [
            {name: 'Calories', value: '450 kcal'},
            {name: 'Protein', value: '35g'},
            {name: 'Carbohydrates', value: '10g'},
            {name: 'Fat', value: '28g'}
        ]
    },
    {
        id: 'cendol',
        name: 'Cendol',
        origin: "Southeast Asian Dessert",
        description: 'Icy Sweet Dessert with Coconut Milk',
        image: 'images/Cendol.jpg',
        history: 'Cendol is a traditional Southeast Asian dessert that has been enjoyed for centuries. In Malaysia, it is a popular street food especially during hot weather. The name "cendol" refers to the green rice flour jelly noodles that are a key component of the dessert. The combination of shaved ice, coconut milk, palm sugar syrup, and cendol creates a refreshing treat that has become a cultural icon.',
        ingredients: [
            {name: 'Cendol (Green Jelly)', amount: '1 cup'},
            {name: 'Shaved Ice', amount: '2 cups'},
            {name: 'Coconut Milk', amount: '1 cup'},
            {name: 'Palm Sugar Syrup', amount: '1/2 cup'},
            {name: 'Red Beans', amount: '1/4 cup'},
            {name: 'Glutinous Rice', amount: '1/4 cup'},
            {name: 'Corn', amount: '2 tbsp'},
        ],
        preparation: [
            'Prepare cendol jelly by mixing rice flour with pandan juice and water, then pressing through a sieve into boiling water.',
            'Cook red beans and glutinous rice separately until soft.',
            'Make palm sugar syrup by melting palm sugar with water.',
            'In a bowl, place shaved ice at the bottom.',
            'Add cendol, red beans, glutinous rice, and corn on top of the ice.',
            'Pour coconut milk and palm sugar syrup over the ingredients.',
            'Serve immediately while cold.'
        ],
        video:'https://www.bing.com/videos/riverview/relatedvideo?&q=cendol&&mid=E18F814BF77369E179C5E18F814BF77369E179C5&&FORM=VRDGAR',
        location: {
            name: 'Cendol Durian Runtuh', 
            address: 'Starparc Point, Danau Kota, 53100 Kuala Lumpur, Federal Territory of Kuala Lumpur', 
            hours: '2.00PM – 3.00AM', 
            price: "RM 4 - RM 40",
            rating: 4.6,
            reviews: 210,
            badge: 'bg-success',
            mapLink: 'maps.html'
        },
        nutrition: [
            {name: 'Calories', value: '350 kcal'},
            {name: 'Protein', value: '5g'},
            {name: 'Carbohydrates', value: '60g'},
            {name: 'Fat', value: '12g'}
        ],
    },
    {
        id: 'char_kway_teow',
        name: 'Char Kway Teow',
        origin: "Penang Street Food",
        description: 'Stir-fried Rice Noodles',
        image: 'images/CharKwayTeow.webp',
        history: 'Char Kway Teow is a popular noodle dish that originated in Penang, Malaysia. It was created by Chinese immigrants and has become one of Malaysia\'s most iconic street foods. The name translates to "stir-fried rice cake strips". Traditionally, it was a cheap meal for laborers and farmers, providing high energy from the carbohydrates and fat. Today, it is enjoyed by people from all walks of life.',
        ingredients: [
            {name: 'Flat Rice Noodles', amount: '300g'},
            {name: 'Prawns', amount: '10 pieces'},
            {name: 'Chinese Sausage', amount: '1, sliced'},
            {name: 'Bean Sprouts', amount: '1 cup'},
            {name: 'Chives', amount: '1/2 cup'},
            {name: 'Egg', amount: '2'},
            {name: 'Garlic', amount: '3 cloves'},
            {name: 'Dark Soy Sauce', amount: '2 tbsp'},
            {name: 'Light Soy Sauce', amount: '1 tbsp'},
            {name: 'Chili Paste', amount: '1 tsp'},
        ],
        preparation: [
            'Heat oil in a wok over high heat.',
            'Add minced garlic and stir-fry until fragrant.',
            'Add prawns and Chinese sausage, stir-fry until prawns turn pink.',
            'Push ingredients to one side, crack eggs into wok and scramble.',
            'Add rice noodles and stir-fry quickly.',
            'Add soy sauces, chili paste, and stir well.',
            'Add bean sprouts and chives, stir-fry for another minute.',
            'Serve hot with lime wedges.'
        ],
        video:'https://www.bing.com/videos/riverview/relatedvideo?&q=char+kway+teow&&mid=01152DB1EDBC4D3C786301152DB1EDBC4D3C7863&&FORM=VRDGAR',
        location: {
            name: 'Ah Leng Char Koay Teow', 
            address: '343, Jalan Dato Keramat, Kampung Makam, 10150 George Town, Pulau Pinang', 
            hours: '10:00AM - 4:00PM',
            price: "RM 10-20",
            rating: 4.8,
            reviews: 203, 
            badge: 'bg-success',
            mapLink: 'maps.html'
        },
        nutrition: [
            {name: 'Calories', value: '750 kcal'},
            {name: 'Protein', value: '25g'},
            {name: 'Carbohydrates', value: '90g'},
            {name: 'Fat', value: '32g'}
        ],
    },
    {
        id: 'laksa',
        name: 'Laksa',
        origin: "Peranakan Specialty",
        description: 'Spicy Noodle Soup',
        image: 'images/Laksa.jpg',
        history: 'Laksa is a popular spicy noodle soup that reflects the multicultural heritage of Malaysia. It has Peranakan (Chinese-Malay) origins and comes in various regional styles. The two main types in Malaysia are Asam Laksa (sour fish-based) and Curry Laksa (coconut curry-based). Laksa has become one of Malaysia\'s signature dishes, with each region having its own unique variation.',
        ingredients: [
            {name: 'Laksa Noodles', amount: '200g'},
            {name: 'Fish', amount: '300g'},
            {name: 'Tamarind Paste', amount: '3 tbsp'},
            {name: 'Laksa Paste', amount: '4 tbsp'},
            {name: 'Coconut Milk', amount: '1 cup'},
            {name: 'Pineapple', amount: '1/2 cup, diced'},
            {name: 'Cucumber', amount: '1/2, julienned'},
            {name: 'Onion', amount: '1, sliced'},
            {name: 'Mint Leaves', amount: '1/4 cup'},
            {name: 'Shrimp Paste', amount: '1 tsp'},
        ],
        preparation: [
            'Boil fish in water until cooked, then flake the fish and set aside broth.',
            'In a pot, heat oil and sautÃ© laksa paste until fragrant.',
            'Add fish broth, tamarind paste, and bring to a boil.',
            'Simmer for 15 minutes, then add coconut milk.',
            'Cook noodles according to package instructions.',
            'Assemble bowl: noodles at bottom, pour hot soup over.',
            'Top with flaked fish, pineapple, cucumber, onion, and mint.',
            'Serve with shrimp paste on the side.'
        ],
        video:'https://www.bing.com/videos/riverview/relatedvideo?&q=penang+laksa&&mid=3B9CC83C052BE0499D613B9CC83C052BE0499D61&&FORM=VRDGAR',
        location: {
            name: 'Penang Road Famous Laksa', 
            address: '5-7, Lebuh Keng Kwee, George Town, 10100 George Town, Pulau Pinang', 
            hours: '9:00AM - 5:30PM', 
            price: "RM 7-10",
            rating: 4.6,
            reviews: 142,
            badge: 'bg-success',
            mapLink: 'maps.html'
        },
        nutrition: [
            {name: 'Calories', value: '550 kcal'},
            {name: 'Protein', value: '30g'},
            {name: 'Carbohydrates', value: '65g'},
            {name: 'Fat', value: '18g'}
        ],
    },
    {
        id: 'nasi_kerabu',
        name: 'Nasi Kerabu',
        origin: "Kelantan Traditional Dish",
        description: 'Blue Rice with Herbs',
        image: 'images/NasiKerabu.jpg',
        history: 'Nasi Kerabu is a traditional rice dish from the state of Kelantan in northeastern Malaysia. The name means "herb rice" in Malay. The distinctive blue color comes from the petals of the butterfly pea flower (bunga telang). This dish is a complete meal with rice served with various herbs, vegetables, and protein. It represents the rich culinary heritage of Kelantan and is often served during special occasions.',
        ingredients: [
            {name: 'Rice', amount: '2 cups'},
            {name: 'Butterfly Pea Flowers', amount: '10-15'},
            {name: 'Coconut', amount: '1, grated'},
            {name: 'Fish', amount: '1, grilled'},
            {name: 'Bean Sprouts', amount: '1 cup'},
            {name: 'Long Beans', amount: '1/2 cup, sliced'},
            {name: 'Cabbage', amount: '1/2 cup, shredded'},
            {name: 'Cucumber', amount: '1/2, sliced'},
            {name: 'Salted Egg', amount: '1'},
            {name: 'Budu (Fish Sauce)', amount: '2 tbsp'},
        ],
        preparation: [
            'Soak butterfly pea flowers in hot water to extract blue color.',
            'Wash rice and cook with the blue-colored water.',
            'Prepare kerisik: toast grated coconut until golden brown, then pound into paste.',
            'Grill fish until cooked and flake it.',
            'Blanch bean sprouts, long beans, and cabbage briefly.',
            'Arrange blue rice on plate, surround with vegetables.',
            'Top with flaked fish, kerisik, and budu sauce.',
            'Garnish with cucumber slices and salted egg.'
        ],
        video:'https://www.bing.com/videos/riverview/relatedvideo?&q=Nasi+kerabu&&mid=426074D53580051B317B426074D53580051B317B&&FORM=VRDGAR',
        location: {
            name: 'Nasi Kerabu Moknab', 
            address: ' 2 Jalan 1/132 Gasing Indah, Off, Jalan Pantai Dalam, Pantai Dalam, 59200 Kuala Lumpur', 
            hours: '7:30AM - 11:30PM', 
            price: "RM 8-20",
            rating: 4.7,
            reviews: 158,
            badge: 'bg-success',
            mapLink: 'maps.html'
        },
        nutrition: [
            {name: 'Calories', value: '600 kcal'},
            {name: 'Protein', value: '25g'},
            {name: 'Carbohydrates', value: '85g'},
            {name: 'Fat', value: '15g'}
        ],
    },
    {
        id: 'nasi_lemak',
        name: 'Nasi Lemak',
        origin: "Malaysia's National Dish",
        description: 'Coconut Milk Rice with Savory Accompaniments',
        image: 'images/NasiLemak.webp',
        history: 'Nasi Lemak is considered Malaysia\'s national dish. Its name translates to "fatty rice" in Malay, referring to the rice cooked in coconut milk that gives it a rich, creamy texture. The dish originated in the Malay Peninsula as early as the 15th century and has evolved to become a beloved breakfast staple across all ethnic groups in Malaysia. Traditionally wrapped in banana leaves, Nasi Lemak was a convenient meal for farmers and fishermen before starting their day.',
        ingredients: [
            {name: 'Rice', amount: '2 cups'},
            {name: 'Coconut Milk', amount: '1 cup'},
            {name: 'Pandan Leaves', amount: '3-4 leaves'},
            {name: 'Sambal', amount: '1/2 cup'},
            {name: 'Anchovies', amount: '1/2 cup'},
            {name: 'Peanuts', amount: '1/4 cup'},
            {name: 'Cucumber', amount: '1, sliced'},
            {name: 'Hard-boiled Egg', amount: '1'},
            {name: 'Fried Chicken', amount: '1 piece'},
        ],
        preparation: [
            'Rinse rice until water runs clear, then soak for 30 minutes.',
            'Drain rice and cook with coconut milk, pandan leaves, and salt.',
            'Fry anchovies and peanuts until crispy.',
            'Prepare sambal: blend chilies, shallots, garlic, and belacan, then fry with tamarind juice.',
            'Slice cucumber and boil egg.',
            'Fry chicken until golden and crispy.',
            'Serve rice with sambal, anchovies, peanuts, cucumber, egg, and chicken.'
        ],
        video:'https://www.bing.com/videos/riverview/relatedvideo?&q=nasi+lemak&&mid=DA5B823723DD512787B6DA5B823723DD512787B6&&FORM=VRDGAR',
        location: {
            name: 'Village Park Restaurant', 
            address: '5, Jalan SS 21/37, Damansara Utama, 47400 Petaling Jaya, Selangor', 
            hours: '6:30AM - 5:30PM', 
            price: "RM 10-20",
            rating: 4.7,
            reviews: 350,
            badge: 'bg-success',
            mapLink: 'maps.html'
        },
        nutrition: [
            {name: 'Calories', value: '650 kcal'},
            {name: 'Protein', value: '22g'},
            {name: 'Carbohydrates', value: '85g'},
            {name: 'Fat', value: '25g'}
        ],
    },
    {
        id: 'ramly_burger',
        name: 'Ramly Burger',
        origin: "Malaysian Street Burger",
        description: 'Grilled Patties with Special Sauce',
        image: 'images/RamlyBurger.webp',
        history: 'The Ramly Burger is an iconic Malaysian street food that originated in the 1970s. Created by Ramly Moknin, this burger started as a small roadside stall and grew into a nationwide phenomenon. What makes it uniquely Malaysian is its preparation method - the patty is wrapped in a thin egg omelette before being placed in the bun. This technique creates a signature juicy texture and locks in the flavors. Today, Ramly burgers are found at night markets and roadside stalls throughout Malaysia.',
        ingredients: [
            {name: 'Beef or Chicken Patty', amount: '1 piece'},
            {name: 'Burger Bun', amount: '1'},
            {name: 'Egg', amount: '1'},
            {name: 'Special Sauce', amount: '2 tbsp'},
            {name: 'Lettuce', amount: '2 leaves'},
            {name: 'Sliced Onions', amount: '1/4 cup'},
            {name: 'Sliced Cucumber', amount: '4-5 slices'},
            {name: 'Cheese Slice', amount: '1'},
            {name: 'Margarine', amount: '1 tbsp'},
        ],
        preparation: [
            'Heat grill and melt margarine. Toast bun until golden brown.',
            'Cook patty for 3-4 minutes on each side.',
            'Crack egg onto grill and spread into thin layer.',
            'Place cooked patty in center of egg. Fold edges over patty when egg is almost set.',
            'Assemble burger: Spread sauce on bun. Add lettuce, egg-wrapped patty, cheese, onions, and cucumber.',
            'Wrap entire burger in paper and press gently.',
            'Serve hot.'
        ],
        video:'https://www.bing.com/videos/riverview/relatedvideo?q=how+to+do+ramly+burger+&&mid=1EB232A017C730E369611EB232A017C730E36961&&mmscn=stvo&FORM=VRDGAR',
        location: {
            name: 'Brader John Burger', 
            address: 'Jalan SS 21/58, Damansara Utama, 47400 Petaling Jaya, Selangor', 
            hours: '7:00PM - 1:30AM', 
            price: "RM 6-20",
            rating: 4.3,
            reviews: 95,
            badge: 'bg-success',
            mapLink: 'maps.html'
        },
        nutrition: [
            {name: 'Calories', value: '680 kcal'},
            {name: 'Protein', value: '28g'},
            {name: 'Carbohydrates', value: '45g'},
            {name: 'Fat', value: '42g'}
        ],
    },
    {
        id: 'roti_canai',
        name: 'Roti Canai',
        origin: "Indian-Malay Fusion",
        description: 'Flaky Flatbread with Curry',
        image: 'images/RotiCanai.png',
        history: 'Roti Canai is a popular flatbread dish in Malaysia with Indian origins. It was introduced by Indian Muslim immigrants and has become a Malaysian staple. The name comes from "roti" (bread) and "canai" (to roll thinly). The dough is repeatedly folded, creating a flaky texture when cooked. Roti Canai is typically served with dhal (lentil curry) or other curries, and has become a favorite breakfast and supper item.',
        ingredients: [
            {name: 'Flour', amount: '500g'},
            {name: 'Water', amount: '250ml'},
            {name: 'Condensed Milk', amount: '1 tbsp'},
            {name: 'Salt', amount: '1 tsp'},
            {name: 'Egg', amount: '1 (optional)'},
            {name: 'Ghee or Oil', amount: 'For frying'},
            {name: 'Dhal Curry', amount: 'For serving'},
        ],
        preparation: [
            'Mix flour, water, condensed milk, salt, and egg (if using) to form dough.',
            'Knead dough for 10 minutes until smooth and elastic.',
            'Divide dough into balls, coat with ghee/oil, and rest for 4-6 hours.',
            'On oiled surface, stretch dough thinly by tossing and rotating.',
            'Fold edges toward center to create layers.',
            'Heat griddle with ghee/oil, cook roti until golden brown on both sides.',
            'Clap roti between hands to separate layers.',
            'Serve hot with dhal curry or other curries.'
        ],
        video:'https://www.bing.com/videos/riverview/relatedvideo?&q=how+to+make+malaysian+roti+canai&&mid=A61ADA1DF7D01C6D06DFA61ADA1DF7D01C6D06DF&&FORM=VRDGAR',
        location: {
            name: 'Warung Sri Nangka Mad Zin', 
            address: '24, Jalan Teras, Kampung Teras Jernang, 43650 Bandar Baru Bangi, Selangor', 
            hours: '6:30AM - 11:00AM', 
            price: "RM 1.4-15",
            rating: 4.7,
            reviews: 178,
            badge: 'bg-success',
            mapLink: 'maps.html'
        },
        nutrition: [
            {name: 'Calories', value: '300 kcal'},
            {name: 'Protein', value: '8g'},
            {name: 'Carbohydrates', value: '45g'},
            {name: 'Fat', value: '10g'}
        ],
    },
    {
        id: 'satay',
        name: 'Satay',
        origin: "Malaysian Grilled Skewers",
        description: 'Grilled Meat Skewers with Peanut Sauce',
        image: "images/Satay.avif",
        history: 'Satay is a popular Southeast Asian dish consisting of seasoned, skewered and grilled meat, served with a sauce. In Malaysia, satay is a national dish, with various regions having their own variations. The dish is believed to have been introduced by Arab traders and adapted with local spices. Satay is commonly served with ketupat (rice cakes) and a rich peanut sauce, making it a favorite at gatherings and celebrations.',
        ingredients: [
            {name: 'Chicken/Beef', amount: '1 kg, cubed'},
            {name: 'Lemongrass', amount: '2 stalks, finely chopped'},
            {name: 'Turmeric', amount: '1 tbsp, ground'},
            {name: 'Cumin', amount: '1 tsp, ground'},
            {name: 'Coriander', amount: '1 tsp, ground'},
            {name: 'Sugar', amount: '2 tbsp'},
            {name: 'Salt', amount: '1 tsp'},
            {name: 'Oil', amount: '2 tbsp'},
            {name: 'Bamboo Skewers', amount: '20-25, soaked'}
        ],
        preparation: [
            'Combine lemongrass, turmeric, cumin, coriander, sugar, salt, and oil to make a marinade.',
            'Add meat to marinade and refrigerate for at least 4 hours, preferably overnight.',
            'Thread meat onto soaked bamboo skewers.',
            'Grill over medium-hot charcoal, turning frequently, until cooked through and slightly charred.',
            'Serve with peanut sauce, cucumber, onion, and ketupat.'
        ],
        video: 'https://www.bing.com/videos/riverview/relatedvideo?&q=satay&&mid=672C4CDC20497E4A6384672C4CDC20497E4A6384&&FORM=VRDGAR',
        location: {
            name: 'Xiang Ji Satay House', 
            address: '50, Jalan Portugis, Kampung Dua, 75200 Melaka', 
            hours: '11:00AM - 8:30PM', 
            price: "RM 1.5 per stick",
            rating: 4.6,
            reviews: 180,
            badge: 'bg-success',
            mapLink: 'maps.html'
        },
        nutrition: [
            {name: 'Calories', value: '180 kcal'},
            {name: 'Protein', value: '20g'},
            {name: 'Carbohydrates', value: '5g'},
            {name: 'Fat', value: '8g'}
        ]
    }
];

// Get food ID from URL parameter
function getFoodIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// Find food by ID
function findFoodById(foodId) {
    return foods.find(food => food.id === foodId);
}

// Display food details
function displayFoodDetails(food) {
    if (!food) {
        $('#foodDetailContent').html(`
            <div class="alert alert-danger text-center">
                <h2>Food Not Found</h2>
                <p>The requested food item could not be found.</p>
                <a href="foodlist.html" class="btn btn-primary">Back to Food List</a>
            </div>
        `);
        return;
    }

    const discovery = foodExplorer.discoverFood(food.id, food.name, food.origin);
    const foodStats = foodExplorer.getFoodStats(food.id);

    const foodDetailHtml = `
        <div class="row">
            <div class="col-md-12">
                <div class="detail-hero" style="background-image: url('${food.image}')">
                    <div class="detail-overlay">
                        <span class="origin-badge">${food.origin}</span>
                        <h1 class="detail-title">${food.name}</h1>
                        <p class="detail-subtitle">${food.description}</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="row mt-5">
            <div class="col-lg-8">
                <div class="history-section">
                    <h3 class="section-title">
                        <i class="fas fa-history"></i> History & Origin
                    </h3>
                    <p>${food.history}</p>
                </div>

                <div class="mb-5">
                    <h3 class="section-title">
                        <i class="fas fa-basket-shopping"></i> Ingredients
                    </h3>
                    <ul class="ingredient-list">
                        ${food.ingredients.map(ing => `
                            <li><span>${ing.name}</span> <span>${ing.amount}</span></li>
                        `).join('')}
                    </ul>
                </div>

                <div class="mb-5">
                    <h3 class="section-title">
                        <i class="fas fa-mortar-pestle"></i> Preparation Method
                    </h3>
                    <ol class="preparation-steps">
                        ${food.preparation.map(step => `
                            <li>${step}</li>
                        `).join('')}
                    </ol>
                </div>

                ${food.video ? `
                <div class="mb-5">
                    <h3 class="section-title">
                        <i class="fas fa-video"></i> Cooking Video
                    </h3>
                    <div class="ratio ratio-16x9">
                        <iframe src="${food.video}" title="${food.name} Preparation" allowfullscreen></iframe>
                    </div>
                </div>
                ` : ''}
            </div>

            <div class="col-lg-4">
                <div class="info-card card">
                    <div class="card-header">
                        <i class="fas fa-map-marker-alt"></i> Where to Find
                    </div>
                    <div class="card-body">
                        <div class="location-item">
                            <strong>${food.location.name}</strong><br>
                            <small>${food.location.address}</small><br>
                            <span class="badge ${food.location.badge}">${food.location.hours}</span><br>
                            <span class="price-info">💰 ${food.location.price} • ⭐ ${food.location.rating || '4.5'} (${food.location.reviews || 0} reviews)</span><br>
                            <a href="${food.location.mapLink}" class="btn btn-sm btn-outline-primary mt-2">View on Map</a>
                        </div>
                    </div>
                </div>

                <div class="info-card card">
                    <div class="card-body text-center">
                        <button class="btn btn-outline-danger w-100 mb-3" id="saveFavorite">
                            <i class="fas fa-heart"></i> Save to Favorites
                        </button>
                        <small class="text-muted">Saved items available across devices</small>
                    </div>
                </div>

                <div class="info-card card">
                    <div class="card-header">
                        <i class="fas fa-apple-alt"></i> Nutrition Info (per serving)
                    </div>
                    <div class="card-body">
                        <ul class="list-group list-group-flush">
                            ${food.nutrition.map(nut => `
                                <li class="list-group-item d-flex justify-content-between">
                                    <span>${nut.name}</span>
                                    <span>${nut.value}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
                <div class="info-card">
                    <div class="card-header">
                        <i class="fas fa-chart-line"></i> Your Exploration
                    </div>
                    <div class="card-body">
                        <div class="exploration-stats-panel">
                            ${discovery.isNewDiscovery ? `
                                <div class="discovery-badge">
                                    <i class="fas fa-certificate me-1"></i> New Discovery!
                                </div>
                            ` : ''}
                            
                            <div class="stat-item">
                                <i class="fas fa-utensils"></i>
                                <div>
                                    <strong>Times Explored:</strong> ${foodStats.timesExplored}
                                </div>
                            </div>
                            
                            <div class="stat-item">
                                <i class="fas fa-clock"></i>
                                <div>
                                    <strong>Total Time:</strong> ${foodExplorer.formatTime(foodStats.totalTime)}
                                </div>
                            </div>
                            ${foodStats.firstDiscovered ? `
                                <div class="stat-item">
                                    <i class="fas fa-calendar-day"></i>
                                    <div>
                                        <strong>First Discovered:</strong> ${foodExplorer.formatDate(foodStats.firstDiscovered)}
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="text-center mt-4">
            <button id="recordTimeBtn" class="btn btn-warning">
                <i class="fas fa-stopwatch me-2"></i> Record 15min Exploration Time
            </button>
        </div>
    `;

    $('#foodDetailContent').html(foodDetailHtml);
    
    // Update hero section with food-specific content
    $('#foodHeroTitle').text(food.name);
    $('#foodHeroSubtitle').text(food.description);
    
    // Set up favorite button functionality
    setupFavoriteButton(food);
    
    // Set up record time button
    $('#recordTimeBtn').click(function() {
        foodExplorer.recordExplorationTime(food.id, 15);
        alert('Added 15 minutes of exploration time for ' + food.name);
        // Reload to show updated stats
        location.reload();
    });
}

// Set up favorite button functionality
function setupFavoriteButton(food) {
    const favoriteButton = $('#saveFavorite');
    const isFavorite = localStorage.getItem(`favorite_${food.id}`) === 'true';
    
    if (isFavorite) {
        favoriteButton.html('<i class="fas fa-heart"></i> Remove from Favorites');
        favoriteButton.removeClass('btn-outline-danger');
        favoriteButton.addClass('btn-danger');
    }
    
    favoriteButton.click(function() {
        const currentlyFavorite = localStorage.getItem(`favorite_${food.id}`) === 'true';
        
        if (currentlyFavorite) {
            localStorage.removeItem(`favorite_${food.id}`);
            favoriteButton.html('<i class="fas fa-heart"></i> Save to Favorites');
            favoriteButton.removeClass('btn-danger');
            favoriteButton.addClass('btn-outline-danger');
        } else {
            localStorage.setItem(`favorite_${food.id}`, 'true');
            favoriteButton.html('<i class="fas fa-heart"></i> Remove from Favorites');
            favoriteButton.removeClass('btn-outline-danger');
            favoriteButton.addClass('btn-danger');
        }
    });
}

// Set up scroll animations
function setupScrollAnimations() {
    const scrollElements = document.querySelectorAll('.scroll-animate');
    
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };
    
    const displayScrollElement = (element) => {
        element.classList.add('animate');
    };
    
    const hideScrollElement = (element) => {
        element.classList.remove('animate');
    };
    
    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.2)) {
                displayScrollElement(el);
            } else {
                hideScrollElement(el);
            }
        });
    };
    
    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });
    
    // Initial check
    handleScrollAnimation();
}

// Show success notification function
function showCopySuccessNotification() {
    // Create notification element if it doesn't exist
    let notification = document.getElementById('copySuccessNotification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'copySuccessNotification';
        notification.className = 'copy-success-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <span>Link copied to clipboard!</span>
            </div>
        `;
        document.body.appendChild(notification);
    }
    
    // Show notification
    notification.classList.add('show');
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Visit counter and notification functionality
document.addEventListener("DOMContentLoaded", function () {
    // Share dropdown functionality
    const shareToggle = document.getElementById("shareToggle");
    const shareContent = document.getElementById("shareContent");
    
    // Share functionality
    if (shareToggle) {
        shareToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            shareContent.style.display = shareContent.style.display === "block" ? "none" : "block";
        });
        
        // Close when clicking outside
        document.addEventListener("click", () => {
            shareContent.style.display = "none";
        });
        
        // Set up share buttons
        const currentUrl = encodeURIComponent(window.location.href);
        const foodTitle = document.getElementById('foodHeroTitle')?.textContent || 'Malaysian Food';
        
        document.getElementById('shareEmail').href = `mailto:?subject=Check out this Malaysian food&body=I found this delicious ${foodTitle} on Jalan-Jalan Cari Makan! ${window.location.href}`;
        
        // Updated copy link functionality with success notification
        document.getElementById('shareCopy').addEventListener('click', function(e) {
            e.preventDefault();

            // The URL we will copy (you can change this to any string)
            const urlToCopy = window.location.href;

            navigator.clipboard.writeText(urlToCopy).then(() => {
                // Show custom notification instead of alert
                showCopySuccessNotification();
                
                // also briefly swap the icon to a check (keeps existing UX)
                const originalHtml = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i>';
                setTimeout(() => {
                    this.innerHTML = originalHtml;
                }, 2000);
            }).catch((err) => {
                console.error('Copy failed', err);
                alert('Could not copy link. Please copy manually.');
            });
        });
    }

    // Scroll indicator functionality
    const scrollIndicator = document.getElementById("scrollIndicator");
    const heroContent = document.getElementById("heroContent");
    const target = document.getElementById("food-details-main");
    const navbar = document.querySelector(".navbar");

    if (scrollIndicator && heroContent && target) {
        scrollIndicator.addEventListener("click", (e) => {
            e.preventDefault();
            heroContent.classList.add("hidden");
            scrollIndicator.classList.add("hidden");

            const y = target.getBoundingClientRect().top + window.pageYOffset - (navbar?.offsetHeight || 0);
            window.scrollTo({ top: y, behavior: "smooth" });
        });

        window.addEventListener("scroll", () => {
            const rect = document.querySelector(".hero-section").getBoundingClientRect();
            if (rect.bottom > 100) {
                heroContent.classList.remove("hidden");
                scrollIndicator.classList.remove("hidden");
            } else {
                heroContent.classList.add("hidden");
                scrollIndicator.classList.add("hidden");
            }
        });
    }
});

// Food Explorer Panel functionality
const foodExplorerPanel = {
    init: function() {
        this.updateFoodProgress();
        this.showFoodRecommendations();
        this.displayAchievements();
        
        // Show panel after a short delay
        setTimeout(() => {
            document.getElementById('foodExplorerPanel').classList.add('show');
        }, 3000);
    },
    
    updateFoodProgress: function() {
        const journey = JSON.parse(localStorage.getItem('food_exploration_journey') || '{}');
        const totalFoods = foods.length;
        const discoveredFoods = journey.totalFoodsDiscovered || 0;
        
        const progressHtml = `
            <h4>Your Food Exploration</h4>
            <div class="progress-container">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(discoveredFoods/totalFoods)*100}%"></div>
                </div>
                <div class="progress-text">${discoveredFoods} of ${totalFoods} Malaysian foods discovered</div>
            </div>
        `;
        
        document.getElementById('foodProgress').innerHTML = progressHtml;
    },
    
    showFoodRecommendations: function() {
        const journey = JSON.parse(localStorage.getItem('food_exploration_journey') || '{}');
        const discoveredIds = Object.keys(journey.foods || {});
        
        // Find undiscovered foods
        const undiscoveredFoods = foods.filter(food => !discoveredIds.includes(food.id));
        
        if (undiscoveredFoods.length > 0) {
            // Recommend 2 random undiscovered foods
            const recommendations = [];
            for (let i = 0; i < Math.min(2, undiscoveredFoods.length); i++) {
                const randomIndex = Math.floor(Math.random() * undiscoveredFoods.length);
                recommendations.push(undiscoveredFoods[randomIndex]);
                // Remove to avoid duplicates
                undiscoveredFoods.splice(randomIndex, 1);
            }
            
            const recommendationsHtml = `
                <h4>You Might Also Like</h4>
                <div class="recommendation-list">
                    ${recommendations.map(food => `
                        <div class="recommendation-item">
                            <img src="${food.image}" alt="${food.name}">
                            <div class="recommendation-info">
                                <h5>${food.name}</h5>
                                <p>${food.description}</p>
                                <a href="details.html?id=${food.id}" class="btn btn-sm btn-outline-primary">Explore</a>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
            
            document.getElementById('foodRecommendations').innerHTML = recommendationsHtml;
        }
    },
    
    displayAchievements: function() {
        const journey = JSON.parse(localStorage.getItem('food_exploration_journey') || '{}');
        const achievements = journey.achievements || [];
        
        if (achievements.length > 0) {
            const achievementsHtml = `
                <h4>Your Food Achievements</h4>
                <div class="achievements-list">
                    ${achievements.map(achievement => `
                        <div class="achievement-badge">
                            <i class="fas fa-trophy"></i>
                            <span>${this.getAchievementName(achievement)}</span>
                        </div>
                    `).join('')}
                </div>
            `;
            
            document.getElementById('foodAchievements').innerHTML = achievementsHtml;
        }
    },
    
    getAchievementName: function(achievementId) {
        const achievementNames = {
            'food_explorer': 'Food Explorer (5+ foods)',
            'gourmet_explorer': 'Gourmet Explorer (10+ foods)',
            'culinary_master': 'Culinary Master (15+ foods)'
        };
        
        return achievementNames[achievementId] || achievementId;
    }
};