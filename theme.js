const themeToggleBtn = document.getElementById("theme-toggle-btn");

// Apply whatever theme was saved last, as soon as the page loads
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.setAttribute("data-theme", "dark");
    if (themeToggleBtn) {
        themeToggleBtn.textContent = "☀️";
    }
} else if (themeToggleBtn) {
    themeToggleBtn.textContent = "🌙";
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
        const isDark = document.body.getAttribute("data-theme") === "dark";
        if (isDark) {
            document.body.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
            themeToggleBtn.textContent = "🌙";
        } else {
            document.body.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
            themeToggleBtn.textContent = "☀️";
        }
    });
}