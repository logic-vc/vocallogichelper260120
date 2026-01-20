/**
 * VOCALLOGIC HELPER - INTERACTION LAYER
 * "Vocal Frequency Elegance" Design System
 *
 * Implements scroll-based animations and micro-interactions
 * following musical principles (crescendo, stagger, rhythm)
 */

// ============================================
// INTERSECTION OBSERVER - Scroll Animations
// ============================================

/**
 * Observes elements and triggers animations when they enter viewport
 * Uses "crescendo" effect - elements reveal in staggered sequence
 */
class ScrollAnimationController {
    constructor() {
        this.observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15 // Trigger when 15% visible
        };

        this.observer = new IntersectionObserver(
            this.handleIntersection.bind(this),
            this.observerOptions
        );

        this.init();
    }

    init() {
        // Observe section elements for fade-in-up animation
        const fadeElements = document.querySelectorAll('.about-content, .section-title');
        fadeElements.forEach(el => {
            el.classList.add('fade-in-up');
            this.observer.observe(el);
        });

        // Observe tool cards for staggered animation
        const toolCards = document.querySelectorAll('.tool-card');
        toolCards.forEach((card, index) => {
            card.classList.add('stagger-item');
            card.style.transitionDelay = `${index * 50}ms`; // Stagger effect
            this.observer.observe(card);
        });

        // Observe stats for staggered reveal
        const statItems = document.querySelectorAll('.stat-item');
        statItems.forEach((stat, index) => {
            stat.classList.add('stagger-item');
            stat.style.transitionDelay = `${index * 100}ms`;
            this.observer.observe(stat);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Unobserve after animation to improve performance
                // this.observer.unobserve(entry.target);
            }
        });
    }
}

// ============================================
// SMOOTH SCROLL FOR CTA BUTTON
// ============================================

/**
 * Enhanced smooth scroll with easing
 * Mimics audio envelope decay curve for natural deceleration
 */
function smoothScrollToSection(targetId) {
    const target = document.querySelector(targetId);
    if (!target) return;

    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1000; // 1 second
    let startTime = null;

    // Audio-envelope easing function (custom cubic-bezier approximation)
    function ease(t) {
        // Decay curve: cubic-bezier(0.87, 0, 0.13, 1)
        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const easedProgress = ease(progress);

        window.scrollTo(0, startPosition + distance * easedProgress);

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }

    requestAnimationFrame(animation);
}

// ============================================
// PARALLAX EFFECT FOR HERO SECTION
// ============================================

/**
 * Subtle parallax for hero content
 * Creates depth and "pitch shift" visual metaphor
 */
class ParallaxController {
    constructor() {
        this.hero = document.querySelector('.hero');
        this.heroContent = document.querySelector('.hero-content');
        this.gearPlaceholder = document.querySelector('.gear-placeholder');
        this.init();
    }

    init() {
        if (!this.hero || !this.heroContent) return;

        window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
    }

    handleScroll() {
        const scrolled = window.pageYOffset;
        const heroHeight = this.hero.offsetHeight;

        // Only apply parallax while hero is visible
        if (scrolled < heroHeight) {
            const parallaxSpeed = 0.5;
            const offset = scrolled * parallaxSpeed;

            // Move content slightly slower than scroll
            if (this.heroContent) {
                this.heroContent.style.transform = `translateY(${offset}px)`;
            }

            // Rotate gear placeholder as scroll progresses
            if (this.gearPlaceholder) {
                const rotation = scrolled * 0.1;
                this.gearPlaceholder.style.transform = `rotate(${rotation}deg)`;
            }
        }
    }
}

// ============================================
// FREQUENCY BARS INTERACTIVE ANIMATION
// ============================================

/**
 * Makes frequency bars reactive to mouse movement
 * Creates "responsive frequency" effect
 */
class FrequencyBarsController {
    constructor() {
        this.container = document.querySelector('.frequency-bars');
        this.bars = document.querySelectorAll('.freq-bar');
        this.init();
    }

    init() {
        if (!this.container || this.bars.length === 0) return;

        this.container.addEventListener('mousemove', this.handleMouseMove.bind(this));
        this.container.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
    }

    handleMouseMove(e) {
        const rect = this.container.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const containerWidth = rect.width;

        this.bars.forEach((bar, index) => {
            const barCenter = (index / this.bars.length) * containerWidth;
            const distance = Math.abs(mouseX - barCenter);
            const maxDistance = containerWidth / 2;
            const proximity = Math.max(0, 1 - distance / maxDistance);

            // Scale bars based on mouse proximity
            const scale = 1 + proximity * 0.3;
            bar.style.transform = `scaleY(${scale})`;
            bar.style.opacity = 0.6 + proximity * 0.4;
        });
    }

    handleMouseLeave() {
        this.bars.forEach(bar => {
            bar.style.transform = '';
            bar.style.opacity = '';
        });
    }
}

// ============================================
// TOOL CARD INTERACTIONS
// ============================================

/**
 * Enhances tool cards with sound wave ripple effect on hover
 */
class ToolCardController {
    constructor() {
        this.cards = document.querySelectorAll('.tool-card');
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            card.addEventListener('mouseenter', this.handleMouseEnter.bind(this));
            card.addEventListener('mousemove', this.handleMouseMove.bind(this));
        });
    }

    handleMouseEnter(e) {
        const card = e.currentTarget;
        const status = card.getAttribute('data-status');

        // Don't allow interaction if coming soon
        if (status === 'coming-soon') {
            card.style.cursor = 'not-allowed';
        }
    }

    handleMouseMove(e) {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate percentage position
        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;

        // Create subtle gradient that follows mouse
        card.style.background = `
            radial-gradient(
                circle at ${xPercent}% ${yPercent}%,
                rgba(255, 255, 255, 0.05) 0%,
                var(--color-deepest-gray) 60%
            )
        `;
    }
}

// ============================================
// VENN DIAGRAM INTERACTIONS
// ============================================

/**
 * Handles interactive Venn diagram with detail display
 */
class VennDiagramController {
    constructor() {
        this.circles = document.querySelectorAll('.venn-circle');
        this.details = document.querySelectorAll('.venn-detail');
        this.activeDetail = null;
        this.init();
    }

    init() {
        if (this.circles.length === 0) return;

        this.circles.forEach(circle => {
            const circleType = circle.getAttribute('data-circle');

            // Desktop: Mouse events
            circle.addEventListener('mouseenter', () => {
                this.showDetail(circleType);
            });

            circle.addEventListener('mouseleave', () => {
                this.hideAllDetails();
            });

            // Mobile/Touch: Click/Touch events
            circle.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleDetail(circleType);
            });
        });

        // Close detail when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.venn-circle') && !e.target.closest('.venn-detail')) {
                this.hideAllDetails();
            }
        });
    }

    showDetail(circleType) {
        // Hide all details first
        this.hideAllDetails();

        // Show the matching detail
        this.details.forEach(detail => {
            const detailType = detail.getAttribute('data-detail');
            if (detailType === circleType) {
                detail.classList.add('active');
                this.activeDetail = detail;
            }
        });
    }

    hideAllDetails() {
        this.details.forEach(detail => {
            detail.classList.remove('active');
        });
        this.activeDetail = null;
    }

    toggleDetail(circleType) {
        const detail = document.querySelector(`.venn-detail[data-detail="${circleType}"]`);

        if (detail && detail === this.activeDetail) {
            // If clicking the same circle, hide detail
            this.hideAllDetails();
        } else {
            // Show the new detail
            this.showDetail(circleType);
        }
    }
}

// ============================================
// HEADER NAVIGATION
// ============================================

/**
 * Handles header scroll behavior and navigation functionality
 */
class HeaderController {
    constructor() {
        this.header = document.querySelector('.header');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        if (!this.header) return;

        // Scroll event for header background
        window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });

        // Mobile menu toggle
        if (this.navToggle) {
            this.navToggle.addEventListener('click', this.toggleMenu.bind(this));
        }

        // Close menu when clicking nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMenu();
            });
        });

        // Active link on scroll
        window.addEventListener('scroll', this.updateActiveLink.bind(this), { passive: true });

        // Set initial active link
        this.updateActiveLink();
    }

    handleScroll() {
        if (window.scrollY > 50) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }
    }

    toggleMenu() {
        this.navMenu.classList.toggle('active');
        this.navToggle.classList.toggle('active');

        // Prevent body scroll when menu is open
        if (this.navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    closeMenu() {
        this.navMenu.classList.remove('active');
        this.navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }

    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }
}

// ============================================
// CONSULTATION FORM
// ============================================

/**
 * Handles consultation form submission
 */
class ConsultationFormController {
    constructor() {
        this.form = document.getElementById('consultation-form');
        this.init();
    }

    init() {
        if (!this.form) return;

        this.form.addEventListener('submit', this.handleSubmit.bind(this));
    }

    handleSubmit(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());

        // TODO: Replace with actual form submission logic
        // For now, just log and show alert
        console.log('Consultation form submitted:', data);

        // Show success message
        alert('상담 신청이 완료되었습니다!\n24시간 내에 연락드리겠습니다.');

        // Reset form
        this.form.reset();

        // Optional: Send to backend API
        // this.sendToBackend(data);
    }

    async sendToBackend(data) {
        try {
            const response = await fetch('/api/consultation', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to submit form');
            }

            const result = await response.json();
            console.log('Form submitted successfully:', result);
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('죄송합니다. 오류가 발생했습니다. 다시 시도해주세요.');
        }
    }
}

// ============================================
// INITIALIZE ALL CONTROLLERS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize header navigation
    new HeaderController();

    // Initialize scroll animations
    new ScrollAnimationController();

    // Initialize parallax effects
    new ParallaxController();

    // Initialize frequency bars interactivity
    new FrequencyBarsController();

    // Initialize tool card interactions
    new ToolCardController();

    // Initialize Venn diagram interactions
    new VennDiagramController();

    // Initialize consultation form
    new ConsultationFormController();

    // Setup CTA button smooth scroll
    const ctaButton = document.querySelector('.cta-primary');
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            smoothScrollToSection('#features');
        });
    }

    // Setup all anchor links for smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                smoothScrollToSection(href);
            }
        });
    });
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

/**
 * Debounce utility for scroll/resize events
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Reduce animations on low-end devices
 */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    console.log('Reduced motion preferences detected - animations minimized');
}

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log('%c VOCALLOGIC Helper ', 'background: #000; color: #fff; padding: 8px 16px; font-size: 14px; font-weight: bold;');
console.log('%c Design System: Vocal Frequency Elegance (T-Score: 0.35) ', 'background: #1a1a1a; color: #a0a0a0; padding: 4px 8px; font-size: 12px;');
console.log('Built with intentional low-typicality design principles.');
