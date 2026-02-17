//  const menuToggle = document.querySelector(".menu-toggle");
//     const menuIcon = document.querySelector(".menu-icon");
//     const closeIcon = document.querySelector(".close-icon");
//     const sidebar = document.querySelector("aside");

//     menuToggle.addEventListener("click", () => {
//         sidebar.classList.toggle("active");

//         if (sidebar.classList.contains("active")) {
//             menuIcon.style.display = "none";
//             closeIcon.style.display = "block";
//         } else {
//             menuIcon.style.display = "block";
//             closeIcon.style.display = "none";
//         }
//     });
AOS.init({
    duration: 700,
    easing: 'ease-in-out',
    once: true,
});


const mobileMenu = document.querySelector(".mobilemenu")
const menu = document.querySelector(".menu")
const Xlogo = document.querySelector(".Xlogo")

menu.addEventListener("click", () => {
    mobileMenu.style.display = "block";
})

Xlogo.addEventListener("click", () => {
    mobileMenu.style.display = "none"
})

// const counters = document.querySelectorAll(".counter");

// counters.forEach(counter => {
//     const target = +counter.getAttribute("data-target");
//     let count = 0;

//     const increment = target / 120;

//     function update() {
//         if (count < target) {
//             count += increment;
//             counter.innerText = Math.ceil(count) + "+";
//             requestAnimationFrame(update);
//         } else {
//             counter.innerText = target + "+";
//         }
//     }

//     update();
// });


const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {

      const counter = entry.target;
      const target = +counter.getAttribute("data-target");
      let count = 0;
      const increment = target / 120;

      function update() {
        if (count < target) {
          count += increment;
          counter.innerText = Math.ceil(count) + "+";
          requestAnimationFrame(update);
        } else {
          counter.innerText = target + "+";
        }
      }

      update();

      observer.unobserve(counter); // run only once
    }
  });
}, {
  threshold: 0.5
});

counters.forEach(counter => {
  observer.observe(counter);
});
