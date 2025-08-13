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
      level: 2,
    },
    {
      id: 5,
      name: "Wudu Adege",
      title: "Director, Finance & Admin",
      subtitle: "",
      image: "/assets/leadership/wedu.webp",
      level: 2,
    },
    /*{
       id: 6,
      name: "Biruk Nikodimos",
      title: "Director, ICT & Digital Health",
       subtitle: "",
       image: "/assets/leadership/biruk.webp",
       level: 2,
     },*/

    /*{
      id: 7,
      name: "Alodia Zeru",
      title: "Director, Buisness Development & Partnerships",
      subtitle: "",
      image: "/assets/leadership/alodia.webp",
      level: 2,
    },*/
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

  const LeaderCard = ({
    leader,
    index,
    isExecutive = false,
    isDepartmentHead = false,
  }) => {
    // Size based on level
    const getImageSize = () => {
      if (leader.level === 0) {
        // Board leader - largest
        return "w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36";
      } else if (isExecutive) {
        // Executive level - medium
        return "w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 lg:w-28 lg:h-28";
      } else {
        // Department heads - increased mobile size
        return "w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 lg:w-28 lg:h-28";
      }
    };

    const getTextSize = () => {
      if (leader.level === 0) {
        // Board leader - reduced font sizes
        return {
          name: "text-base sm:text-lg md:text-xl lg:text-2xl",
          title:
            "text-xs sm:text-sm md:text-base max-w-[140px] sm:max-w-[160px] md:max-w-[180px]",
        };
      } else if (isExecutive) {
        // Executive level - medium text
        return {
          name: "text-base sm:text-lg md:text-lg lg:text-xl",
          title:
            "text-sm sm:text-base md:text-base max-w-[140px] sm:max-w-[160px] md:max-w-[160px]",
        };
      } else {
        // Department heads - adjusted text sizes for better mobile visibility
        return {
          name: "text-sm sm:text-base md:text-lg lg:text-xl",
          title:
            "text-xs sm:text-sm md:text-base max-w-[90px] sm:max-w-[140px] md:max-w-[160px]",
        };
      }
    };

    const textSizes = getTextSize();

    return (
      <div
        className={`group flex flex-col items-center text-center ${
          isDepartmentHead ? "h-full justify-start" : ""
        }`}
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
              className=" h-full object-cover transition-transform duration-500 group-hover:scale-110"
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
          className={`font-bold mb-1 text-[#0A3161] transition-colors duration-300 px-1 ${textSizes.name}`}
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
      className="py-8 sm:py-12 md:py-16 bg-white min-h-screen flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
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

        {/* Organizational Hierarchy */}
        <div className="flex flex-col items-center">
          {/* Level 1 - Board Leader - Reduced bottom margin */}
          <div className="flex justify-center w-full mb-4 sm:mb-6 md:mb-8">
            {boardLeader.map((leader, index) => (
              <LeaderCard key={leader.id} leader={leader} index={index} />
            ))}
          </div>

          {/* Mobile/Small Tablet Layout - Separate levels with hierarchy */}
          <div className="md:hidden w-full space-y-6">
            {/* Level 2 - Executive Leaders on Mobile */}
            <div className="w-full">
              <div className="grid grid-cols-2 gap-6 justify-items-center max-w-sm mx-auto">
                {executiveLeaders.map((leader, index) => (
                  <LeaderCard
                    key={leader.id}
                    leader={leader}
                    index={index + 1}
                    isExecutive={true}
                  />
                ))}
              </div>
            </div>

            {/* Level 3 - Department Heads on Mobile */}
            <div className="w-full">
              {departmentHeads.length === 2 ? (
                // If exactly 2 department heads, align them under the executives
                <div className="grid grid-cols-2 gap-6 justify-items-center max-w-sm mx-auto">
                  {departmentHeads.map((leader, index) => (
                    <LeaderCard
                      key={leader.id}
                      leader={leader}
                      index={index + 3}
                      isExecutive={false}
                      isDepartmentHead={true}
                    />
                  ))}
                </div>
              ) : (
                // If more than 2, use flex layout
                <div className="flex justify-center items-start gap-4 sm:gap-6 px-2 max-w-full mx-auto">
                  {departmentHeads.map((leader, index) => (
                    <div
                      key={leader.id}
                      className="flex-1 max-w-[120px] min-w-0"
                    >
                      <LeaderCard
                        leader={leader}
                        index={index + 3}
                        isExecutive={false}
                        isDepartmentHead={true}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Layout - Hierarchical */}
          <div className="hidden md:flex md:flex-col md:items-center md:space-y-6">
            {/* Level 2 - Executive Leaders - Reduced Gap */}
            <div className="w-full">
              <div className="grid grid-cols-2 gap-6 lg:gap-8 justify-items-center max-w-xl mx-auto">
                {executiveLeaders.map((leader, index) => (
                  <LeaderCard
                    key={leader.id}
                    leader={leader}
                    index={index + 1}
                  />
                ))}
              </div>
            </div>

            {/* Level 3 - Department Heads */}
            <div className="w-full">
              {departmentHeads.length === 2 ? (
                // If exactly 2 department heads, align them under the executives
                <div className="grid grid-cols-2 gap-6 lg:gap-8 justify-items-center max-w-xl mx-auto">
                  {departmentHeads.map((leader, index) => (
                    <LeaderCard
                      key={leader.id}
                      leader={leader}
                      index={index + 3}
                    />
                  ))}
                </div>
              ) : (
                // If more than 2, use flex layout for centering
                <div className="flex justify-center items-start gap-8 lg:gap-12 xl:gap-16 max-w-5xl mx-auto">
                  {departmentHeads.map((leader, index) => (
                    <div key={leader.id} className="flex-shrink-0">
                      <LeaderCard leader={leader} index={index + 3} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
