(() => {
  const key = "ynov-audit-cartographie-tdo-progress";
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  };
  const progress = read();
  const checkboxes = document.querySelectorAll("[data-mission]");
  for (const checkbox of checkboxes) {
    checkbox.checked = progress.includes(checkbox.dataset.mission);
    checkbox.addEventListener("change", () => {
      const next = new Set(read());
      checkbox.checked ? next.add(checkbox.dataset.mission) : next.delete(checkbox.dataset.mission);
      localStorage.setItem(key, JSON.stringify([...next]));
      updateProgress();
    });
  }
  function updateProgress() {
    const checked = read().length;
    const text = document.getElementById("progress-text");
    const count = document.getElementById("progress-count");
    const fill = document.getElementById("progress-fill");
    const bar = document.querySelector('[role="progressbar"]');
    if (text) text.textContent = `${checked} mission${checked > 1 ? "s" : ""} validée${checked > 1 ? "s" : ""}`;
    if (count) count.textContent = `${checked} / 5`;
    if (fill) fill.style.width = `${Math.min(checked, 5) * 20}%`;
    if (bar) bar.setAttribute("aria-valuenow", Math.min(checked, 5));
  }
  updateProgress();
  const reset = document.getElementById("reset-progress");
  if (reset) {
    reset.addEventListener("click", () => {
      localStorage.removeItem(key);
      for (const checkbox of checkboxes) checkbox.checked = false;
      updateProgress();
    });
  }
})();
