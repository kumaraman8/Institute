import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "../../../components/Common/SectionTitle";
import { useInView } from "../../../hooks/useInView";
import { TESTIMONIALS_DATA } from "../../../data/instituteData";

const TestimonialsSection = ({ testimonials = TESTIMONIALS_DATA }) => {
  // Duplicate once for continuous horizontal auto-scroll loop
  const loopTestimonials = [...testimonials, ...testimonials];
  const [sectionRef, inView] = useInView();
  const railRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [expandedMap, setExpandedMap] = useState({});
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let frameId;
    const speed = 0.65;

    const tick = () => {
      if (!isPaused && !dragState.current.active) {
        rail.scrollLeft += speed;
        const halfWidth = rail.scrollWidth / 2;
        if (halfWidth > 0 && rail.scrollLeft >= halfWidth) {
          rail.scrollLeft -= halfWidth;
        }
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPaused]);

  const scrollByCard = (direction) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * 360,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (e) => {
    const rail = railRef.current;
    if (!rail) return;
    dragState.current = {
      active: true,
      startX: e.pageX - rail.offsetLeft,
      scrollLeft: rail.scrollLeft,
    };
  };

  const handlePointerMove = (e) => {
    const rail = railRef.current;
    if (!rail || !dragState.current.active) return;
    const x = e.pageX - rail.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.2;
    rail.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
  };

  const toggleExpand = (idx) => {
    setExpandedMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section
      id="performers"
      ref={sectionRef}
      className="py-16 md:py-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className={`reveal-up ${inView ? "is-visible" : ""}`}>
          <SectionTitle
            badge="EDUCATION FOR EVERYONE"
            title="People like EduSphere Institute of Technology education. No joking - here's the proof!"
            tone="blue"
          />
        </div>

        {/* Navigation Controls */}
        <div className="mt-10 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous testimonials"
            className="w-11 h-11 rounded-full bg-white border border-[#eceef5] shadow-sm flex items-center justify-center text-[#192335] hover:bg-[#2f57ef] hover:text-white hover:border-[#2f57ef] transition-all cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next testimonials"
            className="w-11 h-11 rounded-full bg-white border border-[#eceef5] shadow-sm flex items-center justify-center text-[#192335] hover:bg-[#2f57ef] hover:text-white hover:border-[#2f57ef] transition-all cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Auto-scrolling Testimonial Rail */}
        <div
          ref={railRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            handlePointerUp();
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="mt-6 flex gap-6 overflow-x-auto no-scrollbar select-none cursor-grab active:cursor-grabbing py-4 md:[mask-image:linear-gradient(to_right,transparent_0,#000_70px,#000_calc(100%-70px),transparent_100%)]"
        >
          {loopTestimonials.map((item, idx) => {
            const isExpanded = Boolean(expandedMap[idx]);
            return (
              <article
                key={`${item.name}-${idx}`}
                className="w-[280px] sm:w-[340px] shrink-0 bg-white rounded-2xl p-7 border border-[#eceef5] shadow-[0_10px_35px_rgba(16,24,40,0.06)] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,110,166,0.12)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-[52px] h-[52px] rounded-full bg-gradient-to-br ${item.avatarBg} text-white font-bold text-base flex items-center justify-center shadow-sm shrink-0`}
                      >
                        {item.initials}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#101828]">
                          {item.name}
                        </h3>
                        <p className="text-xs font-medium text-[#667085]">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <span
                      style={{ fontFamily: "Georgia, serif" }}
                      className="text-5xl leading-none text-[#d7dcf5] select-none"
                      aria-hidden="true"
                    >
                      ”
                    </span>
                  </div>

                  <p
                    className={`mt-5 text-sm text-[#475467] leading-relaxed ${
                      isExpanded ? "" : "line-clamp-5"
                    }`}
                  >
                    {item.text}
                  </p>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpand(idx)}
                    className="text-xs font-bold text-[#2f57ef] hover:underline cursor-pointer"
                  >
                    {isExpanded ? "Show less" : "Show more"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
