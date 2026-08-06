document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. LUXURY PRELOADER CONTROLLER WITH STATUS BAR ---
    const preloader = document.getElementById("preloader");
    const loaderBar = document.querySelector(".loader-bar");
    
    let loadProgress = 0;
    const progressInterval = setInterval(() => {
        loadProgress += 20;
        if(loaderBar) loaderBar.style.width = `${loadProgress}%`;
        
        if (loadProgress >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
                preloader.style.opacity = "0";
                setTimeout(() => preloader.style.display = "none", 600);
            }, 200);
        }
    }, 100);

    // --- 2. DARK/LIGHT LUXURY THEME PARAMETER TOGGLE ---
    const modeToggle = document.getElementById("dark-mode-toggle");
    const modeIcon = modeToggle.querySelector("i");
    
    if (localStorage.getItem("premium-theme") === "light") {
        document.body.setAttribute("data-theme", "light");
        modeIcon.className = "fas fa-moon";
    }

    modeToggle.addEventListener("click", () => {
        const currentTheme = document.body.getAttribute("data-theme");
        if (currentTheme === "light") {
            document.body.setAttribute("data-theme", "dark");
            modeIcon.className = "fas fa-sun";
            localStorage.setItem("premium-theme", "dark");
        } else {
            document.body.setAttribute("data-theme", "light");
            modeIcon.className = "fas fa-moon";
            localStorage.setItem("premium-theme", "light");
        }
    });

    // --- 3. HERO SECTION AGENCY-GRADE TYPEWRITER ENGINE ---
    const typewriterElement = document.getElementById("typewriter");
    const phrases = ["Printing Blueprint.", "Branding Identity.", "Stitching Suite."];
    let phraseIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function executeTypewriterLoop() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            characterIndex--;
            typeSpeed = 40; // Swift retraction speed
        } else {
            characterIndex++;
            typeSpeed = 120;
        }

        typewriterElement.textContent = currentPhrase.substring(0, characterIndex);

        if (!isDeleting && characterIndex === currentPhrase.length) {
            typeSpeed = 2000; // Hold full phrase view
            isDeleting = true;
        } else if (isDeleting && characterIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 400; // Rest period before next word deployment
        }

        setTimeout(executeTypewriterLoop, typeSpeed);
    }
    if (typewriterElement) executeTypewriterLoop();

    // --- 4. ADVANCED SCROLL-REVEAL OBSERVATION HUB ---
    const targetRevealElements = document.querySelectorAll(
        ".reveal-slide-up, .reveal-slide-left, .reveal-slide-right, .reveal-zoom"
    );
    
    const viewportObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-active");
                
                // Trigger sequential staggered children execution loops if existing
                if(entry.target.classList.contains("sequential-reveal")) {
                    const children = entry.target.children;
                    Array.from(children).forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add("reveal-active");
                        }, index * 150);
                    });
                }

                // If element holds counter properties, run counter logic
                if (entry.target.querySelector(".counter")) {
                    runPremiumCounter(entry.target.querySelector(".counter"));
                } else if (entry.target.classList.contains("counter")) {
                    runPremiumCounter(entry.target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    targetRevealElements.forEach(element => viewportObserver.observe(element));

    // Monitor container elements that handle staggered lists
    const sequentialContainers = document.querySelectorAll(".sequential-reveal");
    sequentialContainers.forEach(container => {
        Array.from(container.children).forEach(child => {
            child.classList.add("reveal-slide-up");
        });
        viewportObserver.observe(container);
    });

    function runPremiumCounter(counterElement) {
        const finalTargetValue = +counterElement.getAttribute("data-target");
        const animationIncrement = finalTargetValue / 50; // Smooth scaling curve duration
        
        const processCount = () => {
            const currentDisplayedValue = +counterElement.innerText.replace(/,/g, '');
            if (currentDisplayedValue < finalTargetValue) {
                counterElement.innerText = Math.ceil(currentDisplayedValue + animationIncrement).toLocaleString();
                setTimeout(processCount, 25);
            } else {
                counterElement.innerText = finalTargetValue.toLocaleString() + "+";
            }
        };
        processCount();
    }

    // --- 5. MICRO-INTERACTION: DYNAMIC CARD MOUSE GLOW DIRECTIONAL MATRIX ---
    const interactiveCards = document.querySelectorAll(".interactive-card");
    interactiveCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const boundingDimensions = card.getBoundingClientRect();
            const relativeX = e.clientX - boundingDimensions.left;
            const relativeY = e.clientY - boundingDimensions.top;
            
            card.style.setProperty("--mouse-x", `${relativeX}px`);
            card.style.setProperty("--mouse-y", `${relativeY}px`);
        });
    });

    // --- 6. MASONRY GALLERY FILTERING CODE PATH ---
    const filtersList = document.querySelectorAll(".filter-btn");
    const portfolioGridItems = document.querySelectorAll(".portfolio-item");

    filtersList.forEach(buttonNode => {
        buttonNode.addEventListener("click", () => {
            filtersList.forEach(btn => btn.classList.remove("active"));
            buttonNode.classList.add("active");

            const targetedCategory = buttonNode.getAttribute("data-filter");

            portfolioGridItems.forEach(item => {
                item.style.transition = "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
                if (targetedCategory === "all" || item.getAttribute("data-category") === targetedCategory) {
                    item.style.display = "flex";
                    setTimeout(() => {
                        item.style.opacity = "1";
                        item.style.transform = "scale(1)";
                    }, 50);
                } else {
                    item.style.opacity = "0";
                    item.style.transform = "scale(0.85)";
                    setTimeout(() => item.style.display = "none", 400);
                }
            });
        });
    });

    // --- 7. IMMERSIVE LIGHTBOX FUNCTIONALITY ---
    const lightboxContainer = document.getElementById("lightbox-modal");
    const lightboxImageNode = document.getElementById("lightbox-img");
    const closeLightboxBtn = document.querySelector(".close-lightbox");

    document.querySelectorAll(".portfolio-hover-layer").forEach(layer => {
        layer.addEventListener("click", (e) => {
            const imageSourcePath = e.target.closest(".portfolio-media-box").querySelector("img").src;
            if(lightboxImageNode) {
                lightboxImageNode.src = imageSourcePath;
                lightboxContainer.style.display = "flex";
            }
        });
    });

    if(closeLightboxBtn) {
        closeLightboxBtn.addEventListener("click", () => lightboxContainer.style.display = "none");
        lightboxContainer.addEventListener("click", (e) => { if (e.target === lightboxContainer) lightboxContainer.style.display = "none"; });
    }

    // --- 8. LUXURY AUTO-PLAY TESTIMONIAL CAROUSEL ENGINE ---
    const trackCanvas = document.querySelector(".carousel-track-canvas");
    const slidesList = document.querySelectorAll(".luxury-carousel-slide");
    const leftNavBtn = document.getElementById("prev-luxury-slide");
    const rightNavBtn = document.getElementById("next-luxury-slide");
    
    let activeCarouselIndex = 0;
    let autoRotationTimer;

    function refreshCarouselPosition() {
        if(trackCanvas) {
            trackCanvas.style.transform = `translateX(-${activeCarouselIndex * 100}%)`;
        }
    }

    function triggerNextSlide() {
        activeCarouselIndex = (activeCarouselIndex === slidesList.length - 1) ? 0 : activeCarouselIndex + 1;
        refreshCarouselPosition();
    }

    if(rightNavBtn && leftNavBtn) {
        rightNavBtn.addEventListener("click", () => {
            clearInterval(autoRotationTimer);
            triggerNextSlide();
            initializeAutoRotation();
        });

        leftNavBtn.addEventListener("click", () => {
            clearInterval(autoRotationTimer);
            activeCarouselIndex = (activeCarouselIndex === 0) ? slidesList.length - 1 : activeCarouselIndex - 1;
            refreshCarouselPosition();
            initializeAutoRotation();
        });
    }

    function initializeAutoRotation() {
        autoRotationTimer = setInterval(triggerNextSlide, 6000);
    }
    if(slidesList.length > 0) initializeAutoRotation();

    // --- 9. STICKY NAV SCALE & SUMMIT RETURN BUTTON ---
    const topReturnBtn = document.getElementById("scroll-to-top-premium");
    const mainNavbarHeader = document.querySelector(".navbar");
    const navbarContainerBox = document.querySelector(".nav-container");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 250) {
            if(topReturnBtn) topReturnBtn.style.display = "flex";
            if(navbarContainerBox) navbarContainerBox.style.padding = "12px 32px";
        } else {
            if(topReturnBtn) topReturnBtn.style.display = "none";
            if(navbarContainerBox) navbarContainerBox.style.padding = "24px 32px";
        }
    });

    if(topReturnBtn) {
        topReturnBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // --- 10. MOBILE MOBILE NAVIGATION INTERFACE TOGGLE ---
    const mobileHamburgerBtn = document.querySelector(".hamburger");
    const navigationMenuContainer = document.querySelector(".nav-menu");
    
    if(mobileHamburgerBtn) {
        mobileHamburgerBtn.addEventListener("click", () => {
            mobileHamburgerBtn.classList.toggle("open");
            navigationMenuContainer.classList.toggle("open");
        });

        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                mobileHamburgerBtn.classList.remove("open");
                navigationMenuContainer.classList.remove("open");
            });
        });
    }

    // --- 11. AUTOMATIC CONTENT INGESTION FOR SERVICE CARDS ---
    document.querySelectorAll(".service-card").forEach(card => {
        card.addEventListener("click", () => {
            const parsedServiceName = card.querySelector("h3").innerText;
            const blueprintFormMessage = document.getElementById("message");
            
            if(blueprintFormMessage) {
                blueprintFormMessage.value = `Hello Production Team, I am writing to establish a consultation regarding your elite implementation services for "${parsedServiceName}". Please provide pricing variables and sample setups.`;
                document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
            }
        });
    });
});