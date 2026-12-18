import { useState } from "react";
import { X, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

const PromoPopup = ({ onEnroll }) => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-[2px] flex items-center justify-center p-4"
      style={{ animation: "popupFadeIn 0.3s ease" }}
      onClick={() => setVisible(false)}
    >
      <div
        className="relative max-w-lg w-full bg-white rounded-2xl shadow-2xl overflow-visible"
        style={{ animation: "popupZoomIn 0.3s ease" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Circular Close Button */}
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close announcement popup"
          className="absolute -top-4 -right-4 w-11 h-11 rounded-full bg-white text-[#101828] shadow-xl flex items-center justify-center hover:bg-[#f44336] hover:text-white transition-all duration-300 hover:rotate-90 cursor-pointer z-20"
        >
          <X size={20} />
        </button>

        {/* Poster Card */}
        <div className="rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-br from-[#006ea6] via-[#1d4ed8] to-[#7c3aed] p-6 sm:p-7 text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
              <Sparkles size={13} />
              Admissions Open 2026
            </span>
            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold leading-tight">
              Professional &amp; Skill-Based Courses
            </h3>
            <p className="mt-1.5 text-sm text-white/90 font-medium">
              EduSphere Institute of Technology — ISO 9001:2015 Certified
            </p>
          </div>

          <div className="p-6 bg-white">
            <img
              src="/images/hero/image_693ac564b53f7.png"
              alt="EduSphere Admissions"
              className="w-full h-44 object-cover rounded-xl mb-5 border border-gray-100"
            />

            <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-[#344054] mb-5">
              {[
                "Web Development",
                "Graphic Design",
                "ADCA & MS Office",
                "Tally Prime + GST",
                "Digital Marketing",
                "Video Editing",
              ].map((track) => (
                <div key={track} className="flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#006ea6] shrink-0" />
                  <span>{track}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onEnroll?.("Professional Courses Admission");
              }}
              className="w-full py-3.5 rounded-xl bg-[#006ea6] hover:bg-[#005885] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              Book Free Demo Class
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoPopup;
