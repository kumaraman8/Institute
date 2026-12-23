import { useState } from "react";
import { X, CheckCircle2, GraduationCap } from "lucide-react";
import { useApi } from "../../hooks/useApi";
import { APP_CONFIG } from "../../config/appConfig";

/**
 * EnrollModal demonstrates both:
 *   - Props: `initialCourse`, `siteInfo`, `onClose`
 *   - ApiContext: `submitEnquiry()` via `useApi()`
 */
const EnrollModal = ({ initialCourse = "", siteInfo = APP_CONFIG, onClose }) => {
  const { submitEnquiry } = useApi();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(
    initialCourse || "Advance Diploma In Computer Application (ADCA)"
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    try {
      await submitEnquiry({ name, phone, course, source: "Enroll Modal" });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || "Could not submit your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[210] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      style={{ animation: "popupFadeIn 0.25s ease" }}
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl"
        style={{ animation: "popupZoomIn 0.25s ease" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute -top-3.5 -right-3.5 w-10 h-10 rounded-full bg-white text-gray-800 shadow-lg flex items-center justify-center hover:bg-[#f44336] hover:text-white transition-all hover:rotate-90 cursor-pointer"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="mx-auto w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <CheckCircle2 size={34} />
            </div>
            <h3 className="text-xl font-bold text-[#101828]">
              Enquiry Received!
            </h3>
            <p className="mt-2 text-sm text-[#475467]">
              Thank you, <span className="font-semibold">{name}</span>. Our
              academic counselor at {siteInfo.shortName} Institute of Technology
              will reach out shortly regarding{" "}
              <span className="font-semibold text-[#006ea6]">{course}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#006ea6] text-white text-sm font-semibold hover:bg-[#005885] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-[#e6f4fa] text-[#006ea6] flex items-center justify-center">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#101828]">
                  Enroll / Request Callback
                </h3>
                <p className="text-xs text-[#667085]">
                  {siteInfo.shortName} Institute of Technology
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#344054] mb-1">
                  Student Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#006ea6]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#344054] mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#006ea6]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#344054] mb-1">
                  Interested Course / Topic
                </label>
                <input
                  type="text"
                  required
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#006ea6]"
                />
              </div>

              {errorMsg && (
                <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-[#006ea6] hover:bg-[#005885] disabled:opacity-60 text-white font-semibold text-sm shadow-md transition-colors cursor-pointer"
              >
                {submitting ? "Submitting..." : "Submit Enquiry"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default EnrollModal;
