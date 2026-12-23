import { ArrowRight } from "lucide-react";
import SectionTitle from "../../../components/Common/SectionTitle";
import { useInView } from "../../../hooks/useInView";
import { getIconByName } from "../../../utils/iconMap";
import { CATEGORIES_DATA } from "../../../data/instituteData";

const CategoriesSection = ({
  categories = CATEGORIES_DATA,
  onSelectCategory,
}) => {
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
            const Icon = item.icon || getIconByName(item.iconName);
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
