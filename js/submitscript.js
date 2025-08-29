// Include the shared script functions
document.addEventListener("DOMContentLoaded", function () {
    const box = document.getElementById("visitNotification");
    const lastVisitEl = document.getElementById("lastVisitMessage");
    const counterEl = document.getElementById("visitCounterText");
    const userStatusEl = document.getElementById("userStatusMessage");

    // ----- Handle Last Visit (Cookie) -----
    // Use the new submitCookies function instead of CookieHandler
    const lastVisit = submitCookies.getCookie("lastVisitTime");
    const now = new Date();
    
    // Format date for display
    const formatDate = (date) => {
        return date.toLocaleString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (lastVisit) {
        const lastVisitDate = new Date(parseInt(lastVisit));
        const timeDiff = now - lastVisitDate;
        const hoursDiff = Math.floor(timeDiff / (1000 * 60 * 60));
        
        lastVisitEl.textContent = `Last submission attempt: ${formatDate(lastVisitDate)}`;
        
        if (hoursDiff > 24) {
            userStatusEl.textContent = `It's been a while! Ready to share another food discovery?`;
        } else if (hoursDiff > 1) {
            userStatusEl.textContent = `Welcome back! You were here ${hoursDiff} hours ago.`;
        } else {
            userStatusEl.textContent = "Back so soon? Great to see you again!";
        }
    } else {
        lastVisitEl.textContent = "First time submitting a food?";
        userStatusEl.textContent = "We're excited to see your Malaysian food discovery!";
    }

    // Use the new submitCookies function instead of CookieHandler
    submitCookies.setCookie("lastVisitTime", now.getTime().toString(), 30);

    // ----- Handle Visit Counter (LocalStorage) -----
    let visitCount = localStorage.getItem("submitPageVisits");
    visitCount = visitCount ? parseInt(visitCount) + 1 : 1;
    localStorage.setItem("submitPageVisits", visitCount);

    // Create a session-based page view counter
    let sessionViews = sessionStorage.getItem("submitSessionViews") || 0;
    sessionViews = parseInt(sessionViews) + 1;
    sessionStorage.setItem("submitSessionViews", sessionViews.toString());

    counterEl.textContent = `Submission page visits: ${visitCount} (${sessionViews} this session)`;

    // ----- Show Notification -----
    function showNotification() {
        box.classList.add("show");
        setTimeout(() => {
            box.classList.remove("show");
        }, 8000);
    }

    showNotification();

    // ----- Re-show on click -----
    box.addEventListener("click", function () {
        showNotification();
    });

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
        
        document.getElementById('shareEmail').href = `mailto:?subject=Submit a Malaysian food recommendation&body=Want to share your favorite Malaysian food? Submit it here: ${window.location.href}`;
        document.getElementById('shareFacebook').href = `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`;
        
        // Updated copy link functionality with success notification
        document.getElementById('shareCopy').addEventListener('click', function(e) {
            e.preventDefault();

            // The URL we will copy
            const urlToCopy = window.location.href;

            navigator.clipboard.writeText(urlToCopy).then(() => {
                // Visual feedback + prompt
                alert('Link copied to clipboard!');
                
                // Briefly swap the icon to a check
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
    const scrollIndicator = document.getElementById('scrollIndicator');
    const targetSection = document.getElementById('submit-main');
    
    if (scrollIndicator && targetSection) {
        scrollIndicator.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Calculate the position to scroll to (accounting for fixed navbar)
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navbarHeight;
            
            // Smooth scroll to the target section
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    }
});

// Storage functions
function saveFormDraft() {
    const formData = {
        foodName: document.getElementById('foodName').value,
        foodOrigin: document.getElementById('foodOrigin').value,
        foodDescription: document.getElementById('foodDescription').value,
        foodImage: document.getElementById('foodImage').value,
        foodVideo: document.getElementById('foodVideo').value,
        foodHistory: document.getElementById('foodHistory').value,
        calories: document.getElementById('calories').value,
        protein: document.getElementById('protein').value,
        carbs: document.getElementById('carbs').value,
        fat: document.getElementById('fat').value
    };
    
    // Save to localStorage
    localStorage.setItem('foodFormDraft', JSON.stringify(formData));
    
    // Save to sessionStorage
    sessionStorage.setItem('foodFormLastSaved', new Date().toLocaleString());
    
    // Set a cookie using the new submitCookies function
    submitCookies.setCookie("formDraftAvailable", 'true', 7);
    
    console.log('Form draft saved');
}

function loadFormDraft() {
    const draft = localStorage.getItem('foodFormDraft');
    if (draft) {
        const formData = JSON.parse(draft);
        document.getElementById('foodName').value = formData.foodName || '';
        document.getElementById('foodOrigin').value = formData.foodOrigin || '';
        document.getElementById('foodDescription').value = formData.foodDescription || '';
        document.getElementById('foodImage').value = formData.foodImage || '';
        document.getElementById('foodVideo').value = formData.foodVideo || '';
        document.getElementById('foodHistory').value = formData.foodHistory || '';
        document.getElementById('calories').value = formData.calories || '';
        document.getElementById('protein').value = formData.protein || '';
        document.getElementById('carbs').value = formData.carbs || '';
        document.getElementById('fat').value = formData.fat || '';
        
        // Update image preview if URL exists
        if (formData.foodImage) {
            document.getElementById('imagePreview').src = formData.foodImage;
            document.getElementById('imagePreview').style.display = 'block';
        }
        
        console.log('Form draft loaded');
        return true;
    }
    return false;
}

function clearFormDraft() {
    localStorage.removeItem('foodFormDraft');
    sessionStorage.removeItem('foodFormLastSaved');
    // Use the new submitCookies function
    submitCookies.deleteCookie("formDraftAvailable");
    console.log('Form draft cleared');
}

// API test function
function testFoodAPI() {
    const apiResult = document.getElementById('apiTestResult');
    apiResult.innerHTML = '<div class="text-center"><div class="spinner-border text-warning" role="status"></div><p class="mt-2">Testing API connection...</p></div>';
    
    // Simulate API call with timeout
    setTimeout(() => {
        apiResult.innerHTML = '<p class="text-success">API connection successful! Ready to receive submissions / Submission Process is Normal.</p>';
    }, 1500);
}

// Form handling
document.addEventListener('DOMContentLoaded', function() {
    // Load draft if available
    if (submitCookies.cookieExists('formDraftAvailable')) {
        if (confirm('We found a previously saved draft. Would you like to load it?')) {
            loadFormDraft();
        }
    }
    
    // Auto-save draft every 30 seconds
    setInterval(saveFormDraft, 30000);
    
    // Image preview functionality
    const foodImageInput = document.getElementById('foodImage');
    const imagePreview = document.getElementById('imagePreview');
    
    foodImageInput.addEventListener('input', function() {
        if (this.value) {
            imagePreview.src = this.value;
            imagePreview.style.display = 'block';
        } else {
            imagePreview.style.display = 'none';
        }
    });
    
    // Add ingredient functionality
    document.getElementById('addIngredient').addEventListener('click', function() {
        const container = document.getElementById('ingredientsContainer');
        const itemCount = container.children.length;
        
        const newItem = document.createElement('div');
        newItem.className = 'dynamic-item';
        newItem.innerHTML = `
            <div class="form-group">
                <label class="form-label">Ingredient Name</label>
                <input type="text" class="form-control" placeholder="e.g. Rice, Coconut Milk">
            </div>
            <div class="form-group">
                <label class="form-label">Amount</label>
                <input type="text" class="form-control" placeholder="e.g. 2 cups, 500g">
            </div>
            <button type="button" class="btn btn-danger remove-btn">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        container.appendChild(newItem);
        
        // Add remove event to the new button
        newItem.querySelector('.remove-btn').addEventListener('click', function() {
            newItem.remove();
        });
    });
    
    // Add preparation step functionality
    document.getElementById('addStep').addEventListener('click', function() {
        const container = document.getElementById('preparationContainer');
        const stepCount = container.children.length + 1;
        
        const newStep = document.createElement('div');
        newStep.className = 'mb-3';
        newStep.innerHTML = `
            <label class="form-label">Step ${stepCount}</label>
            <textarea class="form-control" rows="2" placeholder="Describe preparation step ${stepCount}"></textarea>
        `;
        
        container.appendChild(newStep);
    });
    
    // Add location functionality
    document.getElementById('addLocation').addEventListener('click', function() {
        const container = document.getElementById('locationsContainer');
        const itemCount = container.children.length;
        
        const newItem = document.createElement('div');
        newItem.className = 'dynamic-item';
        newItem.innerHTML = `
            <div class="form-group">
                <label class="form-label">Place Name *</label>
                <input type="text" class="form-control" placeholder="e.g. Penang Road Famous Teochew Cendol" required>
            </div>
            <div class="form-group">
                <label class="form-label">Address *</label>
                <input type="text" class="form-control" placeholder="Full address" required>
            </div>
            <div class="form-group">
                <label class="form-label">Hours *</label>
                <input type="text" class="form-control" placeholder="e.g. 10:00AM - 8:00PM" required>
            </div>
            <button type="button" class="btn btn-danger remove-btn">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        container.appendChild(newItem);
        
        // Add remove event to the new button
        newItem.querySelector('.remove-btn').addEventListener('click', function() {
            newItem.remove();
        });
    });
    
    // Add event listener for API test button
    document.getElementById('testApiButton').addEventListener('click', testFoodAPI);
    
    // Form submission
    document.getElementById('foodSubmitForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        if (!document.getElementById('foodName').value) {
            alert('Please enter a food name');
            return;
        }
        
        if (!document.getElementById('foodOrigin').value) {
            alert('Please enter the food origin');
            return;
        }
        
        // Get form values
        const foodData = {
            name: document.getElementById('foodName').value,
            origin: document.getElementById('foodOrigin').value,
            description: document.getElementById('foodDescription').value,
            image: document.getElementById('foodImage').value,
            history: document.getElementById('foodHistory').value,
            video: document.getElementById('foodVideo').value,
            calories: document.getElementById('calories').value,
            protein: document.getElementById('protein').value,
            carbs: document.getElementById('carbs').value,
            fat: document.getElementById('fat').value,
            ingredients: [],
            preparation: [],
            locations: []
        };
        
        // Get ingredients
        const ingredients = document.querySelectorAll('#ingredientsContainer .dynamic-item');
        ingredients.forEach(item => {
            const inputs = item.querySelectorAll('input');
            if (inputs[0].value && inputs[1].value) {
                foodData.ingredients.push({
                    name: inputs[0].value,
                    amount: inputs[1].value
                });
            }
        });
        
        // Get preparation steps
        const steps = document.querySelectorAll('#preparationContainer textarea');
        steps.forEach(step => {
            if (step.value) {
                foodData.preparation.push(step.value);
            }
        });
        
        // Get locations
        const locations = document.querySelectorAll('#locationsContainer .dynamic-item');
        locations.forEach(location => {
            const inputs = location.querySelectorAll('input');
            if (inputs[0].value && inputs[1].value && inputs[2].value) {
                foodData.locations.push({
                    name: inputs[0].value,
                    address: inputs[1].value,
                    hours: inputs[2].value,
                    badge: 'bg-success'
                });
            }
        });
        
        // Save to localStorage for demonstration
        let submissions = JSON.parse(localStorage.getItem('foodSubmissions') || '[]');
        foodData.id = 'food_' + Date.now();
        foodData.submittedAt = new Date().toISOString();
        submissions.push(foodData);
        localStorage.setItem('foodSubmissions', JSON.stringify(submissions));
        
        // Set a cookie to track submissions using the new submitCookies function
        let submissionCount = parseInt(submitCookies.getCookie("submissionCount") || '0');
        submissionCount++;
        submitCookies.setCookie("submissionCount", submissionCount.toString(), 30);
        
        // Save to sessionStorage for current session
        sessionStorage.setItem('lastSubmission', JSON.stringify(foodData));
        
        $.ajax({
            url: 'https://jsonplaceholder.typicode.com/posts', // Fake API for demonstration
            method: 'POST',
            data: JSON.stringify(foodData),
            contentType: 'application/json',
            success: function(response) {
                console.log('API response:', response);
                alert('Thank you for submitting "' + foodData.name + '"! Your contribution will be reviewed and added to our database soon.');
            },
            error: function() {
                // Fallback to local storage if API fails
                console.log('API failed, using local storage');
                alert('Thank you for submitting "' + foodData.name + '"! Your contribution will be reviewed and added to our database soon.');
            }
        });
        
        // Reset form
        this.reset();
        document.getElementById('imagePreview').style.display = 'none';
        
        // Clear dynamic content
        document.getElementById('ingredientsContainer').innerHTML = `
            <div class="dynamic-item">
                <div class="form-group">
                    <label class="form-label">Ingredient Name</label>
                    <input type="text" class="form-control" placeholder="e.g. Rice, Coconut Milk">
                </div>
                <div class="form-group">
                    <label class="form-label">Amount</label>
                    <input type="text" class="form-control" placeholder="e.g. 2 cups, 500g">
                </div>
                <button type="button" class="btn btn-danger remove-btn" disabled>
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        document.getElementById('preparationContainer').innerHTML = `
            <div class="mb-3">
                <label class="form-label">Step 1</label>
                <textarea class="form-control" rows="2" placeholder="Describe the first preparation step"></textarea>
            </div>
        `;
        
        document.getElementById('locationsContainer').innerHTML = `
            <div class="dynamic-item">
                <div class="form-group">
                    <label class="form-label">Place Name *</label>
                    <input type="text" class="form-control" placeholder="e.g. Penang Road Famous Teochew Cendol" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Address *</label>
                    <input type="text" class="form-control" placeholder="Full address" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Hours *</label>
                    <input type="text" class="form-control" placeholder="e.g. 10:00AM - 8:00PM" required>
                </div>
                <button type="button" class="btn btn-danger remove-btn" disabled>
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        // Clear the form draft
        clearFormDraft();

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
});