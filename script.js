const signInForm = document.getElementById("signInForm");
const registrationForm = document.getElementById("registrationForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const signInMessage = document.getElementById("signInMessage");
const successMessage = document.getElementById("successMessage");

signInForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (username.value !== "" && password.value !== "") {
    signInMessage.textContent = "Sign in successful!";
    signInMessage.style.color = "green";
    registrationForm.classList.remove("hidden");
    signInForm.classList.add("hidden");
  } else {
    signInMessage.textContent = "Enter a username and password.";
    signInMessage.style.color = "red";
  }
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "Registered successfully!";
});
