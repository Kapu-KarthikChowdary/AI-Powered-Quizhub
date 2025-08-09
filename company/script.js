// Redirect to login if not logged in
if (!sessionStorage.getItem("loggedIn") && !window.location.href.includes("company.html")) {
  window.location.href = "company.html";
}

function showPage(pageId) {
  document.querySelectorAll('.content').forEach(section => {
    section.classList.add('hidden');
  });
  document.getElementById(pageId).classList.remove('hidden');
}

if (!sessionStorage.getItem("loggedIn") && !window.location.href.includes("company.html")) {
  window.location.href = "company.html";
}

function logout() {
  sessionStorage.removeItem("loggedIn");
  sessionStorage.removeItem("username");
  sessionStorage.removeItem("selectedCourse");
  window.location.href = "company.html";
}
