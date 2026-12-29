const tabList = document.querySelector(".t-list");
const tabs = document.querySelectorAll(".t-tabs");
const panels = document.querySelectorAll(".t-panels");

tabList.setAttribute("role", "tablist");
tabList.setAttribute("aria-orientation", "vertical");

//Create id, role, attr with a loop.

for (let i = 0; i < tabs.length; i++) {
  tabs[i].id = `tab-${i}`;
  panels[i].id = `panel-${i}`;
  tabs[i].setAttribute("role", "tab");
  tabs[i].setAttribute("aria-controls", panels[i].id);
  tabs[i].setAttribute("tabindex", "-1");
  tabs[i].setAttribute("aria-selected", "false");

  panels[i].setAttribute("role", "tabpanel");
  panels[i].setAttribute("aria-labelledby", tabs[i].id);
  panels[i].setAttribute("hidden", true);
  panels[i].setAttribute("tabindex", "0");

  tabs[i].addEventListener("click", function () {
    for (let j = 0; j < tabs.length; j++) {
      if (j === i) {
        tabs[j].setAttribute("tabindex", "0");
        tabs[j].setAttribute("aria-selected", "true");
        panels[j].removeAttribute("hidden");
      } else {
        tabs[j].setAttribute("tabindex", "-1");
        tabs[j].setAttribute("aria-selected", "false");
        panels[j].setAttribute("hidden", true);
      }
    }
  });
  tabs[i].addEventListener("keydown", function (e) {
    // Down ARROW → move focus to next tab
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      let next = (i + 1) % tabs.length;
      tabs[next].focus();
    }

    // Up ARROW → move focus to previous tab
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      let prev = (i - 1 + tabs.length) % tabs.length;
      tabs[prev].focus();
    }

    // ENTER or SPACE → manually activate the tab
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      this.click(); // triggers your existing click handler
    }
  });
}

tabs[0].setAttribute("tabindex", "0");
tabs[0].setAttribute("aria-selected", "true");
panels[0].removeAttribute("hidden");

// tablist orientation
if (window.innerWidth < 500) {
  tabList.setAttribute("aria-orientation", "horizontal");
} else {
  tabList.setAttribute("aria-orientation", "vertical");
}
