
const startBtn = document.getElementById("startBtn");
const message = document.getElementById("message");

startBtn.addEventListener("click", function () {
  message.textContent = "SYSTEM INITIALIZED — GET READY!";
  startBtn.textContent = "SYSTEM READY ✓";
  startBtn.disabled = true;

  startBtn.style.opacity = "0.7";
});
