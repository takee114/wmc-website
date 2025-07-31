import Link from "next/link";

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
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  return (
    <footer className="bg-[#0A3161] text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
     <div>
  <h5 className="font-bold mb-4">Locations</h5>
  <ul className="space-y-2 text-sm">
    <li>
      <a
        href="https://maps.app.goo.gl/vDNeVhemn2irwoVu5"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#28965B] transition-colors flex items-center"
      >
        <i className="fas fa-map-marker-alt mr-2 text-[#28965B]"></i>
        Rwanda Branch
      </a>
    </li>
    <li>
      <a
        href="https://maps.app.goo.gl/TMnUSwjh6rimVUZ49"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#28965B] transition-colors flex items-center"
      >
        <i className="fas fa-map-marker-alt mr-2 text-[#28965B]"></i>
        Bulbula Branch
      </a>
    </li>
    <li>
      <a
        href="https://maps.app.goo.gl/sjqFyjdbvx5w44uV6"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#28965B] transition-colors flex items-center"
      >
        <i className="fas fa-map-marker-alt mr-2 text-[#28965B]"></i>
        Gurdsholla Branch
      </a>
    </li>
  </ul>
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
                  href="/#doctors"
                  className="hover:text-[#28965B] transition-colors"
                >
                  Our Doctors
                </a>
              </li>
              <li>
                <a
                  href="/#csr"
                  className="hover:text-[#28965B] transition-colors"
                >
                  CSR
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-4">Categories</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/news?category=health-tips"
                  className="hover:text-[#28965B] transition-colors"
                >
                  Health Tips
                </Link>
              </li>
              <li>
                <Link
                  href="/news?category=medical-news"
                  className="hover:text-[#28965B] transition-colors"
                >
                  Medical News
                </Link>
              </li>
              <li>
                <Link
                  href="/news?category=hospital-updates"
                  className="hover:text-[#28965B] transition-colors"
                >
                  Hospital Updates
                </Link>
              </li>
              <li>
                <Link
                  href="/news?category=patient-stories"
                  className="hover:text-[#28965B] transition-colors"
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
                <i className="fas fa-phone mr-2 text-[#28965B]"></i>
                <div className="flex flex-col">
                  <a
                    href="tel:+251939515151"
                    className="hover:text-[#28965B]"
                  >
                    +251-939515151
                  </a>
                  <a
                    href="tel:+251939525252"
                    className="hover:text-[#28965B]"
                  >
                    +251-939525252
                  </a>
                </div>
              </div>
              <p className="flex items-center">
                <a href="mailto:info@washmedcenter.et">
                  <i className="fas fa-envelope mr-2 text-[#28965B]"></i>
                  info@washmedcenter.et
                </a>
              </p>
              <p className="flex items-center">
                <i className="fas fa-map-marker-alt mr-2 text-[#28965B]"></i>
                Addis Ababa, Ethiopia
              </p>
            </div>
            {/* Social Media Links */}
            <div className="socials flex space-x-4 mt-4">
              <a
                href="https://x.com/WashHealthcare"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-twitter hover:text-[#28965B] text-lg"></i>
              </a>
              <a
                href="https://web.facebook.com/WashingtonMedCenter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-facebook hover:text-[#28965B] text-lg"></i>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram hover:text-[#28965B] text-lg"></i>
              </a>
              <a
                href="https://www.linkedin.com/company/wmcethiopia/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-linkedin hover:text-[#28965B] text-lg"></i>
              </a>
              <a
                href="https://www.youtube.com/@WashingtonHealthcare"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-youtube hover:text-[#28965B] text-lg"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-75">
          <p>&copy; {year} Washington Medical Center. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
