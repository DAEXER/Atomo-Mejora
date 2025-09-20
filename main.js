const electrons = document.querySelectorAll(".electron");

electrons.forEach(electron => {
  electron.addEventListener("click", () => {
    electron.style.background = electron.style.background === "yellow" ? "#00aaff" : "yellow";
  });
});
