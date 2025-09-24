// Project Cards
const animatedItems = document.querySelectorAll('.slide-in-left, .slide-in-right');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      entry.target.classList.remove('hide');
    } else {
      entry.target.classList.remove('show');
      entry.target.classList.add('hide');
    }
  });
}, { threshold: 0.2 });

animatedItems.forEach(item => observer.observe(item));


// Navigation
const sections = document.querySelectorAll("main, section");
const navLinks = document.querySelectorAll(".nav-items");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// Contact Cards
const contactCards = document.querySelectorAll('.slide-up');

const contactObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      entry.target.classList.remove('hide');
    } else {
      entry.target.classList.remove('show');
      entry.target.classList.add('hide');
    }
  });
}, { threshold: 0.2 });

contactCards.forEach(card => contactObserver.observe(card));
