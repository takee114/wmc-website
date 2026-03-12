import { useEffect, useRef, useState, useCallback } from "react";

const COLORS = {
  navy: "#0a3161",
  red: "#8a181a",
  green: "#1c603b",
  gold: "#b98e2e",
  blue: "#1362a1",
};

const TESTIMONIALS = [
  {
    id: 1,
    name: "Nebiyou Endrias",
    avatar: "/assets/testimonials/1.png",
    quote:
      "The facility is clean, well-organized, and provides great patient care. Dr. Getenet, an internist, is highly knowledgeable and takes the time to listen and explain everything clearly. His professionalism and dedication to patient well-being are truly commendable. The staff is also welcoming and efficient, ensuring a smooth and comfortable visit. I highly recommend this hospital and Dr. Getenet for anyone in need of quality medical care.",
    rating: 5,
    color: COLORS.navy,
  },
  {
    id: 2,
    name: "Michael Richards",
    avatar: "/assets/testimonials/2.png",
    quote:
      "I was referred there for an MRI; I was seen the same day, and must say how impressed I was with the facilities and treatment. The technician was very proficient and whilst working quite quickly he was gentle and friendly. I received the results within a couple of days, and the write up was very professional. My thanks and appreciation to all involved, well done!",
    rating: 5,
    color: COLORS.red,
  },
  {
    id: 3,
    name: "Samih Salah",
    avatar: "/assets/testimonials/3.png",
    quote:
      "I had several experiences with Washington medical center, honestly sometimes you can get all done by the help of qualified and kind people without any hustle.. 24/7 available up to your house. My appreciation for Dr. Wudo and Dr. Liya in specific for their usual kindness and professionalism",
    rating: 5,
    color: COLORS.green,
  },
  {
    id: 4,
    name: "Mekbeb Tessema",
    avatar: "/assets/testimonials/4.png",
    quote: "Best Healthcare Service in Addis.",
    rating: 4,
    color: COLORS.blue,
  },
  {
    id: 5,
    name: "Abdella Tadesse",
    quote:
      "We have received high class service from your professional employees. All the service such as reception, lab, nurse and doctors are very mannered and polite to serve position to the best",
    rating: 5,
    color: COLORS.gold,
  },
  {
    id: 6,
    name: "Yonas Kebede",
    avatar: "/assets/testimonials/6.png",
    quote:
      "Would like to say thank you to the nurse who saw me for making me feel so at ease, reassuring staff, good care from doctors and health care",
    rating: 4,
    color: COLORS.navy,
  },
  {
    id: 7,
    name: "Eyobel Asrat",
    avatar: "/assets/testimonials/7.png",
    quote:
      "Exceptional care and professionalism from the staff, clean facilities, and prompt attention to patient needs. Highly recommend this hospital for anyone seeking top-notch medical treatment.",
    rating: 5,
    color: COLORS.red,
  },
  {
    id: 8,
    name: "Solomon Wolde-Mariam",
    quote:
      "Very professional and go the extra mile to assist patients. I would like to mention a few as a my primary physician Dr. Melaku  is the best of the best as his side kick specialist Dr. Eskinder is also  super finally Haimanot , the Nurse she is young but motherly care giver/!!",
    rating: 4,
    color: COLORS.green,
  },
  {
    id: 9,
    name: "Tibebu Bekele",
    quote:
      "I was referred for an MRI. I was impressed by the friendly and professional customer service. Everyone that I interacted with was ready with a smile and a helping hand. Thank you!",
    rating: 4,
    color: COLORS.blue,
  },
  {
    id: 10,
    name: "Polyphile Ntihinyurwa",
    avatar: "/assets/testimonials/10.png",
    quote:
      "The services were very quick. I needed many checkups and were all made in short time. The waiting time is short relative to most hospitals in the area. Dr Mehret expressed exceptional empathy and compassion.",
    rating: 4,
    color: COLORS.gold,
  },
];

const VIDEO_TESTIMONIALS = [
  {
    id: "video-1",
    src: "https://res.cloudinary.com/dsj6yxaqa/video/upload/v1767005667/testimonial_vid_jr02e1.mp4",
    icon: "⏱️",
    headline: "When it mattered most, help arrived on time.",
    description:
      "In this heartfelt testimonial, our patient shares their experience with our rapid ambulance response and dedicated ICU care, where every second, every decision, and every act of compassion made a difference.",
    footer:
      "At Washington Healthcare, we stand by our patients in their most critical moments. When emergencies happen, trust the team that's ready 24/7.",
    primaryColor: COLORS.blue,
    secondaryColor: COLORS.gold,
  },
  {
    id: "video-2",
    src: "https://res.cloudinary.com/dsj6yxaqa/video/upload/v1773310096/Testimonial_vuvoqu.mp4",
    icon: "💙",
    headline: "Care that goes beyond treatment.",
    description:
      "Hear directly from our patient about their journey with Washington Healthcare.",
    footer:
      "Our commitment to excellence means treating every patient like family. Your health, your story, our priority.",
    primaryColor: COLORS.green,
    secondaryColor: COLORS.navy,
  },
];

const CAROUSEL_CONFIG = {
  autoplayInterval: 5000,
  transitionDuration: 600,
  dragThreshold: 50,
  cloneCount: 2,
};

const useCarousel = (itemCount, config = CAROUSEL_CONFIG) => {
  const [activeIndex, setActiveIndex] = useState(config.cloneCount);
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const carouselRef = useRef(null);
  const autoplayRef = useRef(null);
  const dragRef = useRef({ startX: 0, currentX: 0 });

  const totalItems = itemCount + config.cloneCount * 2;

  const resetTransition = useCallback(
    (immediate = false) => {
      if (!carouselRef.current) return;
      carouselRef.current.style.transition = immediate
        ? "none"
        : `transform ${config.transitionDuration}ms ease-out`;
    },
    [config.transitionDuration],
  );

  const handleLoopReset = useCallback(
    (newIndex, targetIndex) => {
      setTimeout(() => {
        resetTransition(true);
        setActiveIndex(targetIndex);
        setTimeout(() => resetTransition(false), 50);
      }, config.transitionDuration);
    },
    [config.transitionDuration, resetTransition],
  );

  const scrollToNext = useCallback(() => {
    const newIndex = activeIndex + 1;
    setActiveIndex(newIndex);

    if (newIndex >= totalItems - config.cloneCount) {
      handleLoopReset(newIndex, config.cloneCount);
    }
  }, [activeIndex, totalItems, config.cloneCount, handleLoopReset]);

  const scrollToPrev = useCallback(() => {
    const newIndex = activeIndex - 1;
    setActiveIndex(newIndex);

    if (newIndex <= config.cloneCount - 1) {
      handleLoopReset(newIndex, itemCount + config.cloneCount - 1);
    }
  }, [activeIndex, itemCount, config.cloneCount, handleLoopReset]);

  const goToSlide = useCallback(
    (index) => {
      setPaused(true);
      setActiveIndex(index + config.cloneCount);
      setTimeout(() => setPaused(false), 1000);
    },
    [config.cloneCount],
  );

  const getActualIndex = useCallback(() => {
    let realIndex = activeIndex - config.cloneCount;
    if (realIndex < 0) realIndex = itemCount + realIndex;
    if (realIndex >= itemCount) realIndex = realIndex - itemCount;
    return realIndex;
  }, [activeIndex, itemCount, config.cloneCount]);

  const handleDragStart = useCallback(
    (clientX) => {
      setIsDragging(true);
      setPaused(true);
      dragRef.current = { startX: clientX, currentX: clientX };
      resetTransition(true);
    },
    [resetTransition],
  );

  const handleDragMove = useCallback(
    (clientX) => {
      if (!isDragging) return;
      dragRef.current.currentX = clientX;
    },
    [isDragging],
  );

  const handleDragEnd = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    resetTransition(false);

    const { startX, currentX } = dragRef.current;
    const diff = startX - currentX;

    if (Math.abs(diff) > config.dragThreshold) {
      diff > 0 ? scrollToNext() : scrollToPrev();
    }

    setTimeout(() => setPaused(false), 1000);
  }, [
    isDragging,
    config.dragThreshold,
    scrollToNext,
    scrollToPrev,
    resetTransition,
  ]);

  // Autoplay effect
  useEffect(() => {
    if (paused || isDragging) return;

    autoplayRef.current = setInterval(scrollToNext, config.autoplayInterval);
    return () => clearInterval(autoplayRef.current);
  }, [activeIndex, paused, isDragging, scrollToNext, config.autoplayInterval]);

  // Global mouse events during drag
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      e.preventDefault();
      handleDragMove(e.clientX);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleDragEnd);
    document.addEventListener("mouseleave", handleDragEnd);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleDragEnd);
      document.removeEventListener("mouseleave", handleDragEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  return {
    activeIndex,
    isDragging,
    carouselRef,
    totalItems,
    setPaused,
    goToSlide,
    getActualIndex,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
    scrollToNext,
    scrollToPrev,
  };
};

// Simple slider hook for video testimonials (no infinite loop)
const useVideoSlider = (itemCount) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index) => {
      if (isAnimating || index === activeIndex) return;
      setIsAnimating(true);
      setActiveIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [activeIndex, isAnimating],
  );

  const goToNext = useCallback(() => {
    const nextIndex = (activeIndex + 1) % itemCount;
    goToSlide(nextIndex);
  }, [activeIndex, itemCount, goToSlide]);

  const goToPrev = useCallback(() => {
    const prevIndex = (activeIndex - 1 + itemCount) % itemCount;
    goToSlide(prevIndex);
  }, [activeIndex, itemCount, goToSlide]);

  return {
    activeIndex,
    goToSlide,
    goToNext,
    goToPrev,
    isAnimating,
  };
};

const useVideoAutoResume = (videoRefs, activeIndex, threshold = 0.3) => {
  const wasPlayingRef = useRef({});

  useEffect(() => {
    if (!videoRefs || typeof IntersectionObserver === "undefined") return;

    const observers = [];

    videoRefs.forEach((ref, index) => {
      const vid = ref.current;
      if (!vid) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              if (!vid.paused) {
                wasPlayingRef.current[index] = true;
                vid.pause();
              }
            } else if (wasPlayingRef.current[index] && index === activeIndex) {
              vid.play().catch(() => {
                wasPlayingRef.current[index] = false;
              });
            }
          });
        },
        { threshold },
      );

      const handleEnded = () => {
        wasPlayingRef.current[index] = false;
      };

      const handlePause = () => {
        if (vid.currentTime > 0 && !vid.ended) {
          const rect = vid.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
          if (isVisible) wasPlayingRef.current[index] = false;
        }
      };

      vid.addEventListener("ended", handleEnded);
      vid.addEventListener("pause", handlePause);
      observer.observe(vid);

      observers.push({ observer, vid, handleEnded, handlePause });
    });

    return () => {
      observers.forEach(({ observer, vid, handleEnded, handlePause }) => {
        vid.removeEventListener("ended", handleEnded);
        vid.removeEventListener("pause", handlePause);
        observer.disconnect();
      });
    };
  }, [videoRefs, activeIndex, threshold]);
};

// ============================================
// Sub-Components
// ============================================
const AvatarImage = ({ src, alt, name, color, className }) => {
  const [imgSrc, setImgSrc] = useState(src);

  if (!imgSrc) {
    return (
      <div
        className={`${className} flex items-center justify-center text-white font-semibold`}
        style={{ backgroundColor: color }}
      >
        {name.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => setImgSrc(null)}
    />
  );
};

const StarRating = ({ rating, maxRating = 5 }) => (
  <div className="flex items-center gap-2">
    <div className="flex items-center gap-1">
      {Array.from({ length: maxRating }, (_, i) => (
        <svg
          key={i}
          className="w-4 h-4"
          fill={i < rating ? "#fbbf24" : "#e5e7eb"}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <span className="text-sm font-medium text-gray-600">
      {rating}/{maxRating}
    </span>
  </div>
);

const GlowBackground = ({ color, scale = "scale-110" }) => (
  <div
    className={`absolute inset-0 -z-10 ${scale} transform rounded-3xl blur-2xl transition-opacity duration-500`}
    style={{
      background: `radial-gradient(60% 60% at 50% 40%, ${color}22 0%, transparent 70%)`,
      opacity: 0.9,
    }}
  />
);

const GradientBorder = ({
  colors: gradientColors,
  children,
  className = "",
}) => (
  <div
    className={`relative rounded-3xl p-[1.5px] shadow-xl ${className}`}
    style={{
      background: `linear-gradient(135deg, ${gradientColors.join(", ")})`,
    }}
  >
    {children}
  </div>
);

const AccentLine = ({ colors: lineColors }) => (
  <div
    className="absolute top-0 left-0 right-0 h-[3px]"
    style={{
      background: `linear-gradient(90deg, transparent, ${lineColors.join(
        ", ",
      )}, transparent)`,
    }}
  />
);

const DecorativeGradient = ({ position, color }) => {
  const positionClasses = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0",
    "bottom-left": "bottom-0 left-0",
    "bottom-right": "bottom-0 right-0",
  };

  return (
    <div
      className={`absolute w-20 h-20 opacity-10 ${positionClasses[position]}`}
      style={{
        background: `radial-gradient(circle at ${position.replace(
          "-",
          " ",
        )}, ${color}, transparent)`,
      }}
    />
  );
};

const VideoIcon = ({ color }) => (
  <div
    className="inline-flex p-3 rounded-2xl mb-6"
    style={{
      background: `linear-gradient(135deg, ${color}15, ${COLORS.gold}15)`,
    }}
  >
    <svg
      className="w-7 h-7"
      style={{ color }}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
      />
    </svg>
  </div>
);

const SliderArrowButton = ({ direction, onClick, color }) => (
  <button
    onClick={onClick}
    className="absolute top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-white/90 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-xl group"
    style={{
      [direction === "left" ? "left" : "right"]: "-12px",
      border: `2px solid ${color}30`,
    }}
    aria-label={direction === "left" ? "Previous video" : "Next video"}
  >
    <svg
      className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300"
      style={{ color }}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      {direction === "left" ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 19.5L8.25 12l7.5-7.5"
        />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 4.5l7.5 7.5-7.5 7.5"
        />
      )}
    </svg>
  </button>
);

const VideoSliderDots = ({ items, activeIndex, onDotClick }) => (
  <div className="flex items-center justify-center gap-3 mt-6">
    {items.map((item, idx) => {
      const isActive = activeIndex === idx;
      return (
        <button
          key={item.id}
          onClick={() => onDotClick(idx)}
          className="group relative inline-flex items-center justify-center p-1"
          aria-label={`Go to video testimonial ${idx + 1}`}
        >
          <span
            className={`h-2.5 rounded-full transition-all duration-300 ${
              isActive ? "w-8" : "w-2.5 opacity-50 hover:opacity-75"
            }`}
            style={{
              backgroundColor: isActive ? item.primaryColor : "#d1d5db",
            }}
          />
        </button>
      );
    })}
  </div>
);

const VideoTestimonialCard = ({ videoRef, testimonial, isActive }) => {
  const {
    src,
    icon,
    headline,
    description,
    footer,
    primaryColor,
    secondaryColor,
  } = testimonial;

  return (
    <div
      className={`group relative transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <GlowBackground color={primaryColor} scale="scale-105" />
      <GradientBorder
        colors={[
          `${primaryColor}55`,
          `${secondaryColor}40`,
          "rgba(255,255,255,0.6)",
        ]}
      >
        <div className="relative rounded-3xl bg-white/90 backdrop-blur-md overflow-hidden">
          <AccentLine colors={[primaryColor, secondaryColor]} />

          <div className="grid gap-0 items-stretch md:grid-cols-2">
            {/* Text Section */}
            <div className="relative p-6 sm:p-8 md:p-10 flex items-center justify-center">
              <DecorativeGradient position="top-left" color={primaryColor} />
              <DecorativeGradient
                position="bottom-right"
                color={secondaryColor}
              />

              <div className="relative max-w-md">
                <VideoIcon color={primaryColor} />

                <blockquote className="mb-6">
                  <p className="text-base sm:text-lg leading-relaxed text-gray-700 italic">
                    <span
                      className="font-semibold not-italic"
                      style={{ color: COLORS.navy }}
                    >
                      {icon} {headline}
                    </span>{" "}
                    {description}
                  </p>
                </blockquote>

                <p
                  className="text-sm sm:text-base font-medium"
                  style={{ color: COLORS.green }}
                >
                  {footer}
                </p>

                <div
                  className="mt-6 h-1 w-16 rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                  }}
                />
              </div>
            </div>

            {/* Video Section */}
            <div className="relative p-4 sm:p-6 md:p-8 flex items-center justify-center bg-gradient-to-br from-transparent via-gray-50/50 to-blue-50/30">
              <DecorativeGradient position="top-right" color={COLORS.navy} />
              <DecorativeGradient
                position="bottom-left"
                color={secondaryColor}
              />

              <div className="relative w-full">
                <div
                  className="relative rounded-2xl p-[1px] shadow-lg overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${secondaryColor}40, ${primaryColor}30, rgba(255,255,255,0.4))`,
                  }}
                >
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-slate-800">
                    <div
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${secondaryColor}40, transparent 70%)`,
                      }}
                    />
                    <video
                      ref={videoRef}
                      controls
                      loop
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-contain relative z-10"
                    >
                      <source src={src} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </GradientBorder>
    </div>
  );
};

const VideoTestimonialSlider = ({ videoRefs }) => {
  const { activeIndex, goToSlide, goToNext, goToPrev } = useVideoSlider(
    VIDEO_TESTIMONIALS.length,
  );

  // Pause videos when switching slides
  useEffect(() => {
    videoRefs.forEach((ref, index) => {
      if (ref.current && index !== activeIndex) {
        ref.current.pause();
      }
    });
  }, [activeIndex, videoRefs]);

  useVideoAutoResume(videoRefs, activeIndex);

  const currentColor =
    VIDEO_TESTIMONIALS[activeIndex]?.primaryColor || COLORS.blue;

  return (
    <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
      {/* Slider Container */}
      <div className="relative">
        {/* Arrow Buttons */}
        <SliderArrowButton
          direction="left"
          onClick={goToPrev}
          color={currentColor}
        />
        <SliderArrowButton
          direction="right"
          onClick={goToNext}
          color={currentColor}
        />

        {/* Slides */}
        <div className="relative overflow-hidden">
          <div className="relative">
            {VIDEO_TESTIMONIALS.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`transition-all duration-500 ease-out ${
                  index === activeIndex
                    ? "relative opacity-100 translate-x-0"
                    : "absolute inset-0 opacity-0 pointer-events-none"
                } ${
                  index < activeIndex
                    ? "-translate-x-full"
                    : index > activeIndex
                      ? "translate-x-full"
                      : ""
                }`}
              >
                <VideoTestimonialCard
                  videoRef={videoRefs[index]}
                  testimonial={testimonial}
                  isActive={index === activeIndex}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dots Navigation */}
      <VideoSliderDots
        items={VIDEO_TESTIMONIALS}
        activeIndex={activeIndex}
        onDotClick={goToSlide}
      />

      {/* Slide Counter */}
      <div className="flex justify-center mt-3">
        <span
          className="text-sm font-medium px-3 py-1 rounded-full"
          style={{
            backgroundColor: `${currentColor}10`,
            color: currentColor,
          }}
        >
          {activeIndex + 1} / {VIDEO_TESTIMONIALS.length}
        </span>
      </div>
    </div>
  );
};

const TestimonialCard = ({ testimonial }) => {
  const { name, avatar, quote, rating, color } = testimonial;

  return (
    <div className="group relative">
      <GlowBackground color={color} />
      <GradientBorder colors={[`${color}55`, "rgba(255,255,255,0.6)"]}>
        <div className="relative rounded-3xl bg-white/90 backdrop-blur-md overflow-hidden">
          <AccentLine colors={[color]} />

          <div className="p-6 sm:p-8 md:p-10">
            <blockquote className="mb-8">
              <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-700 italic">
                "{quote}"
              </p>
            </blockquote>

            <div className="mt-6 flex items-center gap-4 border-t border-gray-100 pt-5">
              <div
                className="h-14 w-14 overflow-hidden rounded-full border-2"
                style={{ borderColor: color }}
              >
                <AvatarImage
                  src={avatar}
                  alt={name}
                  name={name}
                  color={color}
                  className="h-full w-full object-cover text-lg"
                />
              </div>
              <div className="flex-1">
                <h3
                  className="text-base sm:text-lg font-semibold"
                  style={{ color }}
                >
                  {name}
                </h3>
                <StarRating rating={rating} />
              </div>
            </div>
          </div>
        </div>
      </GradientBorder>
    </div>
  );
};

const CarouselDots = ({ items, activeIndex, onDotClick }) => (
  <div className="flex items-center justify-center gap-2">
    {items.map((item, idx) => {
      const isActive = activeIndex === idx;
      return (
        <button
          key={item.id}
          onClick={() => onDotClick(idx)}
          className="group relative inline-flex items-center justify-center"
          aria-label={`Go to testimonial ${idx + 1}`}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
              isActive ? "scale-125" : "opacity-50"
            }`}
            style={{
              backgroundColor: isActive ? item.color : "#d1d5db",
            }}
          />
        </button>
      );
    })}
  </div>
);

const SeeMoreLink = () => (
  <a
    href="https://www.google.com/search?sca_esv=a07cb0739b81081f&sxsrf=AE3TifN6cMFyaaizWAzYDGUsxAr2-sr4aQ:1755683542500&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-ExYt56FT-VkMs-H-aus2rtySbyzccBLvBirOtYCtMVMB5F_YEEIF-khcOByV8FS81le5d20z-z81rdq4ygCalRQ7fz8JTRfU3HjBABlPxF2kumX2L6V8k2AIn9uIAZKgJRd0rWg%3D&q=Washington+Medical+Center+Addis+Ababa+Reviews&sa=X&ved=2ahUKEwjl5I3vjpmPAxVrUqQEHcThLuEQ0bkNegQIIhAE"
    target="_blank"
    rel="noopener noreferrer"
    className="absolute right-0 bottom-0 sm:right-4 md:right-8 text-sm font-medium flex items-center gap-1 transition-all duration-300 hover:gap-2"
    style={{
      color: COLORS.navy,
      transform: "translateY(200%)",
    }}
  >
    <span>See more reviews</span>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-3.5 h-3.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
      />
    </svg>
  </a>
);

const SectionHeader = ({ title, description }) => (
  <div className="mx-auto max-w-3xl text-center">
    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A3161] mb-3 md:mb-4">
      {title}
    </h2>
    <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-gray-600">
      {description}
    </p>
    <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
  </div>
);

const BackgroundDecor = () => (
  <div className="pointer-events-none absolute inset-0 -z-10">
    <div className="absolute -top-20 -left-40 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-60" />
    <div className="absolute -bottom-24 -right-28 h-80 w-80 rounded-full bg-amber-100 blur-3xl opacity-60" />
  </div>
);

// ============================================
// Main Component
// ============================================
const Testimonials = () => {
  const videoRef1 = useRef(null);
  const videoRef2 = useRef(null);
  const videoRefs = [videoRef1, videoRef2];

  // Create extended testimonials for infinite loop
  const extendedTestimonials = [
    ...TESTIMONIALS.slice(-CAROUSEL_CONFIG.cloneCount),
    ...TESTIMONIALS,
    ...TESTIMONIALS.slice(0, CAROUSEL_CONFIG.cloneCount),
  ];

  const {
    activeIndex,
    isDragging,
    carouselRef,
    totalItems,
    setPaused,
    goToSlide,
    getActualIndex,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
  } = useCarousel(TESTIMONIALS.length);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white py-16 sm:py-20 md:py-24">
      <BackgroundDecor />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title="What Our Clients Say"
          description="Testimonials collected from across our community share honest perspectives on what it feels like to receive dedicated, compassionate healthcare."
        />

        {/* Video Testimonials Slider */}
        <div className="mt-10">
          <VideoTestimonialSlider videoRefs={videoRefs} />
        </div>

        {/* Text Testimonials Carousel */}
        <div className="relative mx-auto mt-12 max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-3xl">
          <div
            className="overflow-hidden select-none cursor-grab active:cursor-grabbing"
            onMouseDown={(e) => {
              e.preventDefault();
              handleDragStart(e.clientX);
            }}
            onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
            onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
            onTouchEnd={handleDragEnd}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => !isDragging && setPaused(false)}
            role="region"
            aria-label="Client testimonials"
          >
            <div
              ref={carouselRef}
              className="flex transition-transform duration-[600ms] ease-out"
              style={{
                transform: `translateX(-${activeIndex * (100 / totalItems)}%)`,
                width: `${totalItems * 100}%`,
              }}
            >
              {extendedTestimonials.map((testimonial, index) => (
                <div
                  key={`${testimonial.id}-${index}`}
                  className="flex-shrink-0 px-3 sm:px-4 md:px-5"
                  style={{ width: `${100 / totalItems}%` }}
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-8">
            <CarouselDots
              items={TESTIMONIALS}
              activeIndex={getActualIndex()}
              onDotClick={goToSlide}
            />
            <SeeMoreLink />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
