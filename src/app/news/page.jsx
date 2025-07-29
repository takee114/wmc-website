"use client";
import React, { useState } from 'react';

function MainComponent() {
  const [currentCategory, setCurrentCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({});
  const articlesPerPage = 6;

  // Debounce search term
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setCurrentPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Loading state for category/search changes
  React.useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [currentCategory, debouncedSearchTerm]);

  const categories = [
    { id: "all", name: "All Articles", icon: "fas fa-newspaper" },
    { id: "health-tips", name: "Health Tips", icon: "fas fa-heart" },
    { id: "medical-news", name: "Medical News", icon: "fas fa-stethoscope" },
    {
      id: "hospital-updates",
      name: "Hospital Updates",
      icon: "fas fa-hospital",
    },
    {
      id: "patient-stories",
      name: "Patient Stories",
      icon: "fas fa-user-friends",
    },
  ];

  const articles = [
    {
      id: 1,
      title: "10 Essential Heart Health Tips for a Stronger Tomorrow",
      excerpt:
        "Discover proven strategies to maintain cardiovascular health and prevent heart disease through lifestyle changes and regular checkups.",
      category: "health-tips",
      author: "Dr. Getachew Molla",
      date: "2025-01-25",
      readTime: "5 min read",
      image: "https://ucarecdn.com/8b4c5d2e-3f1a-4b6c-9e8d-7a2b3c4d5e6f/",
      featured: true,
    },
    {
      id: 2,
      title: "Washington Medical Center Opens New Cardiac Wing",
      excerpt:
        "Our state-of-the-art cardiac facility at Gurd Sholla branch is now operational, featuring advanced equipment and specialized care units.",
      category: "hospital-updates",
      author: "Hospital Administration",
      date: "2025-01-24",
      readTime: "3 min read",
      image: "https://ucarecdn.com/9c5d6e3f-4a2b-5c7d-8e9f-1a2b3c4d5e6f/",
      featured: true,
    },
    {
      id: 3,
      title: "Breakthrough in Pediatric Care: New Treatment Options",
      excerpt:
        "Latest advances in pediatric medicine now available at our Bole Bulbula branch, offering hope for children with complex conditions.",
      category: "medical-news",
      author: "Dr. Dawit Haile",
      date: "2025-01-23",
      readTime: "7 min read",
      image: "https://ucarecdn.com/1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d/",
      featured: true,
    },
    {
      id: 4,
      title: "Sarah's Journey: From Emergency to Recovery",
      excerpt:
        "A mother's inspiring story of recovery after emergency surgery at our Bole Rwanda branch, highlighting our emergency care excellence.",
      category: "patient-stories",
      author: "Sarah Alemayehu",
      date: "2025-01-22",
      readTime: "6 min read",
      image: "https://ucarecdn.com/2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e/",
      featured: false,
    },
    {
      id: 5,
      title: "Nutrition Guidelines for Diabetes Management",
      excerpt:
        "Expert advice on maintaining a healthy diet while managing diabetes, with practical meal planning tips and recipes.",
      category: "health-tips",
      author: "Dr. Tigist Bekele",
      date: "2025-01-21",
      readTime: "8 min read",
      image: "https://ucarecdn.com/3c4d5e6f-7a8b-9c0d-1e2f-3a4b5c6d7e8f/",
      featured: false,
    },
    {
      id: 6,
      title: "New Maternity Services Now Available",
      excerpt:
        "Enhanced maternity care services launched at Bole Bulbula, including prenatal classes and postpartum support programs.",
      category: "hospital-updates",
      author: "Dr. Meron Asefa",
      date: "2025-01-20",
      readTime: "4 min read",
      image: "https://ucarecdn.com/4d5e6f7a-8b9c-0d1e-2f3a-4b5c6d7e8f9a/",
      featured: false,
    },
    {
      id: 7,
      title: "Mental Health Awareness: Breaking the Stigma",
      excerpt:
        "Understanding mental health challenges and available support services at Washington Medical Center.",
      category: "health-tips",
      author: "Dr. Hanan Mohammed",
      date: "2025-01-19",
      readTime: "6 min read",
      image: "https://ucarecdn.com/5e6f7a8b-9c0d-1e2f-3a4b-5c6d7e8f9a0b/",
      featured: false,
    },
    {
      id: 8,
      title: "Revolutionary Cancer Treatment Shows Promise",
      excerpt:
        "New immunotherapy treatments available at our oncology department show remarkable results in clinical trials.",
      category: "medical-news",
      author: "Dr. Bekele Girma",
      date: "2025-01-18",
      readTime: "9 min read",
      image: "https://ucarecdn.com/6f7a8b9c-0d1e-2f3a-4b5c-6d7e8f9a0b1c/",
      featured: false,
    },
    {
      id: 9,
      title: "Ahmed's Recovery: A Testament to Our Orthopedic Care",
      excerpt:
        "Professional athlete's successful recovery from complex knee surgery showcases our orthopedic excellence.",
      category: "patient-stories",
      author: "Ahmed Hassan",
      date: "2025-01-17",
      readTime: "5 min read",
      image: "https://ucarecdn.com/7a8b9c0d-1e2f-3a4b-5c6d-7e8f9a0b1c2d/",
      featured: false,
    },
    {
      id: 10,
      title: "Emergency Preparedness: What Every Family Should Know",
      excerpt:
        "Essential emergency preparedness tips and when to seek immediate medical attention at our 24/7 emergency services.",
      category: "health-tips",
      author: "Emergency Department Team",
      date: "2025-01-16",
      readTime: "7 min read",
      image: "https://ucarecdn.com/8b9c0d1e-2f3a-4b5c-6d7e-8f9a0b1c2d3e/",
      featured: false,
    },
  ];

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      currentCategory === "all" || article.category === currentCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      article.excerpt
        .toLowerCase()
        .includes(debouncedSearchTerm.toLowerCase()) ||
      article.author.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticles = articles.filter((article) => article.featured);

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const startIndex = (currentPage - 1) * articlesPerPage;
  const currentArticles = filteredArticles.slice(
    startIndex,
    startIndex + articlesPerPage
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      "health-tips": "bg-[#28965B] text-white",
      "medical-news": "bg-[#1362A1] text-white",
      "hospital-updates": "bg-[#A181A] text-white",
      "patient-stories": "bg-[#0A3161] text-white",
    };
    return colors[category] || "bg-gray-500 text-white";
  };

  const handleImageLoad = (articleId) => {
    setImagesLoaded((prev) => ({ ...prev, [articleId]: true }));
  };

  const LoadingArticleCard = () => (
    <div className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden animate-pulse">
      <div className="w-full h-48 bg-gray-300"></div>
      <div className="p-6">
        <div className="h-4 bg-gray-300 rounded mb-3"></div>
        <div className="h-4 bg-gray-300 rounded mb-3 w-3/4"></div>
        <div className="h-3 bg-gray-300 rounded mb-2"></div>
        <div className="h-3 bg-gray-300 rounded mb-2 w-1/2"></div>
        <div className="flex justify-between items-center mt-4">
          <div className="h-3 bg-gray-300 rounded w-1/3"></div>
          <div className="h-8 bg-gray-300 rounded w-20"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-[#0A3161] text-white py-4 px-4 shadow-lg relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-2 md:mb-0">
            <img
              src="https://ucarecdn.com/f0a60953-46d2-4980-b95b-feab98f2e46b/-/format/auto/"
              alt="Washington Healthcare Logo"
              className="w-12 h-12 md:w-16 md:h-16 hover:scale-105 transition-transform duration-300"
            />
            <div>
              <h1 className="text-xl md:text-2xl font-bold">News & Blog</h1>
              <p className="text-sm opacity-90">Washington Medical Center</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="/"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 md:px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg text-sm md:text-base"
            >
              <i className="fas fa-home mr-2"></i>
              <span className="hidden sm:inline">Back to </span>Home
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1362A1] to-[#0A3161] text-white py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
            Health News & Updates
          </h2>
          <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 opacity-90 max-w-3xl mx-auto">
            Stay informed with the latest medical news, health tips, and updates
            from Washington Medical Center
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <div className="relative">
              <input
                type="text"
                placeholder="Search articles, health tips, news..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 md:px-6 py-3 md:py-4 pr-12 rounded-full text-gray-800 text-base md:text-lg focus:outline-none focus:ring-4 focus:ring-white/30 shadow-lg"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <i className="fas fa-search text-gray-400 text-lg md:text-xl"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-12 md:py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 md:mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-[#0A3161] mb-4">
                Featured Articles
              </h3>
              <p className="text-base md:text-lg text-gray-600">
                Don't miss these important health updates
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {featuredArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative">
                    {!imagesLoaded[article.id] && (
                      <div className="w-full h-48 bg-gray-300 animate-pulse"></div>
                    )}
                    <img
                      src={article.image}
                      alt={article.title}
                      className={`w-full h-48 object-cover transition-opacity duration-300 ${
                        imagesLoaded[article.id]
                          ? "opacity-100"
                          : "opacity-0 absolute"
                      }`}
                      onLoad={() => handleImageLoad(article.id)}
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold ${getCategoryColor(
                          article.category
                        )}`}
                      >
                        {
                          categories.find((cat) => cat.id === article.category)
                            ?.name
                        }
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                      <i className="fas fa-star text-yellow-500"></i>
                    </div>
                  </div>
                  <div className="p-4 md:p-6">
                    <h4 className="text-lg md:text-xl font-bold text-[#0A3161] mb-3 line-clamp-2">
                      {article.title}
                    </h4>
                    <p className="text-gray-600 mb-4 line-clamp-3 text-sm md:text-base">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs md:text-sm text-gray-500 mb-4">
                      <span className="flex items-center truncate mr-2">
                        <i className="fas fa-user-md mr-1 md:mr-2"></i>
                        <span className="truncate">{article.author}</span>
                      </span>
                      <span className="flex items-center whitespace-nowrap">
                        <i className="fas fa-clock mr-1 md:mr-2"></i>
                        {article.readTime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs md:text-sm text-gray-500">
                        {formatDate(article.date)}
                      </span>
                      <button className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] text-white px-3 md:px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 text-sm md:text-base">
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-6 md:py-8 px-4 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setCurrentCategory(category.id);
                  setCurrentPage(1);
                }}
                className={`flex items-center space-x-1 md:space-x-2 px-3 md:px-6 py-2 md:py-3 rounded-full transition-all duration-300 transform hover:scale-105 text-sm md:text-base ${
                  currentCategory === category.id
                    ? "bg-[#0A3161] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <i className={category.icon}></i>
                <span className="font-semibold">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {Array.from({ length: articlesPerPage }).map((_, index) => (
                <LoadingArticleCard key={index} />
              ))}
            </div>
          ) : currentArticles.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 md:w-24 h-20 md:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-search text-gray-400 text-2xl md:text-3xl"></i>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-600 mb-4">
                No Articles Found
              </h3>
              <p className="text-gray-500 mb-6 text-sm md:text-base">
                Try adjusting your search terms or browse different categories
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setCurrentCategory("all");
                  setCurrentPage(1);
                }}
                className="bg-[#1362A1] hover:bg-[#0A3161] text-white px-6 py-3 rounded-lg transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {currentArticles.map((article) => (
                  <div
                    key={article.id}
                    className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#1362A1]/30 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="relative">
                      {!imagesLoaded[article.id] && (
                        <div className="w-full h-48 bg-gray-300 animate-pulse"></div>
                      )}
                      <img
                        src={article.image}
                        alt={article.title}
                        className={`w-full h-48 object-cover transition-opacity duration-300 ${
                          imagesLoaded[article.id]
                            ? "opacity-100"
                            : "opacity-0 absolute"
                        }`}
                        onLoad={() => handleImageLoad(article.id)}
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4">
                        <span
                          className={`px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold ${getCategoryColor(
                            article.category
                          )}`}
                        >
                          {
                            categories.find(
                              (cat) => cat.id === article.category
                            )?.name
                          }
                        </span>
                      </div>
                    </div>
                    <div className="p-4 md:p-6">
                      <h4 className="text-lg md:text-xl font-bold text-[#0A3161] mb-3 line-clamp-2">
                        {article.title}
                      </h4>
                      <p className="text-gray-600 mb-4 line-clamp-3 text-sm md:text-base">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs md:text-sm text-gray-500 mb-4">
                        <span className="flex items-center truncate mr-2">
                          <i className="fas fa-user-md mr-1 md:mr-2"></i>
                          <span className="truncate">{article.author}</span>
                        </span>
                        <span className="flex items-center whitespace-nowrap">
                          <i className="fas fa-clock mr-1 md:mr-2"></i>
                          {article.readTime}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs md:text-sm text-gray-500">
                          {formatDate(article.date)}
                        </span>
                        <button className="bg-gradient-to-r from-[#A181A] to-[#8A181A] hover:from-[#8A181A] hover:to-[#A181A] text-white px-3 md:px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 text-sm md:text-base">
                          Read More
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center space-x-2 md:space-x-4 mt-12">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center space-x-1 md:space-x-2 px-3 md:px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm md:text-base"
                  >
                    <i className="fas fa-chevron-left"></i>
                    <span className="hidden sm:inline">Previous</span>
                  </button>

                  <div className="flex space-x-1 md:space-x-2">
                    {/* Show mobile-friendly pagination */}
                    {totalPages <= 5 ? (
                      Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (page) => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`w-8 h-8 md:w-10 md:h-10 rounded-lg transition-colors text-sm md:text-base ${
                              currentPage === page
                                ? "bg-[#0A3161] text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            {page}
                          </button>
                        )
                      )
                    ) : (
                      // Show abbreviated pagination for many pages
                      <>
                        <button
                          onClick={() => setCurrentPage(1)}
                          className={`w-8 h-8 md:w-10 md:h-10 rounded-lg transition-colors text-sm md:text-base ${
                            currentPage === 1
                              ? "bg-[#0A3161] text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          1
                        </button>

                        {currentPage > 3 && (
                          <span className="px-2 py-2 text-gray-500">...</span>
                        )}

                        {currentPage > 2 && currentPage < totalPages - 1 && (
                          <button
                            onClick={() => setCurrentPage(currentPage)}
                            className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-[#0A3161] text-white text-sm md:text-base"
                          >
                            {currentPage}
                          </button>
                        )}

                        {currentPage < totalPages - 2 && (
                          <span className="px-2 py-2 text-gray-500">...</span>
                        )}

                        <button
                          onClick={() => setCurrentPage(totalPages)}
                          className={`w-8 h-8 md:w-10 md:h-10 rounded-lg transition-colors text-sm md:text-base ${
                            currentPage === totalPages
                              ? "bg-[#0A3161] text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {totalPages}
                        </button>
                      </>
                    )}
                  </div>

                  <button
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="flex items-center space-x-1 md:space-x-2 px-3 md:px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm md:text-base"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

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
      <footer className="bg-[#0A3161] text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src="https://ucarecdn.com/f0a60953-46d2-4980-b95b-feab98f2e46b/-/format/auto/"
                  alt="Washington Healthcare Logo"
                  className="w-12 h-12"
                />
                <div>
                  <h4 className="font-bold">Washington Medical Center</h4>
                  <p className="text-sm opacity-75">Excellence in Healthcare</p>
                </div>
              </div>
            </div>

            <div>
              <h5 className="font-bold mb-4">Quick Links</h5>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="/"
                    className="hover:text-[#28965B] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/#branches"
                    className="hover:text-[#28965B] transition-colors"
                  >
                    Our Branches
                  </a>
                </li>
                <li>
                  <a
                    href="/#services"
                    className="hover:text-[#28965B] transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="/#contact"
                    className="hover:text-[#28965B] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-4">Categories</h5>
              <ul className="space-y-2 text-sm">
                {categories.slice(1).map((category) => (
                  <li key={category.id}>
                    <button
                      onClick={() => {
                        setCurrentCategory(category.id);
                        setCurrentPage(1);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="hover:text-[#28965B] transition-colors text-left"
                    >
                      {category.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-4">Contact Info</h5>
              <div className="space-y-2 text-sm">
                <p className="flex items-center">
                  <i className="fas fa-phone mr-2 text-[#28965B]"></i>
                  Emergency: +251-911-123456
                </p>
                <p className="flex items-center">
                  <i className="fas fa-envelope mr-2 text-[#28965B]"></i>
                  info@washmedcenter.et
                </p>
                <p className="flex items-center">
                  <i className="fas fa-map-marker-alt mr-2 text-[#28965B]"></i>
                  Addis Ababa, Ethiopia
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-75">
            <p>&copy; 2025 Washington Medical Center. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MainComponent;