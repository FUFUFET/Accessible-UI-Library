const stars = document.querySelectorAll(".star-btn");

for (let i = 0; i < stars.length; i++) {
  const star = stars[i];

  // 1. Set initial default state for each button
  star.setAttribute("aria-pressed", "false");

  // 2. Attach click event listener to each button
  star.addEventListener("click", () => {
    const isPressed = star.getAttribute("aria-pressed");

    if (isPressed === "true") {
      star.setAttribute("aria-pressed", "false");
    } else {
      star.setAttribute("aria-pressed", "true");
    }
  });
}
