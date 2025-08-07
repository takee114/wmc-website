import React, { useState, useEffect, useRef } from "react";

const FeaturedServices = () => {
  const [sectionVisible, setSectionVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);
  const [activeCard, setActiveCard] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Create Intersection Observer to detect when section is in viewport
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setSectionVisible(true);

          // Animate cards one by one with sequential timeouts
          const services = [1, 2, 3, 4]; // Card IDs
          services.forEach((id, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, id]);
            }, 300 * index); // 300ms delay between each card
          });

          // Once animation is triggered, we can disconnect the observer
          observer.disconnect();
        }
      },
      {
        root: null, // viewport
        threshold: 0.2, // trigger when 20% of the section is visible
        rootMargin: "0px",
      }
    );

    // Start observing the section
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    // Handle clicks outside cards to close active card
    const handleClickOutside = (event) => {
      if (sectionRef.current && !event.target.closest(".service-card")) {
        setActiveCard(null);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      // Clean up the observers when component unmounts
      observer.disconnect();
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  // Toggle card active state on touch/click
  const toggleCard = (id, e) => {
    e.stopPropagation();
    setActiveCard(activeCard === id ? null : id);
  };

  // Color palette
  const colors = {
    navy: "#0a3161",
    red: "#8a181a",
    green: "#1c603b",
    gold: "#b98e2e",
    blue: "#1362a1",
  };

  const services = [
    {
      id: 1,
      title: "Advanced Imaging",
      description:
        "State-of-the-art imaging services with expert interpretation",
      details: [
        "MRI & CT Scan",
        "Ultrasound",
        "X-Ray & Fluoroscopy",
        "Digital Mammography",
      ],
      icon: "fas fa-brain",
      color: colors.red,
      image: "/assets/services/imaging.webp",
      imageAlt: "MRI scanning equipment",
    },
    {
      id: 2,
      title: "Advanced Laboratory",
      description: "Comprehensive testing with rapid and accurate results",
      details: [
        "Clinical Chemistry",
        "Hematology",
        "Microbiology",
        "Molecular Diagnostics",
      ],
      icon: "fas fa-microscope",
      color: colors.blue,
      image: "/assets/services/lab.webp",
      imageAlt: "Laboratory equipment and microscope",
    },
    {
      id: 3,
      title: "Surgery",
      description:
        "Minimally invasive surgical procedures with faster recovery",
      details: [
        "General Surgery",
        "Gynecological Procedures",
        "Bariatric Surgery",
        "Hernia Repair",
      ],
      icon: "fas fa-procedures",
      color: colors.green,
      image: "/assets/services/surgery.webp",
      imageAlt: "Surgical equipment",
    },
    {
      id: 4,
      title: "Package",
      description:
        "Customized health packages for preventive care and wellness",
      details: [
        "Executive Health Check",
        "Cardiac Evaluation",
        "Women's Wellness",
        "Senior Citizen Care",
      ],
      icon: "fas fa-box",
      color: colors.gold,
      image: "/assets/services/package.webp",
      imageAlt: "Health checkup package",
      action: { type: "button", label: "View Packages", href: "/packages" },
    },
  ];

  return (
    <section
      className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-20 transition-all duration-700 transform ${
            sectionVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <h3
            className="text-5xl font-bold mb-5"
            style={{ color: colors.navy }}
          >
            Featured Services
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience healthcare excellence with our exceptional services and
            facilities
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {services.map((service) => (
            <div
              key={service.id}
              className={`relative service-card h-96 overflow-hidden rounded-xl transition-all duration-700 shadow-lg hover:shadow-2xl cursor-pointer group ${
                visibleCards.includes(service.id)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{
                minWidth: "280px",
              }}
              onClick={(e) => toggleCard(service.id, e)}
            >
              {/* Background image */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    activeCard === service.id
                      ? "scale-110"
                      : "group-hover:scale-110"
                  }`}
                />
                <div
                  className={`absolute inset-0 bg-black transition-all duration-500 ${
                    activeCard === service.id
                      ? "bg-opacity-0"
                      : "bg-opacity-50 group-hover:bg-opacity-0"
                  }`}
                ></div>

                {/* Colored overlay that appears on hover/tap */}
                <div
                  className={`absolute inset-0 transition-all duration-500 ${
                    activeCard === service.id
                      ? "opacity-90"
                      : "opacity-0 group-hover:opacity-90"
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${service.color} 0%, rgba(10, 49, 97, 0.95) 100%)`,
                  }}
                ></div>
              </div>

              {/* Default centered content (non-hover/tap state) */}
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10 transition-opacity duration-300 ${
                  activeCard === service.id
                    ? "opacity-0"
                    : "group-hover:opacity-0"
                }`}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-6 bg-white"
                  style={{
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                  }}
                >
                  <i
                    className={`${service.icon} text-3xl`}
                    style={{ color: service.color }}
                  ></i>
                </div>

                <h4
                  className="text-2xl font-bold text-white"
                  style={{ textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}
                >
                  {service.title}
                </h4>
              </div>

              {/* Hover/tap state content */}
              <div
                className={`absolute inset-0 flex flex-col justify-center p-10 transition-all duration-500 transform ${
                  activeCard === service.id
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0"
                } z-10`}
              >
                <h4
                  className="text-2xl font-bold text-white mb-4"
                  style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
                >
                  {service.title}
                </h4>

                <p
                  className="text-white text-lg mb-6 font-medium"
                  style={{ textShadow: "0 1px 3px rgba(0,0,0,0.3)" }}
                >
                  {service.description}
                </p>

                {/* Details section */}
                <div className="mb-6">
                  <div className="grid grid-cols-1 gap-y-3">
                    {service.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center">
                        <i className="fas fa-check-circle text-white mr-3 text-sm"></i>
                        <span
                          className="text-white text-base font-medium"
                          style={{ textShadow: "0 1px 2px rgba(0,0,0,0.2)" }}
                        >
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Button - prevent default for navigation links */}
                {service.action?.type === "button" && (
                  <a
                    href={service.action.href}
                    className="inline-block px-6 py-3 bg-white rounded-full font-medium transition-all duration-300 hover:bg-opacity-90 hover:shadow-lg mt-auto self-start"
                    style={{ color: service.color }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>{service.action.label}</span>
                    <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
