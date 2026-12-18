import { useEffect, useState } from "react";
import {
  ArrowUp,
  Phone,
  MessageSquare,
  Star,
  Mail,
  Minus,
  Plus,
  MessageCircle,
} from "lucide-react";

const ScrollToTop = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [barMinimized, setBarMinimized] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 220);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - scrollProgress);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* 1. Sticky 3D Quick-Action Bar (bottom center) */}
      {!barMinimized ? (
        <div className="fixed bottom-4 inset-x-0 z-[90] pointer-events-none px-4 pr-20 sm:pr-4 flex justify-start sm:justify-center">
          <div
            style={{ animation: "float3D 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards" }}
            className="pointer-events-auto w-full max-w-[540px] bg-white/95 backdrop-blur-md border border-[#eceef5] rounded-2xl shadow-[0_18px_45px_rgba(16,24,40,0.16)] px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2"
          >
            <div className="flex items-center justify-around flex-1 gap-2 sm:gap-4">
              <a
                href="tel:+919811000101"
                className="quick-action-item flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#101828]"
              >
                <span className="quick-action-icon w-10 h-10 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center">
                  <Phone size={18} />
                </span>
                <span className="hidden sm:inline">Call</span>
              </a>

              <a
                href="sms:+919811000101"
                className="quick-action-item flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#101828]"
              >
                <span className="quick-action-icon w-10 h-10 rounded-full bg-[#E3F2FD] text-[#1565C0] flex items-center justify-center">
                  <MessageSquare size={18} />
                </span>
                <span className="hidden sm:inline">Message</span>
              </a>

              <a
                href="#performers"
                className="quick-action-item flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#101828]"
              >
                <span className="quick-action-icon w-10 h-10 rounded-full bg-[#FFF9C4] text-[#F57C00] flex items-center justify-center">
                  <Star size={18} />
                </span>
                <span className="hidden sm:inline">Reviews</span>
              </a>

              <a
                href="mailto:admissions@edusphere.edu.in"
                className="quick-action-item flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#101828]"
              >
                <span className="quick-action-icon w-10 h-10 rounded-full bg-[#FFEBEE] text-[#C62828] flex items-center justify-center">
                  <Mail size={18} />
                </span>
                <span className="hidden sm:inline">Email</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => setBarMinimized(true)}
              aria-label="Minimize quick contact bar"
              style={{ animation: "purplePulse 2.4s infinite" }}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7366ff] to-[#5e54d6] text-white flex items-center justify-center shrink-0 shadow-md hover:scale-105 transition-transform cursor-pointer"
            >
              <Minus size={16} />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setBarMinimized(false)}
          aria-label="Open quick contact bar"
          style={{ animation: "purplePulse 2.4s infinite" }}
          className="fixed bottom-[86px] right-5 z-[90] w-[52px] h-[52px] rounded-full bg-gradient-to-br from-[#7366ff] to-[#5e54d6] text-white flex items-center justify-center shadow-[0_12px_28px_rgba(115,102,255,0.4)] hover:scale-105 transition-transform cursor-pointer"
        >
          <Plus size={22} />
        </button>
      )}

      {/* 2. Floating WhatsApp Pill (right side, spaced cleanly above FAB & ScrollToTop) */}
      <a
        href="https://wa.me/919811000101"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        style={{ animation: "whatsappFloat3D 0.5s ease forwards" }}
        className="fixed bottom-[154px] right-5 z-[90] group flex items-center gap-2.5 bg-gradient-to-r from-[#25D366] to-[#20BA5A] text-white px-4 py-3 rounded-full shadow-[0_12px_28px_rgba(37,211,102,0.38)] hover:scale-105 transition-transform"
      >
        <span
          aria-hidden="true"
          style={{ animation: "whatsappPulse3D 2.2s infinite" }}
          className="absolute inset-0 rounded-full bg-[#25D366]/50 -z-10"
        />
        <MessageCircle
          size={20}
          style={{ animation: "whatsappIconBounce 1.5s ease-in-out infinite" }}
        />
        <span className="hidden sm:inline text-xs font-bold tracking-wide">
          WhatsApp
        </span>
      </a>

      {/* 3. Circular Scroll-to-Top Progress Ring (bottom right) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-5 right-5 z-[90] w-[52px] h-[52px] rounded-full bg-white shadow-[0_10px_28px_rgba(16,24,40,0.18)] flex items-center justify-center transition-all duration-300 cursor-pointer ${
          showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 52 52"
          aria-hidden="true"
        >
          <circle
            cx="26"
            cy="26"
            r={radius}
            fill="none"
            stroke="#e6e9f2"
            strokeWidth="3"
          />
          <circle
            cx="26"
            cy="26"
            r={radius}
            fill="none"
            stroke="#006ea6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <ArrowUp size={18} className="absolute text-[#006ea6]" />
      </button>
    </>
  );
};

export default ScrollToTop;
