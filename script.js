document.addEventListener("DOMContentLoaded", () => {
  // Portfolio fade-in
  const portfolioItems = document.querySelectorAll(".portfolio-item");
  const portfolioObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.classList.add("fade-in");
        }
      });
    },
    { threshold: 0.2 }
  );
  portfolioItems.forEach(item => portfolioObserver.observe(item));

  // Skill bars animation
  const skills = document.querySelectorAll(".bar");
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.5 }
  );
  skills.forEach(skill => skillsObserver.observe(skill));
});

// Project buttons
function openWebsite1() { window.open("https://akila27-18.github.io/Lotus-Boutique/", "_blank"); }
function openWebsite2() { window.open("https://akila27-18.github.io/Nutrition/", "_blank"); }
function openWebsite3() { window.open("https://akila27-18.github.io/OrganicFarming/", "_blank"); }
