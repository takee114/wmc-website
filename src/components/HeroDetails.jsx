import React, { useState, useEffect } from "react";

// AnimatedCounter component
const AnimatedCounter = ({ to, duration = 1200, className }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    let end = typeof to === "number" ? to : parseInt(to);
    if (isNaN(end)) end = 0;
    if (start === end) return;
    let increment = end / (duration / 16);
    let current = start;
    let raf;
    const step = () => {
      current += increment;
      if (
        (increment > 0 && current >= end) ||
        (increment < 0 && current <= end)
      ) {
        setCount(end);
        return;
      }
      setCount(Math.floor(current));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  return <span className={className}>{count.toLocaleString()}</span>;
};

const HeroDetails = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-r from-[#0A3161] to-[#1362A1] text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="transform hover:scale-105 transition-transform duration-300">
            <div className="text-4xl font-bold mb-2 text-tertiary">
              <AnimatedCounter to={10} duration={1200} />+
            </div>
            <div className="text-lg opacity-90">Years of Excellence</div>
          </div>
          <div className="transform hover:scale-105 transition-transform duration-300">
            <div className="text-4xl font-bold mb-2 text-tertiary">
              <AnimatedCounter to={2000000} duration={1500} />+
            </div>
            <div className="text-lg opacity-90">Patients Served</div>
          </div>
          <div className="transform hover:scale-105 transition-transform duration-300">
            <div className="text-4xl font-bold mb-2 text-tertiary">
              <AnimatedCounter to={3} duration={1000} />
            </div>
            <div className="text-lg opacity-90">Modern Branches</div>
          </div>
          <div className="transform hover:scale-105 transition-transform duration-300">
            <div className="text-4xl font-bold mb-2 text-tertiary">24/7</div>
            <div className="text-lg opacity-90">Emergency Care</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroDetails;
