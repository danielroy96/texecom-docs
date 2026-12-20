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

// Search closes on a click outside it, as the dashboard's does.
box.addEventListener("click", (e) => {
  if (e.target === box) box.close();
});

// A copy button on every code block.
const icons = {
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
};
const svg = (name) =>
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  icons[name] +
  "</svg>";
for (const pre of document.querySelectorAll(".prose pre")) {
  const wrap = document.createElement("div");
  wrap.className = "code";
  pre.replaceWith(wrap);
  wrap.append(pre);
  const button = document.createElement("button");
  button.className = "button ghost square copy";
  button.type = "button";
  button.setAttribute("aria-label", "Copy code");
  button.innerHTML = svg("copy");
  button.addEventListener("click", async () => {
    const text = pre.innerText.replace(/\n$/, "");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Where the clipboard API is refused, copy the selected code the older way.
      const range = document.createRange();
      range.selectNodeContents(pre);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      const copied = document.execCommand("copy");
      getSelection().removeAllRanges();
      if (!copied) return;
    }
    button.innerHTML = svg("check");
    button.setAttribute("aria-label", "Copied");
    setTimeout(() => {
      button.innerHTML = svg("copy");
      button.setAttribute("aria-label", "Copy code");
    }, 2000);
  });
  wrap.append(button);
}

// "On this page" marks the section being read.
const toc = [...document.querySelectorAll(".toc a")];
const sections = toc
  .map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
  .filter(Boolean);
function current() {
  const top = parseFloat(getComputedStyle(root).getPropertyValue("--header-height")) * 16 + 32;
  let n = 0;
  for (const [i, h] of sections.entries()) if (h.getBoundingClientRect().top <= top) n = i;
  if (innerHeight + scrollY >= document.body.scrollHeight - 2) n = sections.length - 1;
  for (const [i, a] of toc.entries()) {
    if (i === n) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  }
}
if (sections.length) {
  addEventListener("scroll", current, { passive: true });
  current();
}
