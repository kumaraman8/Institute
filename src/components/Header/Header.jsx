
const Header = () => {
    return (
        <header className="w-full bg-white border-b border-gray-200">

            <div className="max-w-7xl mx-auto px-4 py-5">

                <div className="flex items-center justify-center gap-4 md:gap-8">

                    {/* Left Logo */}
                    <div className="hidden sm:flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-blue-800">
                        <span className="text-4xl font-extrabold text-blue-800">
                            E
                        </span>
                    </div>

                    {/* Institute Information */}
                    <div className="text-center">

                        <p className="text-sm sm:text-lg font-bold text-red-600 mb-1">
                            Welcome to EduSphere
                        </p>

                        <h1 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-blue-800 tracking-wide">
                            EDUSPHERE INSTITUTE OF TECHNOLOGY
                        </h1>

                        <h2 className="text-sm sm:texgt-l md:text-xl font-bold text-gray-800 mt-1">
                            AN ISO 9001:2015 Certified Computer Eduction
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-600 mt-2 font-medium">
                            Computer & Professional Education
                        </p>

                        <div className="h-1 w-32 sm:w-64 bg-blue-800 mx-auto mt-3 rounded-full"></div>

                    </div>

                    {/* Right Logo */}
                    <div className="hidden sm:flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-blue-800">
                        <span className="text-4xl font-extrabold text-blue-800">
                            E
                        </span>
                    </div>

                </div>

            </div>

        </header>
    );
};

export default Header;
