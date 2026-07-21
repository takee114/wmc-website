import Link from "next/link";
import { useRouter } from "next/router";

const Footer = () => {
  const categories = [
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

  const quickLinks = [
    { name: "Home", href: "/", icon: "fas fa-home", action: "scrollToTop" },
    {
      name: "Our Branches",
      href: "/#branches",
      icon: "fas fa-map-marked-alt",
      action: "scrollToBranches",
    },
    { name: "Our Doctors", href: "/doctors", icon: "fas fa-user-md" },
    { name: "CSR", href: "/csr", icon: "fas fa-hands-helping" },
    {
      name: "Careers",
      href: "https://career.whcethiopia.com/",
      icon: "fa-solid fa-briefcase ",
      external: true,
    },
  ];

  const currentDate = new Date();
  const year = currentDate.getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const scrollToBranches = (e) => {
    e.preventDefault();
    const branchesSection = document.getElementById("branches");
    if (branchesSection) {
      branchesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-[#0A3161] to-[#0c3870] text-white py-14 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <div>
            <h5 className="font-bold mb-5 text-tertiary border-b border-tertiary pb-2 inline-block text-base">
              Locations
            </h5>
            <div className="flex flex-col space-y-4">
              <div>
                <a
                  href="https://maps.app.goo.gl/vDNeVhemn2irwoVu5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-tertiary transition-colors duration-300"
                >
                  <i className="fas fa-map-marker-alt text-tertiary"></i>
                  <span className="font-medium text-sm">Rwanda Branch</span>
                </a>
              </div>
              <div>
                <a
                  href="https://maps.app.goo.gl/TMnUSwjh6rimVUZ49"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-tertiary transition-colors duration-300"
                >
                  <i className="fas fa-map-marker-alt text-tertiary"></i>
                  <span className="font-medium text-sm">Bulbula Branch</span>
                </a>
              </div>
              <div>
                <a
                  href="https://maps.app.goo.gl/sjqFyjdbvx5w44uV6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-tertiary transition-colors duration-300"
                >
                  <i className="fas fa-map-marker-alt text-tertiary"></i>
                  <span className="font-medium text-sm">Gurdsholla Branch</span>
                </a>
              </div>
            </div>
          </div>

          <div>
            <h5 className="font-bold mb-5 text-tertiary border-b border-tertiary pb-2 inline-block text-base">
              Quick Links
            </h5>
            <ul className="space-y-4 text-sm">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  {link.action === "scrollToTop" ? (
                    <a
                      href="/"
                      onClick={scrollToTop}
                      className="hover:text-tertiary transition-colors duration-300 flex items-center gap-3"
                    >
                      <i className={`${link.icon} text-tertiary`}></i>
                      {link.name}
                    </a>
                  ) : link.action === "scrollToBranches" ? (
                    <a
                      href="/#branches"
                      onClick={scrollToBranches}
                      className="hover:text-tertiary transition-colors duration-300 flex items-center gap-3"
                    >
                      <i className={`${link.icon} text-tertiary`}></i>
                      {link.name}
                    </a>
                  ) : link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-tertiary transition-colors duration-300 flex items-center gap-3"
                    >
                      <i className={`${link.icon} text-tertiary`}></i>
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="hover:text-tertiary transition-colors duration-300 flex items-center gap-3"
                    >
                      <i className={`${link.icon} text-tertiary`}></i>
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-5 text-tertiary border-b border-tertiary pb-2 inline-block text-base">
              Categories
            </h5>
            <ul className="space-y-4 text-sm">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/news?category=${category.id}`}
                    className="hover:text-tertiary transition-colors duration-300 flex items-center gap-3"
                  >
                    <i className={`${category.icon} text-tertiary`}></i>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-5 text-tertiary border-b border-tertiary pb-2 inline-block text-base">
              Contact Info
            </h5>
            <div className="space-y-4 text-sm">
              <div>
                <div className="flex items-center">
                  <i className="fas fa-phone mr-3 text-tertiary"></i>
                  <div className="flex flex-col space-y-1">
                    <Link
                      href="tel:+251939515151"
                      className="hover:text-tertiary transition-colors duration-300"
                    >
                      +251-939515151
                    </Link>
                    <Link
                      href="tel:+251939525252"
                      className="hover:text-tertiary transition-colors duration-300"
                    >
                      +251-939525252
                    </Link>
                  </div>
                </div>
              </div>

              <div>
                {/* <Link
                  href="mailto:info@washmedcenter.et"
                  className="hover:text-tertiary flex items-center gap-3 transition-colors duration-300"
                >
                  <i className="fas fa-envelope text-tertiary"></i>
                  info@washmedcenter.et
                </Link> */}
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-map-marker-alt text-tertiary"></i>
                  Addis Ababa, Ethiopia
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="socials flex gap-4 mt-6">
              {[
                {
                  href: "https://x.com/WashHealthcare",
                  icon: "fab fa-twitter",
                  ariaLabel: "Twitter",
                },
                {
                  href: "https://web.facebook.com/WashingtonMedCenter",
                  icon: "fab fa-facebook",
                  ariaLabel: "Facebook",
                },
                {
                  href: "https://www.tiktok.com/@washington_healthcare",
                  icon: "fab fa-tiktok",
                  ariaLabel: "Tiktok",
                },
                {
                  href: "https://www.linkedin.com/company/wmcethiopia/posts/?feedView=all",
                  icon: "fab fa-linkedin",
                  ariaLabel: "LinkedIn",
                },
                {
                  href: "https://www.youtube.com/@WashingtonHealthcare",
                  icon: "fab fa-youtube",
                  ariaLabel: "YouTube",
                },
              ].map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="w-9 h-9 rounded-full hover:bg-tertiary flex items-center justify-center transition-all duration-300"
                >
                  <i className={`${social.icon} text-lg`}></i>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm opacity-80">
          <p>&copy; {year} Washington Healthcare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
