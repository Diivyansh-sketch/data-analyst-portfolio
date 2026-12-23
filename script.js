
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const profile = {
  github: "https://github.com/Divyansh-sketch",
  linkedin: "https://www.linkedin.com/in/divyansh-tripathi-796808267",
  repositories: {
    excel: "#projects",
    python: "#projects",
    ai: "#projects"
  }
};

document.querySelectorAll('[data-link="github"]').forEach(link => {
  link.href = profile.github;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.querySelectorAll('[data-link="linkedin"]').forEach(link => {
  link.href = profile.linkedin;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.querySelectorAll("[data-repo]").forEach(link => {
  const url = profile.repositories[link.dataset.repo];

  if (url) {
    link.href = url;
    link.removeAttribute("target");
  }
});

