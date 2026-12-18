import { Users, Laptop, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import SectionTitle from "../../../components/Common/SectionTitle";
import { useInView } from "../../../hooks/useInView";

const AboutSection = ({ onOpenEnroll }) => {
  const [sectionRef, inView] = useInView();

  return (
    <section id="about" ref={sectionRef} className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Staggered 3-Card Collage */}
          <div
            className={`reveal-up ${
              inView ? "is-visible" : ""
            } relative grid grid-cols-12 gap-4 items-center`}
          >
            {/* Card 1 - Tall Lab Visual */}
            <div className="col-span-7 relative rounded-2xl overflow-hidden shadow-[0_18px_45px_rgba(16,24,40,0.12)] border border-gray-100 bg-gradient-to-br from-[#006ea6] to-[#1e3a8a] text-white p-6 min-h-[290px] flex flex-col justify-between group">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-semibold">
                  Smart Computer Labs
                </span>
                <Sparkles size={20} className="text-amber-300" />
              </div>

              <div className="my-4">
                <img
                  src="/images/hero/image_693ac56c387f3.png"
                  alt="EduSphere Practical Training"
                  className="w-full h-36 object-cover rounded-xl shadow-md transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <p className="text-xs sm:text-sm font-medium text-white/90">
                100% Practical, Project-Based Computer &amp; Professional Education
              </p>
            </div>

            {/* Right Column of Collage */}
            <div className="col-span-5 flex flex-col gap-4">
              {/* Card 2 - Trainer Portrait Card */}
              <div className="rounded-2xl overflow-hidden shadow-[0_14px_35px_rgba(16,24,40,0.1)] border border-[#eceef5] bg-[#f9f9ff] p-5 flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2f57ef] to-[#7366ff] text-white font-bold text-xl flex items-center justify-center shadow-md mb-3 group-hover:scale-110 transition-transform">
                  E
                </div>
                <p className="text-sm font-bold text-[#101828]">
                  EduSphere Mentors
                </p>
                <p className="text-xs text-[#667085] mt-1">
                  Industry-Experienced Faculty
                </p>
              </div>

              {/* Card 3 - Classroom Session Card */}
              <div className="rounded-2xl overflow-hidden shadow-[0_14px_35px_rgba(16,24,40,0.1)] border border-[#eceef5] bg-white p-4 group">
                <img
                  src="/images/hero/image_693c16e8edc0f.png"
                  alt="EduSphere Classroom Session"
                  className="w-full h-28 object-cover rounded-xl mb-3 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex items-center gap-2 text-xs font-semibold text-[#006ea6]">
                  <CheckCircle2 size={15} />
                  <span>ISO 9001:2015 Certified</span>
                </div>
              </div>
            </div>

            {/* Floating Experience Pill */}
            <div className="hidden sm:flex items-center gap-3 absolute -bottom-4 left-6 bg-white rounded-2xl px-5 py-3 shadow-[0_14px_35px_rgba(0,110,166,0.18)] border border-[#eceef5]">
              <span className="text-2xl font-extrabold text-[#006ea6]">8+</span>
              <span className="text-xs font-semibold text-[#344054] leading-tight">
                Years of Excellence
                <br />
                in Skill Education
              </span>
            </div>
          </div>

          {/* Right Content Column */}
          <div
            className={`reveal-up ${inView ? "is-visible" : ""}`}
            style={{ transitionDelay: "120ms" }}
          >
            <SectionTitle
              badge="KNOW ABOUT US"
              title="Empowering Learners for Success & Practical Skill"
              subtitle="At EduSphere Institute of Technology, we combine structured fundamentals with hands-on lab practice, live projects, and career mentoring so every learner builds real-world confidence."
              tone="peach"
              align="left"
            />

            <div className="mt-8 space-y-6">
              {/* Feature 1 */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#f9f9ff] border border-[#eceef5] hover:border-[#006ea6]/30 transition-colors">
                <div className="w-12 h-12 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                  <Users size={22} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#101828]">
                    Expert Trainers
                  </h3>
                  <p className="mt-1 text-sm text-[#475467] leading-relaxed">
                    Learn directly from certified instructors who guide you step
                    by step from basics to real industry workflows.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#f9f9ff] border border-[#eceef5] hover:border-[#006ea6]/30 transition-colors">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-[#2f57ef] flex items-center justify-center shrink-0">
                  <Laptop size={22} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#101828]">
                    Career-Oriented Courses
                  </h3>
                  <p className="mt-1 text-sm text-[#475467] leading-relaxed">
                    Updated curriculum across programming, accounting, graphic
                    design, and office automation tailored for modern jobs.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenEnroll?.("Counseling & About EduSphere")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#006ea6] hover:bg-[#005885] text-white font-semibold text-base shadow-[0_10px_25px_rgba(0,110,166,0.22)] hover:shadow-[0_14px_30px_rgba(0,110,166,0.3)] transition-all duration-300 cursor-pointer"
              >
                More About Us
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
