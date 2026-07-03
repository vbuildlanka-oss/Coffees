// ============================================
// NOIR ROAST - Lenis + GSAP Scroll Animations
// ============================================

// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {

    // --- PRELOADER ---
    const preloader = document.getElementById('preloader');
    preloader.classList.add('loading');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            initAnimations();
        }, 1800);
    });

    // Fallback if load event already fired
    if (document.readyState === 'complete') {
        setTimeout(() => {
            preloader.classList.add('hidden');
            initAnimations();
        }, 1800);
    }

    // --- CUSTOM CURSOR ---
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursor-follower');
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateCursor() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();


    // Hover effect on interactive elements
    const hoverElements = document.querySelectorAll('a, button, .collection-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursorFollower.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursorFollower.classList.remove('hover'));
    });

    // --- MOBILE MENU ---
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    // --- NAVIGATION SCROLL ---
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // --- LENIS SMOOTH SCROLL ---
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Integrate Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                lenis.scrollTo(target, { offset: -80 });
            }
        });
    });


    // --- TESTIMONIALS SLIDER ---
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    const testimonialBtns = document.querySelectorAll('.testimonial-nav-btn');
    let currentTestimonial = 0;
    let testimonialInterval;

    function showTestimonial(index) {
        testimonialItems.forEach(item => item.classList.remove('active'));
        testimonialBtns.forEach(btn => btn.classList.remove('active'));
        testimonialItems[index].classList.add('active');
        testimonialBtns[index].classList.add('active');
        currentTestimonial = index;
    }

    function nextTestimonial() {
        const next = (currentTestimonial + 1) % testimonialItems.length;
        showTestimonial(next);
    }

    testimonialBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            clearInterval(testimonialInterval);
            showTestimonial(parseInt(btn.dataset.index));
            testimonialInterval = setInterval(nextTestimonial, 5000);
        });
    });

    testimonialInterval = setInterval(nextTestimonial, 5000);

    // --- GSAP + SCROLLTRIGGER ANIMATIONS ---
    function initAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Animations
        const heroTl = gsap.timeline({ delay: 0.3 });
        
        heroTl
            .to('.hero-badge', {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out'
            })
            .to('.hero-title-word', {
                y: 0,
                opacity: 1,
                duration: 1.2,
                stagger: 0.1,
                ease: 'power4.out'
            }, '-=0.6')
            .to('.hero-subtitle', {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out'
            }, '-=0.6')
            .to('.hero-cta', {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out'
            }, '-=0.6')
            .to('.hero-scroll-indicator', {
                opacity: 1,
                duration: 1,
                ease: 'power2.out'
            }, '-=0.4');


        // Hero parallax on scroll
        gsap.to('.hero-bg', {
            yPercent: 30,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });

        gsap.to('.hero-content', {
            yPercent: -20,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: '60% top',
                scrub: 1
            }
        });

        // Reveal animations for sections
        const revealElements = document.querySelectorAll('.reveal-up');
        revealElements.forEach(el => {
            gsap.to(el, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    end: 'top 60%',
                    toggleActions: 'play none none none'
                }
            });
        });

        const revealTexts = document.querySelectorAll('.reveal-text');
        revealTexts.forEach(el => {
            gsap.to(el, {
                opacity: 1,
                y: 0,
                duration: 1.4,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        });

        const revealScales = document.querySelectorAll('.reveal-scale');
        revealScales.forEach(el => {
            gsap.to(el, {
                opacity: 1,
                scale: 1,
                duration: 1.4,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        });


        // Origin stats counter animation
        const stats = document.querySelectorAll('.origin-stat-number');
        stats.forEach(stat => {
            const target = parseInt(stat.textContent);
            gsap.fromTo(stat, 
                { textContent: 0 },
                {
                    textContent: target,
                    duration: 2,
                    ease: 'power2.out',
                    snap: { textContent: 1 },
                    scrollTrigger: {
                        trigger: stat,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        });

        // Collection cards stagger
        gsap.utils.toArray('.collection-card').forEach((card, i) => {
            gsap.to(card, {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: i * 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.collection-grid',
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // Ritual steps stagger animation
        gsap.utils.toArray('.ritual-step').forEach((step, i) => {
            gsap.from(step, {
                opacity: 0,
                y: 80,
                duration: 1,
                delay: i * 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.ritual-steps',
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // Marquee speed change on scroll
        gsap.to('.marquee-track', {
            x: '-=100',
            ease: 'none',
            scrollTrigger: {
                trigger: '.marquee-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 2
            }
        });

        // Section label animations
        gsap.utils.toArray('.section-label').forEach(label => {
            gsap.from(label, {
                opacity: 0,
                x: -30,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: label,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });

            gsap.from(label.querySelector('.section-label-line'), {
                width: 0,
                duration: 1.2,
                delay: 0.3,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: label,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        });


        // Visit section parallax image
        gsap.to('.visit-image', {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
                trigger: '.visit',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });

        // Footer reveal
        gsap.from('.footer-inner', {
            opacity: 0,
            y: 40,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 90%',
                toggleActions: 'play none none none'
            }
        });

        // Parallax on origin image
        gsap.to('.origin-image', {
            yPercent: -15,
            ease: 'none',
            scrollTrigger: {
                trigger: '.origin',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.5
            }
        });

        // Gold line in hero grows
        gsap.from('.hero-badge-line', {
            width: 0,
            duration: 1.5,
            delay: 0.5,
            ease: 'power3.out'
        });

    } // end initAnimations

}); // end DOMContentLoaded
