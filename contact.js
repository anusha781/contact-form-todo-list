document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let date = document.getElementById("date").value;
  let msg = document.getElementById("formMsg");

  if (!name || !email || !date) {
    msg.textContent = "All fields are required.";
    msg.style.color = "red";
    return;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
  if (!email.match(emailPattern)) {
    msg.textContent = "Invalid email format.";
    msg.style.color = "red";
    return;
  }

  // Save the date as main heading for To-Do page
  localStorage.setItem("firstTask", date);

  msg.textContent = "Form submitted! Redirecting...";
  msg.style.color = "green";

  // Redirect to To-Do page
  setTimeout(() => {
    window.location.href = "todo.html";
  }, 500);
});