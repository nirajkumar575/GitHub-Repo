// Button Click Function

function showMessage() {
    document.getElementById("message").innerText =
        "Welcome to my website! Thank you for visiting.";
}

// Dark Mode Function

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerText = "☀️ Light Mode";
    } else {
        themeBtn.innerText = "🌙 Dark Mode";
    }

});
