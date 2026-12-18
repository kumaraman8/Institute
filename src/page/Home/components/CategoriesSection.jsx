import {
  GraduationCap,
  Palette,
  BookOpenCheck,
  Code2,
  Calculator,
  Award,
  ScrollText,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import SectionTitle from "../../../components/Common/SectionTitle";
import { useInView } from "../../../hooks/useInView";

const categories = [
  {
    title: "College / Degree Course",
    count: "6 Courses",
    icon: GraduationCap,
    bg: "bg-indigo-50",
    color: "text-indigo-600",
    ring: "group-hover:ring-indigo-200",
  },
  {
    title: "Graphic Designing Course",
    count: "12 Courses",
    icon: Palette,
    bg: "bg-pink-50",
    color: "text-pink-600",
    ring: "group-hover:ring-pink-200",
  },
  {
    title: "Open School Admission",
    count: "2 Courses",
    icon: BookOpenCheck,
    bg: "bg-amber-50",
    color: "text-amber-600",
    ring: "group-hover:ring-amber-200",
  },
  {
    title: "All Programming Course",
    count: "10 Courses",
    icon: Code2,
    bg: "bg-sky-50",
    color: "text-[#006ea6]",
    ring: "group-hover:ring-sky-200",
  },
  {
    title: "E-Accounting Course",
    count: "7 Courses",
    icon: Calculator,
    bg: "bg-emerald-50",
    color: "text-emerald-600",
    ring: "group-hover:ring-emerald-200",
  },
  {
    title: "Certificate Course",
    count: "16 Courses",
    icon: Award,
    bg: "bg-purple-50",
    color: "text-purple-600",
    ring: "group-hover:ring-purple-200",
  },
  {
    title: "Diploma Course",
    count: "10 Courses",
    icon: ScrollText,
    bg: "bg-blue-50",
    color: "text-[#2f57ef]",
    ring: "group-hover:ring-blue-200",
  },
  {
    title: "Professional Course",
    count: "7 Courses",
    icon: Briefcase,
    bg: "bg-rose-50",
    color: "text-rose-600",
    ring: "group-hover:ring-rose-200",
  },
];

const CategoriesSection = ({ onSelectCategory }) => {
  const [sectionRef, inView] = useInView();

  return (
    <section id="categories" ref={sectionRef} className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className={`reveal-up ${inView ? "is-visible" : ""}`}>
          <SectionTitle
            badge="CATEGORIES"
            title="Explore Top Courses Categories That Change Yourself"
            tone="blue"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href="#courses"
                onClick={(e) => {
                  if (onSelectCategory) {
                    e.preventDefault();
                    onSelectCategory(item.title);
                  }
                }}
                style={{ transitionDelay: `${idx * 60}ms` }}
                className={`group reveal-up ${
                  inView ? "is-visible" : ""
                } bg-white rounded-2xl p-7 text-center border border-[#eceef5] shadow-[0_10px_35px_rgba(16,24,40,0.06)] hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(0,110,166,0.14)] hover:border-[#006ea6]/30 transition-all duration-300 flex flex-col items-center`}
              >
                <div
                  className={`w-20 h-20 rounded-2xl ${item.bg} ${item.color} ring-4 ring-transparent ${item.ring} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={36} strokeWidth={1.8} />
                </div>

                <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#006ea6] transition-colors">
                  {item.title}
                </h3>

                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#475467] group-hover:text-[#2f57ef] transition-colors">
                  {item.count}
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
