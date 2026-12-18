
import { useState } from "react";
import {
    ChevronDown,
    Menu,
    X,
    LogIn,
    GraduationCap
} from "lucide-react";

const Navbar = () => {

    // Mobile menu state
    const [mobileMenu, setMobileMenu] = useState(false);

    // Dropdown state
    const [activeDropdown, setActiveDropdown] = useState(null);

    const toggleDropdown = (menu) => {
        setActiveDropdown(
            activeDropdown === menu ? null : menu
        );
    };
    // console.log(activeDropdown);

    const closeMenu = () => {
        setMobileMenu(false);
        setActiveDropdown(null);
    };

    

    return (
        <nav className="sticky top-0 z-50 bg-white shadow-md">

            <div className="max-w-7xl mx-auto px-4">

                <div className="flex items-center justify-between h-20">

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-7">

                        <a href="#home" className="font-semibold text-gray-800 hover:text-blue-700">
                            Home
                        </a>

                        {/* Courses Dropdown */}
                        <div className="relative">

                            <button
                                onMouseOver ={() => toggleDropdown("courses")}
                                onMouseOut={() => toggleDropdown(null)}
                                className="flex items-center gap-1 font-semibold text-gray-800 hover:text-blue-700"
                            >
                                Courses
                                <ChevronDown size={17} />                                
                            </button>

                            {activeDropdown === "courses" && (
                                <div className="absolute top-10 left-0 w-56 bg-white shadow-xl rounded-lg py-2 border border-gray-100">

                                    <a href="#courses" className="block px-4 py-3 hover:bg-blue-50">
                                        Computer Courses
                                    </a>

                                    <a href="#courses" className="block px-4 py-3 hover:bg-blue-50">
                                        Programming Courses
                                    </a>

                                    <a href="#courses" className="block px-4 py-3 hover:bg-blue-50">
                                        Professional Courses
                                    </a>

                                </div>
                            )}

                        </div>

                        {/* About Dropdown */}
                        <div className="relative">

                            <button
                                onClick={() => toggleDropdown("about")}
                                className="flex items-center gap-1 font-semibold text-gray-800 hover:text-blue-700"
                            >
                                About Us
                                <ChevronDown size={17} />
                            </button>

                            {activeDropdown === "about" && (
                                <div className="absolute top-10 left-0 w-48 bg-white shadow-xl rounded-lg py-2 border border-gray-100">

                                    <a href="#about" className="block px-4 py-3 hover:bg-blue-50">
                                        Our Institute
                                    </a>

                                    <a href="#faculty" className="block px-4 py-3 hover:bg-blue-50">
                                        Our Faculty
                                    </a>

                                    <a href="#services" className="block px-4 py-3 hover:bg-blue-50">
                                        Our Services
                                    </a>

                                </div>
                            )}

                        </div>

                        <a href="#performers" className="font-semibold text-gray-800 hover:text-blue-700">
                            Top Performers
                        </a>

                        <a href="#gallery" className="font-semibold text-gray-800 hover:text-blue-700">
                            Gallery
                        </a>

                        <a href="#services" className="font-semibold text-gray-800 hover:text-blue-700">
                            Our Services
                        </a>

                        <a href="#verification" className="font-semibold text-gray-800 hover:text-blue-700">
                            Verification
                        </a>

                    </div>

                    {/* Right Side Buttons */}
                    <div className="hidden lg:flex items-center gap-5">

                        <a
                            href="/login"
                            className="flex items-center gap-2 font-semibold text-gray-800 hover:text-blue-700"
                        >
                            <LogIn size={20} />
                            Login
                        </a>

                        <a
                            href="#enroll"
                            className="flex items-center gap-2 bg-gradient-to-r from-blue-700 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition"
                        >
                            <GraduationCap size={20} />
                            Enroll Now
                        </a>

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenu(!mobileMenu)}
                        className="lg:hidden text-gray-800"
                        aria-label="Toggle navigation menu"
                    >
                        {mobileMenu ? <X size={28} /> : <Menu size={28} />}
                    </button>

                </div>

                {/* Mobile Navigation */}
                {mobileMenu && (
                    <div className="lg:hidden border-t border-gray-200 py-4 space-y-4">

                        <a href="#home" onClick={closeMenu} className="block font-medium">
                            Home
                        </a>

                        <button
                            onClick={() => toggleDropdown("courses")}
                            className="flex items-center justify-between w-full font-medium"
                        >
                            Courses
                            <ChevronDown size={18} />
                        </button>

                        {activeDropdown === "courses" && (
                            <div className="pl-5 space-y-3 text-gray-600">
                                <a href="#courses" onClick={closeMenu} className="block">
                                    Computer Courses
                                </a>
                                <a href="#courses" onClick={closeMenu} className="block">
                                    Programming Courses
                                </a>
                                <a href="#courses" onClick={closeMenu} className="block">
                                    Professional Courses
                                </a>
                            </div>
                        )}

                        <button
                            onClick={() => toggleDropdown("about")}
                            className="flex items-center justify-between w-full font-medium"
                        >
                            About Us
                            <ChevronDown size={18} />
                        </button>

                        {activeDropdown === "about" && (
                            <div className="pl-5 space-y-3 text-gray-600">
                                <a href="#about" onClick={closeMenu} className="block">
                                    Our Institute
                                </a>
                                <a href="#faculty" onClick={closeMenu} className="block">
                                    Our Faculty
                                </a>
                            </div>
                        )}

                        <a href="#performers" onClick={closeMenu} className="block font-medium">
                            Top Performers
                        </a>

                        <a href="#gallery" onClick={closeMenu} className="block font-medium">
                            Gallery
                        </a>

                        <a href="#services" onClick={closeMenu} className="block font-medium">
                            Our Services
                        </a>

                        <a href="#verification" onClick={closeMenu} className="block font-medium">
                            Verification
                        </a>

                        <div className="flex flex-col gap-3 pt-3 border-t">

                            <a href="/login" onClick={closeMenu} className="font-semibold">
                                Login
                            </a>

                            <a
                                href="#enroll"
                                onClick={closeMenu}
                                className="text-center bg-blue-700 text-white py-3 rounded-full font-semibold"
                            >
                                Enroll Now
                            </a>

                        </div>

                    </div>
                )}

            </div>

        </nav>
    );
};

export default Navbar;
