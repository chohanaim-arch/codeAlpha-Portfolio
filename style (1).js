// Reveal animation
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {

  sections.forEach(section => {

    const position = section.getBoundingClientRect().top;
    const screen = window.innerHeight / 1.3;

    if(position < screen){
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }

  });

});

// Initial state
sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(40px)";
  section.style.transition = "0.8s ease";
});
