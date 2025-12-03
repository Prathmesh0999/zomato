const searchInput = document.querySelector("input");

// Distance at which animation activates
const triggerDistance = 150;

// Track mouse movement globally
document.addEventListener("mousemove", (e) => {
    const rect = searchInput.getBoundingClientRect();
    const inputCenterX = rect.left + rect.width / 2;
    const inputCenterY = rect.top + rect.height / 2;

    const distance = Math.sqrt(
        Math.pow(e.clientX - inputCenterX, 2) +
        Math.pow(e.clientY - inputCenterY, 2)
    );

    // If mouse is close → popup animation
    if (distance < triggerDistance) {
        let scale = 1 + (1 - distance / triggerDistance) * 0.08;
        searchInput.style.transition = "0.1s";
        searchInput.style.transform = `scale(${scale})`;
        searchInput.style.boxShadow = "0 0 18px rgba(255, 255, 255, 0.8)";
    } else {
        // Return to normal when far
        searchInput.style.transform = "scale(1)";
        searchInput.style.boxShadow = "none";
    }
});

// Stronger glow when typing / clicked
searchInput.addEventListener("focus", () => {
    searchInput.style.transition = "0.3s";
    searchInput.style.boxShadow = "0 0 28px rgba(255, 255, 255, 1)";
});
searchInput.addEventListener("blur", () => {
    searchInput.style.boxShadow = "none";
});
