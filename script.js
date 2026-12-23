const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Add your real profile and repository URLs here before publishing.
const profile = {
  github: "https://github.com/YOUR-GITHUB-USERNAME",
  linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN-PROFILE/",
  repositories: {
    excel: "https://github.com/YOUR-GITHUB-USERNAME/YOUR-EXCEL-REPOSITORY",
    python: "https://github.com/YOUR-GITHUB-USERNAME/YOUR-PYTHON-REPOSITORY",
    ai: "https://github.com/YOUR-GITHUB-USERNAME/YOUR-AI-ANALYST-REPOSITORY"
  }
};
document.querySelectorAll('[data-link="github"]').forEach(a => a.href = profile.github);
document.querySelectorAll('[data-link="linkedin"]').forEach(a => a.href = profile.linkedin);
document.querySelectorAll("[data-repo]").forEach(a => {
  const url = profile.repositories[a.dataset.repo];
  a.href = url;
  a.addEventListener("click", event => {
    if (url.includes("YOUR-")) {
      event.preventDefault();
      alert("Add your real GitHub repository URL in script.js before publishing.");
    }
  });
});
