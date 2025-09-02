import classNames from "classnames";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import styles from "./Carousel.module.scss";


const CarouselComponent = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);
  const length = items?.length;
  const formattedTestimonialsData = items && items.map((item) => ({
    ...item,
    personalData: item.personalData.replace(/\/n/g, "\n"),
  }));
  const itemsPerPage = 3;
  // Go to previous slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? items?.length - 1 : prevIndex - 1
    );
  };
  // Go to nexxt slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === items?.length - 1 ? 0 : prevIndex + 1
    );
  };
  // handling carousel dot click
  const handleDotClick = (idx) => {
    // if (idx < currentIndex) prevSlide(currentIndex - idx);
    // if (idx > currentIndex) nextSlide(idx - currentIndex);
    setCurrentIndex(idx);
  };

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      const interval = setInterval(nextSlide, 15000); // Automatically advance the carousel every 5 seconds
      return () => clearInterval(interval);
    }
  }, []);

  const canGoPrev = true; // Always allow going to the previous slide
  const canGoNext = true; // Always allow going to the next slide

  // Function to get visible items
  const getVisibleItems = () => {
    const newVisibleItems = [];
    if (typeof window !== "undefined" && window.innerWidth <= 768) {
      newVisibleItems.push(formattedTestimonialsData[currentIndex]);
    } else {
      if (formattedTestimonialsData) {
        for (let i = 0; i < itemsPerPage; i++) {
          const itemIndex = (currentIndex + i) % length;
          newVisibleItems.push(formattedTestimonialsData[itemIndex]);
        }
      }
    }
    return newVisibleItems;
  };

  // Add an event listener for window resize
  useEffect(() => {
    window.addEventListener("resize", getVisibleItems);

    // Call updateVisibleItems initially to set the initial state
    getVisibleItems();

    // Remove the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", getVisibleItems);
    };
  }, []);

  const visibleItems = getVisibleItems();

  // Implement touch
  const carouselRef = useRef(null);

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEndX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX !== null && touchEndX !== null) {
      const deltaX = touchStartX - touchEndX;

      if (deltaX > 50) {
        // Swipe left, go to next slide
        nextSlide();
      } else if (deltaX < -50) {
        // Swipe right, go to previous slide
        prevSlide();
      }

      setTouchStartX(null);
      setTouchEndX(null);
    }
  };

  return (
    <>
      <div
        className={classNames(styles.carousel)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        ref={carouselRef}
      >
        {/* ----------------------Previous Button--------------- */}
        <Button
          className={classNames(styles.prevButton)}
          onClick={prevSlide}
          disabled={!canGoPrev}
        >
          <Image
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/arrow/iconLeft.png`}
            alt="arrow-left"
            layout="fixed"
            width={20}
            height={24}
          />
        </Button>
        {/* -------------------Carousel Items------------------------ */}
        <div className={classNames(styles.carouselContent)}>
          {Array.isArray(visibleItems) &&
            visibleItems.map((item, index) => (
              <div
                key={index}
                className={classNames(
                  styles.carouselItem,
                  index === currentIndex ? styles.active : ""
                )}
              >
                {" "}
                <div className={classNames(styles.carouselImage)}>
                  {item && item.image && (
                    <Image
                      src={item.image}
                      alt="testimonial_image"
                      width={120}
                      height={120}
                    />
                  )}
                </div>
                <div className={classNames(styles.carouselTestimonial)}>
                  <div style={{ marginBottom: "30px" }}>
                    {" "}
                    <span style={{ color: "#eb510e", fontSize: "15px" }}>
                      <FaQuoteLeft />{" "}
                    </span>{" "}
                    {item && item.testimonials && (
                      <span>{item.testimonials.replace(/\/n/g, "\n")}</span>
                    )}
                    <span style={{ color: "#eb510e", fontSize: "15px" }}>
                      {" "}
                      <FaQuoteRight />{" "}
                    </span>
                  </div>
                  <div style={{ color: "#000", textAlign: "end" }}>
                    {item && item.position && <span>-{item.position}</span>}
                    <div
                      className={classNames(styles.overlay)}
                      style={{ whiteSpace: "pre-line" }}
                    >
                      {item && item.personalData && (
                        <span style={{ fontSize: "14px" }}>
                          {item.personalData}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
        {/* ---------------Next Button------------------------------- */}
        <Button
          className={classNames(styles.nextButton)}
          onClick={nextSlide}
          disabled={!canGoNext}
        >
          {/* <GrFormNext
            style={{ color: "#fff", width: "20px", height: "30px" }}
          /> */}
          <Image
            src={`${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/arrow/iconRight.png`}
            alt="arrow-right"
            layout="fixed"
            width={20}
            height={24}
          />
        </Button>
      </div>
      {/* ---------------Carousel Dots------------------------------ */}
      <div className={classNames(styles.carouselDots)}>
        {items?.slice(0, length).map((pos, i) => (
          <button
            key={i}
            onClick={() => handleDotClick(i)}
            className={i === currentIndex ? styles.dotActive : "dot"}
          />
        ))}
      </div>
    </>
  );
};

export default CarouselComponent;
