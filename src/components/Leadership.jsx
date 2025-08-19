import React, { useState, useEffect, useRef } from "react";

const Leadership = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const leaders = [
    {
      id: 1,
      name: "Dr. Markos Feleke",
      title: "Chairman of the Board of Directors",
      subtitle: "Founder",
      image: "/assets/leadership/markos.webp",
      level: 0,
    },
    {
      id: 2,
      name: "Dr. Fasil Teffera",
      title: "General Manager",
      subtitle: "Founder",
      image: "/assets/leadership/fasil.webp",
      level: 1,
    },
    {
      id: 3,
      name: "Dr. Gasmelbari Mustafa",
      title: "Chief Quality Officer",
      subtitle: "Founder",
      image: "/assets/leadership/gasim.webp",
      level: 1,
    },
    {
      id: 4,
      name: "Dr. Zelalem Molla",
      title: "Chief Clinical Officer",
      subtitle: "",
      image: "/assets/leadership/zelalem.webp",
      level: 1,
    },
    {
      id: 5,
      name: "Wudu Adege",
      title: "Director, Finance & Admin",
      subtitle: "",
      image: "/assets/leadership/wedu.webp",
      level: 2,
    },
    {
      id: 6,
      name: "Alodia Zeru",
      title: "Director, Buisness Development & Partnerships",
      subtitle: "",
      image: "/assets/leadership/alodia.webp",
      level: 2,
    },
    {
      id: 7,
      name: "Biruk Nikodimos",
      title: "Director, ICT & Digital Health",
      subtitle: "",
      image: "/assets/leadership/biruk.webp",
      level: 2,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const LeaderCard = ({ leader, index }) => {
    // Size based on level
    const getImageSize = () => {
      if (leader.level === 0) {
        // Board leader - largest
        return "w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40";
      } else {
        // Both executives and department heads - same size
        return "w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 lg:w-26 lg:h-26";
      }
    };

    const getTextSize = () => {
      if (leader.level === 0) {
        // Board leader - largest text
        return {
          name: "text-lg sm:text-xl md:text-2xl lg:text-2xl font-extrabold",
          title:
            "text-sm sm:text-base md:text-lg max-w-[160px] sm:max-w-[180px] md:max-w-[200px]",
        };
      } else if (leader.level === 1) {
        // Executive level - medium text
        return {
          name: "text-base sm:text-lg md:text-xl font-bold",
          title:
            "text-xs sm:text-sm md:text-base max-w-[120px] sm:max-w-[140px] md:max-w-[160px]",
        };
      } else {
        // Department heads - smallest text
        return {
          name: "text-sm sm:text-base md:text-lg font-semibold",
          title:
            "text-xs sm:text-xs md:text-sm max-w-[90px] sm:max-w-[120px] md:max-w-[140px]",
        };
      }
    };

    const textSizes = getTextSize();

    return (
      <div
        className="group flex flex-col items-center text-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(40px)",
          transition: `all 0.6s ease-out ${index * 0.1}s`,
        }}
      >
        {/* Profile Picture */}
        <div className="relative mb-2 md:mb-3">
          <div
            className={`relative rounded-full overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:scale-105 ring-2 md:ring-4 ring-[#0A3161]/20 ${getImageSize()}`}
          >
            <img
              src={leader.image}
              alt={leader.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  leader.name
                )}&size=150&background=0A3161&color=fff&bold=true`;
              }}
            />
          </div>
        </div>

        {/* Name */}
        <h3
          className={`mb-1 text-[#0A3161] transition-colors duration-300 px-1 ${textSizes.name}`}
        >
          {leader.name}
        </h3>

        {/* Title */}
        <p
          className={`text-[#0A3161] leading-tight opacity-80 px-1 ${textSizes.title}`}
        >
          {leader.title}
        </p>
      </div>
    );
  };

  // Organize leaders by level
  const boardLeader = leaders.filter((l) => l.level === 0);
  const executiveLeaders = leaders.filter((l) => l.level === 1);
  const departmentHeads = leaders.filter((l) => l.level === 2);

  return (
    <section
      ref={sectionRef}
      className="py-6 sm:py-8 md:py-12 bg-white min-h-screen flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease-out",
            }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A3161] mb-3 md:mb-4">
              Meet Our Leadership
            </h2>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-[#1362A1] to-[#28965B] mx-auto mb-3 md:mb-4 rounded-full"></div>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl md:max-w-3xl mx-auto leading-relaxed px-4">
              Dedicated professionals committed to excellence, innovation, and
              transforming healthcare through visionary leadership.
            </p>
          </div>
        </div>

        {/* Organizational Hierarchy - Same structure for all device sizes */}
        <div className="flex flex-col items-center space-y-8 sm:space-y-10 md:space-y-12">
          {/* Level 1 - Board Leader */}
          <div className="w-full">
            <div className="flex justify-center w-full">
              {boardLeader.map((leader, index) => (
                <LeaderCard key={leader.id} leader={leader} index={index} />
              ))}
            </div>
          </div>

          {/* Level 2 - Executive Leaders - Increased padding */}
          <div className="w-full">
            <div className="grid grid-cols-3 gap-7 sm:gap-9 md:gap-10 justify-items-center max-w-[380px] sm:max-w-[420px] md:max-w-[460px] lg:max-w-[500px] mx-auto">
              {executiveLeaders.map((leader, index) => (
                <LeaderCard key={leader.id} leader={leader} index={index + 1} />
              ))}
            </div>
          </div>

          {/* Level 3 - Department Heads - Less wide but still spread out */}
          <div className="w-full mt-4 sm:mt-6 md:mt-8">
            <div className="flex justify-center items-start gap-x-8 sm:gap-x-12 md:gap-x-16 lg:gap-x-20 xl:gap-x-24 max-w-full mx-auto">
              {departmentHeads.map((leader, index) => (
                <div key={leader.id} className="flex-shrink-0">
                  <LeaderCard leader={leader} index={index + 4} />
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
