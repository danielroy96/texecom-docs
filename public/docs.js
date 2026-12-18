const box = document.querySelector("dialog");
const field = box.querySelector("input");
function openSearch() {
  box.showModal();
  field.select();
}
document.querySelector("#find").addEventListener("click", openSearch);
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !box.open) {
    e.preventDefault();
    openSearch();
  }
});
field.oninput = () => {
  const words = field.value.toLowerCase().trim().split(/\s+/);
  const links = [...box.querySelectorAll("a")];
  for (const a of links)
    a.hidden = !words.every((w) => a.dataset.content.includes(w));
  box.querySelector("p").hidden = links.some((a) => !a.hidden);
};
field.onkeydown = (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    box.querySelector("a:not([hidden])")?.click();
  }
};

if (matchMedia("(max-width: 800px)").matches)
  document.querySelector("details")?.removeAttribute("open");
