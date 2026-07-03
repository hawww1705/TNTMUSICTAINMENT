document.addEventListener("DOMContentLoaded", () => {
    // ----------------------------------------------------
    // 1. Loading Screen & Fade-in Animations
    // ----------------------------------------------------
    const loadingScreen = document.getElementById("loading-screen");
    window.addEventListener("load", () => {
        setTimeout(() => {
            if (loadingScreen) {
                loadingScreen.style.opacity = "0";
                setTimeout(() => {
                    loadingScreen.style.display = "none";
                }, 800);
            }
        }, 1000);
    });

    // Fallback if load event takes too long
    setTimeout(() => {
        if (loadingScreen && loadingScreen.style.display !== "none") {
            loadingScreen.style.opacity = "0";
            setTimeout(() => {
                loadingScreen.style.display = "none";
            }, 800);
        }
    }, 4000);

    // ----------------------------------------------------
    // 2. Sticky Navbar & Mobile Menu
    // ----------------------------------------------------
    const navbar = document.querySelector(".navbar");
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const navLinksItems = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    if (hamburger) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navLinks.classList.toggle("active");
        });
    }

    navLinksItems.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });

    // ----------------------------------------------------
    // 3. Scroll Progress Indicator & Back to Top
    // ----------------------------------------------------
    const scrollProgress = document.getElementById("scroll-progress");
    const backToTopBtn = document.getElementById("btn-back-to-top");

    window.addEventListener("scroll", () => {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (totalHeight > 0) {
            const progress = (window.scrollY / totalHeight) * 100;
            scrollProgress.style.width = `${progress}%`;
        }

        if (window.scrollY > 300) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ----------------------------------------------------
    // 4. Floating Particles Canvas (Hero Section)
    // ----------------------------------------------------
    const heroCanvas = document.getElementById("hero-particles");
    if (heroCanvas) {
        const ctx = heroCanvas.getContext("2d");
        let particles = [];
        const particleCount = 60;

        function resizeHeroCanvas() {
            heroCanvas.width = heroCanvas.parentElement.clientWidth;
            heroCanvas.height = heroCanvas.parentElement.clientHeight;
        }
        resizeHeroCanvas();
        window.addEventListener("resize", resizeHeroCanvas);

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * heroCanvas.width;
                this.y = Math.random() * heroCanvas.height + heroCanvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedY = -(Math.random() * 0.8 + 0.3);
                this.speedX = Math.random() * 0.4 - 0.2;
                this.alpha = Math.random() * 0.5 + 0.2;
                this.life = Math.random() * 200 + 100;
                this.fade = 0.005;
            }

            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                this.alpha -= this.fade;
                if (this.alpha <= 0 || this.y < 0) {
                    this.reset();
                }
            }

            draw() {
                ctx.save();
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212, 175, 55, ${this.alpha})`;
                ctx.shadowBlur = 8;
                ctx.shadowColor = "#D4AF37";
                ctx.fill();
                ctx.restore();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
            // Scatter them initially across the full canvas height
            particles[i].y = Math.random() * heroCanvas.height;
        }

        function animateHeroParticles() {
            ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateHeroParticles);
        }
        animateHeroParticles();
    }

    // ----------------------------------------------------
    // 5. Scroll Reveals (Intersection Observer)
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll(".about-content, .about-image-wrapper, .coverage-info, .map-container, .contact-info, .contact-form-container");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ----------------------------------------------------
    // 6. Interactive Music Visualizer & Experience
    // ----------------------------------------------------
    const visCanvas = document.getElementById("music-visualizer");
    const triggers = document.querySelectorAll(".exp-trigger");
    const visualizerGlow = document.querySelector(".visualizer-glow");
    let activeMode = "none"; // 'none', 'orchestra', 'bigband'

    if (visCanvas) {
        const vCtx = visCanvas.getContext("2d");
        let width = visCanvas.width = visCanvas.parentElement.clientWidth;
        let height = visCanvas.height = 200;
        let animationId;
        let time = 0;

        window.addEventListener("resize", () => {
            width = visCanvas.width = visCanvas.parentElement.clientWidth;
        });

        // Simulating visualizer paths
        function drawVisualizer() {
            vCtx.clearRect(0, 0, width, height);
            time += 0.02;

            if (activeMode === "none") {
                // Flat/idle state: subtle golden line with small hums
                vCtx.beginPath();
                vCtx.lineWidth = 2;
                vCtx.strokeStyle = "rgba(212, 175, 55, 0.4)";
                vCtx.shadowBlur = 4;
                vCtx.shadowColor = "#D4AF37";
                
                for (let i = 0; i < width; i++) {
                    const sinVal = Math.sin(i * 0.01 + time);
                    const y = height / 2 + sinVal * 4 * Math.sin(time * 0.5);
                    if (i === 0) vCtx.moveTo(i, y);
                    else vCtx.lineTo(i, y);
                }
                vCtx.stroke();
            } 
            else if (activeMode === "orchestra") {
                // Elegant, smooth, flowing classical waves
                const waveCount = 3;
                const colors = [
                    "rgba(212, 175, 55, 0.6)",
                    "rgba(243, 229, 171, 0.4)",
                    "rgba(159, 126, 30, 0.3)"
                ];
                
                for (let w = 0; w < waveCount; w++) {
                    vCtx.beginPath();
                    vCtx.lineWidth = 1.5 + w * 0.5;
                    vCtx.strokeStyle = colors[w];
                    vCtx.shadowBlur = 8;
                    vCtx.shadowColor = "#D4AF37";

                    const freq = 0.005 + w * 0.002;
                    const amp = 30 + w * 10;
                    const speed = time * (1 + w * 0.2);

                    for (let i = 0; i < width; i++) {
                        const y = height / 2 + 
                                  Math.sin(i * freq + speed) * amp * Math.cos(i * 0.001 - time * 0.2);
                        if (i === 0) vCtx.moveTo(i, y);
                        else vCtx.lineTo(i, y);
                    }
                    vCtx.stroke();
                }
            } 
            else if (activeMode === "bigband") {
                // Energetic, rapid, brassy jazz pulses
                const barWidth = 6;
                const barGap = 4;
                const totalBars = Math.floor(width / (barWidth + barGap));
                
                vCtx.shadowBlur = 10;
                vCtx.shadowColor = "#D4AF37";

                for (let b = 0; b < totalBars; b++) {
                    const r = Math.sin(b * 0.15 + time * 2) * 0.5 + 0.5;
                    const barHeight = Math.pow(r, 2.5) * 80 + Math.random() * 15;
                    const x = b * (barWidth + barGap);
                    const y = height / 2 - barHeight / 2;

                    // Gradient color for dynamic visual representation
                    const grad = vCtx.createLinearGradient(x, y, x, y + barHeight);
                    grad.addColorStop(0, "#F3E5AB");
                    grad.addColorStop(0.5, "#D4AF37");
                    grad.addColorStop(1, "#9F7E1E");

                    vCtx.fillStyle = grad;
                    vCtx.fillRect(x, y, barWidth, barHeight);
                }
            }

            animationId = requestAnimationFrame(drawVisualizer);
        }
        drawVisualizer();

        // Control buttons logic
        triggers.forEach(btn => {
            btn.addEventListener("click", () => {
                const mode = btn.dataset.mode;

                if (btn.classList.contains("active")) {
                    btn.classList.remove("active");
                    activeMode = "none";
                    visualizerGlow.style.background = "radial-gradient(circle, rgba(212, 175, 55, 0.2) 0%, transparent 70%)";
                } else {
                    triggers.forEach(t => t.classList.remove("active"));
                    btn.classList.add("active");
                    activeMode = mode;

                    if (mode === "orchestra") {
                        visualizerGlow.style.background = "radial-gradient(circle, rgba(212, 175, 55, 0.45) 0%, transparent 60%)";
                    } else if (mode === "bigband") {
                        visualizerGlow.style.background = "radial-gradient(circle, rgba(243, 229, 171, 0.5) 0%, transparent 55%)";
                    }
                }
            });
        });
    }

    // ----------------------------------------------------
    // 7. Portfolio Filtering & Lightbox Viewer
    // ----------------------------------------------------
    const filterBtns = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");
    const lightbox = document.getElementById("portfolio-lightbox");
    const lightboxImg = lightbox ? lightbox.querySelector(".lightbox-img") : null;
    const lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;
    const lightboxTitle = lightbox ? lightbox.querySelector(".lightbox-title") : null;
    const lightboxCat = lightbox ? lightbox.querySelector(".lightbox-cat") : null;

    // Initial display
    portfolioItems.forEach(item => item.classList.add("show"));

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.dataset.filter;

            portfolioItems.forEach(item => {
                const category = item.dataset.category;
                if (filterValue === "all" || category === filterValue) {
                    item.classList.add("show");
                    item.style.display = "block";
                } else {
                    item.classList.remove("show");
                    item.style.display = "none";
                }
            });
        });
    });

    portfolioItems.forEach(item => {
        item.addEventListener("click", () => {
            if (lightbox) {
                const imgSrc = item.querySelector("img").src;
                const title = item.querySelector(".portfolio-title").textContent;
                const cat = item.querySelector(".portfolio-category").textContent;

                lightboxImg.src = imgSrc;
                lightboxTitle.textContent = title;
                lightboxCat.textContent = cat;
                lightbox.classList.add("active");
                document.body.style.overflow = "hidden"; // Prevent scrolling
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", () => {
            lightbox.classList.remove("active");
            document.body.style.overflow = "auto";
        });
    }

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove("active");
                document.body.style.overflow = "auto";
            }
        });
    }

    // ----------------------------------------------------
    // 8. Animated Counter Statistics
    // ----------------------------------------------------
    const statNumbers = document.querySelectorAll(".stat-number");
    let countersTriggered = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersTriggered) {
                countersTriggered = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.dataset.target, 10);
                    const suffix = stat.textContent.replace(/[0-9]/g, ""); // Keep +, %, etc.
                    let count = 0;
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // ~60fps

                    function updateCount() {
                        count += increment;
                        if (count < target) {
                            stat.textContent = Math.floor(count) + suffix;
                            requestAnimationFrame(updateCount);
                        } else {
                            stat.textContent = target + suffix;
                        }
                    }
                    updateCount();
                });
            }
        });
    }, {
        threshold: 0.5
    });

    const statsBar = document.querySelector(".stats-bar");
    if (statsBar) {
        statsObserver.observe(statsBar);
    }

    // ----------------------------------------------------
    // 9. Testimonial Slider
    // ----------------------------------------------------
    const testimonialSlider = document.querySelector(".testimonials-slider");
    const slides = document.querySelectorAll(".testimonial-slide");
    const prevBtn = document.getElementById("test-prev");
    const nextBtn = document.getElementById("test-next");
    let currentSlide = 0;
    const slideCount = slides.length;
    let autoSlideInterval;

    function showSlide(index) {
        if (index < 0) {
            currentSlide = slideCount - 1;
        } else if (index >= slideCount) {
            currentSlide = 0;
        } else {
            currentSlide = index;
        }
        
        if (testimonialSlider) {
            testimonialSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener("click", () => {
            showSlide(currentSlide - 1);
            resetAutoSlide();
        });

        nextBtn.addEventListener("click", () => {
            showSlide(currentSlide + 1);
            resetAutoSlide();
        });
        
        startAutoSlide();
    }

    // ----------------------------------------------------
    // 10. Contact Form WhatsApp Redirection
    // ----------------------------------------------------
    const contactForm = document.getElementById("tnt-contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("form-name").value.trim();
            const date = document.getElementById("form-date").value.trim();
            const type = document.getElementById("form-type").value.trim();
            const venue = document.getElementById("form-venue").value.trim();
            const message = document.getElementById("form-message").value.trim();

            if (!name || !date || !type || !venue) {
                alert("Please fill in all required fields.");
                return;
            }

            // Formatting message for WhatsApp
            const waNumber = "6281381444770";
            const textMsg = `Hello TNT MUSICTAINMENT Concierge,\n\nI would like to inquire about music entertainment services.\n\n*Details:*\n- *Name:* ${name}\n- *Event Date:* ${date}\n- *Event Type:* ${type}\n- *Venue:* ${venue}\n- *Message:* ${message || "-"}\n\nThank you!`;
            
            const encodedText = encodeURIComponent(textMsg);
            const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;

            window.open(waUrl, "_blank");
            contactForm.reset();
        });
    }

    // ----------------------------------------------------
    // 11. Floating WhatsApp Concierge
    // ----------------------------------------------------
    const concierge = document.querySelector(".wa-concierge");
    const conciergeTrigger = document.querySelector(".wa-trigger");
    const chatBox = document.querySelector(".wa-chat-box");
    const chatClose = document.querySelector(".wa-badge"); // Clicking the badge or box elsewhere toggles

    // Automatically display after 5 seconds
    setTimeout(() => {
        if (concierge) {
            concierge.style.display = "block";
            // Pulse anim or slide in is handled by CSS if needed, but simple show works
        }
    }, 5000);

    if (conciergeTrigger) {
        conciergeTrigger.addEventListener("click", (e) => {
            chatBox.classList.toggle("active");
            e.stopPropagation();
        });
    }

    document.addEventListener("click", (e) => {
        if (chatBox && chatBox.classList.contains("active") && !chatBox.contains(e.target) && !conciergeTrigger.contains(e.target)) {
            chatBox.classList.remove("active");
        }
    });

    const waChatBtn = document.querySelector(".wa-chat-btn");
    if (waChatBtn) {
        waChatBtn.addEventListener("click", () => {
            const welcomeMsg = "Welcome to TNT MUSICTAINMENT. I would like to consult about Orchestra/Big Band services for my event.";
            const encodedMsg = encodeURIComponent(welcomeMsg);
            window.open(`https://wa.me/6281381444770?text=${encodedMsg}`, "_blank");
        });
    }

    // ----------------------------------------------------
    // 12. BenchCode Dev Signature & Constellation Particle Background
    // ----------------------------------------------------
    const footerCanvas = document.getElementById("footer-particles");
    const signatureContainer = document.querySelector(".dev-signature-container");
    const easterEgg = document.querySelector(".dev-easter-egg");
    let hoverTimer;

    if (signatureContainer && easterEgg) {
        signatureContainer.addEventListener("mouseenter", () => {
            hoverTimer = setTimeout(() => {
                easterEgg.classList.add("active");
            }, 3000); // 3 seconds hover
        });

        signatureContainer.addEventListener("mouseleave", () => {
            clearTimeout(hoverTimer);
            easterEgg.classList.remove("active");
        });
    }

    if (footerCanvas) {
        const fCtx = footerCanvas.getContext("2d");
        let stars = [];
        let numStars = 40;

        function resizeFooterCanvas() {
            footerCanvas.width = footerCanvas.parentElement.clientWidth;
            footerCanvas.height = footerCanvas.parentElement.clientHeight;
        }
        resizeFooterCanvas();
        window.addEventListener("resize", resizeFooterCanvas);

        class Star {
            constructor() {
                this.x = Math.random() * footerCanvas.width;
                this.y = Math.random() * footerCanvas.height;
                this.size = Math.random() * 1.5 + 0.5;
                this.speedX = Math.random() * 0.2 - 0.1;
                this.speedY = Math.random() * 0.2 - 0.1;
                this.alpha = Math.random() * 0.5 + 0.3;
                this.glow = Math.random() * 0.02 + 0.005;
                this.glowDir = 1;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0 || this.x > footerCanvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > footerCanvas.height) this.speedY *= -1;

                this.alpha += this.glow * this.glowDir;
                if (this.alpha > 0.8) {
                    this.glowDir = -1;
                } else if (this.alpha < 0.2) {
                    this.glowDir = 1;
                }
            }

            draw() {
                fCtx.beginPath();
                fCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                fCtx.fillStyle = `rgba(212, 175, 55, ${this.alpha * 0.08})`; // Opacity only 5-8%
                fCtx.shadowBlur = 4;
                fCtx.shadowColor = "#D4AF37";
                fCtx.fill();
            }
        }

        for (let i = 0; i < numStars; i++) {
            stars.push(new Star());
        }

        function animateFooterCanvas() {
            fCtx.clearRect(0, 0, footerCanvas.width, footerCanvas.height);
            stars.forEach(star => {
                star.update();
                star.draw();
            });

            // Draw faint connection lines between nearby stars (constellation pattern)
            for (let i = 0; i < stars.length; i++) {
                for (let j = i + 1; j < stars.length; j++) {
                    const dist = Math.hypot(stars[i].x - stars[j].x, stars[i].y - stars[j].y);
                    if (dist < 100) {
                        const alpha = (1 - (dist / 100)) * 0.04; // Max 4% opacity to stay subtle (5-8% total)
                        fCtx.beginPath();
                        fCtx.moveTo(stars[i].x, stars[i].y);
                        fCtx.lineTo(stars[j].x, stars[j].y);
                        fCtx.strokeStyle = `rgba(200, 200, 200, ${alpha})`;
                        fCtx.lineWidth = 0.5;
                        fCtx.stroke();
                    }
                }
            }

            requestAnimationFrame(animateFooterCanvas);
        }
        animateFooterCanvas();
    }
});
