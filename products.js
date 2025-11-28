// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', function() {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// Close menu when clicking outside
document.addEventListener('click', function(event) {
  const isClickInsideNav = navLinks.contains(event.target);
  const isClickOnHamburger = hamburger.contains(event.target);
  
  if (!isClickInsideNav && !isClickOnHamburger && navLinks.classList.contains('active')) {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  }
});

// Simple quantity controls
document.querySelectorAll(".qty-control").forEach(function (control) {
  const minusBtn = control.querySelector(".minus");
  const plusBtn = control.querySelector(".plus");
  const valueEl = control.querySelector(".qty-value");
  let value = 0;

  minusBtn.addEventListener("click", function () {
    if (value > 0) {
      value--;
      valueEl.textContent = value;
    }
  });

  plusBtn.addEventListener("click", function () {
    value++;
    valueEl.textContent = value;
  });
});

  