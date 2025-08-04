import { useState, useEffect, useRef } from 'react';
import './TestimonialsCarousel.css';

const TestimonialsCarousel = ({
  testimonials = [],
  intervalMs = 5000,
  pauseOnHover = true,
}) => {
  const [index, setIndex] = useState(0);
  const isHoveredRef = useRef(false);
  const intervalRef = useRef(null);

  // advance function stable
  const advance = () => {
    setIndex((i) => (i + 1) % testimonials.length);
  };

  // core loop: runs every intervalMs unless paused
  useEffect(() => {
    if (!testimonials.length) return;

    const tick = () => {
      if (pauseOnHover && isHoveredRef.current) return;
      advance();
    };

    intervalRef.current = setInterval(tick, intervalMs);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [testimonials, intervalMs, pauseOnHover]);

  const handleMouseEnter = () => {
    if (pauseOnHover) isHoveredRef.current = true;
  };
  const handleMouseLeave = () => {
    if (pauseOnHover) {
      isHoveredRef.current = false;
      // optional: give a slight delay before next auto-advance so user doesn't feel jumpy
      // we clear and restart interval to reset timing
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        if (pauseOnHover && isHoveredRef.current) return;
        advance();
      }, intervalMs);
    }
  };

  if (!testimonials.length) return null;

  return (
    <div
      className="carousel"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
    >
      <div className="slides">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className={`slide ${i === index ? 'active' : ''}`}
            aria-hidden={i !== index}
          >
            <blockquote className="quote">
              <p>&ldquo;{t.quote}&rdquo;</p>
              <footer className="attribution">
                <span className="author">{t.author}</span>
                {t.role && <span className="role">, {t.role}</span>}
              </footer>
            </blockquote>
          </div>
        ))}
      </div>

      <div className="controls">
        <button
          aria-label="Previous testimonial"
          onClick={() =>
            setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
          }
          className="nav-button"
        >
          ‹
        </button>
        <div className="indicators">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`S how testimonial ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`dot ${i === index ? 'current' : ''}`}
            />
          ))}
        </div>
        <button
          aria-label="Next testimonial"
          onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
          className="nav-button"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default TestimonialsCarousel;
