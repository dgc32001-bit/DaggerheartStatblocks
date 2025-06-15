// form-toggle.js
document.addEventListener("DOMContentLoaded", () => {
  const modeSelect = document.getElementById("mode");
  const adversaryForm = document.getElementById("adversaryForm");
  const environmentForm = document.getElementById("environmentForm");

  function update() {
    adversaryForm.style.display =
      modeSelect.value === "adversary" ? "block" : "none";
    environmentForm.style.display =
      modeSelect.value === "environment" ? "block" : "none";
    document.getElementById("output").textContent = "";
  }

  modeSelect.addEventListener("change", update);
  update(); // initial
});

// Reset scroll position when leaving/refreshing page
window.addEventListener("beforeunload", () => {
  window.scrollTo(0, 0);
});
