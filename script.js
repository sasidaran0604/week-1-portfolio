// ====================================
// 1. MOBILE NAVIGATION MENU
// ====================================

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (menuButton && nav) {

    menuButton.addEventListener('click', () => {

        const isOpen = nav.classList.toggle('open');

        menuButton.setAttribute('aria-expanded', isOpen);

        menuButton.querySelector('span').textContent =
            isOpen ? '−' : '＋';

    });

}


// ====================================
// 2. CLOSE MENU AFTER CLICKING A LINK
// ====================================

if (nav && menuButton) {

    nav.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            nav.classList.remove('open');

            menuButton.setAttribute('aria-expanded', 'false');

            menuButton.querySelector('span').textContent = '＋';

        });

    });

}


// ====================================
// 3. AUTOMATIC COPYRIGHT YEAR
// ====================================

const yearElement = document.getElementById('year');

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ====================================
// 4. SCROLL REVEAL ANIMATIONS
// ====================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


document.querySelectorAll('.reveal').forEach(element => {

    observer.observe(element);

});


// ====================================
// 5. SMOOTH SCROLLING
// ====================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function(event) {

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });

        }

    });

});


// ====================================
// 6. CONSOLE WELCOME MESSAGE
// ====================================

console.log("Welcome to Sasidaran's Personal Portfolio!");

console.log("Portfolio Website Loaded Successfully.");