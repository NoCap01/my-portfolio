// Modern Portfolio JavaScript with Advanced Animations

class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupLoadingScreen();
        this.setupThemeToggle();
        this.setupCustomCursor();
        this.setupNavigation();
        this.setupScrollAnimations();
        this.setupTypingAnimation();
        this.setupCounterAnimations();
        this.setupSkillsInteraction();
        this.setupFormHandling();
        this.setupParallaxEffects();
        this.setupIntersectionObserver();
    }

    // Loading Screen
    setupLoadingScreen() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const loadingScreen = document.querySelector('.loading-screen');
                if (loadingScreen) {
                    loadingScreen.classList.add('hidden');
                    setTimeout(() => {
                        loadingScreen.style.display = 'none';
                        this.startMainAnimations();
                    }, 500);
                }
            }, 2000);
        });
    }

    startMainAnimations() {
        // Animate hero elements
        this.animateHeroElements();
        // Start other animations
        this.setupScrollTriggerAnimations();
    }

    // Theme Toggle
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        const currentTheme = localStorage.getItem('theme') || 'dark';

        // Set initial theme
        document.documentElement.setAttribute('data-theme', currentTheme);

        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

                // Add click animation
                const slider = themeToggle.querySelector('.theme-slider');
                if (slider) {
                    slider.style.transform = 'scale(0.8)';

                    setTimeout(() => {
                        document.documentElement.setAttribute('data-theme', newTheme);
                        localStorage.setItem('theme', newTheme);
                        slider.style.transform = '';
                        this.createRippleEffect(themeToggle);
                    }, 100);
                }
            });

            // Add hover effects
            themeToggle.addEventListener('mouseenter', () => {
                themeToggle.style.transform = 'scale(1.05)';
            });

            themeToggle.addEventListener('mouseleave', () => {
                themeToggle.style.transform = 'scale(1)';
            });
        }
    }

    createRippleEffect(element) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(0, 212, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            top: 50%;
            left: 50%;
            width: 40px;
            height: 40px;
            margin-left: -20px;
            margin-top: -20px;
        `;

        element.style.position = 'relative';
        element.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);

        // Add ripple animation if not exists
        if (!document.querySelector('#rippleAnimation')) {
            const style = document.createElement('style');
            style.id = 'rippleAnimation';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Custom Cursor
    setupCustomCursor() {
        const cursor = document.querySelector('.cursor');
        const cursorFollower = document.querySelector('.cursor-follower');

        if (!cursor || !cursorFollower) return;

        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });

        // Smooth follower animation
        const animateFollower = () => {
            const speed = 0.1;
            followerX += (mouseX - followerX) * speed;
            followerY += (mouseY - followerY) * speed;

            cursorFollower.style.left = followerX + 'px';
            cursorFollower.style.top = followerY + 'px';

            requestAnimationFrame(animateFollower);
        };
        animateFollower();

        // Cursor interactions
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-category');

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursorFollower.style.transform = 'scale(1.5)';
            });

            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursorFollower.style.transform = 'scale(1)';
            });
        });
    }

    // Navigation
    setupNavigation() {
        const navbar = document.querySelector('.navbar');
        const menuToggle = document.getElementById('menuToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        const navLinks = document.querySelectorAll('.nav-link');
        const mobileLinks = document.querySelectorAll('.mobile-link');

        // Enhanced scroll effect
        let lastScrollY = 0;
        let ticking = false;

        const updateNavbar = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Auto-hide navbar on scroll down
            if (currentScrollY > lastScrollY && currentScrollY > 200) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }

            lastScrollY = currentScrollY;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateNavbar);
                ticking = true;
            }
        });

        // Mobile menu functionality
        const toggleMobileMenu = () => {
            const isActive = mobileMenu.classList.contains('active');
            if (isActive) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        };

        const openMobileMenu = () => {
            menuToggle.classList.add('active');
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Stagger animation for mobile links
            const links = mobileMenu.querySelectorAll('.mobile-link');
            links.forEach((link, index) => {
                link.style.opacity = '0';
                link.style.transform = 'translateX(-30px)';

                setTimeout(() => {
                    link.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                    link.style.opacity = '1';
                    link.style.transform = 'translateX(0)';
                }, index * 80);
            });
        };

        const closeMobileMenu = () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';

            // Reset mobile links
            const links = mobileMenu.querySelectorAll('.mobile-link');
            links.forEach(link => {
                link.style.transition = '';
                link.style.opacity = '';
                link.style.transform = '';
            });
        };

        // Event listeners
        if (menuToggle) {
            menuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleMobileMenu();
            });
        }

        // Close mobile menu on link click
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });

        // Close mobile menu on outside click
        document.addEventListener('click', (e) => {
            if (mobileMenu.classList.contains('active') &&
                !mobileMenu.contains(e.target) &&
                !menuToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // Enhanced desktop nav interactions
        navLinks.forEach(link => {
            // Magnetic effect
            link.addEventListener('mouseenter', () => {
                link.style.transform = 'translateY(-2px)';
            });

            link.addEventListener('mouseleave', () => {
                link.style.transform = 'translateY(0)';
            });

            // Click ripple effect
            link.addEventListener('click', (e) => {
                const rect = link.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const ripple = document.createElement('div');
                ripple.style.cssText = `
                    position: absolute;
                    left: ${x}px;
                    top: ${y}px;
                    width: 0;
                    height: 0;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    transform: translate(-50%, -50%);
                    animation: ripple 0.6s ease-out;
                    pointer-events: none;
                    z-index: 0;
                `;

                link.appendChild(ripple);
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Brand logo click
        const brandLogo = document.querySelector('.brand-logo');
        if (brandLogo) {
            brandLogo.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }

        // Active link highlighting
        this.setupActiveNavigation();

        // Setup floating WhatsApp button
        this.setupFloatingWhatsApp();
    }

    setupActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        const mobileLinks = document.querySelectorAll('.mobile-link');
        const allNavLinks = [...navLinks, ...mobileLinks];

        // Set initial active state
        navLinks.forEach(link => {
            if (link.getAttribute('href') === '#home') {
                link.classList.add('active');
            }
        });

        // Enhanced intersection observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');

                    // Update desktop nav links
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '-100px 0px -100px 0px'
        });

        sections.forEach(section => observer.observe(section));

        // Smooth scrolling for all nav links
        allNavLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const offsetTop = targetSection.offsetTop - navbarHeight - 20;

                    // Update active state immediately
                    if (navLinks.includes(link)) {
                        navLinks.forEach(l => l.classList.remove('active'));
                        link.classList.add('active');
                    }

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Typing Animation
    setupTypingAnimation() {
        const typingElement = document.querySelector('.typing-text');
        if (!typingElement) return;

        const texts = [
            'Mobile App Developer',
            'Flutter Developer',
            'Android Developer',
            'AI/ML Enthusiast',
            'UI/UX Designer'
        ];

        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        const type = () => {
            const currentText = texts[textIndex];

            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100;
            }

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        };

        type();
    }

    // Counter Animations
    setupCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number[data-target]');

        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-target'));
            if (isNaN(target)) return;

            const increment = target / 100;
            let current = 0;

            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    animateCounter(counter);
                    observer.unobserve(counter);
                }
            });
        });

        counters.forEach(counter => observer.observe(counter));
    }

    // Skills Interaction
    setupSkillsInteraction() {
        const categories = document.querySelectorAll('.skill-category');
        const skillGroups = document.querySelectorAll('.skills-group');

        categories.forEach(category => {
            category.addEventListener('click', () => {
                const targetCategory = category.getAttribute('data-category');

                // Update active category
                categories.forEach(cat => cat.classList.remove('active'));
                category.classList.add('active');

                // Show corresponding skills group
                skillGroups.forEach(group => {
                    group.classList.remove('active');
                    if (group.getAttribute('data-group') === targetCategory) {
                        group.classList.add('active');

                        // Animate skill bars
                        setTimeout(() => {
                            this.animateSkillBars(group);
                        }, 300);
                    }
                });
            });
        });

        // Animate initial skill bars
        setTimeout(() => {
            const activeGroup = document.querySelector('.skills-group.active');
            if (activeGroup) {
                this.animateSkillBars(activeGroup);
            }
        }, 1000);
    }

    animateSkillBars(group) {
        const skillBars = group.querySelectorAll('.skill-progress');

        skillBars.forEach((bar, index) => {
            setTimeout(() => {
                const level = bar.getAttribute('data-level');
                bar.style.width = level + '%';
            }, index * 200);
        });
    }

    // Scroll Animations
    setupScrollAnimations() {
        // Smooth scrolling for anchor links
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
    }

    // Intersection Observer for animations
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll(`
            .project-card,
            .skill-item,
            .education-item,
            .timeline-item,
            .contact-item,
            .text-block,
            .code-window
        `);

        animateElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(50px)';
            el.style.transition = `opacity 0.8s ease ${index * 0.1}s, transform 0.8s ease ${index * 0.1}s`;
            observer.observe(el);
        });

        // Add CSS for animate-in class
        const style = document.createElement('style');
        style.textContent = `
            .animate-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Scroll Trigger Animations
    setupScrollTriggerAnimations() {
        const sections = document.querySelectorAll('section');

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section-visible');

                    // Trigger specific animations based on section
                    const sectionId = entry.target.id;
                    this.triggerSectionAnimations(sectionId);
                }
            });
        }, {
            threshold: 0.2
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    triggerSectionAnimations(sectionId) {
        switch (sectionId) {
            case 'about':
                this.animateCodeWindow();
                break;
            case 'projects':
                this.animateProjectCards();
                break;
            case 'skills':
                this.animateSkillCategories();
                break;
        }
    }

    animateCodeWindow() {
        const codeLines = document.querySelectorAll('.code-line');
        codeLines.forEach((line, index) => {
            setTimeout(() => {
                line.style.opacity = '1';
                line.style.transform = 'translateX(0)';
            }, index * 200);
        });
    }

    animateProjectCards() {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.opacity = '1';
            }, index * 300);
        });
    }

    animateSkillCategories() {
        const categories = document.querySelectorAll('.skill-category');
        categories.forEach((category, index) => {
            setTimeout(() => {
                category.style.transform = 'translateY(0) scale(1)';
                category.style.opacity = '1';
            }, index * 150);
        });
    }

    // Hero Elements Animation
    animateHeroElements() {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroDescription = document.querySelector('.hero-description');
        const heroButtons = document.querySelector('.hero-buttons');
        const heroStats = document.querySelector('.hero-stats');

        // Animate title letters
        if (heroTitle) {
            const titleLines = heroTitle.querySelectorAll('.title-line');
            titleLines.forEach((line, index) => {
                setTimeout(() => {
                    line.style.opacity = '1';
                    line.style.transform = 'translateY(0)';
                }, index * 300);
            });
        }

        // Animate other elements
        const elements = [heroSubtitle, heroDescription, heroStats, heroButtons];
        elements.forEach((el, index) => {
            if (el) {
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, (index + 2) * 300);
            }
        });
    }

    // Parallax Effects
    setupParallaxEffects() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.floating-shapes .shape');

            parallaxElements.forEach((el, index) => {
                const speed = 0.5 + (index * 0.1);
                const yPos = -(scrolled * speed);
                el.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.1}deg)`;
            });
        });
    }

    // Form Handling with Web3Forms
    setupFormHandling() {
        const form = document.getElementById('contactForm');
        const submitBtn = document.getElementById('submitBtn');
        const formStatus = document.getElementById('formStatus');

        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleWeb3FormSubmission(form, submitBtn, formStatus);
        });

        // Clean Form Interactions
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach((input, index) => {
            // Skip hidden inputs
            if (input.type === 'hidden' || input.type === 'checkbox') return;

            const formGroup = input.parentElement;

            // Focus handling
            input.addEventListener('focus', () => {
                formGroup.classList.add('focused');
                formGroup.classList.remove('error');
            });

            input.addEventListener('blur', () => {
                if (!input.value.trim()) {
                    formGroup.classList.remove('focused');
                } else {
                    formGroup.classList.add('focused');
                }
                this.validateField(input);
            });

            // Real-time input handling
            input.addEventListener('input', () => {
                formGroup.classList.remove('error');

                if (input.value.trim()) {
                    formGroup.classList.add('focused');
                } else {
                    formGroup.classList.remove('focused');
                }
            });

            // Check initial state on page load
            if (input.value.trim()) {
                formGroup.classList.add('focused');
            }
        });
    }

    async handleWeb3FormSubmission(form, submitBtn, formStatus) {
        const formData = new FormData(form);

        // Validate form
        if (!this.validateForm(form)) {
            this.showFormStatus(formStatus, '⚠️ Please fill in all fields correctly', 'error');
            return;
        }

        // Show loading state
        this.setLoadingState(submitBtn, true);
        this.showFormStatus(formStatus, '📤 Sending your message...', 'info');

        try {
            // Submit to Web3Forms
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            // Check for success - Web3Forms returns success: true on successful submission
            if (response.ok && result.success === true) {
                // Show success message
                this.showFormStatus(formStatus, '✅ Message sent successfully! Thank you for reaching out. I\'ll get back to you within 24 hours.', 'success');

                // Reset form with animation
                this.resetFormWithAnimation(form);
            } else {
                // Handle Web3Forms error response
                const errorMessage = result.message || 'Form submission failed';
                throw new Error(errorMessage);
            }

        } catch (error) {
            console.error('Form submission failed:', error);

            // Show error message with fallback option
            this.showFormStatus(formStatus, '❌ Failed to send message. Please try again or contact me directly at abhishekjangir2225@gmail.com', 'error');

            // Fallback to mailto after a delay
            setTimeout(() => {
                const name = formData.get('name');
                const email = formData.get('email');
                const subject = formData.get('subject');
                const message = formData.get('message');

                this.fallbackToMailto(name, email, subject, message);
                this.showFormStatus(formStatus, '📧 Opening your email client as backup...', 'info');
            }, 3000);
        } finally {
            this.setLoadingState(submitBtn, false);
        }
    }

    validateForm(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(input) {
        const value = input.value.trim();
        const type = input.type;
        let isValid = true;

        // Remove previous error state
        input.parentElement.classList.remove('error');

        // Check if field is required and empty
        if (input.hasAttribute('required') && !value) {
            isValid = false;
        }

        // Email validation
        if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
            }
        }

        // Add error state if invalid
        if (!isValid) {
            input.parentElement.classList.add('error');
        }

        return isValid;
    }

    setLoadingState(button, isLoading) {
        if (isLoading) {
            button.disabled = true;
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            button.classList.add('loading');
        } else {
            button.disabled = false;
            button.innerHTML = '<span class="btn-text">Send Message</span><i class="fas fa-paper-plane btn-icon"></i><div class="btn-loader"><i class="fas fa-spinner fa-spin"></i></div>';
            button.classList.remove('loading');
        }
    }

    showFormStatus(statusElement, message, type) {
        if (!statusElement) return;

        statusElement.textContent = message;
        statusElement.className = `form-status ${type}`;
        statusElement.style.display = 'block';
        statusElement.style.opacity = '0';
        statusElement.style.transform = 'translateY(10px)';

        // Animate in
        setTimeout(() => {
            statusElement.style.opacity = '1';
            statusElement.style.transform = 'translateY(0)';
        }, 100);

        // Auto hide success/info messages after 5 seconds
        if (type === 'success' || type === 'info') {
            setTimeout(() => {
                statusElement.style.opacity = '0';
                statusElement.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    statusElement.style.display = 'none';
                }, 300);
            }, 5000);
        }
    }

    resetFormWithAnimation(form) {
        const inputs = form.querySelectorAll('input, textarea');

        inputs.forEach((input, index) => {
            setTimeout(() => {
                input.value = '';
                input.parentElement.classList.remove('focused', 'error');

                // Add reset animation
                input.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    input.style.transform = 'scale(1)';
                }, 200);
            }, index * 100);
        });
    }

    fallbackToMailto(name, email, subject, message) {
        const mailtoSubject = encodeURIComponent(subject || 'Contact from Portfolio');
        const mailtoBody = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        const mailtoLink = `mailto:abhishekjangir2225@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

        window.open(mailtoLink);
    }



    // Floating WhatsApp Button
    setupFloatingWhatsApp() {
        const floatingWhatsApp = document.getElementById('floatingWhatsApp');

        if (floatingWhatsApp) {
            floatingWhatsApp.addEventListener('click', () => {
                const phoneNumber = '918905651001';
                const message = encodeURIComponent('Hi Abhishek! I found your portfolio and would like to connect with you.');
                const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

                // Add click animation
                floatingWhatsApp.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    floatingWhatsApp.style.transform = 'scale(1)';
                    window.open(whatsappURL, '_blank');
                }, 150);
            });

            // Show/hide based on scroll position
            window.addEventListener('scroll', () => {
                const currentScrollY = window.scrollY;

                if (currentScrollY > 300) {
                    floatingWhatsApp.style.opacity = '1';
                    floatingWhatsApp.style.visibility = 'visible';
                } else {
                    floatingWhatsApp.style.opacity = '0';
                    floatingWhatsApp.style.visibility = 'hidden';
                }
            });

            // Initial state
            floatingWhatsApp.style.opacity = '0';
            floatingWhatsApp.style.visibility = 'hidden';
        }
    }
}

// Particle System Class
class ParticleSystem {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: 0, y: 0 };

        this.init();
    }

    init() {
        // Add canvas to hero section
        const hero = document.querySelector('.hero');
        if (hero) {
            this.canvas.style.position = 'absolute';
            this.canvas.style.top = '0';
            this.canvas.style.left = '0';
            this.canvas.style.width = '100%';
            this.canvas.style.height = '100%';
            this.canvas.style.pointerEvents = 'none';
            this.canvas.style.zIndex = '1';
            hero.appendChild(this.canvas);
        }

        this.resize();
        this.createParticles();
        this.animate();

        // Event listeners
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 15000);

        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;

            // Mouse interaction
            const dx = this.mouse.x - particle.x;
            const dy = this.mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                const force = (100 - distance) / 100;
                particle.vx -= (dx / distance) * force * 0.01;
                particle.vy -= (dy / distance) * force * 0.01;
            }

            // Apply friction
            particle.vx *= 0.99;
            particle.vy *= 0.99;

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(0, 212, 255, ${particle.opacity})`;
            this.ctx.fill();
        });

        // Draw connections
        this.drawConnections();

        requestAnimationFrame(() => this.animate());
    }

    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    const opacity = (100 - distance) / 100 * 0.2;
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            }
        }
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
    new ParticleSystem();
});

// Additional scroll effects
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    // Parallax for hero background
    const heroBackground = document.querySelector('.hero-bg');
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${rate}px)`;
    }
});

// Preload critical resources
const preloadResources = () => {
    const criticalResources = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap',
        'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
    ];

    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = resource;
        document.head.appendChild(link);
    });
};

preloadResources();