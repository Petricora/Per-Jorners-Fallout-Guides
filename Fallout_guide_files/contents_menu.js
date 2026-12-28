// Turns the "Contents" link into a button that opens the table of contents in
// a menu. Without this script the link still leads to the table itself.
(function () {
  "use strict";

  const link = document.querySelector('.floating-controls [href="#contents"]');
  const list = document.querySelector(".index ol");

  if (!link || !list || !("popover" in HTMLElement.prototype)) {
    return;
  }

  const menu = createMenu();
  const entries = Array.from(menu.querySelectorAll("li a"));

  document.querySelector("#displayMenu").after(menu);
  link.replaceWith(createButton());

  menu.addEventListener("toggle", showCurrentSection);
  menu.addEventListener("click", closeAfterChoice);

  function createMenu() {
    const element = document.createElement("nav");
    element.id = "contentsMenu";
    element.className = "contents-menu";
    element.popover = "auto";
    element.setAttribute("aria-label", "Contents");

    const title = document.createElement("a");
    title.className = "title";
    title.href = "#contents";
    title.textContent = "Table of contents";

    // Copied from the page, so there is only one list to maintain
    element.append(title, list.cloneNode(true));
    return element;
  }

  function createButton() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = link.className;
    button.textContent = link.textContent;
    button.setAttribute("popovertarget", menu.id);
    return button;
  }

  // The last section that starts above the upper third of the window. Areas
  // come after the walkthrough section they belong to, so they win over it.
  function findCurrentEntry() {
    return entries.findLast(function (entry) {
      const section = document.getElementById(entry.hash.slice(1));
      return section.getBoundingClientRect().top <= window.innerHeight / 3;
    });
  }

  function showCurrentSection(event) {
    if (event.newState !== "open") {
      return;
    }

    menu.querySelector("[aria-current]")?.removeAttribute("aria-current");
    const current = findCurrentEntry();

    if (current) {
      current.setAttribute("aria-current", "location");
      // Scrolls only the menu, unlike scrollIntoView
      const offset = current.getBoundingClientRect().top - menu.getBoundingClientRect().top;
      menu.scrollTop += offset - menu.clientHeight / 2;
    } else {
      menu.scrollTop = 0;
    }

    // Lets Tab and Enter work from the current section
    (current ?? menu.querySelector(".title")).focus({ preventScroll: true });
  }

  function closeAfterChoice(event) {
    if (event.target.closest("a")) {
      menu.hidePopover();
    }
  }
})();
