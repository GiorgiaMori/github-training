document.addEventListener("DOMContentLoaded", () => {
  const checks = document.querySelectorAll(".progress-check");
  checks.forEach((check) => {
    const key = `gh-training-progress-${check.dataset.id}`;
    check.checked = localStorage.getItem(key) === "true";
    check.addEventListener("change", () => {
      localStorage.setItem(key, String(check.checked));
    });
  });
});
