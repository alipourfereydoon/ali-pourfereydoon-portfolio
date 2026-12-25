// Accessible project filtering: category buttons + live text search.
const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectCards = [...document.querySelectorAll(".catalog-card[data-category]")];
const emptyMessage = document.querySelector(".filter-empty");
const searchInput = document.querySelector("#project-search");
let activeFilter = "all";

function updateProjects() {
  const query = (searchInput?.value || "").trim().toLocaleLowerCase();
  let visibleCount = 0;
  projectCards.forEach((card) => {
    const categories = (card.dataset.category || "").split(/\s+/);
    const searchableText = `${card.textContent} ${card.dataset.category || ""}`.toLocaleLowerCase();
    const visible = (activeFilter === "all" || categories.includes(activeFilter)) &&
      (!query || searchableText.includes(query));
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  if (emptyMessage) emptyMessage.hidden = visibleCount > 0;
}
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter || "all";
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    updateProjects();
  });
});
searchInput?.addEventListener("input", updateProjects);
updateProjects();
