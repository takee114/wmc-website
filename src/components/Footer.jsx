import React from "react";

const Footer = () => {
  const categories = [
    { id: "all", name: "All Articles", icon: "fas fa-newspaper" },
    { id: "health-tips", name: "Health Tips", icon: "fas fa-heart" },
    {
      id: "medical-news",
      name: "Medical News",
      icon: "fas fa-stethoscope",
    },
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
  return (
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
                <a href="/" className="hover:text-[#28965B] transition-colors">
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
  );
};

export default Footer;
