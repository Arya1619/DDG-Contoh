// login.js — dipasang di semua halaman (index, keranjang, detail)

// Akun default yang selalu tersedia
const DEFAULT_USERS = [
  { name: "Admin", email: "admin@ergo.co", password: "ergo123" },
  { name: "Demo User", email: "demo@ergo.co", password: "demo123" }
];

function getUsers() {
  const stored = JSON.parse(localStorage.getItem("ergo_users") || "[]");
  // Gabungkan akun default + akun yang sudah didaftarkan user
  const allEmails = stored.map(u => u.email);
  const merged = [...stored];
  DEFAULT_USERS.forEach(u => {
    if (!allEmails.includes(u.email)) merged.push(u);
  });
  return merged;
}

function saveUsers(users) {
  // Jangan simpan akun default ke localStorage, cukup akun buatan user
  const toSave = users.filter(u => !DEFAULT_USERS.find(d => d.email === u.email));
  localStorage.setItem("ergo_users", JSON.stringify(toSave));
}

function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

function getLoggedInUser() {
  return localStorage.getItem("loggedInUser") || "";
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("loggedInUser");
  localStorage.removeItem("loggedInEmail");
  window.location.href = "login.html";
}

// Update tombol login/logout di header
function updateLoginButton() {
  const btn = document.getElementById("loginLogoutBtn");
  if (!btn) return;
  const user = getLoggedInUser();
  if (isLoggedIn() && user) {
    btn.textContent = `Logout (${user})`;
    btn.href = "#";
    btn.onclick = function (e) {
      e.preventDefault();
      logout();
    };
  } else {
    btn.textContent = "Masuk";
    btn.href = "login.html";
    btn.onclick = null;
  }
}

updateLoginButton();