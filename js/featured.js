document.addEventListener("DOMContentLoaded", () => {
    initScrollIndicator();
    initShareDropdownAutoOpen();
    initSmoothScroll();
    initYouTubeVideos();
    initRandomSuggestion();
    initRotatingTagline();
});

//Scroll indicator
function initScrollIndicator() {
    const scrollIndicator = document.getElementById("scrollIndicator");
    const heroContent = document.getElementById("heroContent");
    const target = document.getElementById("monthlyTop");
    const navbar = document.querySelector(".navbar");
    if (!scrollIndicator || !heroContent || !target) return;

    scrollIndicator.addEventListener("click", (e) => {
        e.preventDefault();
        heroContent.classList.add("hidden");
        scrollIndicator.classList.add("hidden");
        const y = target.getBoundingClientRect().top + window.pageYOffset - (navbar?.offsetHeight || 0);
        window.scrollTo({ top: y, behavior: "smooth" });
    });
}

//Share dropdown button
function initShareDropdownAutoOpen() {
    const toggle = document.getElementById("shareToggle");
    const content = document.getElementById("shareContent");
    const footer = document.querySelector(".footer");
    if (!toggle || !content || !footer) return;

    toggle.addEventListener("click", () => {
        content.style.display = (content.style.display === "block") ? "none" : "block";
    });

    window.addEventListener("scroll", () => {
        const rect = footer.getBoundingClientRect();
        if (rect.top <= window.innerHeight) { content.style.display = "block"; }
    });
}

//Smooth scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", (e) => {
            const target = document.querySelector(anchor.getAttribute("href"));
            if (!target) return;
            e.preventDefault();
            const navbar = document.querySelector(".navbar");
            const offset = navbar ? navbar.offsetHeight : 0;
            const y = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: y, behavior: "smooth" });
        });
    });
}

//YouTube API Section
function initYouTubeVideos() {
    const apiKey = "AIzaSyDpHsOTV_Gj0efxF2yMhp2xKb7LGBhgq-I"; //Youtube api key
    const query = "malaysian street food";
    const maxResults = 5;
    const cacheKey = "youtube_videos_cache";
    const cacheExpiry = "youtube_cache_expiry";
    const cacheValidHours = 24; // Cache for 24 hours

    // Check cache
    const cachedVideos = sessionStorage.getItem(cacheKey);
    const cacheTime = sessionStorage.getItem(cacheExpiry);
    const now = Date.now();

    if (cachedVideos && cacheTime && (now - parseInt(cacheTime)) < (cacheValidHours * 60 * 60 * 1000)) {
        displayVideos(JSON.parse(cachedVideos));
        return;
    }

    // Fallback videos in case API fails
    const fallbackVideos = [
        {
            id: { videoId: "6R8ffRRJcrg" },
            snippet: { title: "Malaysian Street Food Tour - Authentic Local Flavors" }
        },
        {
            id: { videoId: "W7EgC3pHM9Q" },
            snippet: { title: "Best Char Kway Teow in Penang" }
        },
        {
            id: { videoId: "5sNuKbVF4yE" },
            snippet: { title: "Nasi Lemak: Malaysia's National Dish" }
        },
        {
            id: { videoId: "rOPpyZ8Q8fE" },
            snippet: { title: "Satay and Roti Canai Street Food" }
        },
        {
            id: { videoId: "8fPO_Yqd-sU" },
            snippet: { title: "Malaysian Night Market Food Adventure" }
        }
    ];

    $.get(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=${maxResults}&key=${apiKey}`)
        .done(function (data) {
            if (data.items && data.items.length > 0) {
                // Cache the results
                sessionStorage.setItem(cacheKey, JSON.stringify(data.items));
                sessionStorage.setItem(cacheExpiry, now.toString());
                displayVideos(data.items);
            } else {
                displayVideos(fallbackVideos);
            }
        })
        .fail(function () {
            displayVideos(fallbackVideos);
        });

    function displayVideos(items) {
        const container = $("#youtubeVideos");
        container.empty();
        items.forEach((item, index) => {
            const videoId = item.id.videoId;
            const title = item.snippet.title;
            container.append(`
                <div class="carousel-item ${index === 0 ? 'active' : ''}">
                    <iframe src="https://www.youtube.com/embed/${videoId}" 
                            frameborder="0" allowfullscreen></iframe>
                    <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                        <h5>${title}</h5>
                    </div>
                </div>
            `);
        });
    }
}

//Random Suggestion (local array)
function initRandomSuggestion() {
    const btn = document.getElementById("suggestBtn");
    const result = document.getElementById("suggestionResult");
    const stats = document.getElementById("suggestStats");

    if (!btn || !result) return;
    // Local static dataset 
    const dishes = [
        {
            title: "Nasi Lemak",
            desc: "Malaysia’s national dish with coconut rice, sambal & sides.",
            img: "images/NasiLemak.webp",
            link: "details.html?id=nasi_lemak"
            
        },
        {
            title: "Char Kway Teow",
            desc: "Flat noodles stir-fried with prawns, cockles & bean sprouts.",
            img: "images/CharKwayTeow.webp",
            link: "details.html?id=char_kway_teow"
        },
        {
            title: "Satay",
            desc: "Grilled skewers served with peanut sauce.",
            img: "images/Satay.avif",
            link: "details.html?id=satay"
        },
        {
            title: "Roti Canai",
            desc: "Crispy flatbread served with dhal or curry.",
            img: "images/RotiCanai.png",
            link: "details.html?id=roti_canai"
        },
        {
            title: "Apam Balik",
            desc: "A fluffy pancake filled with peanuts, sugar, and sweetcorn.",
            img: "images/ApamBalik.jpg",
            link: "details.html?id=apam_balik"
        },
        {
            title: "Nasi Kerabu",
            desc: "Blue rice served with herbs, fried chicken, crackers, and fish sauce.",
            img: "images/NasiKerabu.jpg",
            link: "details.html?id=nasi_kerabu"
        },
        {
            title: "Laksa",
            desc: "Spicy noodle soup with tamarind, coconut milk, and seafood or chicken.",
            img: "images/Laksa.jpg",
            link: "details.html?id=laksa"
        },
        {
            title: "Ramly Burger",
            desc: "A Malaysian-style burger with egg-wrapped patty and sauces.",
            img: "images/RamlyBurger.webp",
            link: "details.html?id=ramly_burger"
        },
        {
            title: "Bak Kut Teh",
            desc: "A pork rib soup cooked in a broth of herbs and spices.",
            img: "images/BakKutTeh.webp",
            link: "details.html?id=bak_kut_teh"
        },
        {
            title: "Cendol",
            desc: "Refreshing shaved ice dessert with coconut milk, palm sugar, and green jelly.",
            img: "images/Cendol.jpg",
            link: "details.html?id=cendol"
        }
    ];

    // Load last suggestion from cookie
    const lastSuggested = getCookie("lastDish");
    if (lastSuggested) {
        result.innerHTML = `<p class="text-muted">Last time you viewed: ${lastSuggested}</p>`;
    }

    btn.addEventListener("click", () => {
        // Pick random dish
        const randomIndex = Math.floor(Math.random() * dishes.length);
        const dish = dishes[randomIndex];

        // Save to cookie
        setCookie("lastDish", dish.title, 7);

        // Save session count
        let count = sessionStorage.getItem("randomCount") || 0;
        count++;
        sessionStorage.setItem("randomCount", count);

        // Show result
        result.innerHTML = `
      <div class="col-md-6">
        <div class="food-card">
          <img src="${dish.img}" alt="${dish.title}">
          <div class="card-body">
            <h5 class="card-title">${dish.title}</h5>
            <p class="card-text">${dish.desc}</p>
            <a href="${dish.link}" class="btn btn-custom-primary">View Details</a>
          </div>
        </div>
      </div>
    `;
    stats.textContent = `You have generated ${count} suggestion(s) this session.`;
    });
}

//Helpers for cookies 
function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
}
function getCookie(name) {
    const cookies = document.cookie.split(";");
    for (let c of cookies) {
        let [k, v] = c.trim().split("=");
        if (k === name) return v;
    }
    return null;
}


// Rotating taglines 
function initRotatingTaglines() {
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle && !document.getElementById('rotatingTaglines')) {
        const taglines = document.createElement('div');
        taglines.className = 'rotating-taglines';
        taglines.id = 'rotatingTaglines';
        taglines.innerHTML = `
            <p>"🌟 This Month’s Top Picks"</p>
            <p>"📺 Watch the Foodie Buzz"</p>
            <p>"🍴 Let Us Suggest You a Dish"</p>
            <p>"🔥 Discover New Flavors"</p>
        `;
        heroSubtitle.insertAdjacentElement('afterend', taglines);
    }
}