document.addEventListener("DOMContentLoaded", () => {
  const advForm = document.getElementById("adversaryForm");
  const envForm = document.getElementById("environmentForm");
  const output = document.getElementById("output");

  const advBtn = document.getElementById("toggleAdversary");
  const envBtn = document.getElementById("toggleEnvironment");

  function showAdversary() {
    advBtn.classList.add("active");
    envBtn.classList.remove("active");
    advForm.style.display = "block";
    envForm.style.display = "none";
    output.textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showEnvironment() {
    envBtn.classList.add("active");
    advBtn.classList.remove("active");
    advForm.style.display = "none";
    envForm.style.display = "block";
    output.textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  advBtn.addEventListener("click", showAdversary);
  envBtn.addEventListener("click", showEnvironment);

  // Initial state
  showAdversary();
});

// Reset scroll position on page refresh or unload
window.addEventListener("beforeunload", () => {
  window.scrollTo({
    top: 0,
    behavior: "auto", // Using 'auto' instead of 'smooth' for refresh
  });
});

// Ensure we're at top when page loads
window.addEventListener("load", () => {
  window.scrollTo({
    top: 0,
    behavior: "auto",
  });
});
