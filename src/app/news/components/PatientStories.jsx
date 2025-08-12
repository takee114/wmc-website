"use client";
import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { articles, formatDate } from "./articleData";

function PatientStories({ searchTerm }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [imagesLoaded, setImagesLoaded] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const articlesPerPage = 6;

  // Close modal on Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setSelectedArticle(null);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Filter patient-stories articles and search term
  const filteredArticles = articles.filter((article) => {
    const matchesCategory = article.category === "patient-stories";
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const startIndex = (currentPage - 1) * articlesPerPage;
  const currentArticles = filteredArticles.slice(
    startIndex,
    startIndex + articlesPerPage
  );

  // Loading on search change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleImageLoad = (articleId) => {
    setImagesLoaded((prev) => ({ ...prev, [articleId]: true }));
  };

  const LoadingArticleCard = () => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse border border-gray-100">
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
    <main className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold text-[#B98C2E]">
          <i className="fas fa-user-friends mr-2"></i> Patient Stories
        </h2>
        <div className="text-gray-600">
          <span className="font-medium">{filteredArticles.length}</span>{" "}
          articles found
        </div>
      </div>

      {/* Loading */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: articlesPerPage }).map((_, index) => (
            <LoadingArticleCard key={index} />
          ))}
        </div>
      ) : currentArticles.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-[#B98C2E] to-[#D9A441] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-search text-4xl text-[#B98C2E]"></i>
          </div>
          <h3 className="text-2xl font-semibold text-[#B98C2E] mb-3">
            No Patient Stories Found
          </h3>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">
            {searchTerm
              ? `No patient story articles match "${searchTerm}". Try adjusting your search terms.`
              : "We couldn't find any patient story articles. Check back soon for updates."}
          </p>
        </div>
      ) : (
        <>
          {/* Article Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentArticles.map((article, index) => (
              <div
                key={article.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden">
                  {!imagesLoaded[article.id] && (
                    <div className="w-full h-48 bg-gray-300 animate-pulse"></div>
                  )}
                  <img
                    src={article.image}
                    alt={article.title}
                    className={`w-full h-48 object-cover transition-transform duration-300 hover:scale-110 ${
                      imagesLoaded[article.id]
                        ? "opacity-100"
                        : "opacity-0 absolute"
                    }`}
                    onLoad={() => handleImageLoad(article.id)}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-white text-sm font-semibold backdrop-blur-sm border border-white border-opacity-30"
                    style={{
                      backgroundColor: "#B98C2E",
                    }}
                  >
                    {formatDate(article.date)}
                  </div>
                  <div className="absolute top-4 right-4 bg-white bg-opacity-95 p-2 rounded-full shadow-lg">
                    <i
                      className="fas fa-user-friends"
                      style={{ color: "#B98C2E" }}
                    ></i>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0A3161] mb-3 line-clamp-2">
                    {article.title}
                  </h3>

                  <div className="prose prose-sm max-w-none mb-4 line-clamp-3 text-gray-600">
                    <ReactMarkdown>{article.excerpt}</ReactMarkdown>
                  </div>

                  <div
                    className="bg-gradient-to-r from-amber-50 to-amber-100 p-4 rounded-lg mb-4 border-l-4"
                    style={{
                      borderLeftColor: "#B98C2E",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold mb-1 text-gray-700">
                          {article.author}
                        </div>
                        <div className="text-xs text-gray-500">
                          {article.readTime}
                        </div>
                      </div>
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                        style={{
                          backgroundColor: "#B98C2E",
                        }}
                      >
                        <i className="fas fa-user text-white text-sm"></i>
                      </div>
                    </div>
                  </div>

                  {/* Read More button */}
                  <div className="flex justify-end mt-4">
                    <button
                      onClick={() => setSelectedArticle(article)}
                      className="px-4 py-2 rounded-lg text-white font-semibold transition-all transform hover:scale-105 shadow-md bg-[#B98C2E]"
                    >
                      Read More
                      <i className="fas fa-arrow-right ml-2"></i>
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
                {totalPages <= 5 ? (
                  Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-8 h-8 md:w-10 md:h-10 rounded-lg transition-colors text-sm md:text-base ${
                          currentPage === page
                            ? "bg-[#B98C2E] text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )
                ) : (
                  <>
                    <button
                      onClick={() => setCurrentPage(1)}
                      className={`w-8 h-8 md:w-10 md:h-10 rounded-lg transition-colors text-sm md:text-base ${
                        currentPage === 1
                          ? "bg-[#B98C2E] text-white"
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
                        className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-[#B98C2E] text-white text-sm md:text-base"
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
                          ? "bg-[#B98C2E] text-white"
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

          {/* Modal */}
          {selectedArticle && (
            <div
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 py-6"
              onClick={() => setSelectedArticle(null)} // close on overlay click
            >
              <div
                className="bg-white rounded-xl shadow-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto relative"
                onClick={(e) => e.stopPropagation()} // prevent close on modal content click
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 transition-colors text-2xl font-bold"
                  aria-label="Close modal"
                >
                  &times;
                </button>

                {/* Modal Content */}
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-64 object-cover rounded-t-xl"
                />
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-[#0A3161] mb-4">
                    {selectedArticle.title}
                  </h2>
                  <p className="text-gray-500 text-sm mb-4">
                    {formatDate(selectedArticle.date)} •{" "}
                    {selectedArticle.readTime}
                  </p>
                  <div className="prose max-w-none text-gray-700 leading-relaxed">
                    <ReactMarkdown>
                      {selectedArticle.content || selectedArticle.excerpt}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default PatientStories;
