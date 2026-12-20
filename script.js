// ===== 1. Fill the skill bars when the Skills section comes into view =====
const bars = document.querySelectorAll(".bar span");
const skillsSection = document.getElementById("skills");
let barsFilled = false;

function fillBars() {
  const distanceFromTop = skillsSection.getBoundingClientRect().top;

  // When the section is on screen, set each bar's width from its data-w value
  if (!barsFilled && distanceFromTop < window.innerHeight - 100) {
    bars.forEach(function (bar) {
      bar.style.width = bar.dataset.w + "%";
    });
    barsFilled = true;
  }
}

window.addEventListener("scroll", fillBars);
fillBars();

// ===== 2. Contact form validation =====
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("formOk");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  successMessage.classList.add("d-none");

  if (form.checkValidity()) {
    // All fields are correct
    successMessage.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  } else {
    // Show red error messages under the wrong fields
    form.classList.add("was-validated");
  }
});
