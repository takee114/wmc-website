import Link from "next/link";

const Footer = () => {
  const categories = [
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
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  return (
    <footer className="bg-[#0A3161] text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          <div>
            <h5 className="font-bold mb-4">Locations</h5>
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-2xl text-tertiary"></i>
                <a
                  href="https://maps.app.goo.gl/vDNeVhemn2irwoVu5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-tertiary transition-colors font-medium text-sm"
                >
                  Rwanda Branch
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-2xl text-tertiary"></i>
                <a
                  href="https://maps.app.goo.gl/TMnUSwjh6rimVUZ49"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-tertiary transition-colors font-medium text-sm"
                >
                  Bulbula Branch
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-2xl text-tertiary"></i>
                <a
                  href="https://maps.app.goo.gl/sjqFyjdbvx5w44uV6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-tertiary transition-colors font-medium text-sm"
                >
                  Gurdsholla Branch
                </a>
              </div>
            </div>
          </div>

          <div>
            <h5 className="font-bold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-tertiary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#branches"
                  className="hover:text-tertiary transition-colors"
                >
                  Our Branches
                </Link>
              </li>
              <li>
                <Link
                  href="/doctors"
                  className="hover:text-tertiary transition-colors"
                >
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link
                  href="/csr"
                  className="hover:text-tertiary transition-colors"
                >
                  CSR
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-4">Categories</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/news?category=health-tips"
                  className="hover:text-tertiary transition-colors"
                >
                  Health Tips
                </Link>
              </li>
              <li>
                <Link
                  href="/news?category=medical-news"
                  className="hover:text-tertiary transition-colors"
                >
                  Medical News
                </Link>
              </li>
              <li>
                <Link
                  href="/news?category=hospital-updates"
                  className="hover:text-tertiary transition-colors"
                >
                  Hospital Updates
                </Link>
              </li>
              <li>
                <Link
                  href="/news?category=patient-stories"
                  className="hover:text-tertiary transition-colors"
                >
                  Patient Stories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-4">Contact Info</h5>
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <i className="fas fa-phone mr-2 text-tertiary"></i>
                <div className="flex flex-col">
                  <Link
                    href="tel:+251939515151"
                    className="hover:text-tertiary"
                  >
                    +251-939515151
                  </Link>
                  <Link
                    href="tel:+251939525252"
                    className="hover:text-tertiary"
                  >
                    +251-939525252
                  </Link>
                </div>
              </div>
              <p className="flex items-center">
                <Link
                  href="mailto:info@washmedcenter.et"
                  className="hover:text-tertiary flex items-center"
                >
                  <i className="fas fa-envelope mr-2 text-tertiary"></i>
                  info@washmedcenter.et
                </Link>
              </p>
              <p className="flex items-center">
                <i className="fas fa-map-marker-alt mr-2 text-tertiary"></i>
                Addis Ababa, Ethiopia
              </p>
            </div>
            {/* Social Media Links */}
            <div className="socials flex space-x-4 mt-4">
              <Link
                href="https://x.com/WashHealthcare"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-twitter text-tertiary hover:text-blue-400 text-lg"></i>
              </Link>
              <Link
                href="https://web.facebook.com/WashingtonMedCenter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-facebook text-tertiary hover:text-blue-600 text-lg"></i>
              </Link>
              <Link href="#" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram text-tertiary hover:text-pink-500 text-lg"></i>
              </Link>
              <Link
                href="https://www.linkedin.com/company/Washington Healthcareethiopia/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-linkedin text-tertiary hover:text-blue-700 text-lg"></i>
              </Link>
              <Link
                href="https://www.youtube.com/@WashingtonHealthcare"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-youtube text-tertiary hover:text-red-600 text-lg"></i>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-75">
          <p>&copy; {year} Washington Healthcare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
