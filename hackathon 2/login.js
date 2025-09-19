document.addEventListener('DOMContentLoaded', () => {
  // Get the form element
  const loginForm = document.querySelector('form');

  if (!loginForm) {
    console.error("Login form not found!");
    return;
  }

  // Listen for form submission
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent default form submission

    // Get form values
    const role = document.getElementById('role').value;
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // Basic validation
    if (!role || !username || !password) {
      alert("Please fill all fields");
      return;
    }

    // Role-based redirection
    if (role === "teacher") {
      window.location.href = "teacher.html"; // Teacher dashboard
    } else if (role === "student") {
      window.location.href = "student.html"; // Student dashboard
    } else {
      alert("Invalid role selected");
    }
  });
});
