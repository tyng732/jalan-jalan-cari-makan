document.addEventListener("DOMContentLoaded", () => {
  const scrollIndicator = document.getElementById("scrollIndicator");
  const reviewsSection = document.getElementById("reviewsSection");
  const heroContent = document.getElementById("heroContent");
  const reviewForm = document.getElementById("reviewForm");
  const reviewsList = document.getElementById("reviewsList");
  const ratingStars = document.getElementById("rating");
  const ratingValue = document.getElementById("ratingValue");
  const nameInput = document.getElementById("name");

  /// ==============================
// HERO SCROLL INDICATOR
// ==============================
if (scrollIndicator && reviewsSection) {
  scrollIndicator.addEventListener("click", (e) => {
    e.preventDefault(); // stop <a> from jumping to top

    const navbar = document.querySelector(".navbar");
    const navbarHeight = navbar ? navbar.offsetHeight : 0;

    const y =
      reviewsSection.getBoundingClientRect().top +
      window.pageYOffset -
      navbarHeight -
      20; // extra padding

    window.scrollTo({ top: y, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    const reviewsRect = reviewsSection.getBoundingClientRect();
    if (reviewsRect.top <= window.innerHeight * 0.7) {
      scrollIndicator.classList.add("hidden");
      if (heroContent) heroContent.classList.add("hidden");
    } else {
      scrollIndicator.classList.remove("hidden");
      if (heroContent) heroContent.classList.remove("hidden");
    }
  });
}

// ==============================
// VISIT NOTIFICATION
// ==============================
const box = document.getElementById("visitNotification");
const lastVisitEl = document.getElementById("lastVisitMessage");
const counterEl = document.getElementById("visitCounterText");

if (box && lastVisitEl && counterEl) {
  // ----- Handle Last Visit (Cookie) -----
  const lastVisit = getCookie("lastVisitTime");

  // Format date nicely
  function formatDate(date) {
    const pad = (n) => (n < 10 ? "0" + n : n);
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
           `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  const now = formatDate(new Date());

  if (lastVisit) {
    lastVisitEl.textContent = `Last visit: ${lastVisit}.`;
  } else {
    lastVisitEl.textContent = "Welcome, food lover! This is your first visit to our Reviews page.";
  }

  setCookie("lastVisitTime", now, 7);

  // ----- Handle Visit Counter (LocalStorage) -----
  let visitCount = localStorage.getItem("reviewVisitCount");
  visitCount = visitCount ? parseInt(visitCount) + 1 : 1;
  localStorage.setItem("reviewVisitCount", visitCount);

  counterEl.textContent =
    `You have visited this page ${visitCount} time(s). Thanks for choosing our website!`;

  // ----- Show Notification -----
  function showNotification() {
    box.classList.add("show");
    setTimeout(() => {
      box.classList.remove("show");
    }, 10000); // auto-hide after 10s
  }

  showNotification();

  // Re-show on click
  box.addEventListener("click", () => {
    showNotification();
  });
}


  // ==============================
  // COOKIE FUNCTIONS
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

  // Restore saved name from cookie
  const savedName = getCookie("reviewerName");
  if (savedName) {
    nameInput.value = savedName;
  }

  // ==============================
  // REVIEWS STORAGE
  // ==============================
  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  displayReviews();

  // Setup star rating
  ratingStars.innerHTML = "★★★★★".split("").map((star, i) =>
    `<span class="star" data-value="${i + 1}">${star}</span>`
  ).join("");

  ratingStars.addEventListener("click", (e) => {
    if (e.target.classList.contains("star")) {
      let val = e.target.getAttribute("data-value");
      ratingValue.value = val;
      sessionStorage.setItem("currentRating", val);

      [...ratingStars.children].forEach((star, i) => {
        star.classList.toggle("selected", i < val);
      });
    }
  });

  // Restore rating from SessionStorage
  let savedRating = sessionStorage.getItem("currentRating");
  if (savedRating) {
    ratingValue.value = savedRating;
    [...ratingStars.children].forEach((star, i) => {
      star.classList.toggle("selected", i < savedRating);
    });
  }

  // ==============================
  // FORM SUBMIT
  // ==============================
reviewForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const comment = document.getElementById("comment").value.trim();

  // Check if rating is empty
  if (!ratingValue.value) {
    alert("Please select a rating before submitting."); 
    return;
  }

  if (!comment) {
    alert("Please enter a comment before submitting.");
    return;
  }

  const newReview = {
    name: nameInput.value || "Anonymous",
    rating: ratingValue.value,
    comment: comment,
    date: new Date().toLocaleString()
  };

  // Save name in cookie (7 days)
  if (nameInput.value.trim()) {
    setCookie("reviewerName", nameInput.value.trim(), 7);
  }

  // Save reviews in LocalStorage
  reviews.push(newReview);
  localStorage.setItem("reviews", JSON.stringify(reviews));
  displayReviews();

  // Reset form
  reviewForm.reset();
  ratingValue.value = "";
  sessionStorage.removeItem("currentRating");
  [...ratingStars.children].forEach(star => star.classList.remove("selected"));
});

  // ==============================
  // DISPLAY REVIEWS
  // ==============================
  function displayReviews() {
    reviewsList.innerHTML = reviews.map(r => `
      <div class="col-12">
        <div class="card shadow-sm mb-3">
          <div class="card-body">
            <h5>${r.name}</h5>
            <p>${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</p>
            <p>${r.comment}</p>
            <small class="text-muted">${r.date}</small>
          </div>
        </div>
      </div>
    `).join("");
  }
});


// ==============================
// FOOD JOKE API (No Key Needed)
// ==============================
function fetchFoodJoke() {
  $.ajax({
    url: "https://icanhazdadjoke.com/",
    method: "GET",
    headers: { "Accept": "application/json" },
    success: function (data) {
      $("#foodJokeBox").html(`<p>${data.joke}</p>`);
    },
    error: function () {
      $("#foodJokeBox").text("Failed to load a joke. Please try again later.");
    }
  });
}

// First joke on page load
fetchFoodJoke();

// Button → get new joke
$("#newJokeBtn").click(fetchFoodJoke);