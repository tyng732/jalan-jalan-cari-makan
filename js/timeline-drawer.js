// Enhanced timeline-drawer.js with exciting interactive content
// This creates an immersive, magazine-style food discovery experience

// Guard: ensure foodLocations exists
if (typeof foodLocations === 'undefined') {
  console.error('timeline-drawer.js: foodLocations is undefined. Make sure maps_script.js runs before this script.');
  window.foodLocations = [];
}

document.addEventListener('DOMContentLoaded', () => {
    
  if (typeof foodLocations === 'undefined') {
    console.error('timeline-drawer.js: foodLocations is undefined. Make sure maps_script.js runs before this script.');
    return;
  }

  const timeline = document.getElementById('timeline');
  if (!timeline) return;

  // Create enhanced drawer & overlay
  let drawer = document.getElementById('detailDrawer');
  if (!drawer) {
    drawer = document.createElement('aside');
    drawer.id = 'detailDrawer';
    drawer.className = 'detail-drawer enhanced-drawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = `
      <button class="drawer-close modern-close" aria-label="Close drawer">
        <span class="close-line"></span>
        <span class="close-line"></span>
      </button>
      <div class="drawer-inner enhanced-drawer-inner"></div>
    `;
    document.body.appendChild(drawer);
  }

  let overlay = document.getElementById('drawerOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'drawerOverlay';
    overlay.className = 'drawer-overlay enhanced-overlay';
    document.body.appendChild(overlay);
  }
function renderStallName(food) {
  const isNonHalal = food.allergyInfo && food.allergyInfo.toLowerCase().includes("pork");
  return `
    <h3 class="stall-name">
      ${food.stallName || food.name}
      ${isNonHalal ? '<span class="non-halal-badge">🚫 Non-Halal</span>' : ""}
    </h3>
  `;
}


  // Enhanced interactive components
  function createInteractiveRating(rating, reviews, food) {
    return `
      <div class="interactive-rating-section">
        <div class="rating-content-wrapper" style="display: flex; gap: 20px; align-items: flex-start;">
          <div class="rating-main" style="flex: 1;">
            <div class="rating-header">
              <h4>Community Love Score</h4>
              <div class="rating-badge premium">${rating}/5 ⭐</div>
            </div>
            <div class="rating-visual">
              <div class="rating-circle">
                <svg class="rating-progress" width="120" height="120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#f0f0f0" stroke-width="8"/>
                  <circle cx="60" cy="60" r="50" fill="none" stroke="url(#ratingGradient)" 
                          stroke-width="8" stroke-linecap="round"
                          stroke-dasharray="${2 * Math.PI * 50}"
                          stroke-dashoffset="${2 * Math.PI * 50 * (1 - rating/5)}"
                          class="rating-circle-progress"/>
                  <defs>
                    <linearGradient id="ratingGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" style="stop-color:#FF6B6B"/>
                      <stop offset="100%" style="stop-color:#4ECDC4"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div class="rating-center">
                  <span class="rating-number">${rating}</span>
                  <span class="rating-text">Amazing</span>
                </div>
              </div>
              <div class="rating-stats">
                <div class="stat-item">
                  <span class="stat-number">${reviews}</span>
                  <span class="stat-label">Reviews</span>
                </div>
                <div class="stat-item">
                  <span class="stat-number">${Math.floor(rating * 20)}%</span>
                  <span class="stat-label">Recommend</span>
                </div>
              </div>
            </div>
          </div>
          
          ${food.stallPhoto ? `
            <div class="stall-photo" style="flex: 0 0 450px;">
              <img src="${food.stallPhoto}" alt="${food.stallName || food.name} stall" 
                   style="width: 100%; height: 350px; object-fit: cover; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
              <p style="text-align: center; font-size: 0.85rem; margin-top: 8px;margin-left: 8px; color: #666;">
                ${food.name || food.stallName}
              </p>
            </div>
          ` : ''}
        </div>
        
${(food.socialMedia?.instagramReel || food.instagramReel) ? `


    <!-- The embed below the button -->
    <div style="max-width: 400px; margin:auto;">
      <blockquote class="instagram-media"
          data-instgrm-permalink="${food.socialMedia?.instagramReel || food.instagramReel}"
          data-instgrm-version="14"
          style="background:#fff; border:0; margin:auto; padding:0; width:100%;">
          <a href="${food.socialMedia?.instagramReel || food.instagramReel}"></a>
      </blockquote>
    </div>

    <!-- Instagram Button -->
    <div class="instagram-reel" style="text-align: center; margin-bottom: 15px;">
      <a href="${food.instagramReel || food.socialMedia?.instagramReel}" target="_blank" 
         style="display: inline-flex; align-items: center; gap: 10px; text-decoration: none; background: linear-gradient(135deg, #E4405F, #C13584); color: white; padding: 12px 20px; border-radius: 25px; font-weight: 500; transition: all 0.3s ease; box-shadow: 0 6px 20px rgba(228, 64, 95, 0.3);">
        <i class="fab fa-instagram" style="font-size: 1.2rem;"></i>
        Watch how ${food.name} is served!
      </a>
    </div>

  </div>` : ''}

  
      </div>
    `;
  }
if (window.instgrm) {
  window.instgrm.Embeds.process();
}

  function createSpiceAdventure(spiceLevel) {
    const spiceData = [
      { name: 'Gentle', emoji: '😌', color: '#4CAF50', desc: 'Perfect for everyone' },
      { name: 'Warming', emoji: '😊', color: '#8BC34A', desc: 'Just a gentle kick' },
      { name: 'Exciting', emoji: '🔥', color: '#FFC107', desc: 'Getting interesting!' },
      { name: 'Bold', emoji: '🌶️', color: '#FF9800', desc: 'For the brave hearts' },
      { name: 'Intense', emoji: '💥', color: '#F44336', desc: 'Legendary spice level' },
      { name: 'Extreme', emoji: '🔥💥', color: '#B71C1C', desc: 'Enter at your own risk!' }
    ];
    
const current = (typeof spiceLevel === 'number' && spiceLevel >= 0 && spiceLevel < spiceData.length) 
  ? spiceData[spiceLevel] 
  : spiceData[0];  // fallback to Gentle    
    return `
      <div class="spice-adventure">
        <div class="spice-header">
          <h4>Spice Adventure Level</h4>
          <div class="spice-current">
            <span class="spice-emoji">${current.emoji}</span>
            <span class="spice-name" style="color: ${current.color}">${current.name}</span>
          </div>
        </div>
        <div class="spice-scale">
          ${spiceData.map((level, i) => `
            <div class="spice-dot ${i <= spiceLevel ? 'active' : ''}" 
                 style="background: ${i <= spiceLevel ? level.color : '#e0e0e0'}"
                 data-tooltip="${level.name}: ${level.desc}">
              ${level.emoji}
            </div>
          `).join('')}
        </div>
        <p class="spice-description">${current.desc}</p>
        ${spiceLevel > 2 ? '<div class="spice-warning">🥛 Keep some milk handy!</div>' : ''}
      </div>
    `;
  }

  function createPriceInsight(priceRange, price) {
    const priceInfo = {
      budget: { 
        icon: '👍', 
        title: 'Budget Friendly', 
        desc: 'Amazing value for money!',
        color: '#4CAF50',
        tip: 'Perfect for everyday cravings'
      },
      mid: { 
        icon: '🌟', 
        title: 'Worth Every Penny', 
        desc: 'Great quality at fair prices',
        color: '#FF9800',
        tip: 'Special occasion worthy'
      },
      premium: { 
        icon: '👑', 
        title: 'Premium Experience', 
        desc: 'Luxury dining adventure',
        color: '#9C27B0',
        tip: 'Ultimate indulgence'
      }
    };
    
    const info = priceInfo[priceRange] || priceInfo.budget;
    
    return `
      <div class="price-insight" style="border-left: 4px solid ${info.color}">
        <div class="price-header">
          <span class="price-icon">${info.icon}</span>
          <div>
            <h4 style="color: ${info.color}">${info.title}</h4>
            <p class="price-range">${price}</p>
          </div>
        </div>
        <p class="price-description">${info.desc}</p>
        <div class="price-tip">💡 <em>${info.tip}</em></div>
      </div>
    `;
  }

  function createCulturalStory(food) {
    return `
      <div class="cultural-story">
        <div class="story-header">
          <h4>🏛️ About This Place</h4>
          ${food.stallName ? `<span class="heritage-badge">${food.stallName}</span>` : ''}
        </div>
        <div class="story-content">
          <div class="story-card">
            <div class="story-text">
              <h5>The Stall</h5>
              <p>${food.cultural || getCulturalStory(food)}</p>
            </div>
          </div>
          ${food.allergyInfo ? `
            <div class="allergy-info" style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 8px; padding: 12px; margin-top: 15px;margin-bottom: 15px;">
              <div style="display: flex; align-items: center; gap: 8px; color: #856404;">
                <i class="fas fa-exclamation-triangle"></i>
                <strong>Allergy Information</strong>
              </div>
              <p style="margin: 5px 0 0 0; color: #856404; font-size: 0.9rem;">${food.allergyInfo}</p>
              
            </div>
          ` : ''}
          
${food.socialMedia ? `
  <div class="social-media" style="background: white; border-radius: 12px; padding: 18px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);">
    <h6 style="margin-bottom: 12px; color: #D2691E; font-weight: 600; font-size: 1rem;">
      🌐 Connect with ${food.stallName || food.name}
    </h6>
    <div style="display: flex; gap: 15px; flex-wrap: wrap;">
      ${food.socialMedia.facebook ? `
        <a href="${food.socialMedia.facebook}" target="_blank" 
           style="color: #1877F2; text-decoration: none; display: flex; align-items: center; gap: 6px; padding: 8px 12px; background: #f0f7ff; border-radius: 8px; font-size: 0.9rem; font-weight: 500;">
          <i class="fab fa-facebook"></i> Facebook
        </a>` : ''}

             ${food.socialMedia.instagram ? `
        <a href="${food.socialMedia.instagram}" target="_blank"
           style="color: #E1306C; text-decoration: none; display: flex; align-items: center; gap: 6px; padding: 8px 12px;
                  background: #fff0f5; border-radius: 8px; font-size: 0.9rem; font-weight: 500; transition: all 0.3s ease;">
          <i class="fab fa-instagram"></i> Instagram
        </a>` : ''}

      ${food.socialMedia.tiktok ? `
        <a href="${food.socialMedia.tiktok}" target="_blank" 
           style="color: #000; text-decoration: none; display: flex; align-items: center; gap: 6px; padding: 8px 12px; background: #f8f9fa; border-radius: 8px; font-size: 0.9rem; font-weight: 500;">
          <i class="fab fa-tiktok"></i> TikTok
        </a>` : ''}

      ${food.socialMedia.whatsapp ? `
        <a href="${food.socialMedia.whatsapp}" target="_blank" 
           style="color: #25D366; text-decoration: none; display: flex; align-items: center; gap: 6px; padding: 8px 12px; background: #f0fff4; border-radius: 8px; font-size: 0.9rem; font-weight: 500;">
          <i class="fab fa-whatsapp"></i> WhatsApp
        </a>` : ''}

      ${food.socialMedia.phone ? `
        <a href="tel:${food.socialMedia.phone}" 
           style="color: #D2691E; text-decoration: none; display: flex; align-items: center; gap: 6px; padding: 8px 12px; background: #fff8f0; border-radius: 8px; font-size: 0.9rem; font-weight: 500;">
          📞 Call ${food.socialMedia.phone}
        </a>` : ''}
    </div>
  </div>
` : ''}

          
        </div>
      </div>
    `;
  }

  function getCulturalStory(food) {
    const stories = {
      'Nasi Lemak': 'Born in Malay villages, this "rich rice" became Malaysia\'s beloved breakfast. Traditionally wrapped in banana leaves, it represents the harmony of Malay flavors.',
      'Char Kway Teow': 'Created by Teochew immigrants, this "stir-fried rice strips" dish was originally sold by street hawkers using charcoal fires, giving it that distinctive wok hei.',
      'Satay': 'Brought by Javanese traders, these grilled meat skewers became a Malaysian icon, especially famous in Kajang where the recipe was perfected.',
      'Bak Kut Teh': 'This "meat bone tea" originated among Chinese dock workers who needed hearty, warming meals. Each region has its own secret herb blend.',
      'Laksa': 'A beautiful fusion of Chinese noodles and Malay spices, representing the Peranakan culture where two traditions became one delicious dish.'
    };
    return stories[food.name] || `This beloved dish represents the rich culinary heritage of Malaysia, where different cultures blend to create something uniquely delicious.`;
  }

  function createSpecialtiesShowcase(specialties) {
    if (!specialties || specialties.length === 0) {
      return '<p class="no-specialties">Classic preparation ✨</p>';
    }
    
    return `
      <div class="specialties-showcase" style="  background: linear-gradient(135deg, #fff8f0 0%, #fdf6eb 100%); border-radius: 20px; padding: 25px; box-shadow: 0 8px 32px rgba(0,0,0,0.1); margin: 25px 0; position: relative; overflow: hidden;">
        <div class="decorative-circles" style="position: absolute; top: -30px; left: -30px; width: 60px; height: 60px; background: radial-gradient(circle, rgba(78, 205, 196, 0.1) 0%, transparent 70%); border-radius: 50%; z-index: 0;"></div>
        <div class="decorative-circles" style="position: absolute; bottom: -20px; right: -20px; width: 40px; height: 40px; background: radial-gradient(circle, rgba(255, 167, 38, 0.1) 0%, transparent 70%); border-radius: 50%; z-index: 0;"></div>
        <h4 style="margin-bottom: 20px; background: linear-gradient(135deg, #907261ff, #5e463bff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-weight: 700; font-size: 1.4rem; text-align: center; position: relative; z-index: 1;">🍴 Signature Variations</h4>
        <div class="specialties-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; position: relative; z-index: 1;">
          ${specialties.map((specialty, i) => `
            <div class="specialty-card animate-in" style="animation-delay: ${i * 0.1}s; background: white; border-radius: 16px; padding: 20px; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.08); transition: all 0.3s ease; position: relative; overflow: hidden;">
              <div style="position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #D2691E, #4ECDC4, #FFA726);"></div>
              <h5 style="color: #D2691E; font-weight: 600; margin-bottom: 8px; font-size: 1rem;">${specialty}</h5>
              <div class="popularity-bar mini" style="height: 4px; background: #f0f0f0; border-radius: 2px; overflow: hidden;">
              <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #D2691E, #4ECDC4, #FFA726);"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
  function getSpecialtyIcon(specialty) {
    const icons = {
      'Original': '👑', 'Traditional': '🏛️', 'Classic': '⭐',
      'Spicy': '🌶️', 'Extra Spicy': '🔥', 'Mild': '🌿',
      'With Ice Cream': '🍦', 'With Durian': '👑', 'Sweet': '🍯',
      'Duck Egg': '🥚', 'Extra Prawns': '🦐', 'Vegetarian': '🥬',
      'Special': '✨', 'Double': '💪', 'Large': '🎯',
      'Black Glutinous Rice Filling': '⚫', 'Cheese Filling': '🧀'
    };
    return icons[specialty] || '🍽️';
  }

  function getSpecialtyDescription(specialty) {
    const descriptions = {
      'Original': 'The authentic, time-tested recipe',
      'Traditional': 'Made the old-fashioned way',
      'With Ice Cream': 'A modern twist on the classic',
      'Extra Prawns': 'Loaded with fresh, juicy prawns',
      'Duck Egg': 'Richer flavor with premium duck eggs',
      'Special': 'Chef\'s secret preparation',
      'Spicy': 'Extra kick for spice lovers',
      'Black Glutinous Rice Filling': 'Rich, nutty black rice filling',
      'Cheese Filling': 'Creamy cheese for modern taste'
    };
    return descriptions[specialty] || 'A popular variation worth trying';
  }

  function createInteractiveMap(food) {
    const hasCoords = food.coordinates && typeof food.coordinates.lat === 'number';
    
    return `
      <div class="interactive-map-section">
        <div class="map-header">
          <h4>📍 Find This Hidden Gem</h4>
          <div class="location-badge">${food.location}</div>
        </div>
        
        ${hasCoords ? `
          <div class="enhanced-map">
            <iframe width="100%" height="350" frameborder="50" style="border:0; border-radius: 16px;"
              src="https://www.google.com/maps?q=${food.coordinates.lat},${food.coordinates.lng}&z=15&output=embed"></iframe>
            
<div class="map-center-buttons" style="position: absolute; top: 90%; left: 50%; transform: translate(-50%, -50%); display: flex; gap: 12px; z-index: 10;">
  <button class="map-action-btn directions-btn"
        onclick="getDirections(${hasCoords ? food.coordinates.lat : 'null'}, ${hasCoords ? food.coordinates.lng : 'null'})">
    <span>🧭</span> Get Directions
  </button>

<button class="map-action-btn share-btn"
        onclick="shareLocation('${food.name}', '${food.location}', ${hasCoords ? food.coordinates.lat : 'null'}, ${hasCoords ? food.coordinates.lng : 'null'})">
  <span>📱</span> Share Location
</button>

</div>

          </div>
        ` : `
          <div class="map-placeholder">
            <div class="placeholder-content">
              <span class="placeholder-icon">🗺️</span>
              <p>Location: ${food.location}</p>
              <button class="search-btn" onclick="searchLocation('${food.name}', '${food.location}')">
                🔍 Search on Maps
              </button>
            </div>
          </div>
        `}
        
        <div class="visiting-tips">
          <h5>🎯 Visiting Tips</h5>
          <div class="tips-grid">
            <div class="tip-item">
              <span class="tip-icon">⏰</span>
              <div>
                <strong>Best Time</strong>
                <p>${food.bestTime || 'Anytime'}</p>
              </div>
            </div>
            <div class="tip-item">
              <span class="tip-icon">🕒</span>
              <div>
                <strong>Operating Hours</strong>
                <p>${food.openHours || 'Check locally'}</p>
              </div>
            </div>
            <div class="tip-item">
              <span class="tip-icon">🎭</span>
              <div>
                <strong>Vibe</strong>
                <p>${getVibeDescription(food)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function getVibeDescription(food) {
    const vibes = [
      'Authentic street food experience',
      'Bustling local atmosphere', 
      'Traditional family-run spot',
      'Vibrant hawker center energy',
      'Hidden local gem',
      'Cultural food adventure'
    ];
    return vibes[Math.floor(Math.random() * vibes.length)];
  }

  function createActionCenter(food) {
    return `
      <div class="action-center">
        <h4>🚀 Take Action</h4>
        <div class="action-grid-single-row" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 15px;">
          <button class="action-btn primary mark-tried" data-food="${food.name}" style="padding: 12px 8px; text-align: center; font-size: 0.85rem;">
            <div class="action-icon" style="font-size: 1.2rem;">✅</div>
            <div class="action-text">
              <strong>Mark as Tried</strong>
              <small style="display: block; font-size: 0.75rem; margin-top: 2px;">Add to journey</small>
            </div>
          </button>
          
          <button class="action-btn secondary add-favorite" data-food="${food.name}" style="padding: 12px 8px; text-align: center; font-size: 0.85rem;">
            <div class="action-icon" style="font-size: 1.2rem;">❤️</div>
            <div class="action-text">
              <strong>Save as Favorite</strong>
              <small style="display: block; font-size: 0.75rem; margin-top: 2px;">Never lose this gem</small>
            </div>
          </button>
          
          <button class="action-btn tertiary share-experience" data-food="${food.name}" style="padding: 12px 8px; text-align: center; font-size: 0.85rem;">
            <div class="action-icon" style="font-size: 1.2rem;">📢</div>
            <div class="action-text">
              <strong>Share Discovery</strong>
              <small style="display: block; font-size: 0.75rem; margin-top: 2px;">Tell friends about it</small>
            </div>
          </button>
          
          <button class="action-btn quaternary plan-visit" data-food="${food.name}" style="padding: 12px 8px; text-align: center; font-size: 0.85rem;">
            <div class="action-icon" style="font-size: 1.2rem;">📅</div>
            <div class="action-text">
              <strong>Plan a Visit</strong>
              <small style="display: block; font-size: 0.75rem; margin-top: 2px;">Add to itinerary</small>
            </div>
          </button>
        </div>
      </div>
    `;
  }

  function buildEnhancedDrawerContent(food) {
    console.log('Building enhanced magazine-style drawer for:', food.name);

    return `
      <div class="enhanced-drawer-content">
      
        <!-- Hero Section -->
        <div class="drawer-hero">
          <div class="hero-image-container">
            <img src="${food.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=400&fit=crop'}" 
                 alt="${food.name}" class="hero-image">
            <div class="hero-gradient"></div>
            <div class="hero-content1">
              <h2 class="hero-title1" style="border-bottom: none;">${food.name}</h2>
              <p class="hero-subtitle1">${food.description || 'A Malaysian culinary treasure'}</p>
            </div>
          </div>
        </div>

        <!-- Main Content -->
          <!-- Rating Section -->
          
          ${createInteractiveRating(food.rating || 4.5, food.reviews || 128, food)} 
          
          <!-- Experience Metrics -->
          <div class="experience-metrics">
            <div class="metrics-row">
              <div class="metric-col">
                ${createSpiceAdventure(food.spiceLevel || 0)}
              </div>
              <div class="metric-col">
                ${createPriceInsight(food.priceRange || 'budget', food.price || 'RM 5-10')}
              </div>
            </div>
          </div>

          <!-- Cultural Story -->
          ${createCulturalStory(food)}

          <!-- Specialties -->
          ${createSpecialtiesShowcase(food.specialties)}

          <!-- Interactive Map -->
          ${createInteractiveMap(food)}

          <!-- Action Center -->
          ${createActionCenter(food)}
        </div>
      </div>
    `;
  }

  // Enhanced drawer functions
  function openDrawer(food, itemEl) {
    console.log('Opening enhanced magazine-style drawer for:', food.name);
    const inner = drawer.querySelector('.drawer-inner');
    inner.innerHTML = buildEnhancedDrawerContent(food);
    
    if (window.instgrm && window.instgrm.Embeds) {
  window.instgrm.Embeds.process();
} else {
  const s = document.createElement('script');
  s.src = "https://www.instagram.com/embed.js";
  s.async = true;
  s.onload = () => window.instgrm?.Embeds?.process();
  document.body.appendChild(s);
}


    // Enhanced opening animation
    drawer.classList.add('open');
    overlay.classList.add('visible');
    drawer.setAttribute('aria-hidden', 'false');
    
    // Mark active item
    document.querySelectorAll('.timeline-item').forEach(el => {
      el.classList.remove('active');
      const b = el.querySelector('.toggle-details');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
    
    if (itemEl) {
      itemEl.classList.add('active');
      const b = itemEl.querySelector('.toggle-details');
      if (b) b.setAttribute('aria-expanded', 'true');
    }

    // Staggered content animation
    setTimeout(() => {
      const animatableElements = drawer.querySelectorAll(
        '.specialty-card, .tip-item, .stat-item, .action-btn'
      );
      animatableElements.forEach((el, i) => {
        setTimeout(() => {
          el.classList.add('animate-in');
        }, i * 100);
      });

      // Animate rating circle
      const ratingCircle = drawer.querySelector('.rating-circle-progress');
      if (ratingCircle) {
        ratingCircle.style.animation = 'drawCircle 2s ease-out forwards';
      }

      // Animate spice dots
      const spiceDots = drawer.querySelectorAll('.spice-dot.active');
      spiceDots.forEach((dot, i) => {
        setTimeout(() => {
          dot.style.animation = 'popIn 0.5s ease-out forwards';
        }, i * 200);
      });
    }, 300);

    // Add action button handlers
    setupActionHandlers(food);
  }

function closeDrawer() {
  drawer.classList.remove('open');
  overlay.classList.remove('visible');
  drawer.setAttribute('aria-hidden', 'true');

  const activeItem = document.querySelector('.timeline-item.active');
  if (activeItem) {
    activeItem.classList.remove('active');
    const b = activeItem.querySelector('.toggle-details');
    if (b) resetBtn(b);
  }
}



function setupActionHandlers(food) {
  // Mark as tried
  const markTriedBtn = drawer.querySelector('.mark-tried');
  if (markTriedBtn) {
    markTriedBtn.addEventListener('click', () => {
      markAsTried(food.name); // Already handles notification + updates
    });
  }

  // Add to favorites
  const favoriteBtn = drawer.querySelector('.add-favorite');
  if (favoriteBtn) {
    favoriteBtn.addEventListener('click', () => {
      toggleFavorite(food.name); // This should also handle notification
    });
  }
}



    // Share experience
    const shareBtn = drawer.querySelector('.share-experience');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        shareExperience(food);
      });
    }

    // Plan visit
    const planBtn = drawer.querySelector('.plan-visit');
    if (planBtn) {
      planBtn.addEventListener('click', () => {
        showActionFeedback('Great choice! Start planning your food adventure! 📅', 'info');
      });
    }
  

  function showActionFeedback(message, type) {
    const feedback = document.createElement('div');
    feedback.className = `action-feedback ${type}`;
    feedback.textContent = message;
    
    drawer.appendChild(feedback);
    
    setTimeout(() => feedback.classList.add('show'), 10);
    setTimeout(() => {
      feedback.classList.remove('show');
      setTimeout(() => drawer.removeChild(feedback), 300);
    }, 3000);
  }

  function shareExperience(food) {
    const text = `🍴 Just discovered ${food.name} - ${food.description} at ${food.location}! #MalaysianFood #FoodieAdventure`;
    
    if (navigator.share) {
      navigator.share({
        title: `Amazing ${food.name}!`,
        text: text,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(text).then(() => {
        showActionFeedback('Experience copied to clipboard! Share away! 📱', 'success');
      });
    }
  }

  // Timeline rendering (keeping existing functionality)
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

        // Set data attributes for filtering
        item.dataset.region = food.region || '';
        item.dataset.price = food.priceRange || '';
        item.dataset.name = (food.name || '').toLowerCase();
        item.dataset.description = (food.description || '').toLowerCase();
        item.dataset.stallname = (food.stallName || '').toLowerCase();
        item.dataset.location = (food.location || '').toLowerCase();
        item.dataset.index = index;

        // Short description logic
        const shortDescription = (food.loved && food.loved.length > 10) ? food.loved : food.description || 'Delicious local favorite';

        // Non-Halal badge
        const nonHalalBadge = food.allergyInfo && food.allergyInfo.includes("Non-Halal")
            ? '<span class="badge bg-danger">Non-Halal</span>'
            : '';

        // Specialties preview (show up to 2, then +N if more)
        let specialtiesHTML = '';
        if (food.specialties && food.specialties.length > 0) {
            const chips = food.specialties.slice(0, 2).map(s => `<span class="specialty-chip">${s}</span>`).join("");
            const moreCount = food.specialties.length > 2 ? `<span class="more-count">+${food.specialties.length - 2}</span>` : '';
            specialtiesHTML = `
                <div class="specialties-preview">
                    <span class="specialties-title">Specialties:</span>
                    <div class="specialty-chips">${chips}${moreCount}</div>
                </div>
            `;
        }

        item.innerHTML = `
            <div class="timeline-img">
                <img src="${food.image}" alt="${food.name}">
            </div>
            <div class="timeline-content">
                <h3>🏛️ ${food.name} ${nonHalalBadge}</h3>
                <p class="stall-name"><strong>${food.stallName || food.name}</strong></p>
                <p class="location-info">📍 ${food.location}</p>
                <p class="price-info">💰 ${food.price} • ⭐ ${food.rating || '4.5'} (${food.reviews || 0} reviews)</p>
                <p class="description">${shortDescription}</p>
                
                ${specialtiesHTML}
                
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



  function getSpiceEmojis(level) {
    const emojis = ['', '🌶️', '🌶️🌶️', '🌶️🌶️🌶️', '🔥🌶️🔥', '🔥🔥🔥'];
    return emojis[level] || '';
  }

  

  // Event handlers
function setBtnOpen(btn) {
  btn.setAttribute('aria-expanded', 'true');
  const t = btn.querySelector('.btn-text'); if (t) t.textContent = 'Close Details';
  const i = btn.querySelector('.btn-icon'); if (i) i.textContent = '▲';
}

function resetBtn(btn) {
  btn.setAttribute('aria-expanded', 'false');
  const t = btn.querySelector('.btn-text'); if (t) t.textContent = 'Discover More';
  const i = btn.querySelector('.btn-icon'); if (i) i.textContent = '✨';
}

timeline.addEventListener('click', (ev) => {
  const btn = ev.target.closest('.toggle-details');
  if (!btn) return;
  ev.preventDefault();
  ev.stopPropagation();

  // ripple
  const ripple = btn.querySelector('.btn-ripple');
  if (ripple) {
    ripple.style.animation = 'none';
    ripple.offsetHeight; // reflow to restart animation
    ripple.style.animation = 'ripple 0.6s ease-out';
  }

  const item = btn.closest('.timeline-item');
  if (!item) return;

  // if clicking the active card -> close
  if (item.classList.contains('active')) {
    closeDrawer();
    return;
  }

  // deactivate previously active card (if any)
  const prev = document.querySelector('.timeline-item.active');
  if (prev && prev !== item) {
    prev.classList.remove('active');
    const pb = prev.querySelector('.toggle-details');
    if (pb) resetBtn(pb);
  }

  // open this card
  const idx = Number(item.dataset.index);
  const food = foodLocations[idx];
  if (!food) return;

  openDrawer(food, item);   // your existing function
  item.classList.add('active');
  setBtnOpen(btn);
});


  // Close handlers
  overlay.addEventListener('click', closeDrawer);
  drawer.querySelector('.drawer-close').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => { 
    if (e.key === 'Escape') closeDrawer(); 
  });

  // Enhanced intersection observer
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => { 
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 150);
      }
    });
  }, { threshold: 0.15 });

  // Initialize
  renderTimeline();
  document.querySelectorAll('.timeline-item').forEach(el => tlObserver.observe(el));

  // Global helper functions
// Open Google Maps directions to exact coordinates
window.getDirections = function(lat, lng) {
  console.log('getDirections called with', lat, lng);
  if (typeof lat !== 'number' || typeof lng !== 'number' || isNaN(lat) || isNaN(lng)) {
    // fallback: try to open a search if coords missing
    console.warn('getDirections: invalid coordinates, opening maps search instead');
    window.open('https://www.google.com/maps', '_blank');
    return;
  }
  const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  window.open(url, '_blank');
};

// Share the actual maps link (lat,lng). If navigator.share available, use it.
// If not, copy the maps link to clipboard. This accepts (name, location, lat, lng)
window.shareLocation = function(name, location, lat, lng) {
  const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;

  if (navigator.share) {
    navigator.share({
      title: `Check out ${name}!`,
      text: `Amazing food at ${location}`,
      url: mapsUrl
    }).catch(err => {
      console.warn('Share canceled or failed', err);
      showToast(`📋 Copy this link: ${mapsUrl}`);
    });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(`${name} - ${location}\n${mapsUrl}`).then(() => {
      showToast("Yeay!! Location copied to clipboard!");
    }).catch(() => {
      showToast(`📋 Copy this link: ${mapsUrl}`);
    });
  } else {
    showToast(`📋 Copy this link: ${mapsUrl}`);
  }
};

// Toast helper
function showToast(message) {
  // create toast if not exists
  let toast = document.getElementById("customToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "customToast";
    toast.className = "custom-toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}


  window.searchLocation = function(name, location) {
    const query = encodeURIComponent(`${name} ${location}`);
    window.open(`https://www.google.com/maps/search/${query}`, '_blank');
  };


});