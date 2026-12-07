// Sliding comparison for the teaser: one scene and one pair of methods, shown in both domains.
(function () {
  const names = { gt: "Ground truth", ours: "Ours", vtm: "VTM11", jin: "Jin et al." };
  const state = { scene: "scene1", left: "gt", right: "ours" };
  const root = document.getElementById("compare");
  if (!root) return;

  function render() {
    root.querySelectorAll("[data-key] button").forEach((button) => {
      const selected = state[button.parentElement.dataset.key] === button.dataset.value;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", selected);
    });
    root.querySelectorAll(".compare-view").forEach((view) => {
      ["left", "right"].forEach((side) => {
        const img = view.querySelector(".compare-" + side);
        img.src = `static/images/compare/${state.scene}_${view.dataset.domain}_${state[side]}.png`;
        img.alt = `${names[state[side]]}, ${view.dataset.domain} domain`;
        view.querySelector(".compare-label.is-" + side).textContent = names[state[side]];
      });
    });
  }

  root.querySelectorAll("[data-key] button").forEach((button) => {
    button.addEventListener("click", () => {
      state[button.parentElement.dataset.key] = button.dataset.value;
      render();
    });
  });

  root.querySelectorAll(".compare-view").forEach((view) => {
    const range = view.querySelector(".compare-range");
    const move = (percent) => {
      const value = Math.min(100, Math.max(0, percent));
      view.style.setProperty("--pos", value + "%");
      range.value = value;
    };
    const follow = (event) => {
      const box = view.getBoundingClientRect();
      move(((event.clientX - box.left) / box.width) * 100);
    };
    view.addEventListener("pointermove", follow);
    view.addEventListener("pointerdown", follow);
    range.addEventListener("input", () => move(Number(range.value)));
  });

  render();
})();
