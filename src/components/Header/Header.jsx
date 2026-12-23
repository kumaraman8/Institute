import { Link } from "react-router-dom";
import { APP_CONFIG } from "../../config/appConfig";

/**
 * Header receives `siteInfo` via props from PublicLayout (originating in App.jsx).
 * Falling back to APP_CONFIG keeps it safe even if used standalone.
 */
const Header = ({ siteInfo = APP_CONFIG }) => {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-5">
        <div className="flex items-center justify-center gap-4 md:gap-8">
          {/* Left Logo */}
          <Link
            to="/"
            aria-label={`${siteInfo.shortName} Home`}
            className="hidden sm:flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-blue-800 hover:bg-blue-50 transition-colors"
          >
            <span className="text-4xl font-extrabold text-blue-800">
              {siteInfo.logoLetter}
            </span>
          </Link>

          {/* Institute Information */}
          <div className="text-center">
            <p className="text-sm sm:text-lg font-bold text-red-600 mb-1">
              {siteInfo.welcomeText}
            </p>

            <h1 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-blue-800 tracking-wide">
              <Link to="/" className="hover:opacity-90 transition-opacity">
                {siteInfo.instituteName}
              </Link>
            </h1>

            <h2 className="text-sm sm:text-lg md:text-xl font-bold text-gray-800 mt-1">
              {siteInfo.certificationText}
            </h2>

            <p className="text-xs sm:text-sm text-gray-600 mt-2 font-medium">
              {siteInfo.tagline}
            </p>

            <div className="h-1 w-32 sm:w-64 bg-blue-800 mx-auto mt-3 rounded-full"></div>
          </div>

          {/* Right Logo */}
          <Link
            to="/"
            aria-label={`${siteInfo.shortName} Home`}
            className="hidden sm:flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-blue-800 hover:bg-blue-50 transition-colors"
          >
            <span className="text-4xl font-extrabold text-blue-800">
              {siteInfo.logoLetter}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
