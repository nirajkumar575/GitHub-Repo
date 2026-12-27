
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// Close mobile menu after clicking a link
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

// Dark and Light Theme
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeBtn.textContent = isLight ? "🌙" : "☀️";
    themeBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );
});

// Profile image fallback
const profileImage = document.getElementById("profileImage");
const profileFallback = document.getElementById("profileFallback");

function showProfileFallback() {
    profileImage.style.display = "none";
    profileFallback.style.display = "block";
}

profileImage.addEventListener("error", showProfileFallback);

if (profileImage.complete && profileImage.naturalWidth === 0) {
    showProfileFallback();
}

// Dynamic Copyright Year
document.getElementById("year").textContent =
    new Date().getFullYear();

console.log("Niraj Kumar Portfolio Loaded Successfully!");
