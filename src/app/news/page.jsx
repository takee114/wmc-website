"use client";

import SecondNavBar from "@/components/SecondNavBar";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import AllArticles from "./components/AllArticles";
import HealthTips from "./components/HealthTips";
import HospitalUpdates from "./components/HospitalUpdates";
import MedicalNews from "./components/MedicalNews";
import PatientStories from "./components/PatientStories";
import { toast } from "sonner";

function MainComponent() {
  const [currentCategory, setCurrentCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();
  const categoryTabsRef = useRef(null);

  const categories = [
    {
      id: "all",
      name: "All Articles",
      icon: "fas fa-newspaper",
      color: "#0A3161",
    },
    {
      id: "health-tips",
      name: "Health Tips",
      icon: "fas fa-heart",
      color: "#1C603B",
    },
    {
      id: "medical-news",
      name: "Medical News",
      icon: "fas fa-stethoscope",
      color: "#8A181A",
    },
    {
      id: "hospital-updates",
      name: "Hospital Updates",
      icon: "fas fa-hospital",
      color: "#1362A1",
    },
    {
      id: "patient-stories",
      name: "Patient Stories",
      icon: "fas fa-user-friends",
      color: "#B98C2E",
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearchTerm(searchTerm), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const urlCategory = searchParams.get("category");
    if (urlCategory && categories.some((c) => c.id === urlCategory)) {
      setCurrentCategory(urlCategory);
      setTimeout(() => {
        categoryTabsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 100);
    }
  }, [searchParams]);

  const renderCategoryComponent = () => {
    switch (currentCategory) {
      case "health-tips":
        return <HealthTips searchTerm={debouncedSearchTerm} />;
      case "medical-news":
        return <MedicalNews searchTerm={debouncedSearchTerm} />;
      case "hospital-updates":
        return <HospitalUpdates searchTerm={debouncedSearchTerm} />;
      case "patient-stories":
        return <PatientStories searchTerm={debouncedSearchTerm} />;
      default:
        return <AllArticles searchTerm={debouncedSearchTerm} />;
    }
  };

  const handleSubscribe = async () => {
    if (!email) return toast.error("Please enter your email");

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) return toast.error("Invalid email address");

    setLoading(true);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      toast.success(data.message);
      setEmail("");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SecondNavBar />

      {/* Search Bar */}
      <section className="bg-white py-4 md:py-8 sticky top-0 z-20 shadow-md border-b">
        <div className="max-w-6xl mx-auto px-3 md:px-6">
          <div className="max-w-2xl mx-auto relative mb-4 md:mb-8">
            <input
              type="text"
              placeholder="Search articles, health tips, news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pr-10 rounded-full text-gray-800 text-sm md:text-lg border"
            />
            <i className="fas fa-search absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          </div>

          {/* Category Buttons */}
          <div
            className="flex overflow-x-auto md:flex-wrap gap-2 md:gap-3"
            ref={categoryTabsRef}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setCurrentCategory(category.id)}
                className={`px-4 py-2 rounded-full font-medium border-2 transition-all ${
                  currentCategory === category.id
                    ? "text-white"
                    : "text-gray-600 bg-gray-100"
                }`}
                style={{
                  backgroundColor:
                    currentCategory === category.id
                      ? category.color
                      : undefined,
                  borderColor:
                    currentCategory === category.id
                      ? category.color
                      : undefined,
                }}
              >
                <i className={`${category.icon} mr-1`}></i>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {renderCategoryComponent()}

      {/* Newsletter Section */}
      <section className="py-12 bg-gradient-to-r from-[#1C603B] to-[#28965B] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <i className="fas fa-envelope text-4xl"></i>
          <h3 className="text-3xl font-bold mt-4">Stay Updated</h3>
          <p className="mt-2 opacity-90">
            Subscribe to get the latest articles and medical updates.
          </p>

          <div className="flex flex-col md:flex-row gap-3 mt-6 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-3 rounded-lg text-black flex-1"
            />
            <button
              onClick={handleSubscribe}
              disabled={loading}
              className="bg-white text-[#1C603B] px-6 py-3 rounded-lg font-semibold"
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function NewsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MainComponent />
    </Suspense>
  );
}
