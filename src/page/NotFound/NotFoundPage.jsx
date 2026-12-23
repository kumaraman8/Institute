import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

/**
 * NotFoundPage ("*")
 * Shown whenever a user navigates to a URL that does not match any route.
 */
const NotFoundPage = () => {
  return (
    <section className="py-24 px-4 bg-[#f9f9ff] text-center min-h-[60vh] flex flex-col items-center justify-center">
      <p className="text-sm font-bold uppercase tracking-widest text-[#006ea6]">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#101828]">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm sm:text-base text-[#475467]">
        The page you are looking for might have been moved or does not exist.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#006ea6] hover:bg-[#005885] text-white text-sm font-semibold transition-colors"
        >
          <Home size={17} />
          Go to Home
        </Link>
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-200 hover:border-[#006ea6] text-[#101828] text-sm font-semibold transition-colors"
        >
          <ArrowLeft size={17} />
          Browse Courses
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
