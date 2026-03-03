/* ================================================
   THE FAT WHALE — SCRIPT
   ================================================ */

(() => {
    'use strict';

    // -----------------------------------------------
    // Nav: become solid on scroll
    // -----------------------------------------------
    const nav = document.getElementById('nav');

    function updateNav() {
        nav.classList.toggle('is-scrolled', window.scrollY > 60);
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav(); // run once on load

    // -----------------------------------------------
    // Mobile menu toggle
    // -----------------------------------------------
    const hamburger   = document.querySelector('.nav-hamburger');
    const mobileMenu  = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    function setMenuOpen(open) {
        hamburger.classList.toggle('is-open', open);
        hamburger.setAttribute('aria-expanded', open);
        mobileMenu.classList.toggle('is-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    hamburger.addEventListener('click', () => {
        setMenuOpen(!hamburger.classList.contains('is-open'));
    });

    // Close when a nav link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    // Close on outside tap
    document.addEventListener('click', e => {
        if (
            mobileMenu.classList.contains('is-open') &&
            !mobileMenu.contains(e.target) &&
            !hamburger.contains(e.target)
        ) {
            setMenuOpen(false);
        }
    });

    // -----------------------------------------------
    // Smooth scroll — offset for fixed nav
    // -----------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const id = this.getAttribute('href');
            if (!id || id === '#') return;

            const target = document.querySelector(id);
            if (!target) return;

            e.preventDefault();

            const offset = nav.offsetHeight;
            const top    = target.getBoundingClientRect().top + window.scrollY - offset;

            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    // -----------------------------------------------
    // Scroll-reveal: fade-up elements
    // -----------------------------------------------
    const fadeEls = document.querySelectorAll('.fade-up');

    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold:  0.12,
            rootMargin: '0px 0px -50px 0px',
        }
    );

    // Stagger menu items slightly
    document.querySelectorAll('.menu-category').forEach(category => {
        const items = category.querySelectorAll('.menu-item');
        items.forEach((item, i) => {
            item.style.transitionDelay = `${i * 55}ms`;
        });
    });

    fadeEls.forEach(el => revealObserver.observe(el));

})();
