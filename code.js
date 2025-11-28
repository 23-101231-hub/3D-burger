
const nav = document.querySelector('nav');
const mobileMenuIcon = document.querySelector('.mobile-menu-icon');

if (nav && mobileMenuIcon) {
    mobileMenuIcon.addEventListener('click', () => {
        nav.classList.toggle('mobile-nav-active');
    });
}


const burger = document.querySelector('.model');
const burgerPlaceholder = document.querySelector('.burger-in-section2-placeholder');
const section2 = document.querySelector('.section2');

if (burger && burgerPlaceholder && section2) {
    const originalBurgerSrc = burger.src;
    const newBurgerSrc = 'imgs/Group 17.png';

    function animateBurgerAndScroll() {
        if (burger.classList.contains('is-animating')) return;
        burger.classList.add('is-animating');

        const burgerRect = burger.getBoundingClientRect();

    
        burger.style.position = 'fixed';
        burger.style.top = `${burgerRect.top}px`;
        burger.style.left = `${burgerRect.left}px`;
        burger.style.width = `${burgerRect.width}px`;
        burger.style.height = `${burgerRect.height}px`;
        burger.style.zIndex = '1000';
        burger.style.transition = 'none';
        burger.style.transform = 'translateY(0)';
        burger.style.pointerEvents = 'none';
        burger.style.animation = 'none';
        burger.style.opacity = '1';

 
        void burger.offsetWidth;

 
        const scrollDuration = 1500;
        burger.style.transition =
            'top 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55), ' +
            'left 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';

        const startScroll = window.scrollY;
        const endScroll = section2.offsetTop;
        const distance = endScroll - startScroll;
        const startTime = performance.now();

        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / scrollDuration, 1);
            const easeProgress = 0.5 - 0.5 * Math.cos(progress * Math.PI);

        
            window.scrollTo(0, startScroll + distance * easeProgress);

           
            const placeholderRect = burgerPlaceholder.getBoundingClientRect();
            const targetTop = placeholderRect.top;
            const targetLeft = placeholderRect.left;

            burger.style.top = `${targetTop}px`;
            burger.style.left = `${targetLeft}px`;

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }

        requestAnimationFrame(step);

        setTimeout(() => {
         
            burger.style.position = '';
            burger.style.top = '';
            burger.style.left = '';
            burger.style.width = '';
            burger.style.height = '';
            burger.style.zIndex = '';
            burger.style.transition = '';
            burger.style.pointerEvents = '';

           
            burgerPlaceholder.parentNode.replaceChild(burger, burgerPlaceholder);

            burger.classList.add('burger-in-section2');
            burger.style.opacity = '1';

        
            burger.src = newBurgerSrc;

            burger.classList.remove('is-animating');
        }, scrollDuration + 50);
    }

    let hasAnimated = false;
    burger.addEventListener('click', () => {
        if (!hasAnimated) {
            hasAnimated = true;
            animateBurgerAndScroll();
        }
    });
}

const paperSection = document.querySelector('.paper-section');
const paperBox = document.querySelector('.paper-bigbox');

if (paperSection && paperBox) {
    paperSection.addEventListener('mouseenter', () => {
        paperBox.classList.add('animate-in');
    });
}






































































