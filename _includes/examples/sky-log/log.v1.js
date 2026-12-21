const routes = new Map([
  ["/", "home"],
  ["/nights/orion", "orion"],
]);

function showPage() {
  const id = routes.get(location.pathname) ?? "missing";
  for (const section of document.querySelectorAll("section")) {
    section.hidden = section.id !== id;
  }
  const heading = document.querySelector("section:not([hidden]) h1");
  document.title = heading.textContent + " · Pine Hill Stargazers";
  heading.focus();
}

for (const link of document.querySelectorAll("main a")) {
  link.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, "", link.href);
    showPage();
  });
}

window.addEventListener("popstate", showPage);
showPage();
