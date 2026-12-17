// Demo credentials for basic client-side authentication
const VALID_CREDENTIALS = {
  username: "Mikyle",
  password: "password"
};

// Track sidebar open/closed state
let isSidebarOpen = false;

//Hides the login error modal on page load and sets up form submission handling.
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.querySelector(".modal");
  if (modal) {
    modal.style.display = "none";
  }

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      authenticateUser();
    });
  }
});

function validateLogin(event) {
  if (event && typeof event.preventDefault === "function") {
    event.preventDefault();
  }
  authenticateUser();
}

//Reads username and password inputs, validates them, and either redirects to index.html or displays the error modal.
function authenticateUser() {
  const usernameInput = document.getElementById("uname");
  const passwordInput = document.getElementById("pwd");

  if (!usernameInput || !passwordInput) {
    return;
  }

  const enteredUsername = usernameInput.value.trim();
  const enteredPassword = passwordInput.value;

  const isValid =
    enteredUsername === VALID_CREDENTIALS.username &&
    enteredPassword === VALID_CREDENTIALS.password;

  if (isValid) {
    hideModal();
    window.location.href = "index.html";
  } else {
    showModal();
  }
}

//Displays the error modal.
function showModal() {
  const modal = document.querySelector(".modal");
  if (modal) {
    modal.style.display = "block";
  }
}

//Hides the error modal. Called by the "TRY AGAIN" button's onclick="dismissModal()".
function dismissModal() {
  hideModal();
}

//Helper function to hide the error modal.
function hideModal() {
  const modal = document.querySelector(".modal");
  if (modal) {
    modal.style.display = "none";
  }
}

//Toggles the sidebar width (50px closed / 272px open), rotates the toggle button 90 degrees when open, and fades sidebar links in or out.
function toggleNav() {
  const sidebar = document.querySelector(".nav-sidebar");
  const toggleBtn = document.querySelector(".btn-toggle-nav");
  const sidebarList = document.querySelector(".nav-sidebar ul");
  const sidebarItems = document.querySelectorAll(
    ".nav-sidebar ul li span, .nav-sidebar ul li a"
  );

  if (!sidebar || !toggleBtn) {
    return;
  }

  isSidebarOpen = !isSidebarOpen;

  if (isSidebarOpen) {
    // Expand sidebar and rotate toggle button 90 degrees
    sidebar.style.width = "272px";
    toggleBtn.style.transform = "rotate(90deg)";

    if (sidebarList) {
      sidebarList.style.visibility = "visible";
    }

    // Fade links in
    sidebarItems.forEach((item) => {
      item.style.opacity = "1";
    });
  } else {
    // Collapse sidebar and reset toggle button rotation
    sidebar.style.width = "50px";
    toggleBtn.style.transform = "rotate(0deg)";

    // Fade links out, then hide list container after transition finishes
    sidebarItems.forEach((item) => {
      item.style.opacity = "0";
    });

    if (sidebarList) {
      setTimeout(() => {
        if (!isSidebarOpen) {
          sidebarList.style.visibility = "hidden";
        }
      }, 300);
    }
  }
}