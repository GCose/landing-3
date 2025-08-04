/**===============================
 *  Function that handles custom cursor animation
 ================================*/
document.addEventListener('DOMContentLoaded', () => {
    // Custom cursor
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', function (e) {
        cursor.style.opacity = '1';
        cursorFollower.style.opacity = '1';

        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    });

    document.addEventListener('mouseleave', function () {
        cursor.style.opacity = '0';
        cursorFollower.style.opacity = '0';
    });

    const links = document.querySelectorAll('a, button, input, .header__toggle');

    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(0.5)';
            cursorFollower.style.borderColor = 'var(--primary-color)';
        });

        link.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorFollower.style.borderColor = 'var(--primary-color)';
        });
    });

    /**===============================
     *  Function that handles mobile menu toggle
     ================================*/
    const menuToggle = document.querySelector('.header__toggle');
    const mobileMenu = document.querySelector('.mobile__menu');
    const body = document.body;

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        body.classList.toggle('no-scroll');

        if (menuToggle.classList.contains('active')) {
            menuToggle.querySelector('span:first-child').style.transform = 'rotate(45deg) translate(6px, 6px)';
            menuToggle.querySelector('span:last-child').style.transform = 'rotate(-45deg) translate(1px, -1px)';
        } else {
            menuToggle.querySelector('span:first-child').style.transform = 'none';
            menuToggle.querySelector('span:last-child').style.transform = 'none';
        }
    });

    const mobileLinks = document.querySelectorAll('.mobile__link');

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            body.classList.remove('no-scroll');

            menuToggle.querySelector('span:first-child').style.transform = 'none';
            menuToggle.querySelector('span:last-child').style.transform = 'none';
        });
    });

    /**===============================
     *  Function that handles scroll animations and header state
     ================================*/
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;

        if (scrollPosition > 100) {
            header.style.padding = '1rem 0';
            header.style.backgroundColor = 'rgba(17, 17, 17, 0.95)';
            header.style.mixBlendMode = 'normal';
        } else {
            header.style.padding = '2rem 0';
            header.style.backgroundColor = 'transparent';
            header.style.mixBlendMode = 'difference';
        }
    });

    // Initialize AOS animation library
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: false,
        mirror: true,
        offset: 50
    });
});