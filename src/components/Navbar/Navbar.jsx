import { useState, useEffect } from "react";
import {
  ChevronDown,
  Menu,
  X,
  LogIn,
  Smartphone,
  GraduationCap,
} from "lucide-react";
import "./Navbar.css";

const courseDropdownItems = [
  { label: "All Courses", href: "#courses" },
  { label: "Computer Courses", href: "#categories" },
  { label: "Programming Courses", href: "#categories" },
  { label: "Professional Courses", href: "#courses" },
  { label: "Diploma Course", href: "#courses" },
  { label: "Certificate Course", href: "#categories" },
  { label: "E-Accounting Course", href: "#categories" },
  { label: "Graphic Designing Course", href: "#categories" },
];

const aboutDropdownItems = [
  { label: "Our Institute", href: "#about" },
  { label: "Our Faculty", href: "#faculty" },
  { label: "Achievements & Stats", href: "#achievements" },
  { label: "Student Testimonials", href: "#performers" },
];

const Navbar = ({ onOpenEnroll }) => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsStuck(window.scrollY > 90);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileDropdown = (menu) => {
    setMobileDropdown((prev) => (prev === menu ? null : menu));
  };

  const closeMenu = () => {
    setMobileMenu(false);
    setActiveDropdown(null);
    setMobileDropdown(null);
  };

  const handleEnrollClick = (e) => {
    if (onOpenEnroll) {
      e.preventDefault();
      closeMenu();
      onOpenEnroll("General Enrollment");
    }
  };

  return (
    <>
      <nav
        className={`sticky top-0 z-50 bg-white border-b border-gray-100 sticky-nav ${
          isStuck ? "is-stuck" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-[74px]">
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-7">
              <a
                href="#home"
                className="text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors"
              >
                Home
              </a>

              {/* Courses Dropdown */}
              <div
                className="relative py-2"
                onMouseEnter={() => setActiveDropdown("courses")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveDropdown((prev) =>
                      prev === "courses" ? null : "courses"
                    )
                  }
                  className="flex items-center gap-1 text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors cursor-pointer"
                >
                  Courses
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      activeDropdown === "courses" ? "rotate-180 text-[#2f57ef]" : ""
                    }`}
                  />
                </button>

                {activeDropdown === "courses" && (
                  <div className="submenu-rich">
                    {courseDropdownItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className="submenu-rich-link"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* About Dropdown */}
              <div
                className="relative py-2"
                onMouseEnter={() => setActiveDropdown("about")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveDropdown((prev) =>
                      prev === "about" ? null : "about"
                    )
                  }
                  className="flex items-center gap-1 text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors cursor-pointer"
                >
                  About Us
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      activeDropdown === "about" ? "rotate-180 text-[#2f57ef]" : ""
                    }`}
                  />
                </button>

                {activeDropdown === "about" && (
                  <div className="submenu-rich">
                    {aboutDropdownItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className="submenu-rich-link"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="#performers"
                className="text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors"
              >
                Top Performers
              </a>

              <a
                href="#events"
                className="text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors"
              >
                Gallery
              </a>

              <a
                href="#posts"
                className="text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors"
              >
                Our Services
              </a>

              <a
                href="#faq"
                className="text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors"
              >
                Verification
              </a>
            </div>

            {/* Mobile Left Utility (Login + App) */}
            <div className="flex lg:hidden items-center gap-4">
              <a
                href="#enroll"
                onClick={handleEnrollClick}
                className="flex items-center gap-1.5 text-sm font-semibold text-[#192335]"
              >
                <LogIn size={18} className="text-[#006ea6]" />
                Login
              </a>
              <a
                href="#footer"
                className="flex items-center gap-1.5 text-sm font-semibold text-[#192335]"
              >
                <Smartphone size={18} className="text-[#006ea6]" />
                App
              </a>
            </div>

            {/* Right Side Desktop Utility Buttons */}
            <div className="hidden lg:flex items-center gap-5">
              <a
                href="#enroll"
                onClick={handleEnrollClick}
                className="flex items-center gap-2 text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors"
              >
                <LogIn size={18} className="text-[#006ea6]" />
                Login
              </a>

              <a
                href="#footer"
                className="flex items-center gap-2 text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors"
              >
                <Smartphone size={18} className="text-[#006ea6]" />
                Open App
              </a>

              <a
                href="#enroll"
                onClick={handleEnrollClick}
                className="enroll-pill-btn"
              >
                <span className="enroll-pill-inner">
                  <span className="enroll-pill-text">Enroll Now</span>
                </span>
              </a>
            </div>

            {/* Mobile Menu Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenu(true)}
              className="lg:hidden p-2 rounded-lg text-[#192335] hover:bg-gray-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenu && (
        <div
          className="fixed inset-0 z-[100] lg:hidden bg-black/60 backdrop-blur-[2px] mobile-drawer-backdrop"
          onClick={closeMenu}
        >
          <div
            className="w-[300px] max-w-[85vw] h-full bg-white shadow-2xl flex flex-col justify-between overflow-y-auto p-6 mobile-drawer-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-5 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full border-2 border-[#006ea6] flex items-center justify-center font-extrabold text-xl text-[#006ea6]">
                    E
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#101828] leading-tight">
                      EduSphere
                    </p>
                    <p className="text-[11px] text-[#667085]">
                      Institute of Technology
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeMenu}
                  className="p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="mt-5 space-y-1">
                <a
                  href="#home"
                  onClick={closeMenu}
                  className="block py-2.5 px-2 font-semibold text-[#192335] border-b border-gray-100"
                >
                  Home
                </a>

                {/* Mobile Courses Accordion */}
                <div className="border-b border-gray-100">
                  <button
                    type="button"
                    onClick={() => toggleMobileDropdown("courses")}
                    className="flex items-center justify-between w-full py-2.5 px-2 font-semibold text-[#192335]"
                  >
                    <span>Courses</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${
                        mobileDropdown === "courses" ? "rotate-180 text-[#006ea6]" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      mobileDropdown === "courses" ? "max-h-96 pb-2" : "max-h-0"
                    }`}
                  >
                    <div className="pl-4 space-y-1.5">
                      {courseDropdownItems.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={closeMenu}
                          className="block py-1.5 text-sm text-[#475467] hover:text-[#006ea6]"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Mobile About Accordion */}
                <div className="border-b border-gray-100">
                  <button
                    type="button"
                    onClick={() => toggleMobileDropdown("about")}
                    className="flex items-center justify-between w-full py-2.5 px-2 font-semibold text-[#192335]"
                  >
                    <span>About Us</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${
                        mobileDropdown === "about" ? "rotate-180 text-[#006ea6]" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      mobileDropdown === "about" ? "max-h-60 pb-2" : "max-h-0"
                    }`}
                  >
                    <div className="pl-4 space-y-1.5">
                      {aboutDropdownItems.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={closeMenu}
                          className="block py-1.5 text-sm text-[#475467] hover:text-[#006ea6]"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href="#performers"
                  onClick={closeMenu}
                  className="block py-2.5 px-2 font-semibold text-[#192335] border-b border-gray-100"
                >
                  Top Performers
                </a>
                <a
                  href="#events"
                  onClick={closeMenu}
                  className="block py-2.5 px-2 font-semibold text-[#192335] border-b border-gray-100"
                >
                  Gallery
                </a>
                <a
                  href="#posts"
                  onClick={closeMenu}
                  className="block py-2.5 px-2 font-semibold text-[#192335] border-b border-gray-100"
                >
                  Our Services
                </a>
                <a
                  href="#faq"
                  onClick={closeMenu}
                  className="block py-2.5 px-2 font-semibold text-[#192335] border-b border-gray-100"
                >
                  Verification
                </a>
              </div>
            </div>

            {/* Drawer Footer CTA */}
            <div className="pt-6 space-y-3 border-t border-gray-100">
              <a
                href="#enroll"
                onClick={handleEnrollClick}
                className="flex items-center justify-center gap-2 w-full bg-[#006ea6] text-white py-3 rounded-full font-semibold shadow-md hover:bg-[#005885] transition-colors"
              >
                <GraduationCap size={20} />
                Enroll Now
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
