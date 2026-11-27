/* ==========================================================================
   PERSONAL PORTFOLIO - MAIN JAVASCRIPT & JQUERY INTERACTIONS
   ========================================================================== */

$(document).ready(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. PRELOADER ANIMATION
       ---------------------------------------------------------------------- */
    $(window).on('load', function () {
        setTimeout(function () {
            $('#preloader').addClass('loaded');
        }, 450);
    });

    // Fallback in case window load fires early
    setTimeout(function () {
        $('#preloader').addClass('loaded');
    }, 1500);

    /* ----------------------------------------------------------------------
       2. AUTOMATIC IMAGE PLACEHOLDER SWITCHER
       Agar siz HTML ichidagi <img> tegiga rasm manzilini (src="images/...")
       qo'ysangiz, placeholder avtomatik yashirinadi va rasmingiz ko'rinadi!
       ---------------------------------------------------------------------- */
    $('img').each(function () {
        const imgSrc = $(this).attr('src');
        if (imgSrc && imgSrc.trim() !== '') {
            $(this).removeClass('d-none');
            $(this).siblings('.image-placeholder-slot, .project-placeholder').addClass('d-none');
        }
    });

    /* ----------------------------------------------------------------------
       3. STICKY NAVBAR & ACTIVE LINK HIGHLIGHT ON SCROLL
       ---------------------------------------------------------------------- */
    const $header = $('#header');
    const $scrollTopBtn = $('#scrollTopBtn');
    const $sections = $('section');
    const $navLinks = $('.navbar-nav .nav-link');

    function handleScroll() {
        const scrollPos = $(window).scrollTop();

        // Sticky Header style
        if (scrollPos > 40) {
            $header.addClass('scrolled');
        } else {
            $header.removeClass('scrolled');
        }

        // Back to Top floating button visibility
        if (scrollPos > 400) {
            $scrollTopBtn.addClass('show');
        } else {
            $scrollTopBtn.removeClass('show');
        }

        // Active Navbar Link spy
        $sections.each(function () {
            const top = $(this).offset().top - 130;
            const bottom = top + $(this).outerHeight();
            const id = $(this).attr('id');

            if (scrollPos >= top && scrollPos < bottom) {
                $navLinks.removeClass('active');
                $('.navbar-nav .nav-link[href="#' + id + '"]').addClass('active');
            }
        });
    }

    $(window).on('scroll', handleScroll);
    handleScroll();

    // Smooth Scroll & Close Mobile Navbar on Link Click
    $('a[href^="#"]').on('click', function (e) {
        const targetId = $(this).attr('href');
        if (targetId.length > 1 && $(targetId).length) {
            e.preventDefault();
            const offsetTop = $(targetId).offset().top - 75;
            $('html, body').animate({ scrollTop: offsetTop }, 600);

            // Collapse mobile menu if open
            if ($('.navbar-collapse').hasClass('show')) {
                $('.navbar-toggler').trigger('click');
            }
        }
    });

    // Floating Back to Top Click
    $scrollTopBtn.on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 600);
    });

    /* ----------------------------------------------------------------------
       4. TYPING TEXT ANIMATION (HERO SECTION)
       Bu yerdagi so'zlarni o'zingizga moslab o'zgartirishingiz mumkin
       ---------------------------------------------------------------------- */
    const typingWords = [
        '[Frontend Developer]',
        'Web Designer',
        'UI/UX Enthusiast',
        'JavaScript Developer'
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const $typingElement = $('.typing-text');

    function typeEffect() {
        const currentWord = typingWords[wordIndex];
        
        if (isDeleting) {
            $typingElement.text(currentWord.substring(0, charIndex - 1));
            charIndex--;
        } else {
            $typingElement.text(currentWord.substring(0, charIndex + 1));
            charIndex++;
        }

        let typingSpeed = isDeleting ? 55 : 105;

        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 1800; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % typingWords.length;
            typingSpeed = 400;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    if ($typingElement.length) {
        setTimeout(typeEffect, 800);
    }

    /* ----------------------------------------------------------------------
       5. OWL CAROUSEL INITIALIZATION (MY PROJECTS)
       ---------------------------------------------------------------------- */
    if ($('.projects-carousel').length) {
        $('.projects-carousel').owlCarousel({
            loop: true,
            margin: 24,
            nav: true,
            dots: true,
            autoplay: true,
            autoplayTimeout: 4500,
            autoplayHoverPause: true,
            smartSpeed: 700,
            navText: [
                '<i class="fa-solid fa-arrow-left"></i>',
                '<i class="fa-solid fa-arrow-right"></i>'
            ],
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                1200: { items: 3 }
            }
        });
    }

    /* ----------------------------------------------------------------------
       6. SCROLL REVEAL & SKILL PROGRESS BAR ANIMATION
       ---------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const progressBars = document.querySelectorAll('.custom-progress .progress-bar');

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    };

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(function (el) {
        revealObserver.observe(el);
    });

    // Progress Bar Fill Animation on Scroll
    const skillObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetPercent = bar.getAttribute('data-percent');
                bar.style.width = targetPercent + '%';
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });

    progressBars.forEach(function (bar) {
        skillObserver.observe(bar);
    });

    /* ----------------------------------------------------------------------
       7. SUBTLE 3D TILT HOVER EFFECT FOR CARDS
       ---------------------------------------------------------------------- */
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', function () {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    /* ----------------------------------------------------------------------
       8. CONTACT FORM VALIDATION & INTERACTIVE SUBMISSION
       ---------------------------------------------------------------------- */
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();

        const name = $('#senderName').val().trim();
        const email = $('#senderEmail').val().trim();
        const message = $('#senderMessage').val().trim();
        const $feedback = $('#formFeedback');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        $feedback.removeClass('d-none success error');

        if (!name || !email || !message) {
            $feedback
                .addClass('error')
                .html('<i class="fa-solid fa-circle-exclamation me-2"></i>Iltimos, barcha maydonlarni to‘ldiring.');
            return;
        }

        if (!emailRegex.test(email)) {
            $feedback
                .addClass('error')
                .html('<i class="fa-solid fa-circle-exclamation me-2"></i>Iltimos, to‘g‘ri email manzilini kiriting.');
            return;
        }

        // Loading state on button
        const $btn = $('#submitBtn');
        const originalBtnHtml = $btn.html();
        $btn.prop('disabled', true).html('<span>Yuborilmoqda...</span><i class="fa-solid fa-spinner fa-spin ms-2"></i>');

        // Simulated front-end submission (Backend yoki Formspree ulash uchun README.md ga qarang)
        setTimeout(function () {
            $btn.prop('disabled', false).html(originalBtnHtml);
            $feedback
                .addClass('success')
                .html('<i class="fa-solid fa-circle-check me-2"></i>Rahmat, <strong>' + $('<div>').text(name).html() + '</strong>! Xabaringiz muvaffaqiyatli qabul qilindi.');
            $('#contactForm')[0].reset();
        }, 900);
    });

    /* ----------------------------------------------------------------------
       9. DYNAMIC FOOTER YEAR
       ---------------------------------------------------------------------- */
    $('#currentYear').text(new Date().getFullYear());
});
