
const burger = document.querySelector('.model');
const originalBurgerSrc = burger.src;
const newBurgerSrc = 'imgs/Group 17.png';
const section2 = document.querySelector('.section2');
const heroSection = document.querySelector('.hero');
const burgerPlaceholder = document.querySelector('.burger-in-section2-placeholder');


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

    
    burger.style.transition = 'all 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    

    const placeholderRect = burgerPlaceholder.getBoundingClientRect();
    const finalTop = placeholderRect.top;
    const finalLeft = placeholderRect.left;


    const scrollDuration = 1500; 
    const startScroll = window.scrollY;
    const endScroll = section2.offsetTop;
    const distance = endScroll - startScroll;
    const startTime = performance.now();

    function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / scrollDuration, 1);
        // Easing function (e.g., ease-in-out cubic)
        const easeProgress = 0.5 - 0.5 * Math.cos(progress * Math.PI);
        window.scrollTo(0, startScroll + distance * easeProgress);

        const finalPlaceholderRect = burgerPlaceholder.getBoundingClientRect();
        const targetTop = finalPlaceholderRect.top;
        const targetLeft = finalPlaceholderRect.left;

  
        const targetWidth = 500; 
        const targetHeight = 400; 
        const centerTop = window.innerHeight / 2 - targetHeight / 2;
        const centerLeft = window.innerWidth / 2 - targetWidth / 2;


        burger.style.top = `${centerTop}px`;
        burger.style.left = `${centerLeft}px`;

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
    }, 1550); 
}


let hasAnimated = false;
burger.addEventListener('click', () => {
    if (!hasAnimated) {
        hasAnimated = true;
        animateBurgerAndScroll();
    }
});





































































