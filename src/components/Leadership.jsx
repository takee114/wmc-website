import React, { useState, useEffect, useRef } from "react";

const Leadership = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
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
        5000
      );
    }

    return () => {
      observer?.disconnect();
      clearInterval(timerRef.current);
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
      5000
    );
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 bg-gray-50 overflow-hidden relative"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 overflow-hidden">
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
            style={{ ...fadeIn, color: activeLeader.color }}
            className="text-base font-semibold uppercase tracking-wide"
          >
            Our Team
          </h2>
          <h3
            style={{ ...fadeIn, color: colors.navy }}
            className="mt-2 text-3xl font-bold"
          >
            Leadership
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left content */}
          <div className="order-2 lg:order-1 lg:col-span-5" style={fadeIn}>
            <div
              style={{
                backgroundColor: activeLeader.color,
                width: isVisible ? "4rem" : "0",
                height: "2px",
                marginBottom: "2rem",
                transition: "width 1s",
              }}
            />

            <p className="text-lg text-gray-700 mb-10">
              Visionary leaders driving healthcare excellence through innovation
              and compassion. Our experienced team blends medical expertise with
              strategic insight to create an environment where exceptional care
              flourishes.
            </p>

            {/* Thumbnails */}
            <div className="flex flex-wrap gap-4 mb-6">
              {leaders.map((leader, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavClick(idx)}
                  className="w-12 h-12 rounded-full overflow-hidden transition-all duration-300"
                  style={{
                    opacity: idx === activeIndex ? 1 : 0.7,
                    transform: idx === activeIndex ? "scale(1.1)" : "scale(1)",
                    boxShadow:
                      idx === activeIndex
                        ? `0 0 0 2px white, 0 0 0 4px ${leader.color}`
                        : "0 2px 5px rgba(0,0,0,0.1)",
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
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: idx === activeIndex ? "2rem" : "0.5rem",
                    backgroundColor:
                      idx === activeIndex ? leader.color : "#CCC",
                  }}
                  aria-label={`Profile ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right content - Cards */}
          <div
            className="order-1 lg:order-2 lg:col-span-7 h-[400px] flex items-center"
            style={fadeIn}
          >
            {/* Adjusted positioning - moved right and centered */}
            <div className="relative w-full max-w-xs mx-auto lg:mx-0 lg:ml-auto lg:mr-8 flex justify-center">
              {leaders.map((leader, idx) => (
                <div
                  key={idx}
                  className="absolute inset-0 flex justify-center items-center transition-all duration-500"
                  style={{
                    opacity: idx === activeIndex ? 1 : 0,
                    transform: `translateX(${
                      (idx - activeIndex) * 20
                    }px) scale(${idx === activeIndex ? 1 : 0.9})`,
                    zIndex: idx === activeIndex ? 10 : 0,
                    pointerEvents: idx === activeIndex ? "auto" : "none",
                  }}
                >
                  <div
                    className="w-full rounded-xl overflow-hidden shadow-lg"
                    style={{
                      boxShadow: `0 15px 30px -10px rgba(0,0,0,0.15), 0 0 0 1px ${leader.color}20`,
                    }}
                  >
                    {/* Image */}
                    <div className="aspect-square bg-white relative">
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
                      <div
                        className="absolute inset-0 opacity-10 mix-blend-overlay"
                        style={{
                          background: `linear-gradient(135deg, ${leader.color} 0%, transparent 70%)`,
                        }}
                      />
                    </div>

                    {/* Info */}
                    <div className="p-6 bg-white">
                      <div
                        className="w-8 h-0.5 mb-4"
                        style={{ backgroundColor: leader.color }}
                      />
                      <h4 className="text-xl font-bold text-gray-900 mb-1">
                        {leader.name}
                      </h4>
                      <p
                        className="text-sm font-semibold uppercase"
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
    </section>
  );
};

export default Leadership;
