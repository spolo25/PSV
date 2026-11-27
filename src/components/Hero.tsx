import { useEffect, useState } from "react";
import "./Hero.css";

const slides = [
  "/slider/imagen1.jpg",
  "/slider/imagen2.jpg",
  "/slider/imagen3.jpg",
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <section id="inicio" className="hero">

      <div className="hero-slides">
        {slides.map((slide, index) => (
          <div
            key={slide}
            className={`hero-slide ${
              index === currentSlide ? "active" : ""
            }`}
          >
            <img src={slide} alt={`Proyecto PSV ${index + 1}`} />
          </div>
        ))}
      </div>

      <button className="hero-arrow hero-arrow-left" onClick={prevSlide}>
        ‹
      </button>

      <button className="hero-arrow hero-arrow-right" onClick={nextSlide}>
        ›
      </button>

      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero-dot ${
              index === currentSlide ? "active" : ""
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Ir a imagen ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
}

export default Hero;