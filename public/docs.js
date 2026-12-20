const root = document.documentElement;
const box = document.querySelector("dialog");
const field = box.querySelector("input");
const mac = /Mac|iPhone|iPad/.test(navigator.userAgent);

// Search: ⌘K (Ctrl K elsewhere) as in the dashboard, or /.
if (!mac) document.querySelector("#find kbd").textContent = "Ctrl";
function openSearch() {
  box.showModal();
  field.select();
  highlight();
}
document.querySelector("#find").addEventListener("click", openSearch);
document.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase() === "k" && (mac ? e.metaKey : e.ctrlKey);
  if ((k || (e.key === "/" && !e.target.closest?.("input"))) && !box.open) {
    e.preventDefault();
    openSearch();
  }
});
const shown = () => [...box.querySelectorAll("a:not([hidden])")];
function highlight(n = 0) {
  const links = shown();
  for (const [i, a] of links.entries()) a.classList.toggle("active", i === n);
  links[n]?.scrollIntoView({ block: "nearest" });
}
field.oninput = () => {
  const words = field.value.toLowerCase().trim().split(/\s+/);
  const links = [...box.querySelectorAll("a")];
  for (const a of links)
    a.hidden = !words.every((w) => a.dataset.content.includes(w));
  box.querySelector("p").hidden = links.some((a) => !a.hidden);
  highlight();
};
field.onkeydown = (e) => {
  const links = shown();
  const n = links.findIndex((a) => a.classList.contains("active"));
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const step = e.key === "ArrowDown" ? 1 : -1;
    highlight((n + step + links.length) % links.length);
  } else if (e.key === "Enter") {
    e.preventDefault();
    links[Math.max(n, 0)]?.click();
  }
};

// Light and dark, as the dashboard's colour mode button: the icon shows the mode in use.
const theme = document.querySelector(".theme");
function label() {
  const dark = root.classList.contains("dark");
  theme.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
label();
theme.addEventListener("click", () => {
  const mode = root.classList.contains("dark") ? "light" : "dark";
  root.classList.remove("light", "dark");
  root.classList.add(mode);
  localStorage.setItem("color-mode", mode);
  label();
});
// With no choice made, follow the system as it changes.
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (localStorage.getItem("color-mode")) return;
  root.classList.remove("light", "dark");
  root.classList.add(e.matches ? "dark" : "light");
  label();
});

if (matchMedia("(max-width: 800px)").matches)
  document.querySelector("details")?.removeAttribute("open");
