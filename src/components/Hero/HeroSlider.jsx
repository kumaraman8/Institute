
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./HeroSlider.css";

const carouselSlides = [
  "/images/hero/image_693ac56c387f3.png",
  "/images/hero/image_693c16e8edc0f.png",
  "/images/hero/image_693ac564b53f7.png",
  "/images/hero/image_69461fecb4485.png",
  "/images/hero/image_693f9234e2feb.png",
];

const extendedSlides = [
  carouselSlides[carouselSlides.length - 1],
  ...carouselSlides,
  carouselSlides[0],
];

const SLIDE_INTERVAL_MS = 10000;
const TRANSITION_DURATION_MS = 1000;

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const nextSlide = () => {
    if (!isTransitioning) return;
    setCurrentIndex((previous) =>
      previous >= extendedSlides.length - 1 ? previous : previous + 1
    );
  };

  const previousSlide = () => {
    if (!isTransitioning) return;
    setCurrentIndex((previous) => (previous <= 0 ? previous : previous - 1));
  };

  const snapToRealSlide = useCallback(() => {
    if (currentIndex === extendedSlides.length - 1) {
      setIsTransitioning(false);
      setCurrentIndex(1);
    } else if (currentIndex === 0) {
      setIsTransitioning(false);
      setCurrentIndex(carouselSlides.length);
    }
  }, [currentIndex]);

  // Automatic slide change every 10 seconds (only when resting on a real slide)
  useEffect(() => {
    if (currentIndex === 0 || currentIndex === extendedSlides.length - 1) {
      const fallbackTimer = setTimeout(
        snapToRealSlide,
        TRANSITION_DURATION_MS + 50
      );
      return () => clearTimeout(fallbackTimer);
    }

    const timer = setTimeout(() => {
      setCurrentIndex((previous) =>
        previous >= extendedSlides.length - 1 ? previous : previous + 1
      );
    }, SLIDE_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [currentIndex, snapToRealSlide]);

  // Re-enable CSS transition after an instant loop snap has painted
  useEffect(() => {
    if (isTransitioning) return;

    let innerFrameId;
    const outerFrameId = requestAnimationFrame(() => {
      innerFrameId = requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
    });

    return () => {
      cancelAnimationFrame(outerFrameId);
      cancelAnimationFrame(innerFrameId);
    };
  }, [isTransitioning]);

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") {
      return;
    }
    snapToRealSlide();
  };

  const activeRealIndex =
    (currentIndex - 1 + carouselSlides.length) % carouselSlides.length;

  return (
    <section id="home" className="hero-slider">
      {/* All slides */}
      <div
        className="hero-slider-track"
        onTransitionEnd={handleTransitionEnd}
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
          transition: isTransitioning
            ? `transform ${TRANSITION_DURATION_MS}ms ease-in-out`
            : "none",
        }}
      >
        {extendedSlides.map((image, index) => (
          <div className="hero-slide" key={`${index}-${image}`}>
            <img
              src={image}
              alt={`Institute banner ${
                ((index - 1 + carouselSlides.length) % carouselSlides.length) + 1
              }`}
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
        aria-label="Next slide"
      >
        <ChevronRight size={32} />
      </button>

      {/* Pagination dots */}
      <div className="slider-dots" aria-label="Slide pagination">
        {carouselSlides.map((slide, idx) => (
          <button
            key={slide}
            type="button"
            onClick={() => {
              if (!isTransitioning) return;
              setCurrentIndex(idx + 1);
            }}
            className={`slider-dot ${activeRealIndex === idx ? "is-active" : ""}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
