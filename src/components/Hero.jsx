"use client";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";

const Hero = () => {
  const [videoReady, setVideoReady] = useState(false);
  const [animationsStarted, setAnimationsStarted] = useState(false);
  const videoRef = useRef(null);

  // Start animations immediately when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationsStarted(true);
    }, 100); // Small delay to ensure smooth render
    return () => clearTimeout(timer);
  }, []);

  // Preload video with lower priority
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Set video loading to low priority
      video.loading = "lazy";

      // Optional: Add intersection observer for better performance
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              video.load(); // Start loading when in viewport
              observer.disconnect();
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(video);

      return () => observer.disconnect();
    }
  }, []);

  return (
    <section className="relative min-h-screen bg-cover bg-center bg-no-repeat">
      {/* Static background image - always visible */}
      <div
        className="absolute inset-0 w-full h-full z-0"
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/do7zynrhs/image/upload/v1753882223/heroImg_wsswkx.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Video background - loads independently */}
      <video
        ref={videoRef}
        className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-1000 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
        preload="none" // Don't preload video data
        autoPlay
        loop
        muted
        playsInline
        onCanPlayThrough={() => setVideoReady(true)}
        onError={() =>
          console.log("Video failed to load, using fallback image")
        }
      >
        <source
          src="https://res.cloudinary.com/do7zynrhs/video/upload/v1754634743/video_2025-08-08_09-27-22_ialuzj.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 z-10"></div>

      {/* Content - animates independently */}
      <div className="relative min-h-screen flex items-center justify-center px-4 pt-20 z-20">
        <div className="max-w-6xl mx-auto text-center text-white">
          <div
            className={`transition-all duration-1000 ease-out ${
              animationsStarted
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              <i> Leaders and Partners in Healthcare </i>
            </h2>
            <div
              className={`flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-6 transition-all duration-1000 delay-300 ease-out ${
                animationsStarted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <Link href="/doctors" passHref>
                <button
                  className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl"
                  type="button"
                >
                  <i className="fas fa-user-md mr-2"></i>
                  Book a Doctor
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
