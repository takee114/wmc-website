import React, { useState, useEffect, useRef } from "react";

const FeaturedServices = () => {
  const [sectionVisible, setSectionVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);
  const [mobileActiveCard, setMobileActiveCard] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef(null);
  const cardRefs = useRef({});

  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Section visibility observer
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setSectionVisible(true);

          const services = [1, 2, 3, 4];
          services.forEach((id, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, id]);
            }, 300 * index);
          });

          sectionObserver.disconnect();
        }
      },
      {
        root: null,
        threshold: 0.2,
        rootMargin: "0px",
      }
    );

    // Mobile card content reveal observer
    const mobileCardObserver = new IntersectionObserver(
      (entries) => {
        if (!isMobile) return;

        entries.forEach((entry) => {
          const cardId = parseInt(entry.target.dataset.cardId);
          if (entry.isIntersecting && visibleCards.includes(cardId)) {
            setTimeout(() => {
              setMobileActiveCard(cardId);
            }, 300); // Reduced from 500ms to 300ms
          }
        });
      },
      {
        root: null,
        threshold: 0.5,
        rootMargin: "-50px 0px",
      }
    );

    if (sectionRef.current) {
      sectionObserver.observe(sectionRef.current);
    }

    // Observe cards for mobile auto-reveal
    if (isMobile) {
      Object.values(cardRefs.current).forEach((ref) => {
        if (ref) mobileCardObserver.observe(ref);
      });
    }

    return () => {
      sectionObserver.disconnect();
      mobileCardObserver.disconnect();
      window.removeEventListener("resize", checkMobile);
    };
  }, [isMobile, visibleCards]);

  const isCardActive = (id) => {
    if (isMobile) {
      return mobileActiveCard === id;
    }
    return false;
  };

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
      details: [
        "MRI & CT Scan",
        "Echocardiogram",
        "X-Ray & Ultrasound",
        "Digital Mammography",
        "Colonoscopy & Endoscopy",
      ],
      icon: "fas fa-brain",
      color: colors.red,
      image: "/assets/services/img1.webp",
      imageAlt: "MRI scanning equipment",
    },
    {
      id: 2,
      title: "Advanced Laboratory",
      details: [
        "Clinical Chemistry",
        "Hematology",
        "Microbiology",
        "Cholesterol Panel",
        "Hormone Analysis",
        "Electrolyte panel",
      ],
      icon: "fas fa-microscope",
      color: colors.blue,
      image: "/assets/services/labratory.webp",
      imageAlt: "Laboratory equipment and microscope",
    },
    {
      id: 3,
      title: "Surgery",
      details: [
        "Laparoscopic Surgery",
        "Orthopedic Surgery",
        "Gynecologic Surgery",
        "Neurosurgery",
        "ENT Surgery",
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
      details: [],
      icon: "fas fa-box",
      color: colors.gold,
      image: "/assets/services/package.webp",
      imageAlt: "Health checkup package",
      action: { type: "button", label: "View Packages", href: "/packages" },
    },
  ];

  return (
    <section
      className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-b from-gray-50 to-white"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-12 md:mb-20 transition-all duration-700 transform ${
            sectionVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <h3
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-5"
            style={{ color: colors.navy }}
          >
            Featured Services
          </h3>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Experience healthcare excellence with our exceptional services and
            facilities
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              ref={(el) => (cardRefs.current[service.id] = el)}
              data-card-id={service.id}
              className={`relative service-card h-96 overflow-hidden rounded-xl transition-all duration-700 shadow-lg hover:shadow-2xl ${
                !isMobile ? "cursor-pointer" : ""
              } group ${
                visibleCards.includes(service.id)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{
                minWidth: "280px",
              }}
            >
              {/* Background image */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    isCardActive(service.id)
                      ? "scale-110"
                      : !isMobile
                      ? "group-hover:scale-110"
                      : ""
                  }`}
                />

                {/* Dark overlay */}
                <div
                  className={`absolute inset-0 bg-black transition-all duration-500 ${
                    isCardActive(service.id)
                      ? "bg-opacity-0"
                      : !isMobile
                      ? "bg-opacity-50 group-hover:bg-opacity-0"
                      : "bg-opacity-50"
                  }`}
                />

                {/* Colored overlay */}
                <div
                  className={`absolute inset-0 transition-all duration-500 ${
                    isCardActive(service.id)
                      ? "opacity-90"
                      : !isMobile
                      ? "opacity-0 group-hover:opacity-90"
                      : "opacity-0"
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${service.color} 0%, rgba(10, 49, 97, 0.95) 100%)`,
                  }}
                />
              </div>

              {/* Default centered content */}
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center text-center p-6 md:p-8 z-10 transition-opacity duration-300 ${
                  isCardActive(service.id)
                    ? "opacity-0"
                    : !isMobile
                    ? "group-hover:opacity-0"
                    : "opacity-100"
                }`}
              >
                <div
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-4 md:mb-6 bg-white"
                  style={{
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                  }}
                >
                  <i
                    className={`${service.icon} text-2xl md:text-3xl`}
                    style={{ color: service.color }}
                  />
                </div>

                <h4
                  className="text-xl md:text-2xl font-bold text-white"
                  style={{ textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}
                >
                  {service.title}
                </h4>
              </div>

              {/* Hover/reveal state content */}
              <div
                className={`absolute inset-0 flex flex-col ${
                  isMobile
                    ? "items-center justify-center text-center"
                    : "justify-center"
                } p-6 md:p-10 transition-all duration-500 transform ${
                  isCardActive(service.id)
                    ? "opacity-100 translate-y-0"
                    : !isMobile
                    ? "opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0"
                    : "opacity-0 translate-y-8"
                } z-10`}
              >
                {/* Title */}
                <h4
                  className={`text-xl md:text-2xl font-bold text-white mb-4 transition-all duration-300 transform ${
                    isCardActive(service.id) && isMobile
                      ? "opacity-100 translate-y-0 scale-100"
                      : isMobile
                      ? "opacity-0 translate-y-4 scale-95"
                      : ""
                  }`}
                  style={{
                    textShadow: "0 2px 4px rgba(0,0,0,0.3)",
                    transitionDelay: isMobile ? "50ms" : "0ms", // Reduced from 200ms
                  }}
                >
                  {service.title}
                </h4>

                {/* Description */}
                {service.description && (
                  <p
                    className={`text-white text-base md:text-lg mb-6 font-medium leading-relaxed transition-all duration-300 transform ${
                      isCardActive(service.id) && isMobile
                        ? "opacity-100 translate-y-0"
                        : isMobile
                        ? "opacity-0 translate-y-4"
                        : ""
                    }`}
                    style={{
                      textShadow: "0 1px 3px rgba(0,0,0,0.3)",
                      transitionDelay: isMobile ? "100ms" : "0ms", // Reduced from 400ms
                    }}
                  >
                    {service.description}
                  </p>
                )}

                {/* Details section */}
                {service.details.length > 0 && (
                  <div className={`mb-6 ${isMobile ? "max-w-xs" : ""}`}>
                    <div
                      className={`space-y-2 md:space-y-3 ${
                        isMobile ? "text-left" : ""
                      }`}
                    >
                      {service.details.map((detail, idx) => (
                        <div
                          key={idx}
                          className={`flex items-center transition-all duration-300 transform ${
                            isCardActive(service.id) && isMobile
                              ? "opacity-100 translate-x-0 scale-100"
                              : isMobile
                              ? "opacity-0 translate-x-4 scale-95"
                              : "opacity-100 translate-x-0"
                          }`}
                          style={{
                            transitionDelay: isMobile
                              ? `${150 + idx * 30}ms` // Reduced from 600 + (idx * 100)ms
                              : "0ms",
                          }}
                        >
                          <div className="w-2 h-2 rounded-full bg-white mr-3 flex-shrink-0" />
                          <span
                            className="text-white text-sm md:text-base font-medium leading-relaxed"
                            style={{ textShadow: "0 1px 2px rgba(0,0,0,0.2)" }}
                          >
                            {detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Button */}
                {service.action?.type === "button" && (
                  <a
                    href={service.action.href}
                    className={`inline-block px-4 md:px-6 py-2 md:py-3 bg-white rounded-full font-medium transition-all duration-300 hover:bg-opacity-90 hover:shadow-lg transform ${
                      !isMobile ? "mt-auto self-start" : ""
                    } ${
                      isCardActive(service.id) && isMobile
                        ? "opacity-100 translate-y-0 scale-100"
                        : isMobile
                        ? "opacity-0 translate-y-4 scale-95"
                        : "opacity-100 translate-y-0"
                    }`}
                    style={{
                      color: service.color,
                      transitionDelay: isMobile
                        ? `${150 + service.details.length * 30 + 50}ms`
                        : "0ms", // Reduced calculation
                    }}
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
