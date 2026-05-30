/* ==========================================================================
   HAVELI'S RESTAURANT - INTERACTIVE FRONTEND BEHAVIOR
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // 1. INITIALIZE LUCIDE ICONS
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // 2. HEADER SCROLL EFFECT
    const header = document.getElementById("main-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 3. MOBILE NAVIGATION NAVIGATION TOGGLE
    const menuToggleBtn = document.getElementById("menu-toggle-btn");
    const toggleIcon = document.getElementById("toggle-icon");
    const navMenu = document.getElementById("nav-menu");

    menuToggleBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        const isActive = navMenu.classList.contains("active");
        
        // Toggle Lucide Menu/X icon
        if (isActive) {
            toggleIcon.setAttribute("data-lucide", "x");
        } else {
            toggleIcon.setAttribute("data-lucide", "menu");
        }
        
        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    });

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            toggleIcon.setAttribute("data-lucide", "menu");
            if (typeof lucide !== "undefined") {
                lucide.createIcons();
            }
        });
    });

    // 4. SMOOTH SCROLL NAV HIGHLIGHTING
    const sections = document.querySelectorAll("section");
    window.addEventListener("scroll", () => {
        let currentSection = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    });

    // 5. AMBIENCE & STORY SLIDER
    const slides = document.querySelectorAll("#ambience-slider .slide");
    const dots = document.querySelectorAll("#ambience-slider .dot");
    const prevBtn = document.getElementById("slider-prev-btn");
    const nextBtn = document.getElementById("slider-next-btn");
    let currentSlide = 0;
    let sliderTimer = null;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));
        
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startSliderAutoplay() {
        stopSliderAutoplay();
        sliderTimer = setInterval(nextSlide, 5000);
    }

    function stopSliderAutoplay() {
        if (sliderTimer) clearInterval(sliderTimer);
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener("click", () => {
            prevSlide();
            startSliderAutoplay(); // Reset timer
        });

        nextBtn.addEventListener("click", () => {
            nextSlide();
            startSliderAutoplay(); // Reset timer
        });

        dots.forEach((dot, idx) => {
            dot.addEventListener("click", () => {
                showSlide(idx);
                startSliderAutoplay(); // Reset timer
            });
        });

        // Start autoplay initially
        startSliderAutoplay();
    }

    // 6. DYNAMIC MENU FILTERING
    const filterTabs = document.querySelectorAll("#menu-filter-tabs .menu-tab-btn");
    const menuItems = document.querySelectorAll("#menu-items-grid .menu-item-card");

    filterTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            // Remove active from all tabs
            filterTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            const filterValue = tab.getAttribute("data-filter");

            menuItems.forEach(item => {
                const itemCategory = item.getAttribute("data-category");
                
                if (filterValue === "all" || itemCategory === filterValue) {
                    item.style.display = "flex";
                    // Trigger reflow for animation
                    item.style.opacity = "0";
                    item.style.transform = "scale(0.95)";
                    setTimeout(() => {
                        item.style.opacity = "1";
                        item.style.transform = "scale(1)";
                    }, 50);
                } else {
                    item.style.display = "none";
                }
            });
        });
    });

    // 7. GALLERY LIGHTBOX MODAL
    const galleryItems = document.querySelectorAll("#photo-gallery-grid .gallery-item");
    const lightbox = document.getElementById("gallery-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxDesc = document.getElementById("lightbox-desc");
    const closeBtn = document.getElementById("lightbox-close-btn");
    const lightboxPrev = document.getElementById("lightbox-prev-btn");
    const lightboxNext = document.getElementById("lightbox-next-btn");
    let currentImgIndex = 0;
    const galleryData = [];

    // Construct gallery data from HTML
    galleryItems.forEach((item, idx) => {
        const img = item.querySelector("img");
        galleryData.push({
            src: img.getAttribute("src"),
            alt: img.getAttribute("alt"),
            title: item.getAttribute("data-title"),
            desc: item.getAttribute("data-desc")
        });

        item.addEventListener("click", () => {
            currentImgIndex = idx;
            openLightbox(idx);
        });
    });

    function openLightbox(index) {
        lightbox.classList.add("active");
        updateLightboxContent(index);
        document.body.style.overflow = "hidden"; // Disable scroll
    }

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = ""; // Re-enable scroll
    }

    function updateLightboxContent(index) {
        const data = galleryData[index];
        lightboxImg.setAttribute("src", data.src);
        lightboxImg.setAttribute("alt", data.alt);
        lightboxTitle.textContent = data.title;
        lightboxDesc.textContent = data.desc;
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", closeLightbox);
        
        lightboxPrev.addEventListener("click", (e) => {
            e.stopPropagation();
            currentImgIndex = (currentImgIndex - 1 + galleryData.length) % galleryData.length;
            updateLightboxContent(currentImgIndex);
        });

        lightboxNext.addEventListener("click", (e) => {
            e.stopPropagation();
            currentImgIndex = (currentImgIndex + 1) % galleryData.length;
            updateLightboxContent(currentImgIndex);
        });

        // Close when clicking outside image
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content')) {
                closeLightbox();
            }
        });

        // Keyboard navigation
        document.addEventListener("keydown", (e) => {
            if (!lightbox.classList.contains("active")) return;
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") {
                currentImgIndex = (currentImgIndex - 1 + galleryData.length) % galleryData.length;
                updateLightboxContent(currentImgIndex);
            }
            if (e.key === "ArrowRight") {
                currentImgIndex = (currentImgIndex + 1) % galleryData.length;
                updateLightboxContent(currentImgIndex);
            }
        });
    }

    // 8. LIVE SIMULATED REVIEWS SYSTEM
    const starPicker = document.getElementById("star-picker");
    const reviewStarsInput = document.getElementById("review-stars-value");

    if (starPicker) {
        const pickerStars = starPicker.querySelectorAll(".picker-star");
        pickerStars.forEach(star => {
            star.addEventListener("click", () => {
                const ratingValue = parseInt(star.getAttribute("data-value"));
                reviewStarsInput.value = ratingValue;
                
                // Highlight appropriate stars
                pickerStars.forEach(s => {
                    const val = parseInt(s.getAttribute("data-value"));
                    if (val <= ratingValue) {
                        s.classList.add("active");
                    } else {
                        s.classList.remove("active");
                    }
                });
            });
        });
    }

    // Set today's date in reservation date-picker
    const dateInput = document.getElementById("book-date");
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        let mm = today.getMonth() + 1; // Months start at 0!
        let dd = today.getDate();
        
        if (mm < 10) mm = '0' + mm;
        if (dd < 10) dd = '0' + dd;
        
        dateInput.value = yyyy + '-' + mm + '-' + dd;
        dateInput.setAttribute("min", yyyy + '-' + mm + '-' + dd);
    }

    // 9. INTERACTIVE SEATING MAP LAYOUT
    const tables = document.querySelectorAll("#interactive-tables-grid .table-element");
    const tableBadge = document.getElementById("booking-selected-table-badge");
    const tableInput = document.getElementById("selected-table-input");

    tables.forEach(table => {
        table.addEventListener("click", () => {
            if (table.classList.contains("occupied") || table.classList.contains("filtered-out")) {
                return; // Can't book occupied or too-small tables
            }

            const tableId = table.getAttribute("data-table-id");
            const capacity = table.getAttribute("data-capacity");
            let tableDesc = `Table T${tableId} (${capacity} Seats`;
            
            if (table.classList.contains("window-seat")) tableDesc += `, Window Seat`;
            if (table.classList.contains("family-booth")) tableDesc += `, Sofa Booth`;
            if (table.classList.contains("royal-cabin")) tableDesc += `, Royal Cabin`;
            tableDesc += `)`;

            // Toggle selection
            if (table.classList.contains("selected")) {
                table.classList.remove("selected");
                tableInput.value = "";
                tableBadge.classList.remove("table-chosen");
                tableBadge.innerHTML = `<i data-lucide="info"></i> No table chosen yet. Choose T1-T5 on the layout map or let us auto-assign.`;
            } else {
                tables.forEach(t => t.classList.remove("selected"));
                table.classList.add("selected");
                tableInput.value = tableId;
                tableBadge.classList.add("table-chosen");
                tableBadge.innerHTML = `<i data-lucide="check-circle-2"></i> Reserved: ${tableDesc}`;
            }

            if (typeof lucide !== "undefined") {
                lucide.createIcons();
            }
        });
    });

    // Capacity filter trigger
    filterTablesByCapacity();
});

// MENU PRE-ORDER SIMULATOR DYNAMIC ACTIONS
let selectedPreorders = [];

window.triggerAddToReservation = function(itemName) {
    if (!selectedPreorders.includes(itemName)) {
        selectedPreorders.push(itemName);
    }
    
    updatePreorderField();
    
    // Smooth scroll down to booking form and highlight it
    const bookingForm = document.getElementById("reservation");
    const preorderField = document.getElementById("book-preorder");
    
    if (bookingForm) {
        bookingForm.scrollIntoView({ behavior: "smooth" });
        preorderField.style.borderColor = "var(--color-gold)";
        preorderField.style.boxShadow = "0 0 10px var(--color-gold-glow)";
        setTimeout(() => {
            preorderField.style.borderColor = "";
            preorderField.style.boxShadow = "";
        }, 1500);
    }
};

window.clearPreorders = function() {
    selectedPreorders = [];
    updatePreorderField();
};

function updatePreorderField() {
    const preorderInput = document.getElementById("book-preorder");
    const clearBtn = document.getElementById("clear-preorder-btn");
    
    if (selectedPreorders.length > 0) {
        preorderInput.value = selectedPreorders.join(", ");
        clearBtn.style.display = "block";
    } else {
        preorderInput.value = "";
        clearBtn.style.display = "none";
    }
}

// CAPACITY SEATING LOGIC
window.filterTablesByCapacity = function() {
    const guestSelect = document.getElementById("book-guests");
    if (!guestSelect) return;
    
    const guestCount = parseInt(guestSelect.value);
    const tables = document.querySelectorAll("#interactive-tables-grid .table-element");
    const currentSelectedTable = document.querySelector("#interactive-tables-grid .table-element.selected");

    tables.forEach(table => {
        const capacity = parseInt(table.getAttribute("data-capacity"));
        
        // Fades out tables that are too small for the requested guest number
        if (capacity < guestCount) {
            table.classList.add("filtered-out");
            table.classList.remove("selected");
        } else {
            table.classList.remove("filtered-out");
        }
    });

    // Check if previously selected table is now filtered out. If so, reset choice.
    if (currentSelectedTable && currentSelectedTable.classList.contains("filtered-out")) {
        const tableInput = document.getElementById("selected-table-input");
        const tableBadge = document.getElementById("booking-selected-table-badge");
        
        tableInput.value = "";
        tableBadge.classList.remove("table-chosen");
        tableBadge.innerHTML = `<i data-lucide="info"></i> Selection reset. Choose T1-T5 or let us auto-assign.`;
        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }
};

// SIMULATED BOOKING FORM SUBMISSION
window.handleReservationSubmit = function(e) {
    e.preventDefault();

    const name = document.getElementById("book-name").value;
    const phone = document.getElementById("book-phone").value;
    const date = document.getElementById("book-date").value;
    const time = document.getElementById("book-time").value;
    const guests = document.getElementById("book-guests").value;
    let selectedTableId = document.getElementById("selected-table-input").value;
    
    // Auto-assign best available table matching capacity if none chosen
    if (!selectedTableId) {
        const availableTables = Array.from(document.querySelectorAll("#interactive-tables-grid .table-element.available:not(.filtered-out):not(.occupied)"));
        if (availableTables.length > 0) {
            // Select first table that fits capacity
            availableTables.sort((a,b) => parseInt(a.getAttribute("data-capacity")) - parseInt(b.getAttribute("data-capacity")));
            const assignedTable = availableTables[0];
            selectedTableId = assignedTable.getAttribute("data-table-id");
            assignedTable.classList.add("selected");
            document.getElementById("selected-table-input").value = selectedTableId;
        } else {
            alert("We are fully booked for tables of this size at this moment. Please choose another guest size or time!");
            return;
        }
    }

    // Fetch table metadata
    const tableEl = document.querySelector(`.table-element[data-table-id="${selectedTableId}"]`);
    const capacity = tableEl.getAttribute("data-capacity");
    let tableString = `Table T${selectedTableId} (${capacity} Seats`;
    if (tableEl.classList.contains("window-seat")) tableString += `, Window Seat`;
    if (tableEl.classList.contains("family-booth")) tableString += `, Sofa Booth`;
    if (tableEl.classList.contains("royal-cabin")) tableString += `, Royal Cabin`;
    tableString += `)`;

    // Populate Receipt Modal fields
    document.getElementById("receipt-name").textContent = name;
    
    // Format Date string beautifully
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
        weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
    });
    
    // Convert 24hr time to 12hr time format
    const [hrs, mins] = time.split(":");
    const ampm = parseInt(hrs) >= 12 ? 'PM' : 'AM';
    const hr12 = parseInt(hrs) % 12 || 12;
    const formattedTime = `${hr12}:${mins} ${ampm}`;

    document.getElementById("receipt-datetime").textContent = `${formattedDate} at ${formattedTime}`;
    document.getElementById("receipt-table").textContent = tableString;
    document.getElementById("receipt-guests").textContent = `${guests} ${parseInt(guests) === 1 ? 'Guest' : 'Guests'}`;
    
    const preorderRow = document.getElementById("receipt-preorder-row");
    const preorderVal = document.getElementById("receipt-preorder");
    if (selectedPreorders.length > 0) {
        preorderRow.style.display = "flex";
        preorderVal.textContent = selectedPreorders.join(", ");
    } else {
        preorderRow.style.display = "none";
    }

    // Open success modal
    document.getElementById("booking-success-modal").classList.add("active");

    // Persist the seat as booked (Occupied state)
    tableEl.classList.remove("selected");
    tableEl.classList.remove("available");
    tableEl.classList.add("occupied");
    tableEl.style.pointerEvents = "none";

    // Clear form inputs
    document.getElementById("table-reservation-form").reset();
    document.getElementById("selected-table-input").value = "";
    selectedPreorders = [];
    updatePreorderField();
    
    const tableBadge = document.getElementById("booking-selected-table-badge");
    tableBadge.classList.remove("table-chosen");
    tableBadge.innerHTML = `<i data-lucide="info"></i> No table chosen yet. Choose T1-T5 on the layout map or let us auto-assign.`;
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
};

window.closeSuccessModal = function() {
    document.getElementById("booking-success-modal").classList.remove("active");
};

// SIMULATED USER REVIEWS WALL SUBMISSION
window.handleReviewSubmit = function(e) {
    e.preventDefault();

    const name = document.getElementById("review-name").value;
    const rating = parseInt(document.getElementById("review-stars-value").value);
    const content = document.getElementById("review-text").value;
    const reviewsList = document.getElementById("reviews-list-container");

    // Extract initials for the reviewer avatar badge
    const initials = name.split(" ")
                         .map(n => n[0])
                         .slice(0, 2)
                         .join("")
                         .toUpperCase();

    // Create review card
    const reviewCard = document.createElement("div");
    reviewCard.className = "review-card animate-zoom-in";
    reviewCard.style.borderLeft = "2px solid var(--color-gold)";

    // Star icon rendering
    let starsHtml = "";
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            starsHtml += `<i data-lucide="star" style="fill: var(--color-gold);"></i>`;
        } else {
            starsHtml += `<i data-lucide="star" style="color: rgba(255,255,255,0.15);"></i>`;
        }
    }

    reviewCard.innerHTML = `
        <div class="review-header">
            <div class="reviewer-avatar" style="background-color: var(--color-gold); color: var(--bg-primary);">${initials}</div>
            <div class="reviewer-info">
                <h4 class="reviewer-name">${name}</h4>
                <span class="reviewer-badge"><i data-lucide="check"></i> Verified Patron</span>
            </div>
            <div class="review-rating">
                ${starsHtml}
            </div>
        </div>
        <p class="review-content">${content}</p>
        <span class="review-date">Reviewed Just now</span>
    `;

    // Prepend to review list with transition
    reviewsList.insertBefore(reviewCard, reviewsList.firstChild);
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // Scroll slightly to let them see their post
    reviewCard.scrollIntoView({ behavior: "smooth", block: "nearest" });

    // Reset Form fields
    document.getElementById("live-review-form").reset();
    
    // Reset star picker styling back to 5 stars
    const starPicker = document.getElementById("star-picker");
    const pickerStars = starPicker.querySelectorAll(".picker-star");
    document.getElementById("review-stars-value").value = "5";
    pickerStars.forEach(s => s.classList.add("active"));
};
