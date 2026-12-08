// Home page behaviour: diagnostic tabs, direction groups on mobile, bottom bar, menu. Content works without it.
const tabsRoot = document.querySelector<HTMLElement>("[data-tabs]");
if (tabsRoot) {
  const tabs = Array.from(tabsRoot.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(tabsRoot.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const select = (id: string, focus = false, user = true) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
      if (on && user) {
        const list = t.parentElement!;
        list.scrollTo({ left: t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2, behavior: "smooth" });
      }
    });
    panels.forEach((p) => { p.hidden = p.dataset.panel !== id; });
  };
  select(tabs[0].dataset.tab!, false, false);
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t.dataset.tab!));
    t.addEventListener("keydown", (e) => {
      const k = e.key;
      let n = -1;
      if (k === "ArrowRight") n = (i + 1) % tabs.length;
      else if (k === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      else if (k === "Home") n = 0;
      else if (k === "End") n = tabs.length - 1;
      if (n >= 0) { e.preventDefault(); select(tabs[n].dataset.tab!, true); }
    });
  });
  document.querySelectorAll<HTMLElement>("[data-goto-tab]").forEach((a) => {
    a.addEventListener("click", () => select(a.dataset.gotoTab!));
  });
}

// Direction groups: all open on desktop, only the first open on mobile.
const groups = Array.from(document.querySelectorAll<HTMLDetailsElement>("[data-grp]"));
const desktop = window.matchMedia("(min-width: 1024px)");
const syncGroups = () => {
  groups.forEach((g, i) => { g.open = desktop.matches || i === 0; });
};
syncGroups();
desktop.addEventListener("change", syncGroups);
groups.forEach((g) => g.querySelector("summary")!.addEventListener("click", (e) => { if (desktop.matches) e.preventDefault(); }));

// Mobile bottom bar appears when the first screen has left the viewport.
const bar = document.querySelector<HTMLElement>("[data-bar]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => bar.classList.toggle("is-on", !e.isIntersecting)).observe(hero);
} else bar?.classList.add("is-on");

// Burger menu closes after choosing an anchor.
document.querySelectorAll<HTMLElement>("[data-close-menu]").forEach((a) =>
  a.addEventListener("click", () => a.closest("details")?.removeAttribute("open")));
