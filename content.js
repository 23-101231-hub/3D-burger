document.addEventListener('DOMContentLoaded', () => {
 
const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
const nav = document.querySelector('nav');

mobileMenuIcon.addEventListener('click', () => {
    nav.classList.toggle('mobile-nav-active');
});

    const section3 = document.querySelector('.section3');
const section3Bg = document.querySelector('.section3-bg');

let section3Shown = false;

section3.addEventListener('mouseenter', () => {
    if (!section3Shown) {
        section3Bg.classList.add('enter');
        section3Shown = true;
    }
});

    const section2 = document.querySelector('.section2');
const section2Bg = document.querySelector('.section2-bg');

let bgShown = false; 

section2.addEventListener('mouseenter', () => {
    if (!bgShown) {
        section2Bg.classList.add('enter');
        bgShown = true;
    }
});

    const bunTrigger = document.getElementById('bun-trigger');
    const h1Original = document.getElementById('h1-original');
    const h1New = document.getElementById('h1-new');
    const h1Third = document.getElementById('h1-third');

    const beefImage = document.querySelector('.beef-image');
    const lettuceTomatoImage = document.querySelector('.lettuce-tomato-image');
    const bunTopImage = document.querySelector('.bun-top-image');

    const bunSection = document.querySelector('.bun-section');
    const clickText = document.querySelector('.click-text');
    const arrow = document.querySelector('.arrow');
    const finalText = document.querySelector('.final-text');
    const ctaBtn = document.querySelector('.cta-btn');
    

    if (
        !bunTrigger ||
        !h1Original ||
        !h1New ||
        !h1Third ||
        !beefImage ||
        !lettuceTomatoImage ||
        !bunTopImage ||
        !bunSection ||
        !clickText ||
        !arrow ||
        !ctaBtn
    ) {
        console.error('One or more required elements not found.');
        return;
    }

 
    let stage = 1;

    const triggerStage1 = () => {
        if (stage !== 1) return;

        stage = 2;

  
        h1Original.classList.add('h1-original-animate');

        h1Original.addEventListener('animationend', function handler(event) {
            if (event.animationName === 'h1-original-out') {
                h1Original.classList.add('hidden');
                h1Original.classList.remove('h1-original-animate');
                h1Original.removeEventListener('animationend', handler);

              
                h1New.classList.remove('hidden');
                h1New.classList.add('h1-new-animate');
            }
        });

      
        setTimeout(() => {
            beefImage.classList.remove('hidden');
            beefImage.classList.add('beef-animate');
        
        }, 1000);
    };

    const triggerStage2 = () => {
        if (stage !== 2) return;

        stage = 3;

      
        h1New.classList.add('h1-new-out-animate');

        h1New.addEventListener('animationend', function handler(event) {
            if (event.animationName === 'h1-new-out') {
                h1New.classList.add('hidden');
                h1New.classList.remove('h1-new-out-animate');
                h1New.removeEventListener('animationend', handler);

       
                h1Third.classList.remove('hidden');
                h1Third.classList.add('h1-third-animate');
            }
        });


        setTimeout(() => {
            lettuceTomatoImage.classList.remove('hidden');
            lettuceTomatoImage.classList.add('lettuce-tomato-animate');
        }, 1000);
    };

    const triggerStage3 = () => {
        if (stage !== 3) return;

        stage = 4;

    
        h1Third.classList.add('h1-third-out-animate');

        h1Third.addEventListener('animationend', function handler(event) {
            if (event.animationName === 'h1-third-out') {
                h1Third.classList.add('hidden');
                h1Third.classList.remove('h1-third-out-animate');
                h1Third.removeEventListener('animationend', handler);

                bunTopImage.classList.remove('hidden');
                bunTopImage.classList.add('bun-top-animate');

                bunTopImage.addEventListener('animationend', function handler2(ev) {
                    if (ev.animationName === 'bun-top-in') {
                        bunTopImage.removeEventListener('animationend', handler2);

                     
                        bunSection.classList.add('burger-lift');

                  
                        finalText.classList.remove('hidden');
                        finalText.classList.add('show');
                        
                
                        ctaBtn.classList.remove('hidden');
                        ctaBtn.classList.add('show');
                        


                    
                        clickText.classList.add('hidden');
                        arrow.classList.add('hidden');
                    }
                });
            }
        });
    };


    bunTrigger.addEventListener('click', () => {
        if (stage === 1) {
            triggerStage1();   
        } else if (stage === 2) {
            triggerStage2();   
        } else if (stage === 3) {
            triggerStage3();   
        } else {
            
            
        }
    });
});







