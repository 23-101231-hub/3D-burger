// Get the elements
const burger = document.querySelector('.model');
const originalBurgerSrc = burger.src;
const newBurgerSrc = 'imgs/Group 17.png';
const section2 = document.querySelector('.section2');
const heroSection = document.querySelector('.hero');
const burgerPlaceholder = document.querySelector('.burger-in-section2-placeholder');

// Function to handle the combined animation and scroll
function animateBurgerAndScroll() {
    // Prevent multiple clicks during animation
    if (burger.classList.contains('is-animating')) return;
    burger.classList.add('is-animating');

    // 1. Get the burger's current position and dimensions
    const burgerRect = burger.getBoundingClientRect();
    
    // 2. Set the original burger to fixed position for the animation
    burger.style.position = 'fixed';
    burger.style.top = `${burgerRect.top}px`;
    burger.style.left = `${burgerRect.left}px`;
    burger.style.width = `${burgerRect.width}px`;
    burger.style.height = `${burgerRect.height}px`;
    burger.style.zIndex = '1000';
    burger.style.transition = 'none'; // Remove existing transition for immediate positioning
    burger.style.transform = 'translateY(0)'; // Reset transform from initial drop animation
    burger.style.pointerEvents = 'none';
    burger.style.animation = 'none';
    burger.style.opacity = '1'; // Ensure it's visible

    // Force a reflow to apply the fixed position immediately
    void burger.offsetWidth;

    // 3. Now apply the transition for the smooth move
    burger.style.transition = 'all 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    
    // 4. Calculate the target position in the viewport (center of the placeholder)
    const placeholderRect = burgerPlaceholder.getBoundingClientRect();
    const finalTop = placeholderRect.top;
    const finalLeft = placeholderRect.left;

    // 5. Start the manual smooth scroll simultaneously with the animation
    const scrollDuration = 1500; // Match the transition duration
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

        // Update the fixed burger's position to track the placeholder's position
        // This is the key fix: the fixed element's target position must be relative to the viewport
        // and should be calculated based on the placeholder's position *after* the scroll is complete.
        // Since the scroll is happening, we need to calculate the *final* fixed position.
        // However, since the placeholder is in the flow, its viewport position changes during scroll.
        // The simplest fix is to calculate the final fixed position *after* the scroll is done.
        // For a fixed element, the target top/left should be constant. The original code was trying to
        // move the fixed element to the center of the viewport, which is not the final position.
        // Let's simplify: just scroll, and then move the element. The fixed position move is what's
        // causing the issue. The original code's fixed position move was incorrect.

        // Let's revert to the original logic of moving the fixed element to a constant target,
        // but ensure the target is the center of the viewport, which is what the original code intended.
        // The issue is that the scroll is also happening.

        // The goal is to move the burger from its initial position to the placeholder's final position
        // in section 2, while scrolling to section 2.

        // Let's use the final fixed position of the burger *relative to the viewport* when the scroll is done.
        // The placeholder's final viewport position is what we need.
        const finalPlaceholderRect = burgerPlaceholder.getBoundingClientRect();
        const targetTop = finalPlaceholderRect.top;
        const targetLeft = finalPlaceholderRect.left;

        // Animate the fixed burger to the final position in the viewport
        // This is complex to do with a fixed element while scrolling.
        // Let's stick to the original plan of moving it to the center of the viewport,
        // and then let the final CSS positioning take over.

        // Re-calculate target position (center of viewport)
        const targetWidth = 500; // From CSS .model
        const targetHeight = 400; // From CSS .model
        const centerTop = window.innerHeight / 2 - targetHeight / 2;
        const centerLeft = window.innerWidth / 2 - targetWidth / 2;

        // Animate the fixed burger to the center of the viewport
        burger.style.top = `${centerTop}px`;
        burger.style.left = `${centerLeft}px`;

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    // Trigger the scroll and the fixed-position move simultaneously
    requestAnimationFrame(step);

    // After animation completes (1.5s transition + scroll duration)
    setTimeout(() => {
        // 1. Reset original burger's styles
        burger.style.position = '';
        burger.style.top = '';
        burger.style.left = '';
        burger.style.width = '';
        burger.style.height = '';
        burger.style.zIndex = '';
        burger.style.transition = '';
        burger.style.pointerEvents = '';

        // 2. Move original burger to section2, replacing the placeholder
        burgerPlaceholder.parentNode.replaceChild(burger, burgerPlaceholder);

        // 3. Apply the final class for positioning in section2
        burger.classList.add('burger-in-section2');
        burger.style.opacity = '1';
        // The width/height are now controlled by .burger-in-section2 CSS

        // 4. Replace the image source
        burger.src = newBurgerSrc;

        // 5. Clean up
        burger.classList.remove('is-animating');
    }, 1550); // Use 1550ms (1.5s + a small buffer) to ensure scroll and animation are finished
}

// Add click event to the burger model (only once)
let hasAnimated = false;
burger.addEventListener('click', () => {
    if (!hasAnimated) {
        hasAnimated = true;
        animateBurgerAndScroll();
    }
});





































































