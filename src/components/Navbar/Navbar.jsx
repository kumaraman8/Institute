import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  X,
  LogIn,
  Smartphone,
  GraduationCap,
} from "lucide-react";
import { APP_CONFIG } from "../../config/appConfig";
import "./Navbar.css";

const courseDropdownItems = [
  { label: "All Courses", to: "/courses" },
  { label: "Computer Courses", to: "/courses?category=All%20Programming%20Course" },
  { label: "Programming Courses", to: "/courses?category=All%20Programming%20Course" },
  { label: "Professional Courses", to: "/courses?category=Professional%20Course" },
  { label: "Diploma Course", to: "/courses?category=Diploma%20Course" },
  { label: "Certificate Course", to: "/courses?category=Certificate%20Course" },
  { label: "E-Accounting Course", to: "/courses?category=E-Accounting%20Course" },
  { label: "Graphic Designing Course", to: "/courses?category=Graphic%20Designing%20Course" },
];

const aboutDropdownItems = [
  { label: "Our Institute", to: "/about" },
  { label: "Our Faculty", to: "/about#faculty" },
  { label: "Achievements & Stats", to: "/about#achievements" },
  { label: "Student Testimonials", to: "/about#performers" },
];

const navLinkClass = ({ isActive }) =>
  `text-[15px] font-semibold transition-colors ${
    isActive ? "text-[#006ea6]" : "text-[#192335] hover:text-[#2f57ef]"
  }`;

const Navbar = ({ siteInfo = APP_CONFIG, onOpenEnroll }) => {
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
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>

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
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setActiveDropdown(null)}
                        className="submenu-rich-link"
                      >
                        {item.label}
                      </Link>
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
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setActiveDropdown(null)}
                        className="submenu-rich-link"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <NavLink to="/events" className={navLinkClass}>
                Events
              </NavLink>

              <NavLink to="/verification" className={navLinkClass}>
                Verification
              </NavLink>

              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </div>

            {/* Mobile Left Utility (Login + App) */}
            <div className="flex lg:hidden items-center gap-4">
              <button
                type="button"
                onClick={handleEnrollClick}
                className="flex items-center gap-1.5 text-sm font-semibold text-[#192335] cursor-pointer"
              >
                <LogIn size={18} className="text-[#006ea6]" />
                Login
              </button>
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
              <button
                type="button"
                onClick={handleEnrollClick}
                className="flex items-center gap-2 text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors cursor-pointer"
              >
                <LogIn size={18} className="text-[#006ea6]" />
                Login
              </button>

              <a
                href="#footer"
                className="flex items-center gap-2 text-[15px] font-semibold text-[#192335] hover:text-[#2f57ef] transition-colors"
              >
                <Smartphone size={18} className="text-[#006ea6]" />
                Open App
              </a>

              <button
                type="button"
                onClick={handleEnrollClick}
                className="enroll-pill-btn cursor-pointer"
              >
                <span className="enroll-pill-inner">
                  <span className="enroll-pill-text">Enroll Now</span>
                </span>
              </button>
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
                    {siteInfo.logoLetter}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#101828] leading-tight">
                      {siteInfo.shortName}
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
                <Link
                  to="/"
                  onClick={closeMenu}
                  className="block py-2.5 px-2 font-semibold text-[#192335] border-b border-gray-100"
                >
                  Home
                </Link>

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
                        <Link
                          key={item.label}
                          to={item.to}
                          onClick={closeMenu}
                          className="block py-1.5 text-sm text-[#475467] hover:text-[#006ea6]"
                        >
                          {item.label}
                        </Link>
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
                        <Link
                          key={item.label}
                          to={item.to}
                          onClick={closeMenu}
                          className="block py-1.5 text-sm text-[#475467] hover:text-[#006ea6]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  to="/events"
                  onClick={closeMenu}
                  className="block py-2.5 px-2 font-semibold text-[#192335] border-b border-gray-100"
                >
                  Events
                </Link>
                <Link
                  to="/verification"
                  onClick={closeMenu}
                  className="block py-2.5 px-2 font-semibold text-[#192335] border-b border-gray-100"
                >
                  Verification
                </Link>
                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className="block py-2.5 px-2 font-semibold text-[#192335] border-b border-gray-100"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* Drawer Footer CTA */}
            <div className="pt-6 space-y-3 border-t border-gray-100">
              <button
                type="button"
                onClick={handleEnrollClick}
                className="flex items-center justify-center gap-2 w-full bg-[#006ea6] text-white py-3 rounded-full font-semibold shadow-md hover:bg-[#005885] transition-colors cursor-pointer"
              >
                <GraduationCap size={20} />
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
