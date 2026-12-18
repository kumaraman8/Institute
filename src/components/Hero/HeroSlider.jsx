
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./HeroSlider.css";

const carouselSlides = [
  "/public/images/hero/image_693ac56c387f3.png",
  "/public/images/hero/image_693c16e8edc0f.png",
  "/public/images/hero/image_693ac564b53f7.png",
  "/public/images/hero/image_69461fecb4485.png",
  "/public/images/hero/image_693f9234e2feb.png",
];

const HeroSlider = () => {

  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState(carouselSlides);

  // Automatic slide change
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((previous) =>
        (previous + 1) % slides.length
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Next slide
  const nextSlide = () => {
    setCurrentSlide((previous) =>
      (previous + 1) % slides.length
    );
  };

  // Previous slide
  const previousSlide = () => {
    setCurrentSlide((previous) =>
      (previous - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    setSlides(prev => {
      const previousSlideImg = currentSlide === 0 ? prev[currentSlide] : prev[currentSlide - 1];
      const currentSlideImg = prev[currentSlide];
      // console.log({ currentSlideImg, currentSlide, previousSlideImg });
      
      if(previousSlideImg) {
        const prevImgIndex = prev.findIndex(i => i === previousSlideImg);
        const beforeCurrentImg = prev.filter((i, idx) => idx < prevImgIndex);
        const afterCurrentImg = prev.filter((i, idx) => idx > prevImgIndex);
        console.log({ beforeCurrentImg, afterCurrentImg, currentSlideImg, currentSlide });
      }
      return prev;
    })
  }, [currentSlide])

  return (
    <section className="hero-slider">
     

      {/* All slides */}
      <div
        className="hero-slider-track"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
        }}
      >
        {slides.map((image, index) => (
          <div className="hero-slide" key={image}>
            <img
              src={image}
              alt={`Institute banner ${index + 1}`}
            />
          </div>
        ))}
      </div>

      {/* Previous button */}
      <button
        type="button"
        className="slider-arrow slider-prev"
        onClick={previousSlide}
      >
        <ChevronLeft size={32} />
      </button>

      {/* Next button */}
      <button
        type="button"
        className="slider-arrow slider-next"
        onClick={nextSlide}
      >
        <ChevronRight size={32} />
      </button>


    </section>
  );
};

export default HeroSlider;
