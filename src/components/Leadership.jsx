import React, { useState, useEffect, useRef } from "react";

const Leadership = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [windowWidth, setWindowWidth] = useState(1024); // Default desktop width
  const sectionRef = useRef(null);
  const timerRef = useRef(null);

  const colors = {
    navy: "#0a3161",
    red: "#8a181a",
    green: "#1c603b",
    gold: "#b98e2e",
    blue: "#1362a1",
  };

  const leaders = [
    {
      title: "Chaiperson of Board of Directors, Founder",
      name: "Dr. Markos Feleke",
      image: "/assets/Dr-markos-2.jpg",
      color: colors.navy,
    },
    {
      title: "General Manager, Founder",
      name: "Dr. Fasil Teffera",
      image: "/assets/dr-fasil-312.png",
      color: colors.green,
    },
    {
      title: "Chief Quality Offiver, Founder",
      name: "Dr. Gasmelbari Mustafa",
      image: "/assets/Dr. Gasim.png",
      color: colors.gold,
    },
    {
      title: "Chief Clinical Officer",
      name: "Dr. Zelalem Molla",
      image: "/assets/Zelalem.png",
      color: colors.red,
    },
    {
      title: "Director, Finance & Admin",
      name: "Wudu Adege",
      image: "/assets/wedu_0.png",
      color: colors.blue,
    },
  ];

  useEffect(() => {
    // Set initial window width
    if (typeof window !== "undefined") {
      setWindowWidth(window.innerWidth);
    }

    // Add resize listener
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    if (typeof window !== "undefined") {
      window.addEventListener("resize", handleResize);
    }

    // Detect when section is visible
    const observer = new IntersectionObserver(
      (entries) => entries[0].isIntersecting && setIsVisible(true),
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    // Auto-advance carousel when visible
    if (isVisible) {
      timerRef.current = setInterval(
        () => setActiveIndex((prev) => (prev + 1) % leaders.length),
        3000
      );
    }

    return () => {
      observer?.disconnect();
      clearInterval(timerRef.current);
      if (typeof window !== "undefined") {
        window.removeEventListener("resize", handleResize);
      }
    };
  }, [isVisible, leaders.length]);

  const activeLeader = leaders[activeIndex];

  const fadeIn = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "translateY(0)" : "translateY(20px)",
    transition: "all 0.7s ease-out",
  };

  const handleNavClick = (idx) => {
    clearInterval(timerRef.current);
    setActiveIndex(idx);
    timerRef.current = setInterval(
      () => setActiveIndex((prev) => (prev + 1) % leaders.length),
      3000
    );
  };

  // Responsive card position calculation
  const getCardStyle = (idx) => {
    const diff = idx - activeIndex;

    // Handle wrapping for prev/next cards
    const adjustedDiff =
      diff < -2
        ? leaders.length + diff
        : diff > 2
        ? diff - leaders.length
        : diff;

    // Default position values for desktop
    let translateX = 0;
    let translateY = 0;
    let scale = 1;
    let opacity = 1;
    let zIndex = 5;

    // Calculate positions based on screen size and relation to active card
    if (adjustedDiff === 0) {
      // Active card
      translateX = 0;
      scale = 1;
      zIndex = 10;
    } else if (adjustedDiff === 1 || adjustedDiff === -leaders.length + 1) {
      // Next card
      translateX = windowWidth < 768 ? "50%" : "75%";
      translateY = "7%";
      scale = windowWidth < 768 ? 0.8 : 0.85;
      opacity = 0.65;
      zIndex = 5;
    } else if (adjustedDiff === -1 || adjustedDiff === leaders.length - 1) {
      // Previous card
      translateX = windowWidth < 768 ? "-50%" : "-75%";
      translateY = "7%";
      scale = windowWidth < 768 ? 0.8 : 0.85;
      opacity = 0.65;
      zIndex = 5;
    } else {
      // Hidden cards
      opacity = 0;
      scale = 0.7;
      zIndex = 1;
    }

    return {
      opacity,
      transform: `translateX(${translateX}) translateY(${translateY}) scale(${scale})`,
      zIndex,
      transition: "all 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
      pointerEvents: adjustedDiff === 0 ? "auto" : "none",
    };
  };

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 bg-gray-50 overflow-hidden relative"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        {[
          "top-0 -left-48 from-blue-50 to-indigo-50",
          "bottom-0 -right-48 from-green-50 to-blue-50",
        ].map((classes, i) => (
          <div
            key={i}
            className={`absolute w-96 h-96 rounded-full bg-gradient-to-r ${classes}`}
            style={{
              opacity: isVisible ? 0.7 : 0,
              filter: "blur(3rem)",
              transition: "opacity 1s",
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-2"
            style={{ ...fadeIn, color: colors.navy }}
          >
            Leadership
          </h2>
          <div
            className="h-1 w-16 mx-auto mt-4 rounded-full"
            style={{
              backgroundColor: activeLeader.color,
              transition: "background-color 0.5s ease",
            }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
          {/* Left content - with responsive adjustments */}
          <div
            className="order-2 lg:order-1 lg:col-span-6 px-0 sm:px-4"
            style={fadeIn}
          >
            <div
              style={{
                backgroundColor: activeLeader.color,
                width: isVisible ? "4rem" : "0",
                height: "2px",
                marginBottom: "2rem",
                transition: "width 1s, background-color 0.5s",
              }}
            />

            <p className="text-lg md:text-xl text-gray-700 mb-8 md:mb-10 leading-relaxed font-light">
              Visionary leaders driving healthcare excellence through innovation
              and compassion. Our experienced team blends medical expertise with
              strategic insight to create an environment where exceptional care
              flourishes.
            </p>

            {/* Thumbnails - with responsive sizing */}
            <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8">
              {leaders.map((leader, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavClick(idx)}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden transition-all duration-300"
                  style={{
                    opacity: idx === activeIndex ? 1 : 0.7,
                    transform: idx === activeIndex ? "scale(1.1)" : "scale(1)",
                    boxShadow:
                      idx === activeIndex
                        ? `0 0 0 2px white, 0 0 0 4px ${leader.color}`
                        : "0 2px 5px rgba(0,0,0,0.1)",
                    cursor: "pointer",
                  }}
                >
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        leader.name
                      )}&background=${leader.color.substring(1)}&color=fff`;
                    }}
                  />
                </button>
              ))}
            </div>

            {/* Navigation dots */}
            <div className="flex space-x-2">
              {leaders.map((leader, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavClick(idx)}
                  className="h-2 rounded-full transition-all duration-300 hover:opacity-80"
                  style={{
                    width: idx === activeIndex ? "2rem" : "0.5rem",
                    backgroundColor:
                      idx === activeIndex ? leader.color : "#CCC",
                    cursor: "pointer",
                  }}
                  aria-label={`Profile ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Card carousel - pushed up and centered better */}
          <div
            className="order-1 lg:order-2 lg:col-span-6 h-[340px] sm:h-[360px] md:h-[380px] flex items-center justify-center -mt-4 md:-mt-8"
            style={fadeIn}
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-md h-[280px] sm:h-[300px]">
              {/* Card container with perspective */}
              <div
                className="w-full h-full relative flex justify-center"
                style={{ perspective: "1200px" }}
              >
                {leaders.map((leader, idx) => (
                  <div
                    key={idx}
                    className="absolute top-0 w-[180px] sm:w-[200px] md:w-[230px] origin-center"
                    style={getCardStyle(idx)}
                  >
                    <div
                      className="rounded-lg overflow-hidden bg-white"
                      style={{
                        boxShadow: `0 15px 30px -10px rgba(0,0,0,0.15), 0 0 1px rgba(0,0,0,0.1)`,
                        transition: "box-shadow 0.3s ease",
                      }}
                    >
                      {/* Image container - no color stripe */}
                      <div className="relative overflow-hidden">
                        <div className="aspect-[4/5] bg-gray-100 relative">
                          <img
                            src={leader.image}
                            alt={leader.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                leader.name
                              )}&size=400&background=${leader.color.substring(
                                1
                              )}&color=fff`;
                            }}
                          />

                          {/* Subtle gradient overlay */}
                          <div
                            className="absolute inset-0"
                            style={{
                              background: `linear-gradient(to bottom, transparent 75%, rgba(0,0,0,0.3))`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Info section */}
                      <div className="p-4 bg-white">
                        <h4 className="text-base font-bold text-gray-900 mb-1">
                          {leader.name}
                        </h4>
                        <p
                          className="text-xs font-medium tracking-wide"
                          style={{ color: leader.color }}
                        >
                          {leader.title}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
