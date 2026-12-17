import React, { useState, useEffect, Children } from 'react';
import './Carousel.css';

export function Carousel({
    children,
    autoplay = false,
    interval = 4000,
    showIndicators = true
}) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const slides = Children.toArray(children);
    const totalSlides = slides.length;

    //Moves to the next slide
    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }

    //Moves to the previous slide
    const previousSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    }

    useEffect(() => {
        if (autoplay == false || isPaused || totalSlides <= 1){
            return; 
        }

        const timer = setInterval(nextSlide, interval); 
        return () => clearInterval(timer);
    }, [autoplay, isPaused, interval, totalSlides]); 

    if (totalSlides == 0) return null; 

    return (
        <div
        className="carouselContainer"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        >
            <div
            className="carouselSlideContainer"
            >
                {slides.map((slide, index) => (
                    <div
                    className="carouselSlide"
                    key={index}>
                        {slide}
                    </div>
                ))}
            </div>

            {totalSlides > 1 && (
                <>
                    <button
                        className="carouselButton prevButton"
                        onClick={previousSlide}
                    >
                      &#10094;
                    </button>
                    <button
                        className="carouselButton nextButton"
                        onClick={nextSlide}
                    >
                      &#10095;
                    </button>
                </>
            )
            }

            {showIndicators && totalSlides > 1 && (
                <div
                className="carouselIndicator">
                    {slides.map((_, index) => (
                        <button
                        key={index}
                        className={`carouselDot ${index === currentIndex ? 'activeDot' : ''}`}
                        onClick={() => setCurrentIndex(index)}
                        />
                    ))

                    }
                </div>
            )}
        </div>
    );
}   