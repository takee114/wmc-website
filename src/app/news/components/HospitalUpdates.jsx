// components/HospitalUpdates.jsx
"use client";
import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { articles, formatDate } from "./articleData";

function HospitalUpdates({ searchTerm }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [imagesLoaded, setImagesLoaded] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null); // Modal state
  const articlesPerPage = 6;

  // Close modal function
  const closeModal = () => setSelectedArticle(null);

  // Escape key listener for modal close
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") closeModal();
    };
    if (selectedArticle) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [selectedArticle]);

  // Filter hospital updates
  const filteredArticles = articles.filter((article) => {
    const matchesCategory = article.category === "hospital-updates";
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

  // Loading animation on search change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleImageLoad = (id) => {
    setImagesLoaded((prev) => ({ ...prev, [id]: true }));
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
        <h2 className="text-2xl font-bold text-[#1362A1]">
          <i className="fas fa-hospital mr-2"></i> Hospital Updates
        </h2>
        <div className="text-gray-600">
          <span className="font-medium">{filteredArticles.length}</span>{" "}
          articles found
        </div>
      </div>

      {/* Loading */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: articlesPerPage }).map((_, i) => (
            <LoadingArticleCard key={i} />
          ))}
        </div>
      ) : currentArticles.length === 0 ? (
        // Empty state
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-[#1362A1] to-[#0A3161] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-search text-4xl text-[#1362A1]"></i>
          </div>
          <h3 className="text-2xl font-semibold text-[#1362A1] mb-3">
            No Hospital Updates Found
          </h3>
          <p className="text-gray-500 max-w-md mx-auto">
            {searchTerm
              ? `No hospital update articles match "${searchTerm}". Try adjusting your search terms.`
              : "We couldn't find any hospital update articles. Check back soon for updates."}
          </p>
        </div>
      ) : (
        <>
          {/* Articles grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentArticles.map((article, index) => (
              <div
                key={article.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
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
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-white text-sm font-semibold"
                    style={{ backgroundColor: "#1362A1" }}
                  >
                    {formatDate(article.date)}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0A3161] mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <div className="prose prose-sm max-w-none mb-4 line-clamp-3 text-gray-600">
                    <ReactMarkdown>{article.excerpt}</ReactMarkdown>
                  </div>

                  {/* Author */}
                  <div
                    className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg mb-4 border-l-4"
                    style={{ borderLeftColor: "#1362A1" }}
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
                        style={{ backgroundColor: "#1362A1" }}
                      >
                        <i className="fas fa-user-md text-white text-sm"></i>
                      </div>
                    </div>
                  </div>

                  {/* Read More */}
                  <div className="flex justify-end mt-4">
                    <button
                      onClick={() => setSelectedArticle(article)}
                      className="px-4 py-2 rounded-lg text-white font-semibold transition-all hover:scale-105 shadow-md bg-[#1362A1]"
                    >
                      Read More <i className="fas fa-arrow-right ml-2"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center space-x-2 mt-12">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 rounded-lg ${
                    currentPage === i + 1
                      ? "bg-[#1362A1] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {/* Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
          onClick={closeModal} // Close on background click
        >
          <div
            className="bg-white rounded-xl shadow-lg max-w-2xl w-full relative overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
          >
            {/* Close */}
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
            {/* Image */}
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="w-full h-64 object-cover rounded-t-xl"
            />
            {/* Content */}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-[#0A3161] mb-4">
                {selectedArticle.title}
              </h2>
              <p className="text-gray-500 text-sm mb-4">
                {formatDate(selectedArticle.date)} • {selectedArticle.readTime}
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
    </main>
  );
}

export default HospitalUpdates;
