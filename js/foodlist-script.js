// ==============================
// HEADER/NAVIGATION FUNCTIONS
// ==============================

// Parallax effect for hero section
window.addEventListener('scroll', function () {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero-section');
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
  }

  // Parallax effect for mission section
  const missionSection = document.querySelector('.mission-grid');
  if (missionSection) {
    const rect = missionSection.getBoundingClientRect();
    const speed = scrolled * 0.1;
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      missionSection.style.transform = `translateY(${speed}px)`;
    }
  }
});

// ==============================
// HERO SCROLL INDICATOR + HERO TEXT TOGGLE
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const scrollIndicator = document.getElementById("scrollIndicator");
  const searchSection = document.querySelector(".search-section");
  const heroContent = document.getElementById("heroContent"); // hero text

  if (scrollIndicator && searchSection && heroContent) {
    // Scroll arrow click → go to search section
    scrollIndicator.addEventListener("click", (e) => {
      e.preventDefault();
      const y =
        searchSection.getBoundingClientRect().top +
        window.pageYOffset -
        20;

      window.scrollTo({ top: y, behavior: "smooth" });
    });

    // Show/hide arrow + hero text based on scroll
    window.addEventListener("scroll", () => {
      const searchRect = searchSection.getBoundingClientRect();

      if (searchRect.top <= window.innerHeight * 0.7) {
        // ✅ At search section → hide hero text + arrow
        scrollIndicator.classList.add("hidden");
        heroContent.classList.add("hidden");
      } else {
        // ✅ Back at hero section → show them
        scrollIndicator.classList.remove("hidden");
        heroContent.classList.remove("hidden");
      }
    });
  }
});

// ==============================
// FOOD DATA
// ==============================
const foodData = [
  {
    id: 'apam_balik',
    name: "Apam Balik",
    description: "A fluffy pancake filled with peanuts, sugar, and sweetcorn.",
    rating: 4.5,
    originDescription: "Originated in Malaysia, popular at night markets",
    spiceLevel: "none",
    image: "images/ApamBalik.jpg",
  },
  {
    id: 'bak_kut_teh',
    name: "Bak Kut Teh",
    description: "A pork rib soup cooked in a broth of herbs and spices.",
    rating: 4.7,
    originDescription: "Introduced by Chinese immigrants in Klang, Selangor",
    spiceLevel: "mild",
    image: "images/BakKutTeh.webp",
  },
  {
    id: 'cendol',
    name: "Cendol",
    description: "Refreshing shaved ice dessert with coconut milk, palm sugar, and green jelly.",
    rating: 4.8,
    originDescription: "Traditional dessert from Southeast Asia, popular in Penang",
    spiceLevel: "none",
    image: "images/Cendol.jpg",
  },
  {
    id: 'char_kway_teow',
    name: "Char Kway Teow",
    description: "Stir-fried flat noodles with prawns, eggs, Chinese sausage, and bean sprouts.",
    rating: 4.9,
    originDescription: "Famous street food from Penang",
    spiceLevel: "medium",
    image: "images/CharKwayTeow.webp",
  },
  {
    id: 'ramly_burger',
    name: "Ramly Burger",
    description: "A Malaysian-style burger with egg-wrapped patty and sauces.",
    rating: 4.4,
    originDescription: "Created by Ramly Group in Kuala Lumpur",
    spiceLevel: "mild",
    image: "images/RamlyBurger.webp",
  },
  {
    id: 'laksa',
    name: "Laksa",
    description: "Spicy noodle soup with tamarind, coconut milk, and seafood or chicken.",
    rating: 4.6,
    originDescription: "Traditional Peranakan dish, popular in Penang, Sarawak, and Johor",
    spiceLevel: "hot",
    image: "images/Laksa.jpg",
  },
  {
    id: 'nasi_kerabu',
    name: "Nasi Kerabu",
    description: "Blue rice served with herbs, fried chicken, crackers, and fish sauce.",
    rating: 4.7,
    originDescription: "Kelantan's traditional rice dish",
    spiceLevel: "mild",
    image: "images/NasiKerabu.jpg",
  },
  {
    id: 'nasi_lemak',
    name: "Nasi Lemak",
    description: "Coconut rice served with sambal, anchovies, peanuts, and egg.",
    rating: 5.0,
    originDescription: "National dish of Malaysia",
    spiceLevel: "hot",
    image: "images/NasiLemak.webp",
  },
  {
    id: 'roti_canai',
    name: "Roti Canai",
    description: "Flaky flatbread served with dhal or curry.",
    rating: 4.8,
    originDescription: "Introduced by Indian-Muslim (Mamak) community in Malaysia",
    spiceLevel: "mild",
    image: "images/RotiCanai.png",
  },
  {
    id: 'satay',
    name: "Satay",
    description: "Grilled skewered meat served with peanut sauce.",
    rating: 4.9,
    originDescription: "Became famous in Kajang, Selangor",
    spiceLevel: "medium",
    image: "images/Satay.avif",
  },
];

// ==============================
// RENDER FOOD CARDS
// ==============================
function generateFoodCards(data = foodData) {
  const foodGrid = document.getElementById("foodGrid");
  if (!foodGrid) return;

  foodGrid.innerHTML = "";

  data.forEach((food) => {
    const card = document.createElement("div");
    card.className = "food-card";

    card.innerHTML = `
      <a href="details.html?id=${food.id}" class="food-link">
        <img src="${food.image}" alt="${food.name}" class="food-image">
        <div class="food-info">
          <h3 class="food-name">${food.name}</h3>
          <p class="food-description">${food.description}</p>
          <div class="food-details">
            <span class="food-region">${food.originDescription}</span>
          </div>
          <div class="food-rating">
            <span class="rating-stars">⭐ ${food.rating}</span>
            <span class="spice-level">
              <i class="fa-solid fa-pepper-hot spice-indicator"></i> ${food.spiceLevel}
            </span>
          </div>
        </div>
      </a>
    `;

    foodGrid.appendChild(card);

    // small animation delay
    setTimeout(() => card.classList.add("animate"), 50);
  });
}

// ==============================
// SEARCH + FILTER FUNCTION
// ==============================
function applySearchAndFilter() {
  const searchValue = document.getElementById("foodSearch").value.toLowerCase().trim();
  const spiceFilter = document.getElementById("spiceFilter").value; // dropdown

  let filtered = foodData.filter(food => {
    const matchesSearch =
      food.name.toLowerCase().includes(searchValue) ||
      food.description.toLowerCase().includes(searchValue) ||
      food.originDescription.toLowerCase().includes(searchValue);

    const matchesSpice = spiceFilter === "all" || food.spiceLevel === spiceFilter;

    return matchesSearch && matchesSpice;
  });

  generateFoodCards(filtered);

  // Save last search in cookie
  setCookie("lastSearch", searchValue, 7);
}

// ==============================
// NOTIFICATION (cookie + localStorage)
// ==============================
function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days*24*60*60*1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i=0;i<ca.length;i++) {
        let c = ca[i];
        while (c.charAt(0)==' ') c = c.substring(1,c.length);
        if (c.indexOf(nameEQ) == 0) return decodeURIComponent(c.substring(nameEQ.length,c.length));
    }
    return null;
}

// ==============================
// Combined Notification
// ==============================
document.addEventListener("DOMContentLoaded", function () {
    const box = document.getElementById("visitNotification");
    const lastVisitEl = document.getElementById("lastVisitMessage");
    const counterEl = document.getElementById("visitCounterText");

    // ----- Handle Last Visit (Cookie) -----
    const lastVisit = getCookie("lastVisitTime");
    const now = new Date().toLocaleString();

    if (lastVisit) {
        lastVisitEl.textContent = ` Last visit: ${lastVisit}.`;
    } else {
        lastVisitEl.textContent = " Welcome, food lover! This is your first visit to our About Us page.";
    }

    setCookie("lastVisitTime", now, 7);

    // ----- Handle Visit Counter (LocalStorage) -----
    let visitCount = localStorage.getItem("aboutVisitCount");
    visitCount = visitCount ? parseInt(visitCount) + 1 : 1;
    localStorage.setItem("aboutVisitCount", visitCount);

    counterEl.textContent = `You have visited this page for ${visitCount} time(s). Thanks for choosing our website!`;

    // ----- Show Notification -----
    function showNotification() {
        box.classList.add("show");
        setTimeout(() => {
            box.classList.remove("show");
        }, 10000); // auto-hide after 10s
    }

    showNotification();

    // ----- Re-show on click -----
    box.addEventListener("click", function () {
        showNotification();
    });
});

// ==============================
// SEARCH BAR SESSION STORAGE
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const searchBox = document.getElementById("foodSearch");

  // Restore last search (only for this session)
  const savedSearch = sessionStorage.getItem("sessionSearch");
  if (savedSearch) {
    searchBox.value = savedSearch;
    applySearchAndFilter(); // auto-apply search if exists
  }

  // Save search as user types
  searchBox.addEventListener("input", () => {
    sessionStorage.setItem("sessionSearch", searchBox.value);
  });
});

// ==============================
// Dish Change Counter (localStorage)
// ==============================
function incrementDishChangeCounter() {
  let dishChangeCount = localStorage.getItem("dishChangeCount");
  dishChangeCount = dishChangeCount ? parseInt(dishChangeCount) + 1 : 1;
  localStorage.setItem("dishChangeCount", dishChangeCount);

  // Optional: show the count somewhere on the page
  const counterEl = document.getElementById("dishChangeCounter");
  if (counterEl) {
    counterEl.textContent = `You have changed the Dish of the Day ${dishChangeCount} time(s).`;
  }
}

// Bind to the button that changes the dish
document.getElementById("changeDishBtn").addEventListener("click", () => {
  fetchRandomMalaysianDish(); // existing function
  incrementDishChangeCounter(); // new localStorage tracking
});


function fetchRandomMalaysianDish() {
  $.getJSON("https://www.themealdb.com/api/json/v1/1/filter.php?a=Malaysian", function (data) {
    if (data.meals) {
      const randomMeal = data.meals[Math.floor(Math.random() * data.meals.length)];
      $.getJSON("https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + randomMeal.idMeal, function (details) {
        if (details.meals) {
          const meal = details.meals[0];
          $("#dishContent").html(`
            <h4>${meal.strMeal}</h4>
            <p><em>${meal.strCategory} • ${meal.strArea}</em></p>
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}" 
                 style="max-width:250px; border-radius:15px; margin:10px 0;">
            <br>
            <a href="${meal.strYoutube}" target="_blank" 
               class="btn btn-outline-success btn-sm">🎥 Watch Recipe</a>
          `);
        }
      });
    } else {
      $("#dishContent").text("No Malaysian dishes found.");
    }
  }).fail(function () {
    $("#dishContent").text("Failed to fetch Malaysian dish. Please try again later.");
  });
}

// Fetch a dish initially
fetchRandomMalaysianDish();

// Bind to button click
$("#changeDishBtn").click(function() {
  fetchRandomMalaysianDish();
});


// ==============================
// PAGE LOAD
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  generateFoodCards(); // show all foods initially

  // search button
  document.getElementById("searchBtn").addEventListener("click", applySearchAndFilter);

  // trigger search when pressing Enter
  document.getElementById("foodSearch").addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
      applySearchAndFilter();
    }
  });

  // spice dropdown change
  document.getElementById("spiceFilter").addEventListener("change", applySearchAndFilter);
});