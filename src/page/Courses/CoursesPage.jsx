import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Star, ArrowRight, Clock, TrendingUp } from "lucide-react";
import { useApi } from "../../hooks/useApi";
import { getIconByName } from "../../utils/iconMap";
import SectionTitle from "../../components/Common/SectionTitle";

/**
 * CoursesPage ("/courses")
 * Demonstrates:
 *   - Reading courses & categories from ApiContext (`useApi()`)
 *   - Reading/updating URL query params (`?category=...`) with React Router
 *   - Receiving `onOpenEnroll` from App.jsx via props
 */
const CoursesPage = ({ onOpenEnroll }) => {
  const { courses, categories, loading } = useApi();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchText, setSearchText] = useState("");

  const activeCategory = searchParams.get("category") || "All";

  const categoryOptions = useMemo(() => {
    const names = categories.map((c) => c.title);
    return ["All", ...names];
  }, [categories]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === "All" ||
        course.category.toLowerCase() === activeCategory.toLowerCase();

      const query = searchText.trim().toLowerCase();
      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [courses, activeCategory, searchText]);

  const handleCategoryChange = (category) => {
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <section className="py-14 md:py-20 bg-[#f9f9ff] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          badge="OUR PROGRAMS"
          title="Explore Career-Ready Courses"
          subtitle="Filter by category or search for a course to view details and book a free demo class."
          tone="blue"
        />

        {/* Search & Filter Controls */}
        <div className="mt-10 bg-white rounded-2xl p-5 border border-[#eceef5] shadow-sm space-y-4">
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#667085]"
            />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by course name or code..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#006ea6]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categoryOptions.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#006ea6] text-white"
                      : "bg-[#f4f6fc] text-[#475467] hover:bg-[#e6f4fa] hover:text-[#006ea6]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {loading && (
          <p className="mt-8 text-center text-sm text-[#006ea6] font-medium">
            Loading courses...
          </p>
        )}

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="mt-10 bg-white rounded-2xl p-10 text-center border border-[#eceef5]">
            <p className="text-base font-semibold text-[#101828]">
              No courses matched your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchText("");
                handleCategoryChange("All");
              }}
              className="mt-4 px-5 py-2 rounded-full bg-[#006ea6] text-white text-sm font-semibold hover:bg-[#005885] transition-colors cursor-pointer"
            >
              Show All Courses
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCourses.map((course) => {
              const Icon = course.icon || getIconByName(course.iconName);
              return (
                <article
                  key={course.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#eceef5] shadow-[0_10px_35px_rgba(16,24,40,0.06)] hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(0,110,166,0.14)] transition-all duration-300 flex flex-col"
                >
                  <div
                    className={`relative h-48 bg-gradient-to-br ${course.gradient} p-6 flex flex-col justify-between`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold">
                        <TrendingUp size={13} />
                        {course.code}
                      </span>
                      <span className="scalloped-badge px-3 py-1 rounded-full text-xs font-bold">
                        {course.discount}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-white">
                      <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                        <Icon size={26} />
                      </div>
                      <p className="text-xs text-white/95 line-clamp-2">
                        {course.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-1 text-amber-400">
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              size={14}
                              className={
                                starIdx < course.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-gray-300"
                              }
                            />
                          ))}
                          <span className="ml-1 text-xs text-[#667085]">
                            ({course.reviews})
                          </span>
                        </div>
                        {course.duration && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#475467]">
                            <Clock size={13} className="text-[#006ea6]" />
                            {course.duration}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#006ea6] transition-colors">
                        {course.title}
                      </h3>

                      <p className="mt-2 text-xs font-semibold text-[#2f57ef]">
                        {course.category}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onOpenEnroll?.(course.title)}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#006ea6] hover:text-[#2f57ef] transition-colors cursor-pointer"
                      >
                        Enroll Now
                        <ArrowRight size={16} />
                      </button>
                      <span className="text-[11px] font-semibold uppercase px-2.5 py-1 rounded-md bg-[#eef2ff] text-[#2f57ef]">
                        ISO Certified
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default CoursesPage;
