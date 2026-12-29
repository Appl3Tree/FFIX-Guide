(function () {
  try {
    var pref = localStorage.getItem("ffix-guide-theme") || "system";
    var dark =
      pref === "dark" ||
      (pref === "system" &&
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  } catch {
    // Default light theme applies when browser storage is unavailable.
  }
})();
