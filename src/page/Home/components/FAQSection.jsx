import { useState } from "react";
import { Plus, Minus, ShieldCheck, HelpCircle } from "lucide-react";
import SectionTitle from "../../../components/Common/SectionTitle";
import { useInView } from "../../../hooks/useInView";

const faqItems = [
  {
    q: "Do you provide certificates recognized by companies?",
    a: "Yes. Upon successful completion of your course and assessment at EduSphere Institute of Technology, you receive an ISO 9001:2015 certified verifiable certificate recognized for private and skill-based roles.",
  },
  {
    q: "Do you offer demo classes before admission?",
    a: "Yes! Prospective students can attend free demo sessions to experience our lab facilities, teaching methodology, and course structure before enrolling.",
  },
  {
    q: "Are the classes practical or only theory?",
    a: "Our training focuses heavily on practical lab execution—every student works on dedicated systems with live projects, assignments, and real software tools.",
  },
  {
    q: "What are the batch timings available?",
    a: "We offer flexible morning, afternoon, and evening batches as well as weekend tracks for college students and working professionals.",
  },
  {
    q: "Can beginners with no computer background join?",
    a: "Absolutely. Our courses start from foundational concepts and progress step-by-step to advanced professional tools with personal mentor guidance.",
  },
  {
    q: "Do you provide placement or interview assistance?",
    a: "Yes, we support students with resume building, portfolio preparation, mock interviews, and referrals through our placement partners.",
  },
  {
    q: "Is installment fee payment available?",
    a: "Yes, flexible monthly installment options are available for diploma and long-duration professional programs.",
  },
  {
    q: "Can students verify their certificates online?",
    a: "Yes, every issued certificate carries a unique verification code so employers and institutions can validate student credentials.",
  },
  {
    q: "How do I enroll in a course at EduSphere?",
    a: "Click the Enroll Now button in the header, choose your preferred course, or visit our campus for free academic counseling.",
  },
];

const FAQSection = () => {
  const [sectionRef, inView] = useInView();
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="py-16 md:py-24 bg-[#f9f9ff] border-t border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Accordion Column */}
          <div
            className={`lg:col-span-7 reveal-up ${inView ? "is-visible" : ""}`}
          >
            <SectionTitle
              badge="FAQ"
              title="Got a question? We’re here to help"
              tone="pink"
              align="left"
            />

            <div className="mt-8 bg-white rounded-2xl border border-[#eceef5] shadow-[0_10px_35px_rgba(16,24,40,0.05)] divide-y divide-gray-100 px-6">
              {faqItems.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(idx)}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer group"
                    >
                      <span
                        className={`text-sm sm:text-base font-semibold transition-colors ${
                          isOpen
                            ? "text-[#2f57ef]"
                            : "text-[#101828] group-hover:text-[#006ea6]"
                        }`}
                      >
                        {item.q}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#eef2ff] text-[#2f57ef]"
                            : "bg-gray-100 text-[#475467]"
                        }`}
                      >
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isOpen ? "max-h-48 opacity-100 pt-3" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="text-sm text-[#475467] leading-relaxed pr-8">
                        {item.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Overlapping Rounded Visual Cards */}
          <div
            className={`lg:col-span-5 reveal-up ${inView ? "is-visible" : ""}`}
            style={{ transitionDelay: "120ms" }}
          >
            <div className="relative mx-auto max-w-md pt-6 pb-10">
              {/* Background Accent Card */}
              <div className="rounded-3xl bg-gradient-to-br from-amber-300 via-amber-200 to-orange-200 p-4 shadow-lg transform rotate-2">
                <img
                  src="/images/hero/image_693f9234e2feb.png"
                  alt="EduSphere Campus Counseling"
                  className="w-full h-64 object-cover rounded-2xl"
                />
              </div>

              {/* Foreground Overlapping Card */}
              <div className="-mt-20 ml-6 sm:ml-10 relative z-10 rounded-3xl bg-white p-4 shadow-[0_20px_50px_rgba(16,24,40,0.16)] border border-[#eceef5]">
                <img
                  src="/images/hero/image_693ac564b53f7.png"
                  alt="EduSphere Student Support"
                  className="w-full h-48 object-cover rounded-2xl"
                />
                <div className="mt-4 flex items-center justify-between px-2 pb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-full bg-[#e6f4fa] text-[#006ea6] flex items-center justify-center">
                      <ShieldCheck size={18} />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#101828]">
                        Verified Quality
                      </p>
                      <p className="text-[11px] text-[#667085]">
                        ISO 9001:2015 Certified
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2f57ef]">
                    <HelpCircle size={15} />
                    24/7 Support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
