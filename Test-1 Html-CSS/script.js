const checkboxes = document.querySelectorAll('input[name="answer"]');
const submitBtn = document.getElementById("submit-btn");
const form = document.getElementById("quiz-form");

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const anyChecked = Array.from(checkboxes).some((cb) => cb.checked);
    submitBtn.disabled = !anyChecked;
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const selected = Array.from(checkboxes)
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);
  alert(`Submitted option(s): ${selected.join(", ")}`);
});