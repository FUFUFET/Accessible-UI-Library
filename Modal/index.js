// =====================================
// 1. ELEMENT SELECTION
// =====================================

const paragraph = document.querySelectorAll("p");
const dialogs = document.querySelectorAll("dialog");
const ariaDialog = document.getElementById("ariaDialog");
const sections = document.querySelectorAll("section");
const headings = document.querySelectorAll("section h2");

const ariaDialogBackdrop = document.querySelector(".dialog-backdrop");

for (let i = 0; i < headings.length; i++) {
  headings[i].id = `heading-${i + 1}`;
}
for (let i = 0; i < sections.length; i++) {
  sections[i].setAttribute("aria-labelledby", headings[i].id);
}

// Set ARIA dialog attributes
ariaDialog.setAttribute("role", "dialog");
ariaDialog.setAttribute("aria-modal", "true");
ariaDialog.id = "ariaDialog";

// Hide ARIA dialog by default
ariaDialogBackdrop.hidden = true;

const firstDialog = dialogs[0];
const firstDialogHeading = firstDialog.querySelector("h3");
const ariaDialogHeading = ariaDialog.querySelector("h3");

// =====================================
// 2. DIALOG ACCESSIBILITY
// =====================================

// Native HTML dialog
firstDialogHeading.id = "first-dialog-heading";
firstDialog.setAttribute("aria-labelledby", "first-dialog-heading");

// Custom ARIA dialog
ariaDialogHeading.id = "secound-dialog-heading";
ariaDialog.setAttribute("aria-labelledby", "secound-dialog-heading");

// =====================================
// 3. CREATE BUTTONS
// =====================================

// More Info buttons
const detailBTN = document.createElement("button");

detailBTN.textContent = "More info";
detailBTN.classList.add("detail-btn");
detailBTN.type = "button";

paragraph[0].after(detailBTN);

const detailBTN2 = document.createElement("button");

detailBTN2.textContent = "More info";
detailBTN2.classList.add("detail-btn");
detailBTN2.type = "button";

paragraph[2].after(detailBTN2);

// Close button with visible text (Native dialog)
const closeBTN = document.createElement("button");

closeBTN.textContent = "Close";
closeBTN.classList.add("close-btn");
closeBTN.type = "button";

firstDialog.appendChild(closeBTN);

// Close button with visible text (ARIA dialog)
const closeBTN2 = document.createElement("button");

closeBTN2.textContent = "Close";
closeBTN2.classList.add("close-btn");
closeBTN2.type = "button";

ariaDialog.appendChild(closeBTN2);

// Close buttons with screen-reader-only text
const anotherCloseBTN = document.createElement("button");

anotherCloseBTN.classList.add("non-txt-close-btn");
anotherCloseBTN.type = "button";

const anotherCloseBTN2 = document.createElement("button");

anotherCloseBTN2.classList.add("non-txt-close-btn");
anotherCloseBTN2.type = "button";

// Create screen-reader-only text for close buttons
const srText = document.createElement("span");

srText.classList.add("sr-only");
srText.textContent = "Close";

anotherCloseBTN.append(srText);

const srText2 = document.createElement("span");

srText2.classList.add("sr-only");
srText2.textContent = "Close";

anotherCloseBTN2.append(srText2);

// Insert close buttons before dialog headings
firstDialogHeading.before(anotherCloseBTN);
ariaDialogHeading.before(anotherCloseBTN2);

// =====================================
// 4. EVENT LISTENERS
// =====================================

// Open native HTML dialog
detailBTN.addEventListener("click", () => {
  firstDialog.showModal();

  setFocusTrap(firstDialog);

  // anotherCloseBTN.focus();
});

// Select background elements for the custom ARIA dialog

const h1 = document.querySelector("h1");

// Open custom ARIA dialog
detailBTN2.addEventListener("click", () => {
  ariaDialogBackdrop.hidden = false;

  // setFocusTrap(ariaDialog);
  removeAriaFocusTrap = setFocusTrap(ariaDialog);
  // Make background content inert
  // for (let i = 0; i < sections.length; i++) {
  //   sections[i].inert = true;
  // }

  // h1.inert = true;
});

// Close native HTML dialog
function closeDialog(dialog) {
  dialog.close();
}

closeBTN.addEventListener("click", () => {
  closeDialog(firstDialog);
});

anotherCloseBTN.addEventListener("click", () => {
  closeDialog(firstDialog);
});

let removeAriaFocusTrap;
// Close custom ARIA dialog using visible Close button
closeBTN2.addEventListener("click", () => {
  ariaDialogBackdrop.hidden = true;

  // Remove inert from all background elements
  // const allInert = document.querySelectorAll("[inert]");

  // for (let i = 0; i < allInert.length; i++) {
  //   allInert[i].inert = false;
  // }
  removeAriaFocusTrap?.();
  detailBTN2.focus();
});

// Close custom ARIA dialog using screen-reader-only Close button
anotherCloseBTN2.addEventListener("click", () => {
  ariaDialogBackdrop.hidden = true;

  // Remove inert from all background elements
  // const allInert = document.querySelectorAll("[inert]");

  // for (let i = 0; i < allInert.length; i++) {
  //   allInert[i].inert = false;
  // }
  removeAriaFocusTrap?.();
  detailBTN2.focus();
});

// =====================================
// 5. FOCUS TRAP
// =====================================

function setFocusTrap(dialog) {
  const interactiveElements = [];

  const elements = [
    ...dialog.querySelectorAll(
      "button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])",
    ),
  ];

  // Collect enabled interactive elements
  for (let i = 0; i < elements.length; i++) {
    const element = elements[i];

    if (!element.disabled) {
      interactiveElements.push(element);
    }
  }

  if (interactiveElements.length === 0) {
    return;
  }

  const firstElement = interactiveElements[0];
  const lastElement = interactiveElements[interactiveElements.length - 1];

  // Move focus to the first interactive element
  firstElement.focus();

  dialog.addEventListener("keydown", handleKeydown);

  // Keep keyboard focus within the dialog
  function handleKeydown(event) {
    // console.log("Focus trap is active");
    if (event.key !== "Tab") {
      return;
    }

    if (event.shiftKey) {
      if (document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  }

  // Remove focus trap when dialog closes
  function removeFocusTrap() {
    // console.log("Focus trap is active");
    dialog.removeEventListener("keydown", handleKeydown);
  }

  if (dialog instanceof HTMLDialogElement) {
    dialog.addEventListener("close", removeFocusTrap, { once: true });
  }

  return removeFocusTrap;
}
