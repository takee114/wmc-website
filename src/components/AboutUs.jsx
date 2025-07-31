import React, { useState, useEffect, useRef } from "react";

const AboutUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const slideInterval = useRef(null);
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  // Color palette
  const colors = {
    navy: "#0a3161",
    red: "#8a181a",
    green: "#1c603b",
    gold: "#b98e2e",
    blue: "#1362a1",
  };

  // Breaking the paragraph into more readable sections
  const paragraphSections = [
    "Founded in 2015, Washington Healthcare PLC has emerged as Ethiopia's premier healthcare provider, operating two medical centers with 80 beds, two pharmacies, and a diagnostic center with over 300 healthcare professionals serving more than 2 million patients.",

    "Our ambitious plan includes establishing 10 hospitals, 30 medical centers, and 100 pharmacies across the region.",

    "We combine cutting-edge technology with Washington State's healthcare expertise to deliver exceptional care to both local communities and international patients through our commitment to accessibility, excellence, and innovation.",
  ];

  // Slideshow images with colors for indicators
  const slides = [
    {
      image: "/assets/bes.jpg",
      color: colors.navy,
    },
    {
      image: "/assets/imaging-9.jpg",
      color: colors.red,
    },
    {
      image: "/assets/img1.jpg",
      color: colors.green,
    },
    {
      image: "/assets/bulbula-5.jpg",
      color: colors.blue,
    },
  ];

  // Card tilt effect handlers
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate tilt values (from center of card)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Max tilt angle in degrees
    const maxTiltX = 5;
    const maxTiltY = 5;

    // Calculate tilt based on mouse position relative to center
    // Reversed for natural tilt effect (negative when mouse is on positive side)
    const tiltX = ((y - centerY) / centerY) * maxTiltX;
    const tiltY = ((centerX - x) / centerX) * maxTiltY;

    setCardTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    // Reset tilt when mouse leaves
    setCardTilt({ x: 0, y: 0 });
  };

  // Navigate slideshow
  const goToSlide = (index) => {
    setCurrentSlide(index);
    resetSlideInterval();
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    resetSlideInterval();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    resetSlideInterval();
  };

  const resetSlideInterval = () => {
    if (slideInterval.current) {
      clearInterval(slideInterval.current);
    }
    slideInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000); // Auto slide every 2 seconds
  };

  useEffect(() => {
    // Auto-advance slideshow every 2 seconds
    slideInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000);

    // Animation on scroll into view
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      if (slideInterval.current) {
        clearInterval(slideInterval.current);
      }
    };
  }, [slides.length]);

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left column: Content (7/12) */}
          <div
            className={`lg:col-span-7 transition-all duration-1000 transform ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            {/* 3D CARD DESIGN WITH GOLD CORNER ONLY */}
            <div
              ref={cardRef}
              className="bg-white rounded-lg relative overflow-hidden transition-all duration-500"
              style={{
                border: `1px solid #e5e7eb`,
                boxShadow: isVisible
                  ? `0 ${isHovering ? "30px" : "20px"} 50px rgba(0,0,0,0.1), 
                   0 ${isHovering ? "15px" : "10px"} 20px rgba(0,0,0,0.05)`
                  : "0 5px 15px rgba(0,0,0,0.05)",
                transform: isVisible
                  ? `perspective(1000px) 
                   rotateX(${cardTilt.x}deg) 
                   rotateY(${cardTilt.y}deg) 
                   translateZ(${isHovering ? "10px" : "0"})`
                  : "perspective(1000px) rotateX(5deg) rotateY(0deg) translateZ(0)",
                transition: isHovering
                  ? "transform 0.1s ease-out, box-shadow 0.3s ease-out"
                  : "transform 0.5s ease-out, box-shadow 0.5s ease-out",
              }}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Header with gold accent */}
              <div className="relative py-6 px-8 border-b border-gray-100">
                <h2
                  className="text-3xl font-bold text-center"
                  style={{ color: colors.navy }}
                >
                  About Us
                </h2>
                <div
                  className="absolute bottom-0 left-0 h-0.5 w-full"
                  style={{ backgroundColor: colors.gold }}
                ></div>
              </div>

              {/* Main content area with simple styling */}
              <div className="p-8">
                {/* Simple paragraph presentation */}
                <div className="text-gray-700 leading-relaxed text-lg space-y-6">
                  {paragraphSections.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Gold corner accent */}
              <div
                className="absolute top-0 right-0 w-16 h-16 overflow-hidden"
                style={{
                  clipPath: "polygon(100% 0, 0 0, 100% 100%)",
                  background: colors.gold,
                  opacity: 0.8,
                }}
              ></div>

              {/* Add shine effect on hover */}
              {isHovering && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0) 100%)",
                    transform: `translateX(${cardTilt.y * 10}px) translateY(${
                      -cardTilt.x * 10
                    }px)`,
                    transition: "transform 0.1s ease-out",
                  }}
                ></div>
              )}
            </div>
          </div>

          {/* Right column: Carousel Slideshow (5/12) */}
          <div
            className={`lg:col-span-5 transition-all duration-1000 transform ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            {/* Elegant Carousel Slideshow */}
            <div className="relative h-[600px]">
              {/* Main carousel container with frame */}
              <div
                className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl transition-all duration-700"
                style={{
                  transform: isVisible
                    ? "translate(0, 0)"
                    : "translate(-20px, 40px)",
                  border: "8px solid white",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
                }}
              >
                {/* Image slides */}
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      currentSlide === index
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt="Washington Healthcare facility"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}

                {/* Slide indicators */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
                  {slides.map((slide, index) => (
                    <button
                      key={index}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        currentSlide === index ? "bg-white w-8" : "bg-white/50"
                      }`}
                      onClick={() => goToSlide(index)}
                    ></button>
                  ))}
                </div>

                {/* Progress bar that updates every 2 seconds */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                  <div
                    className="h-full bg-white transition-all duration-100 ease-linear"
                    style={{
                      width: `${((currentSlide + 1) / slides.length) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Large navigation buttons */}
              <button
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg z-20 hover:bg-gray-50 transition-all focus:outline-none"
                onClick={prevSlide}
                style={{ color: colors.navy }}
                aria-label="Previous slide"
              >
                <i className="fas fa-chevron-left text-xl"></i>
              </button>
              <button
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg z-20 hover:bg-gray-50 transition-all focus:outline-none"
                onClick={nextSlide}
                style={{ color: colors.navy }}
                aria-label="Next slide"
              >
                <i className="fas fa-chevron-right text-xl"></i>
              </button>

              {/* Decorative color block that changes with slide */}
              <div
                className="absolute -bottom-4 -right-4 w-24 h-24 rounded-tl-xl transition-all duration-700"
                style={{
                  backgroundColor: slides[currentSlide].color,
                  opacity: 0.15,
                }}
              ></div>

              {/* Year established tag */}
              <div
                className="absolute -left-4 top-12 bg-white py-3 px-6 rounded-lg transition-all duration-700 z-20 shadow-xl"
                style={{
                  transform: isVisible
                    ? "translate(0, 0) rotate(0deg)"
                    : "translate(-40px, 0) rotate(-5deg)",
                  borderTop: `3px solid ${colors.gold}`,
                }}
              >
                <div
                  className="font-bold text-xl"
                  style={{ color: colors.gold }}
                >
                  Since 2015
                </div>
                <div className="text-gray-500 text-sm">Serving Ethiopia</div>
              </div>

              {/* Slide counter display */}
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full z-20 text-sm">
                <span className="font-bold">{currentSlide + 1}</span>
                <span className="mx-1">/</span>
                <span>{slides.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
