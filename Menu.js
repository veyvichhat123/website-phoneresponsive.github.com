const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");

// OPEN SIDEBAR
menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("show");
    overlay.classList.toggle("show");
});

// CLOSE SIDEBAR
overlay.addEventListener("click", () => {
    sidebar.classList.remove("show");
    overlay.classList.remove("show");
});

// MOBILE SUBMENU TOGGLE
document.querySelectorAll(".sidebar > ul > li > a").forEach(item => {
    item.addEventListener("click", (e) => {
        e.preventDefault();
        item.parentElement.classList.toggle("active");
    });
});
