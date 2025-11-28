document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    const burger = document.querySelector('.mobile-menu-icon');

    if (nav && burger) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('mobile-nav-active');
        });
    }
});