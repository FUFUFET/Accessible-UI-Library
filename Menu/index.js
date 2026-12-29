// const productsButton = document.querySelector(
//   'button[aria-controls="products-menu"]',
// );

// productsButton.addEventListener("click", (event) => {
//   if (productsButton.getAttribute("aria-expanded") !== "true") {
//     productsButton.setAttribute("aria-expanded", "true");
//   } else {
//     productsButton.setAttribute("aria-expanded", "false");
//   }
// });

// const productsMenu = document.querySelector(".top-l");

// productsMenu.addEventListener("focusout", (event) => {
//   if (!productsMenu.contains(event.relatedTarget)) {
//     productsButton.setAttribute("aria-expanded", "false");
//   }
// });

// const productBbtn = document.querySelector(
//   'button[aria-controls="product-b-menu"]',
// );

// const productBmenu = document.querySelector(".submenu-more");

// productBbtn.addEventListener("click", (event) => {
//   if (productBbtn.getAttribute("aria-expanded") !== "true") {
//     productBbtn.setAttribute("aria-expanded", "true");
//   } else {
//     productBbtn.setAttribute("aria-expanded", "false");
//   }
// });

// productBmenu.addEventListener("focusout", (event) => {
//   if (!productBmenu.contains(event.relatedTarget)) {
//     productBbtn.setAttribute("aria-expanded", "false");
//   }
// });

// const button = document.createElement("button");
// const button1 = document.createElement("button");

// button.type = "button";
// button.setAttribute("aria-labelledby", "prod");
// button.setAttribute("aria-controls", "products-menu");

// button.innerHTML = `
//   <svg
//     width="24"
//     height="24"
//     viewBox="15 15 20 20"
//     xmlns="http://www.w3.org/2000/svg"
//     aria-hidden="true"
//   >
//     <path d="M25 32.4l-9.7-9.7 1.4-1.4 8.3 8.3 8.3-8.3 1.4 1.4z" />
//   </svg>
// `;

// button1.type = "button";
// button1.setAttribute("aria-labelledby", "prodB");
// button1.setAttribute("aria-controls", "product-b-menu");

// button1.innerHTML = `
//   <svg
//     width="24"
//     height="24"
//     viewBox="15 15 20 20"
//     xmlns="http://www.w3.org/2000/svg"
//     aria-hidden="true"
//   >
//     <path d="M25 32.4l-9.7-9.7 1.4-1.4 8.3 8.3 8.3-8.3 1.4 1.4z" />
//   </svg>
// `;
// const prodLink = document.querySelector("#prod");
// const prodBLink = document.querySelector("#prodB");

// prodLink.after(button);
// prodBLink.after(button1);

function createMenuButton(labelledBy, controls) {
  const button = document.createElement("button");

  button.type = "button";
  button.setAttribute("aria-labelledby", labelledBy);
  button.setAttribute("aria-controls", controls);

  button.innerHTML = `
    <svg
      width="24"
      height="24"
      viewBox="15 15 20 20"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M25 32.4l-9.7-9.7 1.4-1.4 8.3 8.3 8.3-8.3 1.4 1.4z" />
    </svg>
  `;

  return button;
}

document
  .getElementById("prod")
  .after(createMenuButton("prod", "products-menu"));

document
  .getElementById("prodB")
  .after(createMenuButton("prodB", "product-b-menu"));
const buttons = document.querySelectorAll("button");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].setAttribute("aria-expanded", "false");
}

function toggleMenu(button, menu) {
  button.addEventListener("click", () => {
    button.setAttribute(
      "aria-expanded",
      button.getAttribute("aria-expanded") !== "true",
    );
  });

  menu.addEventListener("focusout", (event) => {
    if (!menu.contains(event.relatedTarget)) {
      button.setAttribute("aria-expanded", "false");
    }
  });
}

toggleMenu(
  document.querySelector('button[aria-controls="products-menu"]'),
  document.querySelector(".top-l"),
);

toggleMenu(
  document.querySelector('button[aria-controls="product-b-menu"]'),
  document.querySelector(".submenu-more"),
);

toggleMenu(
  document.querySelector('button[aria-controls="topC"]'),
  document.querySelector(".mainNav"),
);
