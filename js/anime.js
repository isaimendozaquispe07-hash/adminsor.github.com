//metodo carrusel
let index = 0;

function cambiarSlide() {
  const slides = document.querySelectorAll(".carrusel-slide");

  slides.forEach((slide, i) => {
    slide.style.opacity = i === index ? "1" : "0";
  });

  index = (index + 1) % slides.length;
}

cambiarSlide();
setInterval(cambiarSlide, 4000); // cambia cada 4s
