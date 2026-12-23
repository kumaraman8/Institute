import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import { useApi } from "../../hooks/useApi";
import SectionTitle from "../../components/Common/SectionTitle";

/**
 * EventsPage ("/events")
 * Displays all upcoming workshops, expos, and ceremonies from ApiContext.
 */
const EventsPage = ({ onOpenEnroll }) => {
  const { events } = useApi();

  return (
    <section className="py-14 md:py-20 bg-[#f9f9ff] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          badge="CAMPUS EVENTS"
          title="Upcoming Workshops, Expos & Ceremonies"
          subtitle="Stay connected with live practical sessions, student showcases, and placement drives."
          tone="blue"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
          {events.map((ev) => (
            <article
              key={ev.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#eceef5] shadow-[0_10px_35px_rgba(16,24,40,0.06)] hover:-translate-y-1 transition-all flex flex-col sm:flex-row"
            >
              <div className="relative sm:w-56 h-52 sm:h-auto shrink-0 bg-slate-100">
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="w-full h-full object-cover"
                />
                <div className="scalloped-badge absolute bottom-3 right-3 px-3 py-1.5 rounded-xl text-center leading-tight">
                  <span className="block text-sm font-extrabold">{ev.date}</span>
                  <span className="block text-[10px] font-semibold">{ev.year}</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef2ff] text-[#2f57ef] text-xs font-bold mb-3">
                    <Calendar size={13} />
                    {ev.tag}
                  </span>
                  <h3 className="text-xl font-bold text-[#101828] leading-snug">
                    {ev.title}
                  </h3>
                  <div className="mt-4 space-y-2 text-xs text-[#475467]">
                    <p className="flex items-center gap-2">
                      <MapPin size={14} className="text-[#006ea6] shrink-0" />
                      {ev.location}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock size={14} className="text-[#2f57ef] shrink-0" />
                      {ev.time}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenEnroll?.(`Event Seat: ${ev.title}`)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#006ea6] hover:text-[#2f57ef] transition-colors cursor-pointer"
                  >
                    Reserve Your Seat
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsPage;
