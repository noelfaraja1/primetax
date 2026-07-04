const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        menuBtn.classList.remove("active");
        navLinks.classList.remove("active");
    });
});;

// Accordion Toggle logic
document.querySelectorAll(".accordion-header").forEach(header => {
    header.addEventListener("click", () => {
        const currentItem = header.parentElement;
        const content = currentItem.querySelector(".accordion-content");

        // Close other open items (Optional: remove this block if you want multiple open at once)
        document.querySelectorAll(".accordion-item").forEach(item => {
            if (item !== currentItem && item.classList.contains("active")) {
                item.classList.remove("active");
                item.querySelector(".accordion-content").style.maxHeight = null;
            }
        });

        // Toggle the current item
        currentItem.classList.toggle("active");

        if (currentItem.classList.contains("active")) {
            content.style.maxHeight = content.scrollHeight + "px";
        } else {
            content.style.maxHeight = null;
        }
    });
});