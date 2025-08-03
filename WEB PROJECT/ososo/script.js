
const users = [
  { username: "admin1", password: "adminpass", role: "admin", name: "Admin User" },
  { username: "customer1", password: "custpass", role: "customer", name: "Customer User" },
  { username: "officer1", password: "officerpass", role: "loan_officer", name: "Loan Officer" }
];

const form = document.getElementById("loginForm");
if (form) {
  const errorMsg = document.getElementById("errorMsg");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = form.username.value.trim();
    const password = form.password.value.trim();
    const role = form.role.value;

    if (!username || !password || !role) {
      errorMsg.textContent = "Please fill out all fields.";
      return;
    }

    const user = users.find(u => u.username === username && u.password === password && u.role === role);

    if (!user) {
      errorMsg.textContent = "Invalid credentials.";
      return;
    }

    sessionStorage.setItem("loggedUser", JSON.stringify(user));
    if (role === "admin") {
      window.location.href = "admin_dashboard.html";
    } else if (role === "loan_officer") {
      window.location.href = "loan_officer_dashboard.html";
    } else {
      window.location.href = "dashborad.html";
    }
  });
}

// Only executes on dashboard pages
const dashUser = JSON.parse(sessionStorage.getItem("loggedUser"));
if (dashUser) {
  const nameEl = document.getElementById("userName");
  const roleEl = document.getElementById("userRole");
  const actionArea = document.getElementById("actionArea");

  if (nameEl) nameEl.textContent = dashUser.name;
  if (roleEl) roleEl.textContent = dashUser.role === "loan_officer" ? "Loan Officer" : dashUser.role.charAt(0).toUpperCase() + dashUser.role.slice(1);

  function createAction(title, description) {
    const card = document.createElement("div");
    card.className = "action-card";
    card.innerHTML = `<h3>${title}</h3><p>${description}</p>`;
    return card;
  }

  if (dashUser.role === "customer" && actionArea) {
    actionArea.appendChild(createAction("Apply for a Loan", "Start a new loan application."));
    actionArea.appendChild(createAction("Check Loan Status", "View status of your submitted applications."));
  }
}


const logoutButton = document.getElementById("logoutBtn");
if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    sessionStorage.clear();
    window.location.href = "newlogin.html";
  });
}
