// Enhanced Food Maps JavaScript

// Enhanced food locations data with more details
const foodLocations = [
    {
        name: "Apam Balik Nusantara",
        stallName: "Apam Balik",
        region: "Johor",
        loved:"Apam Balik Nusantara is a must-visit stall if you're craving one of Malaysia’s favorite sweet treats, the apam balik. This place is especially known for its incredibly fluffy and light version of the pancake, which is crispy on the edges and soft in the middle.",
        location: "Depan Eco Shop, Jalan Bahru, Taman Rona, 86400 Parit Raja, Johor",
        description: " A fluffy, folded Malaysian pancake with a sweet, crunchy filling.",
        icon: "fas fa-cookie-bite",
        coordinates: { lat:1.86777051678801, lng:103.11034758455816 },
        spiceLevel: 0,
        priceRange: "budget",
        price: "RM 6-12",
        openHours: "Daily 12:00PM - 7:00PM, Friday 11:00AM - 7:00PM",
        specialties: ["Original", "Black Glutinous Rice Filling", "Cheese Filling"],
        image: "images/apam-balik.jpg",
        stallPhoto: "images/apam-balik-stall.jpg",
        rating: 4.5,
        reviews: 128,
        bestTime: "Afternoon",
        cultural: "Apam Balik Nusantara is the perfect place for fluffy and delicious Apam Balik. This popular stall offers a variety of tasty toppings to choose from. As it's a neighborhood favorite, there's often a long line, so be sure to come early to try this dessert.",
        socialMedia: {
            facebook: "https://www.facebook.com/apambaliknusantara/?locale=ms_MY",
            tiktok: "https://www.tiktok.com/@apambaliknusantara",
            whatsapp: "https://l.facebook.com/l.php?u=http%3A%2F%2Fwww.wasap.my%2F601155079065%2Fapambaliknusantara",
            instagramReel: "https://www.instagram.com/reel/CoWl84rjfLv/"
        },
        allergyInfo: "May contain nuts, dairy, and gluten. Please inform staff of any allergies."
    },
{
  name: "Teluk Pulai Bak Kut Teh",
  stallName: "Bak Kut Teh",
  region: "Selangor",
  location: "32-2, Jalan Batai Laut 5, Taman Intan, 41300 Klang, Selangor",
  description: "Herbal pork rib soup, which is a Malaysian Chinese delicacy.",
  loved: "Teluk Pulai (Claypot) Bak Kut Teh is one of the most popular spots in Klang, believed to be the birthplace of Bak Kut Teh. They serve both the original soup-based version and the dry style, drawing locals and visitors daily.",
  spiceLevel: 1,
  priceRange: "mid",
  price: "RM15–RM25",
  openHours: "7:00 AM – 3:30 PM (Daily)",
  specialties: [
    "Cantonese Style Bak Kut Teh",
    "Homemade Black Soybean",
    "Cakoi Provided"
  ],
  rating: 4.7,
  reviews: 320,
  bestTime: "Breakfast & Lunch",
  coordinates: { lat:3.0563592804336337, lng:101.47424172608747 }, 
  address: "No 32, Jalan Batai Laut 5, Taman Intan, 41300 Klang, Selangor",
socialMedia: {
  facebook: "https://www.facebook.com/profile.php?id=100045189713205",
    phone: "03-3344 5196"
},  allergyInfo: "Contains pork, soy, and gluten (cakoi). Non-Halal.",
  cultural: "Teluk Pulai (Claypot) Bak Kut Teh is known to be one of the most popular Bak Kut Teh restaurants in Klang. Klang is believed to be the birthplace of Bak Kut Teh in Malaysia, about 30 minutes drive from Kuala Lumpur. They offer both the original Soup Based Bak Kut Teh and the Dry Bak Kut Teh.",
  image: "images/bak-kut-teh.jpg", 
  stallPhoto: "images/bak-kut-teh-stall.jpg", 
  instagramReel: "https://www.instagram.com/reel/CsTdl7RJH0q/?igsh=MTRnamdudXdpdm45bw=="
},

   {
  name: "Cendol Durian Runtuh",
  stallName: "Cendol",
  description: "Refreshing dessert with coconut milk and palm sugar",
  loved: "To satisfy your durian craving, try the cendol at Cendol Durian Runtuh. It's the perfect refreshment for a hot day, featuring cool shaved ice topped with abundant, fresh durian for a truly delicious experience.",
  cultural: "Cendol Durian Runtuh, located in Starparc Point, Kuala Lumpur, is famous for its signature dessert: traditional Malaysian cendol topped with rich, creamy durian—a must-try for its unique and refreshing taste.",
  region: "Kuala Lumpur",
  openHours: "12:00 pm – 12:00 am (Daily, except Monday)",
  location: "Starparc Point, Danau Kota, 53100 Kuala Lumpur, Federal Territory of Kuala Lumpur",
  coordinates: { lat:3.204432961079376, lng:101.72242138650917 }, 
  price: "RM 4 - RM 40",
  priceRange: "premium",
  spiceLevel: 0,
  rating: 4.6,
  reviews: 210,
  bestTime: "Afternoon",
  
  specialties: [
    "Classic Cendol",
    "Durian Cendol",
    "Cendol Pulut"
  ],

  allergyInfo: "Contains coconut milk, palm sugar, shaved ice, and durian (optional but may not be suitable for those with lactose intolerance or durian sensitivity).",
        socialMedia: {
            facebook: "https://www.facebook.com/p/Cendol-Durian-Runtuh-StartparcPoint-100063689936290/",
            instagram: "https://www.instagram.com/cendoldurianruntuh/?hl=en",
            instagramReel: "https://www.instagram.com/reel/C-JtUgdstOc/?igsh=MXNtdXRqeG56bTY5cg==",
            phone: "01121061685"},
  
  image: "images/cendol1.jpg", 
  stallPhoto: "images/cendol-stall.jpg", 
},

    {
  name: "Ah Leng Char Koay Teow",
  stallName: "Char Kway Teow",
  region: "Penang",
  location: "343, Jalan Dato Keramat, Kampung Makam, 10150 George Town, Pulau Pinang",
description: "Stir-fried rice noodles with prawns, eggs and bean sprouts",
  loved: "Ah Leng Char Kway Teow is always the favourite of tourists and locals, they operate since 1979 and widely considered a must-visit for the best Char Kway Teow.",
  icon: "fas fa-bowl-rice",
  coordinates: { lat:5.412454799031188, lng:100.31946317602194 },
  spiceLevel: 2,
  priceRange: "mid",
  price: "RM 10-20",
  openHours: "11:00 am – 4:00 pm (Daily, closed on Wed & Thu)",
  specialties: ["Duck Egg Version", "Jumbo-sized Prawns", "Cockles Added"],
  image: "images/char-kuey-teow.jpg",
  stallPhoto: "images/char-kuey-teow-stall.jpg",
  instagramReel: "https://www.instagram.com/reel/CtJSi_jJizJ/?igsh=bnQ2dnBlODF2M2hm",
  rating: 4.8,
  reviews: 203,
  bestTime: "Lunch",
  cultural: "This famous Char Kway Teow stall is in an old coffee shop in Dato Keramat. It's easy to spot but seeking parking is totally a pain. The cooking process is slow but careful. The noodles are red from chili and have big-sized prawns, duck eggs, cockles, crispy pork lards, beansprouts, and chives. While the wok hei (smoky wok flavour) is subtle, the generous crispy lard provides a satisfying, decadent crunch, which makes the Char Kway Teow even flavourly.",
  allergyInfo: "May contains shellfish (prawns, cockles), pork lard, and eggs. Non-Halal.",
  socialMedia: {
    facebook: "https://www.facebook.com/penangahlengcharkaoyteow",
    phone: "012-498 3962"
  }
}
,
{
  name: "Brader John Burger",
  stallName: "Ramly Burger",
  region: "Selangor",
  location: "Jalan SS 21/58, Damansara Utama, 47400 Petaling Jaya, Selangor",
  description: "Malaysian-style street burger with special sauce and egg wrap",
  loved: "A staple supper spot in Damansara Utama, Brader John Burger is constantly busy and known for its long queues during operating hours. Its popularity comes from its burgers, which are distinguished by a unique, house-special sauce.",
  icon: "fas fa-hamburger",
  coordinates: { lat: 3.1371423006435393, lng: 101.62133808095933 }, 
  spiceLevel: 2,
  priceRange: "mid",
  price: "RM 6-20",
  openHours: "9:00 pm – 3:00 am (Daily, closed on Sun & Mon)",
  specialties: ["The Master Burger (2 patties, 2 cheese, fried egg)", "Double Special", "Chicken Burger"],
  image: "images/ramly-burger.jpg",
  stallPhoto: "images/ramly-burger-stall.jpg", 
  instagramReel: "https://www.instagram.com/reel/Ctf0Pq-rtds/?igsh=NmpxY2E1NnJlbGpw",
  rating: 4.3,
  reviews: 95,
  bestTime: "Late Night",
  cultural: "Brader John Burger is a very popular place in PJ for a late-night meal. They started as a small stall in 1996 and now operate from a food truck. Their best-selling burger is called the 'Master', with two meat patties, two slices of cheese, and a fried egg. The burger is very messy and drenched in their secret sauce, but incredibly delicious—take one bite and you’ll love it!",
  allergyInfo: "May contain eggs, dairy, and gluten. Not suitable for vegetarians.",
  socialMedia: {
    facebook: "https://www.facebook.com/p/Brader-John-Uptown-100021421104890/",
    instagram: "https://www.instagram.com/braderjohnuptown/?hl=en",
    phone: "012-694 4154"
  }
},

{
  name: "Penang Road Famous Laksa",
  stallName: "Laksa",
  region: "Penang",
  location: "5-7, Lebuh Keng Kwee, George Town, 10100 George Town, Pulau Pinang",
  description: "A rich and flavourful sardine and mackerel-based broth, topped with noodles and a variety of fresh garnishes.",
  loved: "This well-known laksa stall serves its noodles in a rich and flavourful sardine and mackerel-based broth, accompanied by a variety of tasty toppings.",
  icon: "fas fa-utensil-spoon",
  coordinates: { lat:5.416664822658772, lng:100.33115654263933 },
  spiceLevel: 3,
  priceRange: "budget",
  price: "RM 7-10",
  openHours: "9:00 am – 5:30 pm (Daily, closed on Wed)",
  specialties: ["Michelin Awards 2023, 2024, 2025", "Big Chunks of Fish", "Third Generation Business"],
  image: "images/laksa1.jpg",
  stallPhoto: "images/laksa-stall.jpg",  // <-- add stall photo here
  instagramReel: "https://www.instagram.com/reel/CuLGgXrIgcE/?igsh=YzVtN2UwdHFoNjd3",
  rating: 4.6,
  reviews: 142,
  bestTime: "Afternoon",
  cultural: "Penang Road Famous Laksa is a great spot to try authentic asam laksa, and you’ll also find more local dishes like char kway teow or cendol nearby! Although it’s popular with tourists, the flavour remains traditional. The broth comes with plenty of sardine and mackerel, and it’s slightly milder, making it a great choice for those who prefer less intense flavors. Be prepared to wait, but it’s worth it!",
  allergyInfo: "Contains fish, seafood broth, and may include shrimp paste. Not suitable for vegetarians.",
  socialMedia: {
    instagram: "https://www.instagram.com/penangroadfamouslaksa/?hl=en",
    phone: "016-4460543"
  }
},

{
  name: "Nasi Kerabu Moknab",
  stallName: "Nasi Kerabu",
  region: "Kuala Lumpur",
  location: "2 Jalan 1/132 Gasing Indah, Off, Jalan Pantai Dalam, Pantai Dalam, 59200 Kuala Lumpur",
  description: "Nasi Kerabu is a traditional Malaysian dish featuring blue rice served with sides like fried chicken, dried fish, crackers, and fresh herbs.",
  loved: "If you're craving delicious and authentic Nasi Kerabu, Nasi Kerabu Moknab is an excellent choice. They are known for serving their vibrant blue rice incredibly fresh and in very generous portions. The meal is satisfying and flavorful that you're guaranteed to leave feeling completely happy and full.",
  icon: "fas fa-drumstick-bite",
  coordinates: { lat: 3.088096278570983, lng: 101.66812388368066 },
  spiceLevel: 3,
  priceRange: "mid",
  price: "RM 8-20",
  openHours: "7:30 am – 11:30 pm (Daily, closed on Fri)",
  specialties: ["Signature Grilled Beef", "Butterfly Pea Coloured Rice","Served with keropok (crisps) and ulam (herbs)"],
  image: "images/nasi-kerabu.jpg",
  stallPhoto: "images/nasi-kerabu-stall.jpg",
  instagramReel: "https://www.instagram.com/reel/DBlD1d9hfMg/?igsh=MWs4cnh6OWthazV2Mw==",
  rating: 4.7,
  reviews: 158,
  bestTime: "Lunch & Dinner",
  cultural: "Nasi Kerabu Moknab is one of the best places in Selangor to try real Kelantanese food. It's especially famous for its delicious Nasi Kerabu. The rice is blue and is served with a fragrant sauce and crispy 'ayam berempah' (spiced chicken) or their signature, grilled beef. The restaurant has gotten many great reviews online, with people saying it’s a perfect spot when you’re craving traditional flavors. The meal is so satisfying that you’ll definitely plan to visit again.",
  allergyInfo: "May contain fish, beef, peanuts, and dairy.",
  socialMedia: {
    instagram: "https://www.instagram.com/nasikerabumoknab/?hl=en",
    facebook: "https://www.facebook.com/p/Nasi-Kerabu-Moknab-Pantai-Dalam-61556350888753/",
    phone: "016-444 6446"
  }
},

   {
  name: "Village Park Restaurant",
  stallName: "Nasi Lemak",
  region: "Selangor",
  location: "5, Jalan SS 21/37, Damansara Utama, 47400 Petaling Jaya, Selangor",
  description: "Malaysia's national and staple dish, fragrant coconut rice with sambal (chilli paste) and various sides.",
  loved: "Village Park Restaurant is famous for its nasi lemak, loved by both tourists and locals. It has also been visited by many well-known Malaysians, including badminton legend Lee Chong Wei, squash champion Nicol David, and former prime ministers like Dr. Mahathir.",
  icon: "fas fa-drumstick-bite",
  coordinates: { lat: 3.1377027345651394, lng: 101.62332677055137 },
  spiceLevel: 2,
  priceRange: "mid",
  price: "RM 10-20",
  openHours: "6:30 am – 5:30 pm (Daily)",
  specialties: [
    "Ayam Goreng Berempah",
    "Classic Sambal ",
    "Rich Beef Rendang ",
  ],
  image: "images/nasi-lemak.jpg",
  stallPhoto: "images/nasi-lemak-stall.jpg",
  instagramReel: "https://www.instagram.com/reel/CcXRZXZlN9w/?igsh=MTFtaWV4dWhua25oYQ==",
  rating: 4.7,
  reviews: 350,
  bestTime: "Breakfast",
  cultural: "Village Park Restaurant is famous for having some of the best nasi lemak in town. Their signature dish includes flavourful nasi lemak served with juicy and tender ayam goreng berempah (spiced fried chicken), complemented by a sambal that is neither too spicy nor too sweet. Hmmm... you may ask what's makes the ayam goreng berempah so special? Each chicken leg is marinated with lemongrass, turmeric, and ginger, giving a fragrant, flavorful crust that stays light and crunchy. When you bite into it, the juicy meat and aromatic spices create a truly memorable taste. This spot is popular among both locals and tourists—though you may wait in line, the food is worth it. Don’t miss their nasi lemak ayam rempah, beef rendang, or lontong.",
  allergyInfo: "May contain peanuts, coconut milk, and eggs.",
  socialMedia: {
    facebook: "https://www.facebook.com/villageparkofficial/?locale=ms_MY",
    instagram: "https://www.instagram.com/villageparkofficial/?hl=a",
    phone: "012-273 8438"
  }
},

 {
  name: "Warung Sri Nangka Mad Zin",
  stallName: "Roti Canai",
  region: "Selangor",
  location: "24, Jalan Teras, Kampung Teras Jernang, 43650 Bandar Baru Bangi, Selangor",
  description: "Flaky flatbread served with curry or dhal",
  loved: "Warung Sri Nangka Mad Zin is a must-visit for amazing roti canai. The roti is crispy outside, soft inside, and full of flavor. This stall provides a friendly vibe and quick service and they also serve delicious local kuih (snacks).",
  icon: "fas fa-bread-slice",
  coordinates: { lat: 2.9210534656997167, lng: 101.7577382410733 },
  spiceLevel: 1,
  priceRange: "budget",
  price: "RM 1.4-15",
  openHours: "6:30 am – 11:00 pm (Daily, closed on Sunday)",
  specialties: ["Crispy & Fluffy Roti Canai", "Roti Frozen", "Lontong (Vegetable curry with coconut milk broth)"],
  image: "images/roti-canai1.png",
  stallPhoto: "images/roti-canai-stall.png",
  instagramReel: "https://www.instagram.com/reel/Crhjn53rl66/?igsh=eXRkNWx4dWJvY21n",
  rating: 4.7,
  reviews: 178,
  bestTime: "Breakfast",
  cultural: "Warung Sri Nangka Mad Zin is a popular local eatery famous for serving what many consider the best roti canai in town. The place has a cozy, inviting vibe with friendly staff who provide quick and efficient service even during busy hours. Their roti canai is a standout—crispy on the outside, soft and fluffy on the inside. A must-try is the roti canai banjir, which comes covered in a delicious sweet-savory sambal sauce. They also offer a variety of traditional Malaysian kuih (sweet snacks). It gets crowded quickly, so coming early is highly recommended. People love it so much that some wake up at dawn just to enjoy a meal here. If you're looking for authentic Malaysian flavors in a warm setting, this is the place to go.",
  allergyInfo: "Contains gluten (wheat), dairy (ghee or butter), may contain egg.",
  socialMedia: {
    facebook: "https://www.facebook.com/p/Warung-Sri-Nangka-Mad-Zin-100081954219534/",
    instagram: "https://www.instagram.com/explore/locations/684743308384375/warung-sri-nangka/?hl=en",
    phone: "016-345 1601"
  }
}
,
{
  name: "Xiang Ji Satay House",
  stallName: "Satay",
  region: "Melaka",
  location: "50, Jalan Portugis, Kampung Dua, 75200 Melaka",
  description: "Grilled skewered meat served with a rich peanut sauce.",
  loved: "This place is a go-to for delicious and hard-to-find pork satay. The skewers are wonderfully juicy and served with an amazing peanut sauce that has chunks of sweet pineapple mixed in. It's seriously that good.",
  icon: "fas fa-drumstick-bite",
  coordinates: { lat:2.199576871707019, lng:102.24664396011546 },
  spiceLevel: 1,
  priceRange: "budget",
  price: "RM 1.5 per stick",
  openHours: "11:00 am – 7:00 pm (Daily)",
  specialties: [
    "Signature Pork Satay",
    "Juicy Chicken Satay",
    "Homemade Satay Peanut Sauce with pineapple chunks",
  ],
  image: "images/satay.jpg",
  stallPhoto: "images/satay-stall.jpg",
  instagramReel: "https://www.instagram.com/reel/DNQHl9_PLHF/?igsh=dmo2a3IzZGNvdWg1",
  rating: 4.6,
  reviews: 180,
  bestTime: "Afternoon",
  cultural: "The restaurant has a classic, old-school coffee shop vibe. It can get crowded during peak hours, but the incredible satay makes it worthwhile. Their skewers balance lean meat with just enough pork fat for juicy, tender bites that melt in your mouth. Satay is grilled in a separate cubicle to keep the dining area smoke-free. The pork version is slightly darker, sweeter, and more tender, while the chicken is lighter and less sweet. But the real star is the peanut sauce: packed with pineapple chunks, it delivers a tangy-sweet punch that perfectly complements the smoky satay. Note: extra sauce comes with an additional charge.",
  allergyInfo: "Contains peanuts. May also contain pork and seafood (otak-otak). Non-Halal.",
  socialMedia: {
    facebook: "https://www.facebook.com/xiangjisatayhouse",
    instagram: "https://www.instagram.com/explore/locations/244883251/xiang-ji-sha-die-wu-xiang-ji-satay-house/",
    phone: "019-6678868"
  }
}

];

function loadWeather(region) {
  const $weather = $("#weatherInfo");
  if (!$weather.length) return;

  // clear if no region / "All Regions"
  if (!region || region.trim() === "") {
    $weather.html(''); 
    return;
  }

  // Map UI region names to a sensible representative coordinate (lat/lon).
  // Use center coordinates for the region so OpenWeatherMap always returns something.
  const regionCenters = {
    'kuala lumpur': { lat: 3.1390, lon: 101.6869, name: 'Kuala Lumpur' },
    'selangor':     { lat: 3.0439, lon: 101.4460, name: 'Selangor' },
    'penang':       { lat: 5.4164, lon: 100.3327, name: 'Penang' },
    'johor':        { lat: 1.8657, lon: 103.1113, name: 'Johor Bahru' },
    'melaka':       { lat: 2.1896, lon: 102.2501, name: 'Melaka' }
  };

  const apiKey = "c5abfa7cb4ab0791df7fe1a6610570e1"; // demo key you provided (consider hiding for production)
  const regionKey = (region || "").toLowerCase().trim();

  // choose URL: by lat/lon if mapping exists, otherwise try searching by name (encoded)
  let url;
  if (regionCenters[regionKey]) {
    const c = regionCenters[regionKey];
    url = `https://api.openweathermap.org/data/2.5/weather?lat=${c.lat}&lon=${c.lon}&appid=${apiKey}&units=metric`;
  } else {
    url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(region)}&appid=${apiKey}&units=metric`;
  }

  // show spinner / loading
  $weather.html(`<div class="d-inline-flex align-items-center"><div class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></div> Loading weather for <strong>${region}</strong>...</div>`);

  // perform AJAX with helpful error reporting
  $.ajax({
    url: url,
    dataType: "json",
    timeout: 10000 // 10s timeout
  }).done(function(data) {
    // parse safely
    const displayName = (data && data.name) ? data.name : region;
    const temp = (data && data.main && typeof data.main.temp !== 'undefined') ? Number(data.main.temp).toFixed(1) : 'N/A';
    const condition = (data && data.weather && data.weather[0] && data.weather[0].description) ? data.weather[0].description : '';
    const icon = (data && data.weather && data.weather[0] && data.weather[0].icon) ? data.weather[0].icon : '';

$weather.html(`
  <div class="weather-card" style="color: #895321ff; font-weight: 600;">
    <p style="margin:0;">
      🌤 <strong>${displayName}</strong> — ${temp}°C ${condition ? ', ' + condition : ''}
      ${icon ? `<img src="https://openweathermap.org/img/wn/${icon}.png" alt="${condition}" style="vertical-align:middle;margin-left:6px;">` : ''}
    </p>
  </div>
`);

    console.log('Weather loaded:', data);
  }).fail(function(jqXHR, textStatus, errorThrown) {
    console.warn('Weather API error', textStatus, jqXHR.status, errorThrown, jqXHR.responseText);

    // helpful messages for the user
    let message = '⚠️ Weather info unavailable';
    if (jqXHR && jqXHR.status === 401) {
      message = '⚠️ Weather service: Invalid API key (401).';
    } else if (jqXHR && jqXHR.status === 404) {
      message = `⚠️ Weather service: No data found for "${region}". Try a nearby city.`;
    } else if (textStatus === 'timeout') {
      message = '⚠️ Weather request timed out.';
    } else if (textStatus === 'parsererror') {
      message = '⚠️ Weather response parse error.';
    }

    $weather.html(`
  <div class="weather-card" style="color: #860000ff; font-weight: 600;">
    <p style="margin:0;">
      🌤 <strong>${displayName}</strong> — ${temp}°C ${condition ? ', ' + condition : ''}
      ${icon ? `<img src="https://openweathermap.org/img/wn/${icon}.png" alt="${condition}" style="vertical-align:middle;margin-left:6px;">` : ''}
    </p>
  </div>
`);

  });
}



// User progress tracking
// Load saved progress or initialize new
let userProgress = {
  triedFoods: JSON.parse(localStorage.getItem('triedFoods')) || [],
  favorites: JSON.parse(localStorage.getItem('favorites')) || [],
  visitedRegions: JSON.parse(localStorage.getItem('visitedRegions')) || [],
  achievements: JSON.parse(localStorage.getItem('achievements')) || []
};

let currentFilters = {
    region: '',
    price: '',
    search: ''
};


// Load saved progress from localStorage
function loadProgress() {
  userProgress = {
    triedFoods: JSON.parse(localStorage.getItem('triedFoods')) || [],
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    visitedRegions: JSON.parse(localStorage.getItem('visitedRegions')) || [],
    achievements: JSON.parse(localStorage.getItem('achievements')) || []
  };
}

function initializePage() {
    console.log('Initializing page...');
    
    // Load saved progress
    loadProgress();
    
    // Render timeline first
    renderFoodTimeline(foodLocations);
    
    // Then setup filters
    setupFilterEventListeners();
    
    // Update progress
    updateUserProgress();
    
    // Set default active region button
    const allRegionsBtn = document.querySelector('.region-filters .filter-btn[region=""]');
    if (allRegionsBtn) {
        allRegionsBtn.classList.add('active');
    }
    
    console.log('Initialization complete');
}
function setupFilterEventListeners() {
    console.log('Setting up filter event listeners...');
    
    // Region filter buttons
    const regionButtons = document.querySelectorAll('.region-filters .filter-btn');
    regionButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Region button clicked:', this.getAttribute('region'));
            
            // Remove active class from all region buttons
            regionButtons.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update filter state
            currentFilters.region = this.getAttribute('region') || '';
            
            // Apply filters
            applyFilters();
        });
    });

    // Price filter dropdown
    const priceFilter = document.getElementById('priceFilter');
    if (priceFilter) {
        priceFilter.addEventListener('change', function() {
            console.log('Price filter changed:', this.value);
            currentFilters.price = this.value || '';
            applyFilters();
        });
    }

    // Search functionality
    const searchBar = document.getElementById('searchBar');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchBar) {
        // Real-time search as user types (with debounce)
        let searchTimeout;
        searchBar.addEventListener('input', function() {
            console.log('Search input:', this.value);
            
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                currentFilters.search = this.value.trim();
                applyFilters();
            }, 300); // 300ms debounce
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Search button clicked');
            if (searchBar) {
                currentFilters.search = searchBar.value.trim();
                applyFilters();
            }
        });
    }
    
    console.log('Filter event listeners setup complete');
}

function renderFoodTimeline(locations = foodLocations) {
    const timelineContainer = document.getElementById("timeline");
    if (!timelineContainer) {
        console.error('Timeline container not found');
        return;
    }
    
    console.log('Rendering timeline with', locations.length, 'locations');
    timelineContainer.innerHTML = ""; // Clear existing items

    locations.forEach((food, index) => {
        const item = document.createElement("div");
        item.className = "timeline-item fade-in " + (index % 2 === 0 ? "left" : "right");

        // CRITICAL: Set data attributes for filtering (keep original structure)
        item.dataset.region = food.region || '';
        item.dataset.price = food.priceRange || '';
        item.dataset.name = (food.name || '').toLowerCase();
        item.dataset.description = (food.description || '').toLowerCase();
        item.dataset.stallname = (food.stallName || '').toLowerCase();
        item.dataset.location = (food.location || '').toLowerCase();
        item.dataset.index = index;

        // Use original description logic to maintain consistency
        const shortDescription = (food.loved && food.loved.length > 10) ? food.loved : food.description || 'Delicious local favorite';

        item.innerHTML = `
            <div class="timeline-img">
                <img src="${food.image}" alt="${food.name}">
            </div>
            <div class="timeline-content">

                <h3> ${food.allergyInfo && food.allergyInfo.includes("Non-Halal") ? '<span class="badge non-halal-badge">Non-Halal</span>' : ''} ${food.name}</h3>
                <p class="stall-name"><strong>${food.stallName || food.name}</strong></p>
                <p class="location-info">📍 ${food.location}</p>
                <p class="price-info">💰 ${food.price} • ⭐ ${food.rating || '4.5'} (${food.reviews || 0} reviews)</p>
                <p class="description">${shortDescription}</p>
                
                <div class="specialties-preview">
                    <span class="specialties-title">Specialties:</span>
                    <div class="specialty-chips">
                        ${food.specialties.slice(0,2).map(s => `<span class="specialty-chip">${s}</span>`).join("")}
                        ${food.specialties.length > 2 ? `<span class="more-count">+${food.specialties.length - 2}</span>` : ""}
                    </div>
                </div>
                
                <div class="food-meta">
                    <span class="region-badge">${food.region}</span>
                    <span class="time-badge">Best time to visit: ${food.bestTime || 'Anytime'}</span>
                </div>
                
                <button type="button" class="toggle-details enhanced-btn" aria-expanded="false">
                    <span class="btn-text">Discover More</span>
                    <span class="btn-icon">✨</span>
                    <div class="btn-ripple"></div>
                </button>
            </div>
        `;

        timelineContainer.appendChild(item);
    });

    console.log('Timeline rendered successfully');
}

// Reveal animation
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

function createAdvancedFilters() {
    const advancedFilters = `
        <div class="advanced-filters mt-3" id="advancedFilters" style="display: none;">
            <div class="row">
                <div class="col-md-3">
                    <label class="form-label">Price Range</label>
                    <select class="form-select" id="priceFilter">
                        <option value="all">All Prices</option>
                        <option value="budget">Budget (Under RM5)</option>
                        <option value="mid">Mid-range (RM5-15)</option>
                        <option value="premium">Premium (Above RM15)</option>
                    </select>
                </div>
                <div class="col-md-3">
                    <label class="form-label">Spice Level</label>
                    <select class="form-select" id="spiceFilter">
                        <option value="all">All Levels</option>
                        <option value="0">No Spice</option>
                        <option value="1">Mild</option>
                        <option value="2">Medium</option>
                        <option value="3">Hot</option>
                        <option value="4">Very Hot</option>
                    </select>
                </div>
                <div class="col-md-3">
                    <label class="form-label">Best Time</label>
                    <select class="form-select" id="timeFilter">
                        <option value="all">Any Time</option>
                        <option value="Breakfast">Breakfast</option>
                        <option value="Lunch">Lunch</option>
                        <option value="Dinner">Dinner</option>
                        <option value="Late Night">Late Night</option>
                    </select>
                </div>
                <div class="col-md-3">
                    <label class="form-label">Status</label>
                    <select class="form-select" id="statusFilter">
                        <option value="all">All Foods</option>
                        <option value="tried">Tried</option>
                        <option value="not-tried">Not Tried</option>
                        <option value="favorites">Favorites</option>
                    </select>
                </div>
            </div>
        </div>
        <div class="text-center mt-3">
            <button class="btn btn-outline-secondary btn-sm" onclick="toggleAdvancedFilters()">
                <i class="fas fa-sliders-h"></i> Advanced Filters
            </button>
        </div>
    `;
    
    $('.filter-section .container').append(advancedFilters);
    
    // Add event listeners for advanced filters
    $('#priceFilter, #spiceFilter, #timeFilter, #statusFilter').change(function() {
        applyAdvancedFilters();
    });
}

function toggleAdvancedFilters() {
    $('#advancedFilters').slideToggle();
}

function applyAdvancedFilters() {
    const currentRegion = $('.filter-btn.active').data('region');
    let filteredLocations = foodLocations;
    
    // Apply region filter
    if (currentRegion !== 'all') {
        filteredLocations = filteredLocations.filter(location => location.region === currentRegion);
    }
    
    // Apply price filter
    const priceFilter = $('#priceFilter').val();
    if (priceFilter !== 'all') {
        filteredLocations = filteredLocations.filter(location => location.priceRange === priceFilter);
    }
    
    // Apply spice filter
    const spiceFilter = $('#spiceFilter').val();
    if (spiceFilter !== 'all') {
        filteredLocations = filteredLocations.filter(location => location.spiceLevel <= parseInt(spiceFilter));
    }
    
    // Apply time filter
    const timeFilter = $('#timeFilter').val();
    if (timeFilter !== 'all') {
        filteredLocations = filteredLocations.filter(location => location.bestTime === timeFilter);
    }
    
    // Apply status filter
    const statusFilter = $('#statusFilter').val();
    if (statusFilter !== 'all') {
        if (statusFilter === 'tried') {
            filteredLocations = filteredLocations.filter(location => userProgress.triedFoods.includes(location.name));
        } else if (statusFilter === 'not-tried') {
            filteredLocations = filteredLocations.filter(location => !userProgress.triedFoods.includes(location.name));
        } else if (statusFilter === 'favorites') {
            filteredLocations = filteredLocations.filter(location => userProgress.favorites.includes(location.name));
        }
    }
    
}

function filterLocations(region) {
    if (region === 'all') {
        $('.location-item').fadeIn(300);
    } else {
        $('.location-item').fadeOut(300);
        $(`.location-item[data-region="${region}"]`).fadeIn(300);
    }
}

// Enhanced location details modal
function showLocationDetails(foodName) {
      console.log('Showing details for:', foodName);

    const location = foodLocations.find(loc => loc.name === foodName);
    if (!location) return;
    
    const isTriedFood = userProgress.triedFoods.includes(location.name);
    const isFavorite = userProgress.favorites.includes(location.name);
    
    const modal = `
        <div class="modal fade" id="locationModal" tabindex="-1">
            <div class="modal-dialog modal-xl">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">
                            <i class="${location.icon}"></i> ${location.name}
                            ${isTriedFood ? '<span class="tried-badge ms-2">✓ Tried</span>' : ''}
                            ${isFavorite ? '<i class="fas fa-heart text-danger ms-2"></i>' : ''}
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-md-6">
                                <div class="food-image-placeholder mb-3" style="height: 250px; background: linear-gradient(45deg, #f8f9fa, #e9ecef); border-radius: 15px; display: flex; align-items: center; justify-content: center;">
                                    <i class="${location.icon}" style="font-size: 4rem; color: #D2691E; opacity: 0.7;"></i>
                                </div>
                                
                                <div class="food-details">
                                    <h6><i class="fas fa-map-marker-alt text-danger"></i> Location</h6>
                                    <p>${location.location}</p>
                                    
                                    <h6><i class="fas fa-clock text-primary"></i> Operating Hours</h6>
                                    <p>${location.openHours}</p>
                                    
                                    <h6><i class="fas fa-dollar-sign text-success"></i> Price Range</h6>
                                    <p><span class="price-indicator ${location.priceRange}">${location.price}</span></p>
                                    
                                    <h6><i class="fas fa-fire text-warning"></i> Spice Level</h6>
                                    <div class="spice-level">${generateSpiceIndicators(location.spiceLevel)}</div>
                                    
                                    <h6><i class="fas fa-star text-warning"></i> Rating</h6>
                                    <div class="d-flex align-items-center">
                                        <div class="rating-stars me-2">
                                            ${generateStarRating(location.rating)}
                                        </div>
                                        <span>${location.rating}/5 (${location.reviews} reviews)</span>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <h6><i class="fas fa-info-circle text-info"></i> Description</h6>
                                <p>${location.description}</p>
                                
                                <h6><i class="fas fa-utensils text-secondary"></i> Specialties</h6>
                                <div class="specialties mb-3">
                                    ${location.specialties.map(specialty => 
                                        `<span class="badge bg-light text-dark me-2 mb-1">${specialty}</span>`
                                    ).join('')}
                                </div>
                                
                                <h6><i class="fas fa-globe text-info"></i> Cultural Background</h6>
                                <p>${location.cultural}</p>
                                
                                <h6><i class="fas fa-clock text-primary"></i> Best Time to Visit</h6>
                                <p>${location.bestTime}</p>
                                
                                <h6><i class="fas fa-map text-success"></i> Interactive Map</h6>
                                <div style="height: 200px; background: #f8f9fa; border-radius: 10px; overflow: hidden;">
                                    <iframe
                                        width="100%" 
                                        height="100%" 
                                        frameborder="0" 
                                        style="border:0"
                                        src="https://www.google.com/maps?q=${location.coordinates.lat},${location.coordinates.lng}&z=15&output=embed" 
                                        allowfullscreen>
                                    </iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button class="btn btn-outline-primary" onclick="toggleFavorite('${location.name}')">
                            <i class="fas fa-heart ${isFavorite ? 'text-danger' : ''}"></i> 
                            ${isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                        </button>
                        <button class="btn btn-outline-success" onclick="markAsTried('${location.name}')">
                            <i class="fas fa-check"></i> 
                            ${isTriedFood ? 'Mark as Not Tried' : 'Mark as Tried'}
                        </button>
                        <button class="btn btn-primary" onclick="getDirections(${location.coordinates.lat}, ${location.coordinates.lng})">
                            <i class="fas fa-route"></i> Get Directions
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Remove existing modal
    $('#locationModal').remove();
    
    // Append new modal
    $('body').append(modal);
    
    // Show modal
    const bsModal = new bootstrap.Modal(document.getElementById('locationModal'));
    bsModal.show();
}

// MAIN INITIALIZATION
// Use multiple initialization methods to ensure it works
document.addEventListener('DOMContentLoaded', initializePage);

// Additional fallback
window.addEventListener('load', function() {
    // Only initialize if not already done
    if (!document.querySelector('.timeline-item')) {
        console.log('Fallback initialization');
        setTimeout(initializePage, 100);
    }
});

// User progress functions
function toggleFavorite(foodName) {
    const index = userProgress.favorites.indexOf(foodName);
    if (index === -1) {
        userProgress.favorites.push(foodName);
        showNotification(`${foodName} added to favorites!`, 'success');
    } else {
        userProgress.favorites.splice(index, 1);
        showNotification(`${foodName} removed from favorites!`, 'info');
    }
    
    updateUserProgress();
    checkAchievements();
}
function markAsTried(foodName) {
    console.log('markAsTried called for:', foodName);
    
    const index = userProgress.triedFoods.indexOf(foodName);
    const wasAlreadyTried = index !== -1;
    
    console.log('Was already tried:', wasAlreadyTried);
    console.log('Current tried foods before:', userProgress.triedFoods);
    console.log('Current regions before:', userProgress.visitedRegions);
    
    if (!wasAlreadyTried) {
        userProgress.triedFoods.push(foodName);
        showNotification(`Congratulations! You've tried ${foodName}!`, 'success');
        
        // Add region to visited regions if not already there
        const food = foodLocations.find(loc => loc.name === foodName);
        if (food && food.region && !userProgress.visitedRegions.includes(food.region)) {
            userProgress.visitedRegions.push(food.region);
        }
        
    } else {
        userProgress.triedFoods.splice(index, 1);
        showNotification(`${foodName} marked as not tried`, 'warning');
        
        // Recalculate visited regions completely
        userProgress.visitedRegions = [];
        userProgress.triedFoods.forEach(triedFoodName => {
            const food = foodLocations.find(loc => loc.name === triedFoodName);
            if (food && food.region && !userProgress.visitedRegions.includes(food.region)) {
                userProgress.visitedRegions.push(food.region);
            }
        });
    }
    
    console.log('Current tried foods after:', userProgress.triedFoods);
    console.log('Current regions after:', userProgress.visitedRegions);

    // Update progress and check achievements
    updateUserProgress();
    checkAchievements(); // This will now only show new achievements
    
    // Close and reopen modal to refresh the display
    const currentModal = bootstrap.Modal.getInstance(document.getElementById('locationModal'));
    if (currentModal) {
        currentModal.hide();
        setTimeout(() => showLocationDetails(foodName), 300);
    }
}

function checkAchievements() {
    const triedCount = userProgress.triedFoods.length;
    const regionCount = userProgress.visitedRegions.length;
    
    console.log('Checking achievements - Tried:', triedCount, 'Regions:', regionCount);

    // Track if any new achievements were unlocked this session
    let newAchievements = [];

    // Check Food Lover Achievement (5+ foods)
    if (triedCount >= 5 && !userProgress.achievements.includes('food-lover')) {
        userProgress.achievements.push('food-lover');
        newAchievements.push({
            id: 'food-lover',
            title: 'Food Lover!',
            message: 'You\'ve tried 5 different foods!',
            icon: 'fas fa-medal'
        });
    }
    
    // Check Food Explorer Achievement (10+ foods)
    if (triedCount >= 10 && !userProgress.achievements.includes('food-explorer')) {
        userProgress.achievements.push('food-explorer');
        newAchievements.push({
            id: 'food-explorer',
            title: 'Food Explorer!',
            message: 'Amazing! You\'ve tried all 10 foods!',
            icon: 'fas fa-trophy'
        });
    }
    
    // Check Regional Master Achievement (5+ regions)
    if (regionCount >= 5 && !userProgress.achievements.includes('regional-master')) {
        userProgress.achievements.push('regional-master');
        newAchievements.push({
            id: 'regional-master',
            title: 'Regional Master!',
            message: 'You\'ve explored all 5 regions!',
            icon: 'fas fa-map'
        });
    }

    // Remove achievements if conditions are no longer met
    if (triedCount < 5 && userProgress.achievements.includes('food-lover')) {
        userProgress.achievements = userProgress.achievements.filter(a => a !== 'food-lover');
        console.log('Removed food-lover achievement');
    }
    
    if (triedCount < 10 && userProgress.achievements.includes('food-explorer')) {
        userProgress.achievements = userProgress.achievements.filter(a => a !== 'food-explorer');
        console.log('Removed food-explorer achievement');
    }
    
    if (regionCount < 5 && userProgress.achievements.includes('regional-master')) {
        userProgress.achievements = userProgress.achievements.filter(a => a !== 'regional-master');
        console.log('Removed regional-master achievement');
    }

    // Save progress first
    saveProgress();
    
    // Show achievement popups ONLY for new achievements (with delay between them)
    if (newAchievements.length > 0) {
        newAchievements.forEach((achievement, index) => {
            setTimeout(() => {
                showAchievement(achievement.title, achievement.message, achievement.icon);
            }, index * 1000); // 1 second delay between multiple achievements
        });
    }
}



function setBadge(id, achieved, onClasses) {
  const el = document.getElementById(id);
  if (!el) return;
  if (achieved) {
    el.className = `badge ${onClasses}`;
  } else {
    // gray / locked look
    el.className = 'badge bg-secondary text-light opacity-50';
  }
}


function unlockBadge(badgeId, newClasses) {
  const badge = document.getElementById(badgeId);
  if (badge) {
    badge.className = `badge ${newClasses}`;
  }
}

function updateAchievementBadges() {
    console.log('Updating achievement badges...');
    
    const triedCount = userProgress.triedFoods.length;
    const regionCount = userProgress.visitedRegions.length;
    
    console.log(`Tried: ${triedCount}, Regions: ${regionCount}`);

    // Food Lover Badge (5+ foods tried)
    const foodLoverBadge = document.getElementById('badge-food-lover');
    if (foodLoverBadge) {
        if (triedCount >= 5) {
            console.log('Activating Food Lover badge');
            foodLoverBadge.className = 'badge';
            foodLoverBadge.style.background = 'linear-gradient(135deg, #e63946, #ff7f50)';
            foodLoverBadge.style.color = '#fff';
            foodLoverBadge.style.opacity = '1';
        } else {
            console.log('Deactivating Food Lover badge');
            foodLoverBadge.className = 'badge bg-secondary';
            foodLoverBadge.style.background = '#6c757d';
            foodLoverBadge.style.color = '#fff';
            foodLoverBadge.style.opacity = '0.5';
        }
    } else {
        console.log('Food Lover badge element not found!');
    }

    // Food Explorer Badge (10+ foods tried)
    const foodExplorerBadge = document.getElementById('badge-food-explorer');
    if (foodExplorerBadge) {
        if (triedCount >= 10) {
            console.log('Activating Food Explorer badge');
            foodExplorerBadge.className = 'badge';
            foodExplorerBadge.style.background = 'linear-gradient(135deg, #457b9d, #1d3557)';
            foodExplorerBadge.style.color = '#fff';
            foodExplorerBadge.style.opacity = '1';
        } else {
            console.log('Deactivating Food Explorer badge');
            foodExplorerBadge.className = 'badge bg-secondary';
            foodExplorerBadge.style.background = '#6c757d';
            foodExplorerBadge.style.color = '#fff';
            foodExplorerBadge.style.opacity = '0.5';
        }
    } else {
        console.log('Food Explorer badge element not found!');
    }
       // Regional Master Badge (5+ regions visited)
    const regionalMasterBadge = document.getElementById('badge-regional-master');
    if (regionalMasterBadge) {
        if (regionCount >= 5) {
            console.log('Activating Regional Master badge');
            regionalMasterBadge.className = 'badge';
            regionalMasterBadge.style.background = 'linear-gradient(135deg, #2a9d8f, #264653)';
            regionalMasterBadge.style.color = '#fff';
            regionalMasterBadge.style.opacity = '1';
        } else {
            console.log('Deactivating Regional Master badge');
            regionalMasterBadge.className = 'badge bg-secondary';
            regionalMasterBadge.style.background = '#6c757d';
            regionalMasterBadge.style.color = '#fff';
            regionalMasterBadge.style.opacity = '0.5';
        }
    } else {
        console.log('Regional Master badge element not found!');
    }
}
function showAchievement(title, message, icon) {
    console.log('Showing achievement:', title);
    
    // Get or create container
    let container = document.getElementById('notification-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'notification-container';
        container.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 9999; pointer-events: none;';
        document.body.appendChild(container);
    }
    
    const achievement = document.createElement('div');
    achievement.className = 'achievement-popup alert alert-success';
    achievement.style.cssText = `
        background: linear-gradient(135deg, #D2691E, #CD853F) !important;
        color: white !important; 
        padding: 20px; 
        border-radius: 15px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        margin-bottom: 10px;
        min-width: 300px;
        border: none;
        pointer-events: auto;
        position: relative;
        animation: slideInRight 0.5s ease;
        transform: translateX(100%);
        animation-fill-mode: forwards;
    `;
    
    // Add CSS animation keyframes if not already added
    if (!document.querySelector('#achievement-animations')) {
        const style = document.createElement('style');
        style.id = 'achievement-animations';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    achievement.innerHTML = `
        <div style="display: flex; align-items: center;">
            <i class="${icon}" style="font-size: 2rem; margin-right: 15px; animation: bounce 0.6s ease;"></i>
            <div>
                <h5 style="margin: 0; font-weight: 600; color: white;">${title}</h5>
                <p style="margin: 0; font-size: 0.9rem; color: white;">${message}</p>
            </div>
        </div>
    `;
    
    container.appendChild(achievement);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (achievement.parentNode) {
            achievement.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                if (achievement.parentNode) {
                    achievement.remove();
                }
            }, 500);
        }
    }, 5000);
}

// Fixed initialization to prevent multiple calls
let isInitialized = false;

function initializePage() {
  if (isInitialized) return;
  isInitialized = true;

  console.log('Initializing page (single init)...');

  // 1) load progress / data
  loadProgress();

  // 2) render timeline (creates .timeline-item elements)
  renderFoodTimeline(foodLocations);

  // 3) attach filter event listeners (buttons, select, search)
  initializeFilters(); // or setupFilterEventListeners(), whichever you kept

  // 4) restore saved filters (this sets currentFilters AND updates UI and calls applyFilters())
  restoreFilters();

  // 5) start observers NOW that DOM elements exist
  document.querySelectorAll(".timeline-item.fade-in").forEach(el => timelineObserver.observe(el));

  // 6) update user progress and achievements
  updateUserProgress();
  checkAchievements();

  console.log('Initialization complete');
}

// single registration only:
document.addEventListener('DOMContentLoaded', initializePage);

// --- Update progress bar ---
function updateUserProgress() {
    const triedCount = userProgress.triedFoods.length;
    const totalFoods = foodLocations.length;
    const percent = Math.round((triedCount / totalFoods) * 100);

    // Update progress bar
    const foodProgressBar = document.getElementById('foodProgress');
    if (foodProgressBar) {
        foodProgressBar.style.width = percent + '%';
        foodProgressBar.textContent = `${percent}% Explored`;
    }

    // Update tried count display if it exists
    const triedCountElement = document.getElementById('triedCount');
    if (triedCountElement) {
        triedCountElement.textContent = triedCount;
    }

    // Update badges
    updateAchievementBadges();
    
    // Save to storage
    saveProgress();
}
// Utility functions
function getRegionName(regionCode) {
    const regions = {
        'kl': 'Kuala Lumpur',
        'penang': 'Penang',
        'johor': 'Johor',
        'selangor': 'Selangor',
        'melaka': 'Melaka'
    };
    return regions[regionCode] || regionCode;
}

function getDirections(lat, lng) {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    let container = document.getElementById('notification-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'notification-container';
        container.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 9999; pointer-events: none;';
        document.body.appendChild(container);
    }
    
    container.innerHTML = ''; // remove old notification

    const notif = document.createElement('div');
    notif.className = `alert alert-${type}`;
    notif.style.cssText = 'min-width: 200px; box-shadow: 0 2px 6px rgba(0,0,0,0.2); margin-bottom: 10px;';
    notif.textContent = message;

    container.appendChild(notif);

    setTimeout(() => {
        if (notif.parentNode) {
            notif.remove();
        }
    }, 5000);
}

// Advanced features setup
function setupAdvancedFeatures() {
    // Add progress tracking section
    addProgressSection();
    updateUserProgress();
    
    // Add search functionality
    addSearchFeature();
    
    // Add map clustering (if needed)
    setupMapClustering();
}

function addProgressSection() {
    const progressSection = `
        <section class="food-progress-section py-5" style="background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);">
            <div class="container">
                <h3 class="text-center mb-4" style="color: #8B4513;">Your Food Journey Progress</h3>
                <div class="food-progress">
                    <div class="d-flex justify-content-between mb-2">
                        <span>Foods Tried: <strong id="triedCount">0</strong>/${foodLocations.length}</span>
                        <span>Regions Explored: <strong>${userProgress.visitedRegions.length}</strong>/5</span>
                    </div>
                    <div class="progress" style="height: 15px; border-radius: 10px;">
                        <div class="progress-bar-custom" style="width: 0%; background: linear-gradient(90deg, #D2691E, #CD853F); border-radius: 10px; transition: width 0.8s ease;"></div>
                    </div>
                    <div class="text-center mt-3">
                        <button class="btn btn-outline-primary btn-sm" onclick="resetProgress()">
                            <i class="fas fa-refresh"></i> Reset Progress
                        </button>
                    </div>
                </div>
            </div>
        </section>
    `;
    
    $('.food-locations').before(progressSection);
}

function addSearchFeature() {
    const searchBar = `
        <div class="search-section text-center mb-4">
            <div class="input-group" style="max-width: 500px; margin: 0 auto;">
                <input type="text" class="form-control" placeholder="Search for foods..." id="foodSearch" style="border-radius: 25px 0 0 25px;">
                <button class="btn btn-outline-primary" type="button" onclick="searchFoods()" style="border-radius: 0 25px 25px 0;">
                    <i class="fas fa-search"></i>
                </button>
            </div>
        </div>
    `;
    
    $('.food-locations h2').after(searchBar);
    
    // Add real-time search
    $('#foodSearch').on('input', function() {
        const query = $(this).val().toLowerCase();
        searchFoods(query);
    });
}

function searchFoods(query = null) {
    if (!query) {
        query = $('#foodSearch').val().toLowerCase();
    }
    
    if (!query) {
        $('.location-item').fadeIn(300);
        return;
    }
    
    $('.location-item').each(function() {
        const card = $(this);
        const foodName = card.find('h5').text().toLowerCase();
        const description = card.find('.text-muted').text().toLowerCase();
        const location = card.find('p').text().toLowerCase();
        
        if (foodName.includes(query) || description.includes(query) || location.includes(query)) {
            card.fadeIn(300);
        } else {
            card.fadeOut(300);
        }
    });
}

function resetProgress() {
    if (confirm('Are you sure you want to reset your progress? This cannot be undone.')) {
        userProgress = {
            triedFoods: [],
            favorites: [],
            visitedRegions: [],
            totalScore: 0
        };
        
        localStorage.removeItem('triedFoods');
        localStorage.removeItem('favorites');
        localStorage.removeItem('visitedRegions');
        
        updateUserProgress();
        checkAchievements();
        showNotification('Progress reset successfully!', 'info');
    }
}

function setupMapClustering() {
    // This would be implemented with a proper mapping library like Google Maps API or Leaflet
    // For now, we'll keep the iframe approach but could enhance it later
}

// Animate counters with enhanced effect
function animateCounters() {
    $('.stat-number').each(function () {
        const $this = $(this);
        const countTo = parseInt($this.text().replace(/[+,]/g, ''));
        const duration = 2000 + Math.random() * 1000; // Random duration for more natural effect
        
        $({ countNum: 0 }).animate(
            { countNum: countTo },
            {
                duration: duration,
                easing: 'easeOutCubic',
                step: function () {
                    $this.text(Math.floor(this.countNum).toLocaleString());
                },
                complete: function () {
                    const originalText = $this.data('original') || $this.text();
                    $this.text(originalText);
                }
            }
        );
    });
}

  // Toggle open/close on tile (mobile tap-friendly). Ignore clicks on links/buttons.
  document.addEventListener('click', function (e) {
    const tile = e.target.closest('.food-tile');
    if (!tile) return;
    if (e.target.closest('a, button')) return;
    tile.classList.toggle('is-open');
  });

  // Optional: hook your existing modal if you have one
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-open="details"]');
    if (!btn) return;
    e.preventDefault();
    // Example: open your existing modal code here with btn.dataset.food
    // openFoodModal(btn.dataset.food);
  });

// ==== Animation on scroll using IntersectionObserver ==== //
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));
});

document.addEventListener("DOMContentLoaded", () => {
  // Timeline animation observer
  document.querySelectorAll(".timeline-item.fade-in").forEach(el => timelineObserver.observe(el));

  // Flip cards toggle on click
  document.querySelectorAll(".flip-card").forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });
  });
});


function createFoodMeters(food) {
    return `
        <div class="food-metrics">
            <div class="metric-item">
                <span class="metric-label">Popularity</span>
                <div class="metric-bar">
                    <div class="metric-fill popularity" style="width: ${(food.rating / 5) * 100}%"></div>
                </div>
                <span class="metric-value">${food.rating}/5</span>
            </div>
            <div class="metric-item">
                <span class="metric-label">Price Level</span>
                <div class="price-dots">
                    ${generatePriceDots(food.priceRange)}
                </div>
            </div>
            <div class="metric-item">
                <span class="metric-label">Spice Heat</span>
                <div class="spice-thermometer">
                    <div class="thermometer-fill" style="height: ${(food.spiceLevel / 5) * 100}%"></div>
                </div>
                <span class="spice-level-text">${getSpiceLevelText(food.spiceLevel)}</span>
            </div>
        </div>
    `;
}

function generatePriceDots(priceRange) {
    const levels = { budget: 1, mid: 2, premium: 3 };
    const level = levels[priceRange] || 1;
    let dots = '';
    for(let i = 1; i <= 3; i++) {
        dots += `<span class="price-dot ${i <= level ? 'active' : ''}">💰</span>`;
    }
    return dots;
}

// --- Save progress state back to storage ---
function saveProgress() {
    localStorage.setItem('triedFoods', JSON.stringify(userProgress.triedFoods));
    localStorage.setItem('favorites', JSON.stringify(userProgress.favorites));
    localStorage.setItem('visitedRegions', JSON.stringify(userProgress.visitedRegions));
    localStorage.setItem('achievements', JSON.stringify(userProgress.achievements));
}




document.addEventListener("DOMContentLoaded", () => {
  loadProgress();       
  updateUserProgress(); 
  restoreBadges();
  updateAchievementBadges();     
  checkAchievements();   // <--- add this
});


// --- Actual Filtering Logic ---
function applyFilters() {
  const region = (currentFilters.region || '').toLowerCase();
  const price  = (currentFilters.price  || '').toLowerCase(); // may be '', 'all', 'budget', 'mid', 'premium'
  const search = (currentFilters.search || '').toLowerCase().trim();

  // persist every time we apply
  saveFilters();

  let visibleCount = 0;

  document.querySelectorAll('.timeline-item').forEach(item => {
    const r = (item.dataset.region || '').toLowerCase();
    const p = (item.dataset.price  || '').toLowerCase();
    const matchRegion = !region || region === 'all' || r === region;
    const matchPrice  = !price  || price  === 'all' || p === price;

    const matchSearch =
      !search ||
      (item.dataset.name || '').includes(search) ||
      (item.dataset.description || '').includes(search) ||
      (item.dataset.stallname || '').includes(search) ||
      (item.dataset.location || '').includes(search) ||
      (item.dataset.region || '').includes(search);

    const isMatch = matchRegion && matchPrice && matchSearch;
    item.style.display = isMatch ? '' : 'none';
    if (isMatch) visibleCount++;
  });
  loadWeather(currentFilters.region);
  showNoResultsMessage(visibleCount === 0);

}

function showNoResultsMessage(show) {
  let noResultsDiv = document.getElementById('noResultsMessage');

  if (show) {
    if (!noResultsDiv) {
      noResultsDiv = document.createElement('div');
      noResultsDiv.id = 'noResultsMessage';
      noResultsDiv.className = 'no-results-message';
      noResultsDiv.innerHTML = `
        <div class="no-results-content">
          <div style="font-size: 4rem; margin-bottom: 20px;"></div>
          <h3>Oops!! No food matches found</h3>
          <p>Please adjust your filters or search other keywords</p>
          <button class="btn btn-primary" onclick="clearAllFilters()">Clear All Filters</button>
        </div>
      `;
      
      const timeline = document.getElementById('timeline');
      if (timeline) {
        timeline.appendChild(noResultsDiv);
        // 🔥 trigger fade-in after append
        requestAnimationFrame(() => {
          noResultsDiv.classList.add('show');
        });
      }
    } else {
      noResultsDiv.classList.add('show');
    }
  } else if (noResultsDiv) {
    noResultsDiv.classList.remove('show');
    // 🔥 wait for fade-out before removing
    setTimeout(() => {
      if (noResultsDiv && !noResultsDiv.classList.contains('show')) {
        noResultsDiv.remove();
      }
    }, 500); // match CSS transition time
  }
}

// Initialize filters and event listeners
function initializeFilters() {
    console.log('Initializing filters...');
    
    // FIXED: Region filter buttons
    const regionButtons = document.querySelectorAll('.region-filters .filter-btn');
    regionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('Region button clicked:', this.getAttribute('region'));
            
            // Remove active class from all buttons
            regionButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update filter state
            currentFilters.region = this.getAttribute('region') || '';
            
            // Apply filters
            applyFilters();
        });
    });

    // FIXED: Price filter dropdown
    const priceFilter = document.getElementById('priceFilter');
    if (priceFilter) {
        priceFilter.addEventListener('change', function() {
            console.log('Price filter changed:', this.value);
            currentFilters.price = this.value;
            applyFilters();
        });
    }

    // FIXED: Search functionality
    const searchBar = document.getElementById('searchBar');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchBar) {
        // Real-time search as user types
        searchBar.addEventListener('input', function() {
            console.log('Search input:', this.value);
            currentFilters.search = this.value.trim();
            
            // Debounce the search to avoid excessive filtering
            clearTimeout(this.searchTimeout);
            this.searchTimeout = setTimeout(() => {
                applyFilters();
            }, 300);
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            console.log('Search button clicked');
            if (searchBar) {
                currentFilters.search = searchBar.value.trim();
                applyFilters();
            }
        });
    }
}


// Generate helper functions that are referenced but missing
function generateSpiceIndicators(level) {
    let indicators = '';
    for (let i = 0; i < 5; i++) {
        if (i < level) {
            indicators += '<i class="fas fa-pepper-hot text-danger"></i>';
        } else {
            indicators += '<i class="fas fa-pepper-hot text-muted"></i>';
        }
    }
    return indicators;
}

function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star text-warning"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt text-warning"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star text-muted"></i>';
    }
    
    return stars;
}

function getSpiceLevelText(level) {
    const levels = ['None', 'Mild', 'Medium', 'Hot', 'Very Hot', 'Extreme'];
    return levels[level] || 'Unknown';
}

function restoreFilters() {
  const savedFilters = JSON.parse(sessionStorage.getItem('filters') || '{}');

  // Search
  const searchBar = document.getElementById('searchBar');
  if (searchBar) {
    searchBar.value = savedFilters.search || "";
  }

  // Price
  const priceFilter = document.getElementById('priceFilter');
  if (priceFilter) {
    priceFilter.value = savedFilters.price || "";
  }

  // Region
  const regionButtons = document.querySelectorAll(".region-filters .filter-btn");
  regionButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("region") === savedFilters.region) {
      btn.classList.add("active");
    }
  });

  // 🔥 Fix: also update currentFilters!
  currentFilters.region = savedFilters.region || "";
  currentFilters.price  = savedFilters.price || "";
  currentFilters.search = savedFilters.search || "";

  // Apply immediately
  applyFilters();
}



document.addEventListener("DOMContentLoaded", restoreFilters);

function getRegionAttr(el) {
  // Works with either data-region or region in your HTML
  return (el.dataset && el.dataset.region) || el.getAttribute('region') || '';
}

function saveFilters() {
  sessionStorage.setItem('filters', JSON.stringify({
    region: currentFilters.region || '',
    price:  currentFilters.price  || '',
    search: currentFilters.search || ''
  }));
}


function clearAllFilters() {
    console.log('Clearing all filters');
    
    // Reset filter state
    currentFilters = { region: '', price: '', search: '' };
    
    // Reset UI elements
    const searchBar = document.getElementById('searchBar');
    if (searchBar) searchBar.value = '';
    
    const priceFilter = document.getElementById('priceFilter');
    if (priceFilter) priceFilter.value = '';
    
    // Reset region buttons
    const regionButtons = document.querySelectorAll('.region-filters .filter-btn');
    regionButtons.forEach(btn => btn.classList.remove('active'));
    
    // Set "All Regions" as active
    const allRegionsBtn = document.querySelector('.region-filters .filter-btn[region=""]');
    if (allRegionsBtn) allRegionsBtn.classList.add('active');
    
    // Apply filters (which will show all items)
    applyFilters();




  }

  

