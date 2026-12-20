// Light or dark before the page draws: the reader's choice from the header's switch, else the
// system's, as the dashboard does. Loaded without defer so the page never flashes the wrong one.
try {
  const mode =
    localStorage.getItem("color-mode") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.classList.add(mode);
} catch {}
