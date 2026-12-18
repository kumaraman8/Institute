import { useEffect, useState } from "react";
import { MapPin, Clock, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import SectionTitle from "../../../components/Common/SectionTitle";
import { useInView } from "../../../hooks/useInView";

const events = [
  {
    id: "cert-dist",
    title: "Certificate Distribution Ceremony",
    date: "16 Mar",
    year: "2026",
    location: "EduSphere Main Campus",
    time: "10:00 am - 04:00 pm",
    image: "/images/hero/image_693ac564b53f7.png",
    tag: "Annual Ceremony",
  },
  {
    id: "skill-dev",
    title: "Skill Development & Career Workshop",
    date: "15 May",
    year: "2026",
    location: "Seminar Hall, EduSphere",
    time: "11:00 am - 02:00 pm",
    image: "/images/hero/image_69461fecb4485.png",
    tag: "Live Hands-On",
  },
  {
    id: "tech-expo",
    title: "Web & Design Project Expo 2026",
    date: "21 Jun",
    year: "2026",
    location: "Innovation Lab, EduSphere",
    time: "09:30 am - 03:30 pm",
    image: "/images/hero/image_693f9234e2feb.png",
    tag: "Student Showcase",
  },
  {
    id: "placement-drive",
    title: "Campus Placement & Interview Drive",
    date: "10 Jul",
    year: "2026",
    location: "EduSphere Placement Cell",
    time: "10:00 am - 05:00 pm",
    image: "/images/hero/image_693c16e8edc0f.png",
    tag: "Career Drive",
  },
];

const EventsSection = () => {
  const [sectionRef, inView] = useInView();
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % events.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const visibleEvents = [0, 1, 2].map(
    (offset) => events[(startIndex + offset) % events.length]
  );

  const prevEvent = () => {
    setStartIndex((prev) => (prev - 1 + events.length) % events.length);
  };

  const nextEvent = () => {
    setStartIndex((prev) => (prev + 1) % events.length);
  };

  return (
    <section
      id="events"
      ref={sectionRef}
      className="py-16 md:py-24 bg-gradient-events relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className={`reveal-up ${inView ? "is-visible" : ""}`}>
          <SectionTitle
            badge="STIMULATED TO TAKE PART IN?"
            title="Upcoming Events"
            tone="glass"
            light
          />
        </div>

        {/* Carousel Controls + Cards */}
        <div className="mt-12 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleEvents.map((ev, idx) => (
              <article
                key={`${ev.id}-${startIndex}`}
                className={`bg-white rounded-2xl overflow-hidden shadow-[0_18px_45px_rgba(16,24,40,0.18)] hover:-translate-y-2 transition-all duration-300 flex flex-col group ${
                  idx === 2 ? "hidden lg:flex" : idx === 1 ? "hidden md:flex" : "flex"
                }`}
              >
                {/* Event Image */}
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#2f57ef] text-xs font-bold flex items-center gap-1.5 shadow-sm">
                    <Calendar size={13} />
                    {ev.tag}
                  </span>

                  {/* Floating Scalloped Date Badge */}
                  <div className="scalloped-badge absolute bottom-3 right-4 px-3.5 py-2 rounded-xl text-center leading-tight">
                    <span className="block text-sm font-extrabold">
                      {ev.date}
                    </span>
                    <span className="block text-[11px] font-semibold opacity-90">
                      {ev.year}
                    </span>
                  </div>
                </div>

                {/* Event Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#667085] mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} className="text-[#006ea6]" />
                        {ev.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} className="text-[#2f57ef]" />
                        {ev.time}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#2f57ef] transition-colors leading-snug">
                      {ev.title}
                    </h3>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Prev / Next Navigation Buttons */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prevEvent}
              aria-label="Previous event"
              className="w-11 h-11 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#2f57ef] backdrop-blur-sm flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={nextEvent}
              aria-label="Next event"
              className="w-11 h-11 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#2f57ef] backdrop-blur-sm flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
