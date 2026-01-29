/* TO-DO LIST */
function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    ${taskText}
    <button onclick="this.parentElement.remove()">Delete</button>
  `;

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const agree = document.getElementById("agree");

  clearErrors();

  // Name validation
  if (name.value.trim() === "") {
    showError(name, "Name is required");
    isValid = false;
  }

  // Email validation
  if (!validateEmail(email.value)) {
    showError(email, "Enter a valid email");
    isValid = false;
  }

  // Phone validation (10 digits)
  if (!/^[0-9]{10}$/.test(phone.value)) {
    showError(phone, "Enter a valid 10-digit phone number");
    isValid = false;
  }

  // Subject validation
  if (subject.value === "") {
    showError(subject, "Please select a subject");
    isValid = false;
  }

  // Message validation
  if (message.value.trim().length < 10) {
    showError(message, "Message must be at least 10 characters");
    isValid = false;
  }

  // Checkbox validation
  if (!agree.checked) {
    showError(agree, "You must agree before submitting");
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully!");
    this.reset();
  }
});

function showError(input, message) {
  input.parentElement.querySelector(".error").textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(err => err.textContent = "");
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
