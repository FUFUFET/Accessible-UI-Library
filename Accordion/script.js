const headings = document.querySelectorAll("h2");
const pnls = document.querySelectorAll(".p-panel");

for (let i = 0; i < headings.length; i++) {
  const heading = headings[i];
  const button = document.createElement("button");
  button.setAttribute("aria-expanded", "false");
  button.id = `btn-${i}`;

  const arrowIcon = document.createElement("span");
  arrowIcon.classList.add("arrow-down");

  const pnl = pnls[i];
  pnl.id = `pnl-${i}`;
  // pnl.setAttribute("tabindex", "0");
  button.setAttribute("aria-controls", `${pnl.id}`);
  pnl.setAttribute("aria-labelledby", `${button.id}`);

  pnl.hidden = true;

  button.textContent = heading.textContent;
  heading.textContent = "";
  heading.appendChild(button);
  button.appendChild(arrowIcon);

  button.addEventListener("click", () => {
    if (pnl.hidden) {
      pnl.hidden = false;
      button.setAttribute("aria-expanded", "true");
    } else {
      pnl.hidden = true;
      button.setAttribute("aria-expanded", "false");
    }

    // pnl.hidden = !pnl.hidden;
  });
}
