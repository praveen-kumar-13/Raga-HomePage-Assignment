
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-link");

menuToggle.onclick = () => {
    navLinks.classList.toggle("active");
};

const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(drop => {
    drop.addEventListener("mouseenter", () => {
        drop.classList.add("active");
    });

    drop.addEventListener("mouseleave", () => {
        drop.classList.remove("active");
    });
});




const slider = document.querySelector(".customer-grid");
const buttons = document.querySelectorAll(".nav-btn");

buttons[1].addEventListener("click", () => {
    slider.scrollLeft += 300;
});

buttons[0].addEventListener("click", () => {
    slider.scrollLeft -= 300;
});



