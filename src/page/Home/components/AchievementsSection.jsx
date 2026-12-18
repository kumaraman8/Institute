import { useEffect, useState } from "react";
import { Building2, Trophy, Laptop, GraduationCap } from "lucide-react";
import SectionTitle from "../../../components/Common/SectionTitle";
import { useInView } from "../../../hooks/useInView";

const stats = [
  {
    target: 150,
    suffix: "+",
    label: "Placement Partners",
    icon: Building2,
    iconBg: "bg-sky-50 text-[#006ea6]",
    staggered: false,
  },
  {
    target: 8,
    suffix: "+",
    label: "Years of Excellence",
    icon: Trophy,
    iconBg: "bg-amber-50 text-amber-600",
    staggered: true,
  },
  {
    target: 100,
    suffix: "+",
    label: "Courses Offered",
    icon: Laptop,
    iconBg: "bg-indigo-50 text-[#2f57ef]",
    staggered: false,
  },
  {
    target: 10000,
    suffix: "+",
    label: "Students Trained",
    icon: GraduationCap,
    iconBg: "bg-pink-50 text-pink-600",
    staggered: true,
  },
];

const OdometerCounter = ({ target, suffix, active }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const duration = 1600;
    const startTime = performance.now();
    let frameId;

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic for smooth odometer deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
};

const AchievementsSection = () => {
  const [sectionRef, inView] = useInView({ threshold: 0.2 });

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="py-16 md:py-24 bg-[#f9f9ff]"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className={`reveal-up ${inView ? "is-visible" : ""}`}>
          <SectionTitle
            badge="WHY CHOOSE US"
            title="Creating A Community Of Life Long Learners."
            tone="blue"
          />
        </div>

        {/* Horizontal Timeline Connector (Desktop) */}
        <div className="mt-14 relative">
          <div className="hidden lg:block absolute top-0 left-[12.5%] right-[12.5%] h-[2px] bg-[#006ea6]/30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`relative flex flex-col items-center ${
                    stat.staggered ? "lg:mt-8" : "lg:mt-0"
                  }`}
                >
                  {/* Timeline Node + Stem (Desktop) */}
                  <div className="hidden lg:flex flex-col items-center -mt-[7px] mb-1">
                    <span className="w-4 h-4 rounded-full border-[3px] border-[#006ea6] bg-white z-10" />
                    <span
                      className={`w-[2px] bg-[#006ea6]/30 ${
                        stat.staggered ? "h-12" : "h-7"
                      }`}
                    />
                  </div>

                  {/* Counter Card */}
                  <div
                    style={{ transitionDelay: `${idx * 90}ms` }}
                    className={`reveal-up ${
                      inView ? "is-visible" : ""
                    } w-full relative overflow-hidden bg-white rounded-2xl p-8 pt-10 text-center border border-[#eceef5] shadow-[0_10px_35px_rgba(16,24,40,0.06)] hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(0,110,166,0.14)] transition-all duration-300`}
                  >
                    {/* Concentric Semi-Circle Watermark Arc */}
                    <div className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 w-36 h-36 rounded-full border-[14px] border-[#f4f6fc]" />

                    {/* Floating Circular Icon */}
                    <div
                      className={`relative z-10 mx-auto w-16 h-16 rounded-full ${stat.iconBg} shadow-md flex items-center justify-center mb-5`}
                    >
                      <Icon size={28} />
                    </div>

                    <div className="relative z-10 text-3xl sm:text-4xl font-extrabold text-[#101828] tracking-tight">
                      <OdometerCounter
                        target={stat.target}
                        suffix={stat.suffix}
                        active={inView}
                      />
                    </div>

                    <p className="relative z-10 mt-2 text-sm font-semibold text-[#475467]">
                      {stat.label}
                    </p>

                    {/* Bottom Gradient Accent Bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#006ea6] via-[#2f57ef] to-[#7366ff]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
