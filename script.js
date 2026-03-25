let counter = 0;

const btn = document.getElementById("actionBtn");
const status = document.getElementById("status");

btn.addEventListener("click", performAction);



function performAction() {
  counter++;


  // Feedback Principle: Yellow color on click 
  btn.classList.add("click-feedback");
  setTimeout(() => btn.classList.remove("click-feedback"), 200);



  // Update status with counter and feedback
  status.textContent = `✅ Processed ${counter} time${counter !== 1 ? "s" : ""}`;



  // Constraint & Signifier Principles: Apply at limit
  if (counter >= 3) {
    btn.disabled = true;
    btn.classList.add("constrained", "disabled-signifier");
    status.textContent = "⛔ Limit reached (3 clicks max)";
    status.style.borderColor = "#e02336";  
  }
}