import { Link } from "react-router-dom";
import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Smartphone,
} from "lucide-react";
import { APP_CONFIG } from "../../config/appConfig";

const Footer = ({ siteInfo = APP_CONFIG, onOpenEnroll }) => {
  return (
    <footer id="footer" className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-100">
          {/* Column 1: Brand & Apps */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="h-14 w-14 rounded-full border-4 border-[#006ea6] flex items-center justify-center font-extrabold text-2xl text-[#006ea6] shrink-0">
                {siteInfo.logoLetter}
              </div>
              <div>
                <h4 className="text-base font-extrabold text-[#101828] leading-tight uppercase">
                  {siteInfo.shortName}
                </h4>
                <p className="text-xs font-semibold text-[#006ea6]">
                  Institute of Technology
                </p>
              </div>
            </Link>

            <p className="mt-4 text-sm text-[#475467] leading-relaxed">
              An ISO 9001:2015 Certified Computer &amp; Professional Education
              center empowering learners with job-ready practical skills.
            </p>

            {/* Gradient-bordered Contact With Us Pill */}
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenEnroll?.("General Enquiry")}
                className="enroll-pill-btn cursor-pointer"
              >
                <span className="enroll-pill-inner !px-5 !py-2.5 gap-2">
                  <span>Contact With Us</span>
                  <ArrowRight size={16} className="text-[#006ea6]" />
                </span>
              </button>
            </div>

            {/* App Store & Google Play Badges */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenEnroll?.("Mobile App Access")}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#101828] text-white text-xs font-semibold hover:bg-[#006ea6] transition-colors cursor-pointer"
              >
                <Smartphone size={16} />
                <span>
                  <span className="block text-[9px] font-normal opacity-80 leading-none">
                    GET IT ON
                  </span>
                  Google Play
                </span>
              </button>
              <button
                type="button"
                onClick={() => onOpenEnroll?.("Mobile App Access")}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#101828] text-white text-xs font-semibold hover:bg-[#006ea6] transition-colors cursor-pointer"
              >
                <Smartphone size={16} />
                <span>
                  <span className="block text-[9px] font-normal opacity-80 leading-none">
                    Download on
                  </span>
                  App Store
                </span>
              </button>
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div>
            <h5 className="text-base font-bold text-[#101828] mb-5">
              Useful Links
            </h5>
            <ul className="space-y-3 text-sm text-[#475467]">
              {[
                { label: "All Courses", to: "/courses" },
                { label: "Certificate Verification", to: "/verification" },
                { label: "Our Affiliations", to: "/about" },
                { label: "Achievements & Stats", to: "/about#achievements" },
                { label: "Upcoming Events", to: "/events" },
                { label: "Fee & Payment Details", to: "/verification#faq" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="hover:text-[#006ea6] hover:pl-1 transition-all inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Institute */}
          <div>
            <h5 className="text-base font-bold text-[#101828] mb-5">
              Our Institute
            </h5>
            <ul className="space-y-3 text-sm text-[#475467]">
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#006ea6] hover:pl-1 transition-all inline-block"
                >
                  About {siteInfo.shortName}
                </Link>
              </li>
              <li>
                <Link
                  to="/about#faculty"
                  className="hover:text-[#006ea6] hover:pl-1 transition-all inline-block"
                >
                  Our Faculty &amp; Staff
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="hover:text-[#006ea6] hover:pl-1 transition-all inline-block"
                >
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link
                  to="/#posts"
                  className="hover:text-[#006ea6] hover:pl-1 transition-all inline-block"
                >
                  Blog &amp; Updates
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#006ea6] hover:pl-1 transition-all inline-block"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Get Contact */}
          <div>
            <h5 className="text-base font-bold text-[#101828] mb-5">
              Get Contact
            </h5>
            <ul className="space-y-3.5 text-sm text-[#475467]">
              <li className="flex items-start gap-3">
                <Phone size={17} className="text-[#006ea6] shrink-0 mt-0.5" />
                <div>
                  {siteInfo.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="block hover:text-[#006ea6] transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail size={17} className="text-[#006ea6] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${siteInfo.contact.email}`}
                  className="hover:text-[#006ea6] transition-colors break-all"
                >
                  {siteInfo.contact.email}
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={17} className="text-[#006ea6] shrink-0 mt-0.5" />
                <span>{siteInfo.contact.address}</span>
              </li>

              <li className="pt-1">
                <a
                  href={`https://wa.me/${siteInfo.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/15 text-[#15803d] font-semibold text-xs hover:bg-[#25D366] hover:text-white transition-colors"
                >
                  <MessageCircle size={15} />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#667085]">
          <p className="text-center sm:text-left">
            Copyright © 2026{" "}
            <span className="font-semibold text-[#101828]">
              {siteInfo.shortName} Institute of Technology
            </span>
            . All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/verification#faq" className="hover:text-[#006ea6] transition-colors">
              Privacy policy
            </Link>
            <Link to="/verification#faq" className="hover:text-[#006ea6] transition-colors">
              Terms and conditions
            </Link>
            <Link to="/verification#faq" className="hover:text-[#006ea6] transition-colors">
              Refund policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
