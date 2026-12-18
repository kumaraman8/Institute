import { useState } from "react";
import {
  Star,
  ArrowRight,
  Layers,
  Monitor,
  Printer,
  Code,
  TrendingUp,
  Calculator,
  Video,
} from "lucide-react";
import SectionTitle from "../../../components/Common/SectionTitle";
import { useInView } from "../../../hooks/useInView";

const popularCourses = [
  {
    id: "agd",
    code: "ED-AGD-101",
    title: "Advance Diploma In Graphic Designing",
    category: "Diploma Course",
    discount: "-11% Off",
    rating: 5,
    reviews: 5,
    icon: Layers,
    gradient: "from-[#006ea6] via-[#1c85bd] to-[#2f57ef]",
    description:
      "Master Photoshop, Illustrator, CorelDRAW, UI layouts, and print branding with live agency projects.",
  },
  {
    id: "adpr",
    code: "ED-HWD-204",
    title: "Advance Diploma In Hardware & Printer Repairing",
    category: "Diploma Course",
    discount: "-11% Off",
    rating: 4,
    reviews: 3,
    icon: Printer,
    gradient: "from-[#2f57ef] via-[#5e54d6] to-[#7366ff]",
    description:
      "Hands-on chip-level hardware diagnostics, laptop servicing, and laser/inkjet printer troubleshooting.",
  },
  {
    id: "adca",
    code: "ED-DCA-302",
    title: "Advance Diploma In Computer Application (ADCA)",
    category: "Diploma Course",
    discount: "-36% Off",
    rating: 5,
    reviews: 12,
    icon: Monitor,
    gradient: "from-[#005885] via-[#006ea6] to-[#38bdf8]",
    description:
      "Complete 1-year career program covering MS Office, Tally Prime with GST, Web Basics, and IT Tools.",
  },
  {
    id: "fullstack",
    code: "ED-WEB-405",
    title: "Full Stack Web Development (MERN)",
    category: "Programming Course",
    discount: "-25% Off",
    rating: 5,
    reviews: 19,
    icon: Code,
    gradient: "from-[#1e3a8a] via-[#2f57ef] to-[#6366f1]",
    description:
      "Build real-world web apps with HTML5, Tailwind CSS, JavaScript, React, Node.js, and MongoDB.",
  },
  {
    id: "tally",
    code: "ED-ACC-501",
    title: "E-Accounting & Tally Prime with GST",
    category: "E-Accounting Course",
    discount: "-20% Off",
    rating: 5,
    reviews: 9,
    icon: Calculator,
    gradient: "from-[#047857] via-[#006ea6] to-[#0284c7]",
    description:
      "Practical accounting workflows, GST return filing, TDS, payroll management, and business invoicing.",
  },
  {
    id: "dm",
    code: "ED-DGM-608",
    title: "Digital Marketing & Video Editing Pro",
    category: "Professional Course",
    discount: "-30% Off",
    rating: 5,
    reviews: 14,
    icon: Video,
    gradient: "from-[#7c3aed] via-[#a855f7] to-[#ec4899]",
    description:
      "SEO, Meta & Google Ads, eCommerce growth, Premiere Pro, and After Effects practical training.",
  },
];

const CoursesSection = ({ onOpenEnroll }) => {
  const [showAll, setShowAll] = useState(false);
  const [sectionRef, inView] = useInView();

  const visibleCourses = showAll
    ? popularCourses
    : popularCourses.slice(0, 3);

  return (
    <section id="courses" ref={sectionRef} className="py-16 md:py-24 bg-[#f9f9ff]">
      <div className="max-w-7xl mx-auto px-4">
        <div className={`reveal-up ${inView ? "is-visible" : ""}`}>
          <SectionTitle
            badge="TOP POPULAR COURSE"
            title="Career-Focused Courses Designed For Practical Mastery"
            tone="blue"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleCourses.map((course, idx) => {
            const Icon = course.icon;
            return (
              <article
                key={course.id}
                style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
                className={`group reveal-up ${
                  inView ? "is-visible" : ""
                } bg-white rounded-2xl overflow-hidden border border-[#eceef5] shadow-[0_10px_35px_rgba(16,24,40,0.06)] hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(0,110,166,0.14)] transition-all duration-300 flex flex-col`}
              >
                {/* Card Top Visual Banner */}
                <div
                  className={`relative h-52 bg-gradient-to-br ${course.gradient} p-6 flex flex-col justify-between overflow-hidden`}
                >
                  {/* Decorative background circles */}
                  <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-125" />
                  <div className="absolute left-1/2 -top-10 w-28 h-28 rounded-full bg-white/10" />

                  <div className="relative z-10 flex items-start justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">
                      <TrendingUp size={13} />
                      {course.code}
                    </span>

                    {/* Scalloped Discount Badge */}
                    <span className="scalloped-badge px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide transform rotate-3 group-hover:rotate-0 transition-transform">
                      {course.discount}
                    </span>
                  </div>

                  <div className="relative z-10 flex items-center gap-4 text-white">
                    <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <Icon size={30} />
                    </div>
                    <p className="text-xs sm:text-sm text-white/90 line-clamp-2 leading-snug">
                      {course.description}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Rating Row */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            size={15}
                            className={
                              starIdx < course.rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-[#667085]">
                        ({course.reviews} Reviews)
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#006ea6] transition-colors leading-snug">
                      {course.title}
                    </h3>

                    <p className="mt-2.5 text-xs font-semibold text-[#667085]">
                      In{" "}
                      <span className="text-[#2f57ef]">{course.category}</span>
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onOpenEnroll?.(course.title)}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#192335] hover:text-[#006ea6] transition-colors cursor-pointer"
                    >
                      Learn More
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </button>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#eef2ff] text-[#2f57ef]">
                      ISO Certified
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full-Width Load More Button matching sittech.info */}
        <div className="mt-10">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="w-full py-4 px-6 rounded-xl bg-[#006ea6] hover:bg-[#005885] text-white font-semibold text-base flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(0,110,166,0.22)] hover:shadow-[0_14px_30px_rgba(0,110,166,0.3)] transition-all duration-300 cursor-pointer"
          >
            {showAll ? "Show Featured Courses" : "Load More Courses"}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
