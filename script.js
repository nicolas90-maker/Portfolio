
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".side-nav-item");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        
        if (scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(item => {
        item.classList.remove("active");

        if (item.dataset.target === currentSection) {
            item.classList.add("active");
        }
    });

});

