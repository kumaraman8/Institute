import { useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import { useApi } from "../../hooks/useApi";
import { APP_CONFIG } from "../../config/appConfig";
import SectionTitle from "../../components/Common/SectionTitle";

/**
 * ContactPage ("/contact")
 * Demonstrates:
 *   - Props (`siteInfo`) passed from App.jsx
 *   - ApiContext (`submitEnquiry` and `courses`) via `useApi()`
 */
const ContactPage = ({ siteInfo = APP_CONFIG }) => {
  const { courses, submitEnquiry } = useApi();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: courses[0]?.title || "General Enquiry",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage("");
    setErrorMessage("");

    try {
      const result = await submitEnquiry({ ...formData, source: "Contact Page" });
      setStatusMessage(
        `Thank you, ${formData.name}! Your enquiry (${result.id}) has been received.`
      );
      setFormData({
        name: "",
        phone: "",
        email: "",
        course: courses[0]?.title || "General Enquiry",
        message: "",
      });
    } catch (err) {
      setErrorMessage(err.message || "Unable to send your message right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-14 md:py-20 bg-[#f9f9ff] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          badge="GET IN TOUCH"
          title="Contact Our Admissions Team"
          subtitle="Have questions about course fees, batch timings, or free demo classes? Reach out to us anytime."
          tone="blue"
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Contact Info Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-7 border border-[#eceef5] shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-[#101828]">
              {siteInfo.shortName} Campus Details
            </h3>

            <div className="space-y-5 text-sm text-[#475467]">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#e6f4fa] text-[#006ea6] flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="font-semibold text-[#101828]">Phone</p>
                  {siteInfo.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="block hover:text-[#006ea6]"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#e6f4fa] text-[#006ea6] flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="font-semibold text-[#101828]">Email</p>
                  <a
                    href={`mailto:${siteInfo.contact.email}`}
                    className="hover:text-[#006ea6] break-all"
                  >
                    {siteInfo.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#e6f4fa] text-[#006ea6] flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="font-semibold text-[#101828]">Address</p>
                  <p>{siteInfo.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#e6f4fa] text-[#006ea6] flex items-center justify-center shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="font-semibold text-[#101828]">Office Hours</p>
                  <p>{siteInfo.contact.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-7 border border-[#eceef5] shadow-sm">
            <h3 className="text-xl font-bold text-[#101828] mb-5">
              Send an Enquiry
            </h3>

            {statusMessage && (
              <div className="mb-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm flex items-start gap-2.5">
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                <span>{statusMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#344054] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#006ea6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#344054] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#006ea6]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#344054] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#006ea6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#344054] mb-1">
                    Interested Course
                  </label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:border-[#006ea6]"
                  >
                    {courses.map((course) => (
                      <option key={course.id} value={course.title}>
                        {course.title}
                      </option>
                    ))}
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#344054] mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your preferred batch timing or questions..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#006ea6]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#006ea6] hover:bg-[#005885] disabled:opacity-60 text-white font-semibold text-sm shadow-md transition-colors cursor-pointer"
              >
                <Send size={16} />
                {submitting ? "Sending..." : "Submit Enquiry"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
