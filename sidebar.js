const sidebar = document.getElementById("sidebar");
const content = document.getElementById("content");
const toggleBtn = document.getElementById("toggleBtn");

const menuLinks = document.querySelectorAll("#menuList li a");

// Sidebar toggle
toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("closed");
    content.classList.toggle("expanded");
});

// Active page highlight
menuLinks.forEach(link => {
    link.addEventListener("click", () => {
        menuLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});
