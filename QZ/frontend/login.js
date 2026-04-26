document.getElementById("login-form").addEventListener("submit", function(e){
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if(username && password) {
    alert(`Welcome ${username}! 🍔`);
    // Save login state to localStorage
    localStorage.setItem("loggedIn", "true");
    // Redirect to main menu
    window.location.href = "index.html";
  } else {
    alert("Please enter username and password");
  }
});