import { useEffect, useRef, useState } from "react";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(2);
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const autoplayRef = useRef(null);
  const carouselRef = useRef(null);
  const startX = useRef(0);
  const currentX = useRef(0);
  const testimonialVideoRef = useRef(null);
  const [generatedPoster, setGeneratedPoster] = useState(null);

  // Brand accent colors
  const colors = {
    navy: "#0a3161",
    red: "#8a181a",
    green: "#1c603b",
    gold: "#b98e2e",
    blue: "#1362a1",
  };

  // Testimonials data (unchanged)
  const testimonials = [
    {
      id: 1,
      name: "Nebiyou Endrias",
      avatar: "/assets/testimonials/1.png",
      quote:
        "The facility is clean, well-organized, and provides great patient care. Dr. Getenet, an internist, is highly knowledgeable and takes the time to listen and explain everything clearly. His professionalism and dedication to patient well-being are truly commendable. The staff is also welcoming and efficient, ensuring a smooth and comfortable visit. I highly recommend this hospital and Dr. Getenet for anyone in need of quality medical care.",
      rating: 5,
      color: colors.navy,
    },
    {
      id: 2,
      name: "Michael Richards",
      avatar: "/assets/testimonials/2.png",
      quote:
        "I was referred there for an MRI; I was seen the same day, and must say how impressed I was with the facilities and treatment. The technician was very proficient and whilst working quite quickly he was gentle and friendly. I received the results within a couple of days, and the write up was very professional. My thanks and appreciation to all involved, well done!",
      rating: 5,
      color: colors.red,
    },
    {
      id: 3,
      name: "Samih Salah",
      avatar: "/assets/testimonials/3.png",
      quote:
        "I had several experiences with Washington medical center, honestly sometimes you can get all done by the help of qualified and kind people without any hustle.. 24/7 available up to your house. My appreciation for Dr. Wudo and Dr. Liya in specific for their usual kindness and professionalism",
      rating: 5,
      color: colors.green,
    },
    {
      id: 4,
      name: "Mekbeb Tessema",
      avatar: "/assets/testimonials/4.png",
      quote: "Best Healthcare Service in Addis.",
      rating: 4,
      color: colors.blue,
    },
    {
      id: 5,
      name: "Abdella Tadesse",
      // avatar: "/assets/testimonials/5.png",
      quote:
        "We have received high class service from your professional employees. All the service such as reception, lab, nurse and doctors are very mannered and polite to serve position to the best",
      rating: 5,
      color: colors.gold,
    },
    {
      id: 6,
      name: "Yonas Kebede",
      avatar: "/assets/testimonials/6.png",
      quote:
        "Would like to say thank you to the nurse who saw me for making me feel so at ease, reassuring staff, good care from doctors and health care",
      rating: 4,
      color: colors.navy,
    },
    {
      id: 7,
      name: "Eyobel Asrat",
      avatar: "/assets/testimonials/7.png",
      quote:
        "Exceptional care and professionalism from the staff, clean facilities, and prompt attention to patient needs. Highly recommend this hospital for anyone seeking top-notch medical treatment.",
      rating: 5,
      color: colors.red,
    },
    {
      id: 8,
      name: "Solomon Wolde-Mariam",
      // avatar: "/assets/testimonials/8.png",
      quote:
        "Very professional and go the extra mile to assist patients. I would like to mention a few as a my primary physician Dr. Melaku  is the best of the best as his side kick specialist Dr. Eskinder is also  super finally Haimanot , the Nurse she is young but motherly care giver/!!",
      rating: 4,
      color: colors.green,
    },
    {
      id: 9,
      name: "Tibebu Bekele",
      // avatar: "/assets/testimonials/9.png",
      quote:
        "I was referred for an MRI. I was impressed by the friendly and professional customer service. Everyone that I interacted with was ready with a smile and a helping hand. Thank you!",
      rating: 4,
      color: colors.blue,
    },
    {
      id: 10,
      name: "Polyphile Ntihinyurwa",
      avatar: "/assets/testimonials/10.png",
      quote:
        "The services were very quick. I needed many checkups and were all made in short time. The waiting time is short relative to most hospitals in the area. Dr Mehret expressed exceptional empathy and compassion.",
      rating: 4,
      color: colors.gold,
    },
  ];

  // Infinite loop data source (unchanged)
  const extendedTestimonials = [
    ...testimonials.slice(-2),
    ...testimonials,
    ...testimonials.slice(0, 2),
  ];

  // Avatar with single-letter fallback (unchanged behavior)
  const AvatarImage = ({ src, alt, name, color, className }) => {
    const [imgSrc, setImgSrc] = useState(src);

    const handleError = () => setImgSrc(null);

    if (!imgSrc) {
      const firstLetter = name.charAt(0).toUpperCase();
      return (
        <div
          className={`${className} flex items-center justify-center text-white font-semibold`}
          style={{ backgroundColor: color }}
        >
          {firstLetter}
        </div>
      );
    }

    return (
      <img src={imgSrc} alt={alt} className={className} onError={handleError} />
    );
  };

  // Star rating with text (unchanged behavior)
  const StarRating = ({ rating }) => {
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className="w-4 h-4"
              fill={star <= rating ? "#fbbf24" : "#e5e7eb"}
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <span className="text-sm font-medium text-gray-600">{rating}/5</span>
      </div>
    );
  };

  // Map activeIndex to the real index for dots (unchanged)
  const getActualIndex = () => {
    let realIndex = activeIndex - 2;
    if (realIndex < 0) realIndex = testimonials.length + realIndex;
    if (realIndex >= testimonials.length)
      realIndex = realIndex - testimonials.length;
    return realIndex;
  };

  // Auto-advance (unchanged)
  const scrollToNext = () => {
    const newIndex = activeIndex + 1;
    setActiveIndex(newIndex);

    if (newIndex >= extendedTestimonials.length - 2) {
      setTimeout(() => {
        if (carouselRef.current) {
          carouselRef.current.style.transition = "none";
          setActiveIndex(2);
          setTimeout(() => {
            if (carouselRef.current) {
              carouselRef.current.style.transition = "transform 600ms ease-out";
            }
          }, 50);
        }
      }, 600);
    }
  };

  // Dot navigation (unchanged)
  const goToSlide = (index) => {
    setPaused(true);
    setActiveIndex(index + 2);
    setTimeout(() => setPaused(false), 1000);
  };

  // Swipe/drag logic (unchanged)
  const handleStart = (clientX) => {
    setIsDragging(true);
    setPaused(true);
    startX.current = clientX;
    currentX.current = clientX;
    if (carouselRef.current) {
      carouselRef.current.style.transition = "none";
    }
  };

  const handleMove = (clientX) => {
    if (!isDragging) return;
    currentX.current = clientX;
  };

  const handleEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const diff = startX.current - currentX.current;
    const threshold = 50;

    if (carouselRef.current) {
      carouselRef.current.style.transition = "transform 600ms ease-out";
    }

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        // next
        const newIndex = activeIndex + 1;
        setActiveIndex(newIndex);

        if (newIndex >= extendedTestimonials.length - 2) {
          setTimeout(() => {
            if (carouselRef.current) {
              carouselRef.current.style.transition = "none";
              setActiveIndex(2);
              setTimeout(() => {
                if (carouselRef.current) {
                  carouselRef.current.style.transition =
                    "transform 600ms ease-out";
                }
              }, 50);
            }
          }, 600);
        }
      } else {
        // prev
        const newIndex = activeIndex - 1;
        setActiveIndex(newIndex);

        if (newIndex <= 1) {
          setTimeout(() => {
            if (carouselRef.current) {
              carouselRef.current.style.transition = "none";
              setActiveIndex(testimonials.length + 1);
              setTimeout(() => {
                if (carouselRef.current) {
                  carouselRef.current.style.transition =
                    "transform 600ms ease-out";
                }
              }, 50);
            }
          }, 600);
        }
      }
    }

    setTimeout(() => setPaused(false), 1000);
  };

  // Touch handlers (unchanged)
  const handleTouchStart = (e) => handleStart(e.touches[0].clientX);
  const handleTouchMove = (e) => handleMove(e.touches[0].clientX);
  const handleTouchEnd = () => handleEnd();

  // Mouse handlers (unchanged)
  const handleMouseDown = (e) => {
    e.preventDefault();
    handleStart(e.clientX);
  };
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    handleMove(e.clientX);
  };
  const handleMouseUp = () => handleEnd();

  // Autoplay (unchanged)
  useEffect(() => {
    if (paused || isDragging) return;
    autoplayRef.current = setInterval(scrollToNext, 5000);
    return () => clearInterval(autoplayRef.current);
  }, [activeIndex, paused, isDragging]);

  // Global mouse events during drag (unchanged)
  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("mouseleave", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        document.removeEventListener("mouseleave", handleMouseUp);
      };
    }
  }, [isDragging]);

  // Capture the first frame of the testimonial video to use as a poster (avoid black thumbnail)
  useEffect(() => {
    const vid = testimonialVideoRef.current;
    if (!vid) return;
    let cancelled = false;

    const handleSeeked = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = vid.videoWidth || 480;
        canvas.height = vid.videoHeight || 640;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
        const data = canvas.toDataURL("image/jpeg");
        if (!cancelled) setGeneratedPoster(data);
        // rewind to start
        try {
          vid.currentTime = 0;
          vid.pause();
        } catch (e) {}
      } catch (e) {}
    };

    const handleLoaded = () => {
      try {
        vid.crossOrigin = "anonymous";
        const seekTime = Math.min(0.05, vid.duration || 0.05);
        // seeking will trigger 'seeked' where we capture
        vid.currentTime = seekTime;
      } catch (e) {}
    };

    vid.addEventListener("loadedmetadata", handleLoaded);
    vid.addEventListener("seeked", handleSeeked);
    vid.addEventListener("canplay", handleLoaded);

    return () => {
      cancelled = true;
      vid.removeEventListener("loadedmetadata", handleLoaded);
      vid.removeEventListener("seeked", handleSeeked);
      vid.removeEventListener("canplay", handleLoaded);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white py-16 sm:py-20 md:py-24">
      {/* Soft background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 -left-40 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-60" />
        <div className="absolute -bottom-24 -right-28 h-80 w-80 rounded-full bg-amber-100 blur-3xl opacity-60" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A3161] mb-3 md:mb-4">
            What Our Clients Say
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-gray-600">
            Testimonials collected from across our community share honest
            perspectives on what it feels like to receive dedicated,
            compassionate healthcare.
          </p>
          <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
        </div>

        {/* Video testimonial — modern, responsive */}
        <div className="mx-auto mt-10 max-w-5xl">
          <div className="rounded-3xl overflow-hidden bg-white shadow-2xl">
            <div className="grid gap-0 items-stretch md:grid-cols-2">
              {/* Text Section */}
              <div className="relative p-8 sm:p-10 md:p-12 flex items-center justify-center bg-gradient-to-br from-white via-gray-50 to-blue-50/30">
                {/* Decorative accent */}
                <div
                  className="absolute top-0 left-0 w-20 h-20 opacity-10"
                  style={{
                    background: `radial-gradient(circle at top left, ${colors.blue}, transparent)`,
                  }}
                />
                <div
                  className="absolute bottom-0 right-0 w-24 h-24 opacity-10"
                  style={{
                    background: `radial-gradient(circle at bottom right, ${colors.gold}, transparent)`,
                  }}
                />

                <div className="relative max-w-md">
                  {/* Icon with gradient background */}
                  <div
                    className="inline-flex p-3 rounded-2xl mb-6"
                    style={{
                      background: `linear-gradient(135deg, ${colors.blue}15, ${colors.gold}15)`,
                    }}
                  >
                    <svg
                      className="w-7 h-7"
                      style={{ color: colors.blue }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h.01M15 12h.01M12 12h.01M21 12c0 4.418-4.03 8-9 8s-9-3.582-9-8 4.03-8 9-8 9 3.582 9 8z"
                      />
                    </svg>
                  </div>

                  {/* Text with color accents */}
                  <p className="text-base sm:text-lg leading-relaxed text-gray-700">
                    <span
                      className="font-semibold"
                      style={{ color: colors.navy }}
                    >
                      ⏱️ When it mattered most, help arrived on time.
                    </span>{" "}
                    In this heartfelt testimonial, our patient shares their
                    experience with our rapid ambulance response and dedicated
                    ICU care, where every second, every decision, and every act
                    of compassion made a difference.{" "}
                    <span
                      className="font-medium"
                      style={{ color: colors.green }}
                    >
                      At Washington Healthcare, we stand by our patients in
                      their most critical moments.
                    </span>{" "}
                    When emergencies happen, trust the team that's ready 24/7.
                  </p>

                  {/* Subtle bottom accent line */}
                  <div
                    className="mt-6 h-1 w-16 rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${colors.blue}, ${colors.gold})`,
                    }}
                  />
                </div>
              </div>

              {/* Video Section */}
              <div className="relative bg-gray-900 flex items-center justify-center p-6 sm:p-8 md:p-10">
                <div className="relative rounded-xl overflow-hidden shadow-lg w-full">
                  <div className="w-full aspect-video bg-black rounded-lg overflow-hidden flex items-center justify-center">
                    <video
                      ref={testimonialVideoRef}
                      controls
                      playsInline
                      preload="metadata"
                      crossOrigin="anonymous"
                      controlsList="nodownload"
                      poster={generatedPoster || undefined}
                      className="h-full w-auto object-contain"
                    >
                      <source
                        src="https://res.cloudinary.com/dsj6yxaqa/video/upload/v1767005667/testimonial_vid_jr02e1.mp4"
                        type="video/mp4"
                      />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative mx-auto mt-12 max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-3xl">
          {/* Interaction layer */}
          <div
            className="overflow-hidden select-none cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => !isDragging && setPaused(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <div
              ref={carouselRef}
              className="flex transition-transform duration-[600ms] ease-out"
              style={{
                transform: `translateX(-${
                  activeIndex * (100 / extendedTestimonials.length)
                }%)`,
                width: `${extendedTestimonials.length * 100}%`,
              }}
            >
              {extendedTestimonials.map((t, index) => (
                <div
                  key={`${t.id}-${index}`}
                  className="flex-shrink-0 px-3 sm:px-4 md:px-5"
                  style={{ width: `${100 / extendedTestimonials.length}%` }}
                >
                  {/* Glass card with color aura */}
                  <div className="group relative">
                    {/* Color aura behind the card */}
                    <div
                      className="absolute inset-0 -z-10 scale-110 transform rounded-3xl blur-2xl transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(60% 60% at 50% 40%, ${t.color}22 0%, transparent 70%)`,
                        opacity: 0.9,
                      }}
                    />
                    {/* Gradient border wrapper */}
                    <div
                      className="relative rounded-3xl p-[1.5px] shadow-xl"
                      style={{
                        background: `linear-gradient(135deg, ${t.color}55, rgba(255,255,255,0.6))`,
                      }}
                    >
                      {/* Inner card */}
                      <div className="relative rounded-3xl bg-white/90 backdrop-blur-md overflow-hidden">
                        {/* Accent border at top - more subtle */}
                        <div
                          className="absolute top-0 left-0 right-0 h-[3px]"
                          style={{
                            background: `linear-gradient(90deg, transparent, ${t.color}, transparent)`,
                          }}
                        />

                        <div className="p-6 sm:p-8 md:p-10">
                          {/* Quote */}
                          <blockquote className="mb-8">
                            <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-700 italic">
                              "{t.quote}"
                            </p>
                          </blockquote>

                          {/* Person row with rating */}
                          <div className="mt-6 flex items-center gap-4 border-t border-gray-100 pt-5">
                            <div
                              className="h-14 w-14 overflow-hidden rounded-full border-2"
                              style={{ borderColor: t.color }}
                            >
                              <AvatarImage
                                src={t.avatar}
                                alt={t.name}
                                name={t.name}
                                color={t.color}
                                className="h-full w-full object-cover text-lg"
                              />
                            </div>
                            <div className="flex-1">
                              <h3
                                className="text-base sm:text-lg font-semibold"
                                style={{ color: t.color }}
                              >
                                {t.name}
                              </h3>
                              {/* Star rating below name */}
                              <StarRating rating={t.rating} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Subtle hover lift */}
                    <div className="pointer-events-none absolute inset-0 -z-20 rounded-3xl transition-transform duration-300 group-hover:-translate-y-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation container with position relative for absolute positioning of link */}
          <div className="relative mt-8">
            {/* Dots */}
            <div className="flex items-center justify-center gap-2">
              {testimonials.map((t, idx) => {
                const isActive = getActualIndex() === idx;
                return (
                  <button
                    key={t.id}
                    onClick={() => goToSlide(idx)}
                    className="group relative inline-flex items-center justify-center"
                    aria-label={`Go to testimonial ${idx + 1}`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                        isActive ? "scale-125" : "opacity-50"
                      }`}
                      style={{
                        backgroundColor: isActive ? t.color : "#d1d5db",
                      }}
                    />
                  </button>
                );
              })}
            </div>

            {/* "See more reviews" link */}
            <a
              href="https://www.google.com/search?sca_esv=a07cb0739b81081f&sxsrf=AE3TifN6cMFyaaizWAzYDGUsxAr2-sr4aQ:1755683542500&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-ExYt56FT-VkMs-H-aus2rtySbyzccBLvBirOtYCtMVMB5F_YEEIF-khcOByV8FS81le5d20z-z81rdq4ygCalRQ7fz8JTRfU3HjBABlPxF2kumX2L6V8k2AIn9uIAZKgJRd0rWg%3D&q=Washington+Medical+Center+Addis+Ababa+Reviews&sa=X&ved=2ahUKEwjl5I3vjpmPAxVrUqQEHcThLuEQ0bkNegQIIhAE"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-0 bottom-0 sm:right-4 md:right-8 text-sm font-medium flex items-center gap-1 transition-all duration-300 hover:gap-2"
              style={{
                color: colors.navy,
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
