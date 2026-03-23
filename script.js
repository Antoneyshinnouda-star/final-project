function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

function makeWacky() {
    const btn = document.getElementById("wackyBtn");
    const grid = document.getElementById("grid-mosaic");
    
    btn.classList.toggle("rotated");
    btn.innerHTML = "WACKY ACTIVATED!";
    
    grid.style.gap = "40px";
    grid.style.border = "10px dotted orange";
}