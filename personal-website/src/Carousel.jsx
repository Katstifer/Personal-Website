import React, { useState, useEffect, Children } from 'react';
import './Carousel.css';

export function Carousel({
    children,
    autoplay = false,
    interval = 4000,
    showIndicators = true,
    containerWidth = 40
}) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const slides = Children.toArray(children);
    const totalSlides = slides.length;

    //Moves to the next slide
    const nextSlide = () => {
        console.log("Next slide...");
        console.log("Current index: " + currentIndex);
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }

    //Moves to the previous slide
    const previousSlide = () => {
        console.log("Previous slide...");
        setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    }

    useEffect(() => {
        if (autoplay == false || isPaused || totalSlides <= 1) {
            return;
        }

        const timer = setInterval(nextSlide, interval);
        return () => clearInterval(timer);
    }, [autoplay, isPaused, interval, totalSlides]);

    if (totalSlides == 0) return null;

    return (
        <div
            className="carouselContainer"
            style={{
                width: `${containerWidth}%`
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div
                className="carouselSlideContainer"
                style={{
                    transform: `translateX(-${currentIndex * 100}%)`
                }}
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
                <div
                    className="carouselButtonContainer"
                >
                    <button
                        className="carouselButton prevButton"
                        onClick={previousSlide}
                    >
                        &#10094;
                    </button>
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

                    <button
                        className="carouselButton nextButton"
                        onClick={nextSlide}
                    >
                        &#10095;
                    </button>
                </div>
            )
            }
        </div>
    );
}   