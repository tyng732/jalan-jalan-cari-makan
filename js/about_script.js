
        // In-memory storage implementation (avoiding localStorage/sessionStorage)
        let userData = {};
        let sessionData = {};
        let preferences = {};

        // User data management
        function setUserData() {
            userData = {
                name: 'Malaysian Food Explorer',
                visitCount: (userData.visitCount || 0) + 1,
                lastVisit: new Date().toLocaleString(),
                favoriteFood: 'Nasi Lemak',
                preferences: {
                    spiceLevel: 'Medium',
                    region: 'Kuala Lumpur'
                }
            };
            
            displayAllData();
        }

        function setSessionData() {
            sessionData = {
                currentSession: new Date().toLocaleString(),
                pagesVisited: ['Home', 'About Us', 'Street Foods'],
                timeSpent: Math.floor(Math.random() * 20) + 5 + ' minutes',
                searchHistory: ['Char Kway Teow', 'Rojak', 'Cendol'],
                deviceInfo: navigator.userAgent.substring(0, 50) + '...'
            };
            
            displayAllData();
        }

        function setPreferences() {
            preferences = {
                theme: 'Malaysian Street Food Theme',
                language: 'English',
                displayMode: 'Light Mode',
                location: 'Kuala Lumpur',
                notifications: 'enabled'
            };
            
            displayAllData();
        }

        function displayAllData() {
            let output = '<div class="row text-start">';
            
            // User Data
            output += '<div class="col-md-4 mb-3"><h5 style="color: #D2691E;">User Profile:</h5>';
            if (Object.keys(userData).length > 0) {
                output += `<small style="color: rgba(255,255,255,0.9);">
                    Name: ${userData.name}<br>
                    Visits: ${userData.visitCount}<br>
                    Last Visit: ${userData.lastVisit}<br>
                    Favorite: ${userData.favoriteFood}<br>
                    Spice Level: ${userData.preferences.spiceLevel}<br>
                    Region: ${userData.preferences.region}
                </small>`;
            } else {
                output += '<small style="color: rgba(255,255,255,0.6);">No user data set</small>';
            }
            output += '</div>';
            
            // Session Data
            output += '<div class="col-md-4 mb-3"><h5 style="color: #D2691E;">Session Info:</h5>';
            if (Object.keys(sessionData).length > 0) {
                output += `<small style="color: rgba(255,255,255,0.9);">
                    Session: ${sessionData.currentSession}<br>
                    Pages: ${sessionData.pagesVisited.join(', ')}<br>
                    Time: ${sessionData.timeSpent}<br>
                    Searches: ${sessionData.searchHistory.join(', ')}<br>
                    Device: ${sessionData.deviceInfo}
                </small>`;
            } else {
                output += '<small style="color: rgba(255,255,255,0.6);">No session data set</small>';
            }
            output += '</div>';
            
            // Preferences
            output += '<div class="col-md-4 mb-3"><h5 style="color: #D2691E;">Preferences:</h5>';
            if (Object.keys(preferences).length > 0) {
                output += `<small style="color: rgba(255,255,255,0.9);">
                    Theme: ${preferences.theme}<br>
                    Language: ${preferences.language}<br>
                    Display: ${preferences.displayMode}<br>
                    Location: ${preferences.location}<br>
                    Notifications: ${preferences.notifications}
                </small>`;
            } else {
                output += '<small style="color: rgba(255,255,255,0.6);">No preferences set</small>';
            }
            output += '</div></div>';
            
            document.getElementById('dataOutput').innerHTML = output;
        }

        function clearAllData() {
            userData = {};
            sessionData = {};
            preferences = {};
            displayAllData();
        }

        // Social Media Content Simulation
        function loadSocialContent(platform) {
            const socialContent = {
                facebook: {
                    posts: [
                        'Just discovered an amazing Char Kway Teow stall in Georgetown! 🍜',
                        'Our community now has over 10,000 street food enthusiasts! 🎉',
                        'New vendor story: Meet Uncle Lim and his 50-year-old recipe'
                    ],
                    followers: '15.2K',
                    engagement: '89% engagement rate'
                },
                instagram: {
                    posts: [
                        '📸 Beautiful street food photography from Jalan Alor',
                        '🌶️ Spice level challenge: Can you handle our Rendang?',
                        '👨‍🍳 Behind the scenes with our featured vendors'
                    ],
                    followers: '12.8K',
                    engagement: '12.5% engagement rate'
                },
                twitter: {
                    posts: [
                        '🔥 Live tweeting from the Petaling Street food market',
                        '💡 Tip: Best time to visit street stalls is 7-9 PM',
                        '📊 Malaysia ranks #3 in world\'s best street food destinations'
                    ],
                    followers: '8.9K',
                    engagement: '7.2% engagement rate'
                }
            };

            const content = socialContent[platform];
            const output = `
                <div class="mt-4 p-4 rounded" style="background: rgba(210,105,30,0.1); border: 1px solid #D2691E;">
                    <h4 style="color: #8B4513;">${platform.charAt(0).toUpperCase() + platform.slice(1)} Feed</h4>
                    <p style="color: #666;">Followers: ${content.followers} | ${content.engagement}</p>
                    <div class="text-start">
                        ${content.posts.map(post => `<div class="mb-2 p-2 rounded" style="background: rgba(255,255,255,0.8);">📱 ${post}</div>`).join('')}
                    </div>
                </div>
            `;
            
            document.getElementById('socialContent').innerHTML = output;
        }

// Fetch facts from local JSON file with jQuery
function fetchFoodFact() {
  $.ajax({
    url: "json/foodfact.Json",
    method: "GET",
    dataType: "json",
    success: function (data) {
      // Pick a random fact
      const randomFact = data[Math.floor(Math.random() * data.length)].fact;
      document.getElementById("foodFactDisplay").innerHTML = `
        <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 10px; border-left: 4px solid #D2691E;">
          <h5 style="color: #D2691E; margin-bottom: 1rem;">🇲🇾 Malaysian Food Fact</h5>
          <p style="color: rgba(255,255,255,0.9); margin: 0; font-size: 1.1rem; line-height: 1.6;">${randomFact}</p>
        </div>
      `;
    },
    error: function () {
      document.getElementById("foodFactDisplay").innerHTML = `
        <p style="color:red;"> Oops! Sorry, failed to load food facts.</p>
      `;
    }
  });
}


        // Parallax effect for hero section
        window.addEventListener('scroll', function() {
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

        // scroll indicator with animation
window.addEventListener("scroll", () => {
  const heroSection = document.querySelector(".hero-section");
  if (!heroSection) return;

  const rect = heroSection.getBoundingClientRect();

  // If hero section is still visible in viewport → show arrow
  if (rect.bottom > 100) {
    heroContent.classList.remove("hidden");
    scrollIndicator.classList.remove("hidden");
  } else {
    heroContent.classList.add("hidden");
    scrollIndicator.classList.add("hidden");
  }
});





        // Intersection Observer for scroll animations
        document.addEventListener('DOMContentLoaded', function() {
            // Configure the intersection observer
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate');
                        
                        // For feature cards - animate each one sequentially
                        if (entry.target.classList.contains('features-grid')) {
                            const cards = entry.target.querySelectorAll('.feature-card');
                            cards.forEach((card, index) => {
                                setTimeout(() => {
                                    card.classList.add('animate');
                                }, index * 200);
                            });
                        }
                    }
                });
            }, observerOptions);
            
            // Observe all elements with scroll-animate class
            document.querySelectorAll('.scroll-animate, .features-grid').forEach(el => {
                observer.observe(el);
            });
            
            // Enhanced hover effects for feature cards
            const featureCards = document.querySelectorAll('.feature-card');
            featureCards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.transform = 'translateY(-15px) scale(1.05)';
                    card.style.boxShadow = '0 30px 60px rgba(210,105,30,0.25)';
                    
                    const icon = card.querySelector('.feature-icon');
                    if (icon) {
                        icon.style.transform = 'scale(1.2) rotate(10deg)';
                    }
                });
                
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'translateY(0) scale(1)';
                    card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
                    
                    const icon = card.querySelector('.feature-icon');
                    if (icon) {
                        icon.style.transform = 'scale(1) rotate(0)';
                    }
                });
            });
        });


// Cookie Helper Functions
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
// Feedback Form with sessionStorage + Submit
document.addEventListener("DOMContentLoaded", function () {
    const feedbackBox = document.getElementById("feedbackBox");
    const feedbackStatus = document.getElementById("feedbackStatus");
    const submitBtn = document.getElementById("submitFeedback");

    if (feedbackBox && submitBtn) {
        // Load saved feedback
        const savedFeedback = sessionStorage.getItem("jjcmFeedback");
        if (savedFeedback) {
            feedbackBox.value = savedFeedback;
            feedbackStatus.textContent = "✍️ Rest assured! Your feedback draft was restored.";
        }

        // Auto-save on typing
        feedbackBox.addEventListener("input", function () {
            sessionStorage.setItem("jjcmFeedback", feedbackBox.value);
            feedbackStatus.textContent = "✅ Successfully to save your feedback draft.";
        });

        // Submit button
        submitBtn.addEventListener("click", function () {
            if (feedbackBox.value.trim() === "") {
                feedbackStatus.textContent = "⚠️ Please type something before submitting.";
            } else {
                feedbackStatus.textContent = "🎉 Thanks for your feedback! We will improve ourselves to enhance yours satisfaction.";
                sessionStorage.removeItem("jjcmFeedback"); // Option 1 (clear after submit)
                feedbackBox.value = "";
            }
        });
    }
});
const shareToggle = document.getElementById("shareToggle");
const shareContent = document.getElementById("shareContent");
const footer = document.querySelector(".footer");

// Toggle dropdown manually
shareToggle.addEventListener("click", () => {
  if (shareContent.style.display === "block") {
    shareContent.style.display = "none";
  } else {
    shareContent.style.display = "block";
  }
});

// Auto show when reaching footer
window.addEventListener("scroll", function () {
  if (footer) {
    const rect = footer.getBoundingClientRect();
    if (rect.top <= window.innerHeight) {
      shareContent.style.display = "block"; // auto open
    }
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const scrollIndicator = document.getElementById("scrollIndicator");
  const heroContent = document.getElementById("heroContent");
  const target = document.getElementById("why-it-matters");
  const navbar = document.querySelector(".navbar");

  if (!scrollIndicator || !heroContent || !target) return;

  // Click → hide hero + scroll to section
  scrollIndicator.addEventListener("click", (e) => {
    e.preventDefault();

    // Hide hero + arrow
    heroContent.classList.add("hidden");
    scrollIndicator.classList.add("hidden");

    // Smooth scroll with navbar offset
    const y = target.getBoundingClientRect().top + window.pageYOffset - (navbar?.offsetHeight || 0);
    window.scrollTo({ top: y, behavior: "smooth" });
  });

  // Scroll listener
  window.addEventListener("scroll", () => {
    if (window.scrollY < 100) {
      // At top → show both again
      heroContent.classList.remove("hidden");
      scrollIndicator.classList.remove("hidden");
    } else {
      // Scrolling down → hide both
      heroContent.classList.add("hidden");
      scrollIndicator.classList.add("hidden");
    }
  });
});

// Easter Egg Dropdown + Audio Player
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".funfact-toggle");
  const content = document.querySelector(".funfact-content");
  const playBtn = document.getElementById("playSongBtn");
  const audio = document.getElementById("patrioticSong");

  if (toggleBtn && content) {
    toggleBtn.addEventListener("click", () => {
      content.classList.toggle("open");
    });
  }

  if (playBtn && audio) {
    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸ Pause Song";
      } else {
        audio.pause();
        playBtn.textContent = "▶ Play Song";
      }
    });
  }
});


document.addEventListener('DOMContentLoaded', function() {
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, observerOptions);

  // Observe Vision section elements too
  document.querySelectorAll('.scroll-animate, .features-grid, .vision-left, .vision-right')
    .forEach(el => observer.observe(el));
});
// Scroll animations for Vision section + title + safe video fallback
document.addEventListener('DOMContentLoaded', function () {
  // Observe title + vision columns
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('animate');
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -80px 0px' });

  document.querySelectorAll('.vision-title, .vision-left, .vision-right').forEach(el => observer.observe(el));

  // Video error fallback
  const vid = document.querySelector('.vision-video');
  const fallback = document.querySelector('.vision-video-fallback');
  if (vid && fallback) {
    vid.addEventListener('error', () => { fallback.style.display = 'block'; }, { once: true });
    // If the source is missing entirely, also show fallback after a short check:
    if (!vid.currentSrc) setTimeout(() => { if (!vid.currentSrc) fallback.style.display = 'block'; }, 800);
  }
});


// Maps Page JavaScript

// Food locations data
const foodLocations = [
    {
        name: "Apam Balik",
        region: "kl",
        location: "Jalan Alor, Kuala Lumpur",
        description: "Crispy pancake filled with sweet corn, peanuts and sugar",
        icon: "fas fa-cookie-bite",
        coordinates: { lat: 3.1466, lng: 101.7072 }
    },
    {
        name: "Bak Kut Teh",
        region: "selangor",
        location: "Klang, Selangor",
        description: "Herbal pork rib soup - a Chinese Malaysian delicacy",
        icon: "fas fa-soup",
        coordinates: { lat: 3.0333, lng: 101.4500 }
    },
    {
        name: "Cendol",
        region: "penang",
        location: "Penang Road, Penang",
        description: "Refreshing dessert with coconut milk and palm sugar",
        icon: "fas fa-ice-cream",
        coordinates: { lat: 5.4164, lng: 100.3327 }
    },
    {
        name: "Char Kway Teow",
        region: "penang",
        location: "Lorong Selamat, Penang",
        description: "Stir-fried rice noodles with prawns, eggs and bean sprouts",
        icon: "fas fa-bowl-rice",
        coordinates: { lat: 5.4141, lng: 100.3288 }
    },
    {
        name: "Ramly Burger",
        region: "selangor",
        location: "SS15 Subang Jaya, Selangor",
        description: "Malaysian-style burger with special sauce and egg wrap",
        icon: "fas fa-hamburger",
        coordinates: { lat: 3.0738, lng: 101.5921 }
    },
    {
        name: "Laksa",
        region: "johor",
        location: "Johor Bahru, Johor",
        description: "Spicy noodle soup with coconut milk and fresh herbs",
        icon: "fas fa-bowl-food",
        coordinates: { lat: 1.4927, lng: 103.7414 }
    },
    {
        name: "Nasi Kerabu",
        region: "kl",
        location: "Kampung Baru, Kuala Lumpur",
        description: "Blue rice served with fresh herbs and fried chicken",
        icon: "fas fa-plate-wheat",
        coordinates: { lat: 3.1570, lng: 101.7031 }
    },
    {
        name: "Nasi Lemak",
        region: "kl",
        location: "Bangsar, Kuala Lumpur",
        description: "Fragrant coconut rice with sambal and various sides",
        icon: "fas fa-rice",
        coordinates: { lat: 3.1319, lng: 101.6841 }
    },
    {
        name: "Roti Canai",
        region: "perak",
        location: "Ipoh, Perak",
        description: "Flaky flatbread served with curry or dal",
        icon: "fas fa-bread-slice",
        coordinates: { lat: 4.5975, lng: 101.0901 }
    },
    {
        name: "Satay",
        region: "selangor",
        location: "Kajang, Selangor",
        description: "Grilled skewered meat with peanut sauce",
        icon: "fas fa-skewer",
        coordinates: { lat: 2.9926, lng: 101.7901 }
    }
];

// Initialize page
$(document).ready(function() {
    renderLocationCards(foodLocations);
    initializeFilters();
    initializeMapStorage();
    animateCounters();
});

// Render location cards
function renderLocationCards(locations) {
    const container = $('#locationCards');
    container.empty();
    
    locations.forEach((location, index) => {
        const card = `
            <div class="col-md-6 col-lg-4 location-item" data-region="${location.region}">
                <div class="location-card" onclick="showLocationDetails('${location.name}')">
                    <div class="text-center">
                        <i class="${location.icon} food-icon"></i>
                    </div>
                    <h5>${location.name}</h5>
                    <div class="region-badge">${getRegionName(location.region)}</div>
                    <p><i class="fas fa-map-marker-alt text-danger"></i> ${location.location}</p>
                    <p class="text-muted">${location.description}</p>
                    <button class="btn btn-outline-primary btn-sm" onclick="event.stopPropagation(); saveToFavorites('${location.name}')">
                        <i class="fas fa-heart"></i> Add to Favorites
                    </button>
                </div>
            </div>
        `;
        container.append(card);
    });
}

// Filter functionality
function initializeFilters() {
    $('.filter-btn').click(function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        const selectedRegion = $(this).data('region');
        filterLocations(selectedRegion);
        
        // Save filter preference to session storage
        saveFilterPreference(selectedRegion);
    });
}

function filterLocations(region) {
    if (region === 'all') {
        $('.location-item').fadeIn(300);
    } else {
        $('.location-item').fadeOut(300);
        $(`.location-item[data-region="${region}"]`).fadeIn(300);
    }
}

// Storage functions for maps
function initializeMapStorage() {
    // Load saved filter preference from session storage
    const savedFilter = sessionStorage.getItem('selectedRegion');
    if (savedFilter && savedFilter !== 'all') {
        $(`.filter-btn[data-region="${savedFilter}"]`).click();
    }

    // Load favorites count from local storage
    updateFavoritesCount();
}

function saveFilterPreference(region) {
    sessionStorage.setItem('selectedRegion', region);
}

function saveToFavorites(foodName) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    if (!favorites.includes(foodName)) {
        favorites.push(foodName);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        showNotification(`${foodName} added to favorites!`, 'success');
    } else {
        showNotification(`${foodName} is already in favorites!`, 'info');
    }
    
    updateFavoritesCount();
}

function updateFavoritesCount() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    // Update any favorites counter if exists
    console.log(`Current favorites count: ${favorites.length}`);
}

// Utility functions
function getRegionName(regionCode) {
    const regions = {
        'kl': 'Kuala Lumpur',
        'penang': 'Penang',
        'johor': 'Johor',
        'selangor': 'Selangor',
        'perak': 'Perak'
    };
    return regions[regionCode] || regionCode;
}

function showLocationDetails(foodName) {
    const location = foodLocations.find(loc => loc.name === foodName);
    if (location) {
        const modal = `
            <div class="modal fade" id="locationModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">
                                <i class="${location.icon}"></i> ${location.name}
                            </h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-md-6">
                                    <h6>Location</h6>
                                    <p><i class="fas fa-map-marker-alt text-danger"></i> ${location.location}</p>
                                    <h6>Region</h6>
                                    <p><span class="region-badge">${getRegionName(location.region)}</span></p>
                                    <h6>Description</h6>
                                    <p>${location.description}</p>
                                </div>
                                <div class="col-md-6">
                                    <div style="height: 300px; background: #f8f9fa; border-radius: 10px; overflow: hidden;">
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
                            <button class="btn btn-primary" onclick="saveToFavorites('${location.name}')">
                                <i class="fas fa-heart"></i> Add to Favorites
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Remove any existing modal first
        $('#locationModal').remove();

        // Append new modal
        $('body').append(modal);

        // Show modal
        const bsModal = new bootstrap.Modal(document.getElementById('locationModal'));
        bsModal.show();
    }
}

// Simple notification system
function showNotification(message, type) {
    const alertTypes = {
        'success': 'alert-success',
        'info': 'alert-info',
        'warning': 'alert-warning',
        'danger': 'alert-danger'
    };
    
    const alertClass = alertTypes[type] || 'alert-info';
    
    const alert = $(`
        <div class="alert ${alertClass} alert-dismissible fade show" role="alert" 
             style="position: fixed; top: 80px; right: 20px; z-index: 2000; min-width: 300px;">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `);
    
    $('body').append(alert);
    
    // Auto-dismiss after 3 seconds
    setTimeout(() => { 
        alert.alert('close'); 
    }, 3000);
}

// Animate stats counters
function animateCounters() {
    $('.stat-number').each(function () {
        const $this = $(this);
        const countTo = parseInt($this.text().replace(/\D/g, '')) || 0;
        const hasPlus = $this.text().includes('+');
        
        $({ countNum: 0 }).animate(
            { countNum: countTo },
            {
                duration: 2000,
                easing: 'swing',
                step: function () {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function () {
                    $this.text(countTo + (hasPlus ? '+' : ''));
                }
            }
        );
    });
}

// Additional utility functions
function clearFilters() {
    $('.filter-btn').removeClass('active');
    $('.filter-btn[data-region="all"]').addClass('active');
    filterLocations('all');
    sessionStorage.removeItem('selectedRegion');
}

function exportFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if (favorites.length > 0) {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(favorites, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "my-favorite-foods.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
        showNotification('Favorites exported successfully!', 'success');
    } else {
        showNotification('No favorites to export!', 'info');
    }
}

function clearAllFavorites() {
    if (confirm('Are you sure you want to clear all favorites?')) {
        localStorage.removeItem('favorites');
        updateFavoritesCount();
        showNotification('All favorites cleared!', 'warning');
    }
}

// Search functionality for locations
function searchLocations(searchTerm) {
    const filteredLocations = foodLocations.filter(location =>
        location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    renderLocationCards(filteredLocations);
}

// Keyboard shortcuts
$(document).keydown(function(e) {
    // Press 'f' to focus on filter (if there was a search input)
    if (e.key === 'f' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        $('.filter-btn.active').focus();
    }
    
    // Press 'Escape' to clear filters
    if (e.key === 'Escape') {
        clearFilters();
        $('#locationModal').modal('hide');
    }
});

// Smooth scroll for better UX
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add loading states
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '<div class="loading-spinner"></div>';
    }
}

function hideLoading(elementId, originalContent) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = originalContent;
    }
}

// Error handling for map loading
window.addEventListener('error', function(e) {
    if (e.target && e.target.tagName === 'IFRAME') {
        console.warn('Map failed to load, showing fallback message');
        const mapWrapper = document.querySelector('.map-wrapper');
        if (mapWrapper) {
            mapWrapper.innerHTML = `
                <div class="d-flex align-items-center justify-content-center h-100 bg-light text-muted">
                    <div class="text-center">
                        <i class="fas fa-map-marked-alt fa-3x mb-3"></i>
                        <p>Map temporarily unavailable</p>
                        <small>Please check your internet connection</small>
                    </div>
                </div>
            `;
        }
    }
});

// Performance optimization: Debounce function for search
function debounce(func, wait, immediate) {
    var timeout;
    return function() {
        var context = this, args = arguments;
        var later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}
