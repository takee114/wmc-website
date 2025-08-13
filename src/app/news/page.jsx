// news.jsx (main page)
"use client";
// import Footer from "@/components/Footer";git 
import SecondNavBar from "@/components/SecondNavBar";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import AllArticles from "./components/AllArticles";
import HealthTips from "./components/HealthTips";
import HospitalUpdates from "./components/HospitalUpdates";
import MedicalNews from "./components/MedicalNews";
import PatientStories from "./components/PatientStories";

function MainComponent() {
  const [currentCategory, setCurrentCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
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

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Set category from URL parameter
  useEffect(() => {
    const urlCategory = searchParams.get("category");
    if (
      urlCategory &&
      [
        "health-tips",
        "medical-news",
        "hospital-updates",
        "patient-stories",
      ].includes(urlCategory)
    ) {
      setCurrentCategory(urlCategory);
      setTimeout(() => {
        categoryTabsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 100);
    }
  }, [searchParams]);

  // Render the appropriate component based on current category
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

  const getCategoryColor = (categoryId) => {
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.color : "#0A3161";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <SecondNavBar />

      {/* Search Bar */}
      <section className="bg-white py-8 sticky top-0 z-20 shadow-md border-b">
        <div className="max-w-6xl mx-auto px-6">
          {/* Search input */}
          <div className="max-w-2xl mx-auto relative mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search articles, health tips, news..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 pr-12 rounded-full text-gray-800 text-base md:text-lg focus:outline-none focus:ring-4 focus:ring-[#0A3161]/20 shadow-lg border border-gray-200"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <i className="fas fa-search text-gray-400 text-lg md:text-xl"></i>
              </div>
            </div>
          </div>

          {/* Category Filters */}
          {/* Category Filters */}
          <div
            className="flex flex-wrap gap-2 justify-center sm:gap-3"
            ref={categoryTabsRef}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setCurrentCategory(category.id)}
                className={`flex items-center gap-1 sm:gap-2 px-3 py-2 sm:px-6 sm:py-3 rounded-full font-medium sm:font-semibold text-sm sm:text-base transition-all transform hover:scale-105 border-2 ${
                  currentCategory === category.id
                    ? "text-white shadow-lg scale-105"
                    : "text-gray-600 bg-gray-50 hover:bg-gray-100 border-gray-200"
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
                <i className={`${category.icon} text-sm sm:text-base`}></i>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Render the appropriate category component */}
      {renderCategoryComponent()}

      {/* Newsletter Signup */}
      <section className="py-16 px-4 bg-gradient-to-r from-[#1C603B] to-[#28965B] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-envelope text-3xl"></i>
          </div>
          <h3 className="text-3xl font-bold mb-4">Stay Updated</h3>
          <p className="text-lg mb-8 opacity-90">
            Subscribe to our newsletter for the latest health tips and medical
            news
          </p>
          <div className="flex flex-col md:flex-row max-w-md mx-auto gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-4 focus:ring-white/30"
            />
            <button className="bg-white text-[#1C603B] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
    </div>
  );
}

function NewsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MainComponent />
    </Suspense>
  );
}

export default NewsPage;
