document.addEventListener("DOMContentLoaded", () => {
    initScrollIndicator();
    animateCounters();
    showWelcomeMessage();
    initRotatingTaglines();
    initCategoryHovers();
    initParallaxEffects();
    initQuickStats();
});

// Scroll indicator functionality
function initScrollIndicator() {
    const scrollIndicator = document.getElementById("scrollIndicator");
    const heroContent = document.getElementById("heroContent");
    const welcomeSection = document.getElementById("welcomeSection");
    const navbar = document.querySelector(".navbar");

    if (!scrollIndicator || !heroContent || !welcomeSection) return;

    // Click handler for scroll indicator
    scrollIndicator.addEventListener("click", (e) => {
        e.preventDefault();

        // Hide hero content and scroll indicator with smooth transition
        heroContent.classList.add("hidden");
        scrollIndicator.classList.add("hidden");

        // Calculate scroll position with navbar offset
        const navbarHeight = navbar ? navbar.offsetHeight : 80;
        const targetPosition = welcomeSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

        // Smooth scroll to welcome section
        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });
    });

    // Scroll listener to show/hide elements
    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;
        const heroSection = document.querySelector(".hero-section");

        if (!heroSection) return;

        const heroHeight = heroSection.offsetHeight;

        if (scrollY < 100) {
            // Near top - show hero content and scroll indicator
            heroContent.classList.remove("hidden");
            scrollIndicator.classList.remove("hidden");
        } else if (scrollY < heroHeight - 200) {
            // Scrolling down but still in hero section
            heroContent.classList.add("hidden");
            scrollIndicator.classList.remove("hidden");
        } else {
            // Past hero section - hide everything
            heroContent.classList.add("hidden");
            scrollIndicator.classList.add("hidden");
        }
    });
}

// Animate counter values with intersection observer for better performance
function animateCounters() {
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const foodCount = document.getElementById('foodCount');
                const vendorCount = document.getElementById('vendorCount');
                const regionCount = document.getElementById('regionCount');

                if (foodCount && vendorCount && regionCount) {
                    animateValue(foodCount, 0, 50, 1500, '+');
                    animateValue(vendorCount, 0, 100, 2000, '+');
                    animateValue(regionCount, 0, 15, 1000, '+');
                }

                observer.unobserve(entry.target);
            }
        });
    });

    observer.observe(statsSection);
}

// Helper function to animate values
function animateValue(element, start, end, duration, suffix = '') {
    let startTimestamp = null;

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = Math.floor(progress * (end - start) + start);
        element.innerHTML = currentValue + suffix;

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };

    window.requestAnimationFrame(step);
}

// Show welcome message for first-time visitors
function showWelcomeMessage() {
    const hasVisited = getCookie("hasVisited");
    const visitCount = localStorage.getItem("siteVisitCount") || 0;

    if (!hasVisited) {
        setTimeout(() => {
            showEnhancedNotification(
                'Welcome to Jalan-Jalan Cari Makan! 🍜 Discover authentic Malaysian street food.',
                'info',
                6000
            );
            setCookie("hasVisited", "true", 30);
        }, 2000);
    } else if (visitCount > 1 && visitCount % 5 === 0) {
        setTimeout(() => {
            showEnhancedNotification(
                `Welcome back! Thanks for visiting us ${visitCount} times! 🙏`,
                'success',
                4000
            );
        }, 1000);
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.zIndex = '1050';
    notification.style.minWidth = '300px';
    notification.style.maxWidth = '400px';
    notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    // Add to page
    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Cookie Helper Functions
function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
    }
    return null;
}

// Rotating taglines in hero section
function initRotatingTaglines() {
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle && !document.getElementById('rotatingTaglines')) {
        const taglines = document.createElement('div');
        taglines.className = 'rotating-taglines';
        taglines.id = 'rotatingTaglines';
        taglines.innerHTML = `
            <p>"Taste the streets of Malaysia"</p>
            <p>"Where culture meets cuisine"</p>
            <p>"Every bite tells a story"</p>
            <p>"Discover hidden food gems"</p>
        `;
        heroSubtitle.insertAdjacentElement('afterend', taglines);
    }
}



// Subtle parallax effects
function initParallaxEffects() {
    let ticking = false;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');

        if (heroSection) {
            // Subtle parallax on hero background
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);
}

// Dynamic quick stats
function initQuickStats() {
    const stats = [
        { element: '#foodCount', target: 50, suffix: '+', duration: 2000 },
        { element: '#vendorCount', target: 100, suffix: '+', duration: 2500 },
        { element: '#regionCount', target: 15, suffix: '+', duration: 1500 }
    ];

    setTimeout(() => {
        updateDynamicStats();
    }, 5000);
}

function updateDynamicStats() {
    // Simulate growing numbers 
    const foodCountEl = document.getElementById('foodCount');
    const vendorCountEl = document.getElementById('vendorCount');

    if (foodCountEl) {
        const currentCount = parseInt(foodCountEl.textContent);
        const newCount = currentCount + Math.floor(Math.random() * 3);
        animateValue(foodCountEl, currentCount, newCount, 1000, '+');
    }

    if (vendorCountEl) {
        const currentCount = parseInt(vendorCountEl.textContent);
        const newCount = currentCount + Math.floor(Math.random() * 5);
        animateValue(vendorCountEl, currentCount, newCount, 1000, '+');
    }
}

// Enhanced notification system
function showEnhancedNotification(message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    notification.className = `enhanced-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="notification-icon fas ${getNotificationIcon(type)}"></i>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="notification-progress"></div>
    `;

    // Add styles dynamically
    if (!document.querySelector('#enhanced-notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'enhanced-notification-styles';
        styles.textContent = `
            .enhanced-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                min-width: 300px;
                max-width: 400px;
                background: white;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                z-index: 10000;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                overflow: hidden;
            }
            .enhanced-notification.show { transform: translateX(0); }
            .notification-content {
                padding: 15px 20px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .notification-icon { font-size: 1.2rem; }
            .notification-message { flex: 1; }
            .notification-close {
                background: none;
                border: none;
                cursor: pointer;
                opacity: 0.5;
            }
            .notification-progress {
                height: 3px;
                background: linear-gradient(90deg, #d35400, #e67e22);
                animation: progressBar ${duration}ms linear;
            }
            .enhanced-notification.info .notification-icon { color: #17a2b8; }
            .enhanced-notification.success .notification-icon { color: #28a745; }
            .enhanced-notification.warning .notification-icon { color: #ffc107; }
            .enhanced-notification.error .notification-icon { color: #dc3545; }
            @keyframes progressBar {
                from { width: 100%; }
                to { width: 0%; }
            }
        `;
        document.head.appendChild(styles);
    }

    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);

    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

function getNotificationIcon(type) {
    const icons = {
        info: 'fa-info-circle',
        success: 'fa-check-circle',
        warning: 'fa-exclamation-triangle',
        error: 'fa-times-circle'
    };
    return icons[type] || icons.info;
}

// Add smooth scroll to all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states for external page navigation
document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('click', function (e) {
        // Add subtle loading indication
        const originalText = this.textContent;
        this.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${originalText}`;

        // Reset after short delay
        setTimeout(() => {
            this.textContent = originalText;
        }, 2000);
    });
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

    // Click to hide hero and scroll to section
    scrollIndicator.addEventListener("click", (e) => {
        e.preventDefault();

        // Hide hero and arrow
        heroContent.classList.add("hidden");
        scrollIndicator.classList.add("hidden");

        // Smooth scroll with navbar offset
        const y = target.getBoundingClientRect().top + window.pageYOffset - (navbar?.offsetHeight || 0);
        window.scrollTo({ top: y, behavior: "smooth" });
    });

    // Scroll listener
    window.addEventListener("scroll", () => {
        if (window.scrollY < 100) {
            heroContent.classList.remove("hidden");
            scrollIndicator.classList.remove("hidden");
        } else {
            heroContent.classList.add("hidden");
            scrollIndicator.classList.add("hidden");
        }
    });
});

//Cookie Consent Banner
function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === " ") c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

document.addEventListener("DOMContentLoaded", function () {
    const banner = document.getElementById("cookie-banner");
    const acceptBtn = document.getElementById("accept-cookies");
    const declineBtn = document.getElementById("decline-cookies");

    // Show banner if no choice made
    if (!getCookie("cookiesAccepted") && !sessionStorage.getItem("cookiesDeclined")) {
        banner.classList.add("show");
    }

    // Accept button
    acceptBtn.addEventListener("click", function () {
        setCookie("cookiesAccepted", "true", 30); // 30 days
        banner.classList.remove("show");
    });

    // Decline button
    declineBtn.addEventListener("click", function () {
        sessionStorage.setItem("cookiesDeclined", "true"); 
        banner.classList.remove("show");
    });
});


// Newsletter Popup Elements
const popup = document.getElementById("newsletterPopup");
const closeBtn = document.getElementById("closePopup");
const form = document.getElementById("newsletterForm");

// Show popup after 2 seconds, always show for demo 
window.addEventListener("load", () => {
    setTimeout(() => {
        popup.style.display = "flex";
    }, 2000); 
});


// Close popup when clicking the X button
closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
});

//Form Submit 
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newsletterName").value;
    const email = document.getElementById("newsletterEmail").value;

    if (name && email) {
        const content = document.querySelector(".newsletter-content");

        // Animate out form
        content.classList.add("fade-out");

        setTimeout(() => {
            content.innerHTML = `
        <button type="button" id="closePopup" class="close-btn">&times;</button>
        <h3 class="thank-title">🎉 Thank You, ${name}!</h3>
        <p>You’ve subscribed to our newsletter!</p>
        <p>We’ll keep you updated with the latest Malaysian street food finds 🍜</p>
        <div class="progress-bar"><div class="progress-fill"></div></div>
        <a href="privacy.html" class="btn btn-hero-primary">Privacy Policy</a>
      `;

            // Save subscription state
            localStorage.setItem("newsletterSubscribed", "true");

            // Animate in thanks message
            content.classList.remove("fade-out");
            content.classList.add("fade-in");

            // Progress bar auto close after 5s
            let timer = 5;
            const progress = content.querySelector(".progress-fill");
            const interval = setInterval(() => {
                timer--;
                progress.style.width = `${(5 - timer) * 20}%`;
                if (timer <= 0) {
                    clearInterval(interval);
                    popup.style.display = "none";
                }
            }, 1000);

            document.getElementById("closePopup").addEventListener("click", () => {
                clearInterval(interval);
                popup.style.display = "none";
            });
        }, 300); 
    }
});

class CurrencyConverter {
    constructor() {
        this.baseURL = 'https://api.exchangerate-api.com/v4/latest/MYR';
        this.fallbackURL = 'https://api.exchangerate.host/latest?base=MYR';
        this.rates = {};
        this.lastUpdate = null;

        this.init();
    }

    init() {
        this.loadStoredRates();
        this.fetchRates();
        this.bindEvents();
    }

    bindEvents() {
        $('#currencySelect').on('change', (e) => {
            const currency = e.target.value;
            this.convertPrices(currency);
            this.saveSelectedCurrency(currency);
        });
    }

    async fetchRates() {
        $('.loading-spinner').show();
        $('.error-message').hide();

        try {
            // Try primary API first
            let response = await this.makeRequest(this.baseURL);

            if (!response || !response.rates) {
                // Fallback to alternative API
                response = await this.makeRequest(this.fallbackURL);
            }

            if (response && response.rates) {
                this.rates = response.rates;
                this.lastUpdate = new Date();
                this.saveRatesToStorage();
                this.updateLastUpdatedTime();

                // Convert to saved currency or default
                const savedCurrency = this.getSavedCurrency();
                $('#currencySelect').val(savedCurrency);
                this.convertPrices(savedCurrency);
            } else {
                throw new Error('Invalid response format');
            }
        } catch (error) {
            console.error('Currency API Error:', error);
            this.showError();

            // Use stored rates if available
            if (Object.keys(this.rates).length > 0) {
                const savedCurrency = this.getSavedCurrency();
                this.convertPrices(savedCurrency);
            }
        } finally {
            $('.loading-spinner').hide();
        }
    }

    async makeRequest(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error(`API Request failed for ${url}:`, error);
            return null;
        }
    }

    // Converting price
    convertPrices(targetCurrency) {
        const rate = this.rates[targetCurrency];

        if (!rate) {
            console.warn(`No rate available for ${targetCurrency}`);
            return;
        }

        const self = this;

        $('.converted-price').each(function () {
            const $this = $(this);
            const lowMYR = parseFloat($this.data('myr-low'));
            const highMYR = parseFloat($this.data('myr-high'));

            const lowConverted = (lowMYR * rate).toFixed(2);
            const highConverted = (highMYR * rate).toFixed(2);

            const symbol = self.getCurrencySymbol(targetCurrency);
            $this.text(`${symbol}${lowConverted} - ${symbol}${highConverted}`);
        });
    }

    getCurrencySymbol(currency) {
        const symbols = {
            'USD': '$', 'EUR': '€', 'GBP': '£', 'JPY': '¥',
            'AUD': 'A$', 'CAD': 'C$', 'SGD': 'S$', 'CNY': '¥',
            'THB': '฿', 'IDR': 'Rp', 'KRW': '₩', 'INR': '₹'
        };
        return symbols[currency] || currency + ' ';
    }

    saveRatesToStorage() {
        try {
            const data = {
                rates: this.rates,
                lastUpdate: this.lastUpdate.getTime()
            };
            localStorage.setItem('currencyRates', JSON.stringify(data));
        } catch (error) {
            console.error('Failed to save rates to storage:', error);
        }
    }

    loadStoredRates() {
        try {
            const stored = localStorage.getItem('currencyRates');
            if (stored) {
                const data = JSON.parse(stored);
                const storedTime = new Date(data.lastUpdate);
                const hoursDiff = (new Date() - storedTime) / (1000 * 60 * 60);

                if (hoursDiff < 1 && data.rates) {
                    this.rates = data.rates;
                    this.lastUpdate = storedTime;
                    this.updateLastUpdatedTime();
                }
            }
        } catch (error) {
            console.error('Failed to load stored rates:', error);
        }
    }

    saveSelectedCurrency(currency) {
        try {
            localStorage.setItem('selectedCurrency', currency);
        } catch (error) {
            console.error('Failed to save selected currency:', error);
        }
    }

    getSavedCurrency() {
        try {
            return localStorage.getItem('selectedCurrency') || 'USD';
        } catch (error) {
            return 'USD';
        }
    }

    updateLastUpdatedTime() {
        if (this.lastUpdate) {
            const timeStr = this.lastUpdate.toLocaleString();
            $('#lastUpdated').text(`Exchange rates updated: ${timeStr}`);
        }
    }

    showError() {
        $('.error-message').show();
        $('#lastUpdated').text('Unable to load current exchange rates');
    }
}

// Initialize when document is ready
$(document).ready(() => {
    new CurrencyConverter();

    $('.food-item').each(function (index) {
        $(this).css({
            'opacity': '0',
            'transform': 'translateY(20px)'
        }).delay(index * 100).animate({
            'opacity': '1'
        }, 500, function () {
            $(this).css('transform', 'translateY(0)');
        });
    });
});
