const forms = document.querySelectorAll("form");
// const nInline = forms[0];

const allFields = document.querySelectorAll("input");

const firstName = allFields[0];
firstName.setAttribute("aria-invalid", "false");
const familyName = allFields[1];
familyName.setAttribute("aria-invalid", "false");
const emailAddress = allFields[2];
emailAddress.setAttribute("aria-invalid", "false");
const phoneNumber = allFields[3];

const fnError = document.getElementById("fn-error");
const gnError = document.getElementById("gn-error");
const emailError = document.getElementById("e-error");
const phoneError = document.getElementById("p-error");

function showError() {
  if (!firstName.validity.valid) {
    fnError.textContent = firstName.validationMessage;
    firstName.setAttribute("aria-invalid", "true");
    firstName.style.backgroundColor = "#ffbbbb";
    firstName.style.borderColor = "#ffbbbb";
  } else {
    fnError.textContent = "";
    firstName.setAttribute("aria-invalid", "false");

    firstName.style.backgroundColor = "";
    firstName.style.borderColor = "";
  }

  if (!familyName.validity.valid) {
    gnError.textContent = familyName.validationMessage;
    familyName.setAttribute("aria-invalid", "true");
    familyName.style.backgroundColor = "#ffbbbb";
    familyName.style.borderColor = "#ffbbbb";
  } else {
    gnError.textContent = "";
    familyName.setAttribute("aria-invalid", "false");
    familyName.style.backgroundColor = "";
    familyName.style.borderColor = "";
  }

  if (!emailAddress.validity.valid) {
    emailError.textContent = emailAddress.validationMessage;
    emailAddress.setAttribute("aria-invalid", "true");
    emailAddress.style.backgroundColor = "#ffbbbb";
    emailAddress.style.borderColor = "#ffbbbb";
  } else {
    emailError.textContent = "";
    emailAddress.setAttribute("aria-invalid", "false");
    emailAddress.style.backgroundColor = "";
    emailAddress.style.borderColor = "";
  }

  if (!phoneNumber.validity.valid) {
    phoneError.textContent = phoneNumber.validationMessage;
    phoneNumber.style.backgroundColor = "#ffbbbb";
    phoneNumber.style.borderColor = "#ffbbbb";
  } else {
    phoneError.textContent = "";
    phoneNumber.style.backgroundColor = "";
    phoneNumber.style.borderColor = "";
  }
}

forms[0].addEventListener("submit", (event) => {
  event.preventDefault();
  showError();
  const fields = [firstName, familyName, emailAddress, phoneNumber];
  for (let i = 0; i < fields.length; i++) {
    if (!fields[i].validity.valid) {
      fields[i].focus();

      break;
    }
  }
});

const legends = document.querySelectorAll("legend");
const contactLabel = legends[2].textContent.replace(" (required)", "");
const topicLabel = legends[3].textContent.replace(" (required)", "");

const contactMethod = document.querySelectorAll('[name="contact-method"]');
const topics = document.querySelectorAll('[name="topics"]');
const frequency = document.querySelector("#frequency");
const labels = document.querySelectorAll("label");
const lastLabel = labels[labels.length - 1];

const lastLabelText = lastLabel
  .querySelector("span")
  .textContent.replace(" (required)", "");
contactMethod[0].setAttribute("aria-invalid", "false");
topics[0].setAttribute("aria-invalid", "false");
frequency.setAttribute("aria-invalid", "false");

function showError2() {
  const previousErrors = forms[1].querySelectorAll(".errorMessage");

  for (let i = 0; i < previousErrors.length; i++) {
    previousErrors[i].remove();
  }

  // Remove the previous error block
  const previousHeading = document.querySelector("#error-heading");
  const previousList = document.querySelector("#error-list");

  if (previousHeading) {
    previousHeading.remove();
    previousList.remove();
  }

  let contactSelected = false;

  for (let i = 0; i < contactMethod.length; i++) {
    if (contactMethod[i].checked) {
      contactSelected = true;
      contactMethod[0].setAttribute("aria-invalid", "false");

      break;
    } else {
      contactSelected = false;
    }
  }

  let topicSelected = false;

  for (let i = 0; i < topics.length; i++) {
    if (topics[i].checked) {
      topicSelected = true;
      topics[0].setAttribute("aria-invalid", "false");

      break;
    } else {
      topicSelected = false;
    }
  }

  let frequencySelected = frequency.value !== "";
  if (frequencySelected) {
    frequency.setAttribute("aria-invalid", "false");
  }

  if (!contactSelected || !topicSelected || !frequencySelected) {
    const errorHeading = document.createElement("h3");
    const errorList = document.createElement("ul");

    errorHeading.id = "error-heading";
    errorList.id = "error-list";

    errorHeading.textContent = "There was a problem with your submission.";

    legends[1].after(errorHeading);
    errorHeading.after(errorList);

    if (!contactSelected) {
      const listItem = document.createElement("li");
      const errorLink = document.createElement("a");

      errorLink.href = "#contact-email";
      errorLink.textContent = contactLabel;

      listItem.appendChild(errorLink);
      listItem.append(" is not selected.");

      errorList.appendChild(listItem);

      const mError = document.createElement("p");

      contactMethod[0].setAttribute("aria-invalid", "true");

      mError.classList = "errorMessage";
      legends[2].appendChild(mError);
      mError.textContent = "Please select a preferred contact method.";
    }

    if (!topicSelected) {
      const listItem = document.createElement("li");
      const errorLink = document.createElement("a");

      errorLink.href = "#topic-news";
      errorLink.textContent = topicLabel;

      listItem.appendChild(errorLink);
      listItem.append(" is not selected.");

      errorList.appendChild(listItem);

      const tError = document.createElement("p");

      topics[0].setAttribute("aria-invalid", "true");

      tError.classList = "errorMessage";
      legends[3].appendChild(tError);
      tError.textContent = "Please select at least one preferred topic.";
    }

    if (!frequencySelected) {
      const listItem = document.createElement("li");
      const errorLink = document.createElement("a");

      errorLink.href = "#frequency";
      errorLink.textContent = lastLabelText;

      listItem.appendChild(errorLink);
      listItem.append(" is not selected.");

      errorList.appendChild(listItem);

      const fError = document.createElement("p");
      fError.id = "frequency-E";
      frequency.setAttribute("aria-describedby", fError.id);

      frequency.setAttribute("aria-invalid", "true");
      fError.classList = "errorMessage";
      fError.textContent = "Please select a preferred frequency.";
      lastLabel.after(fError);
    }

    errorHeading.tabIndex = -1;
    errorHeading.focus();
  }
}

forms[1].addEventListener("submit", (event) => {
  event.preventDefault();
  showError2();
});
