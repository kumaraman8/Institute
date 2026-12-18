import { useState } from "react";
import { Phone, Mail, Award, CheckCircle2 } from "lucide-react";
import SectionTitle from "../../../components/Common/SectionTitle";
import { useInView } from "../../../hooks/useInView";

const staffMembers = [
  {
    id: "radha",
    name: "Radha Sharma",
    role: "Center Manager / Senior Trainer",
    initials: "RS",
    gradient: "from-[#006ea6] to-[#2f57ef]",
    bio: "Guides student counseling, academic planning, and computer application batches with 8+ years of hands-on teaching experience.",
    phone: "+91 98110 00101",
    email: "admissions@edusphere.edu.in",
    specialty: "ADCA, Office Automation & Mentoring",
  },
  {
    id: "riya",
    name: "Riya Verma",
    role: "Front Desk / Academic Coordinator",
    initials: "RV",
    gradient: "from-[#ec4899] to-[#8b5cf6]",
    bio: "Coordinates batch schedules, student onboarding, exam registrations, and parent communication with a student-first approach.",
    phone: "+91 98110 00102",
    email: "support@edusphere.edu.in",
    specialty: "Student Onboarding & Counseling",
  },
  {
    id: "manshi",
    name: "Manshi Gupta",
    role: "Graphic Design & UI Instructor",
    initials: "MG",
    gradient: "from-[#7c3aed] to-[#ec4899]",
    bio: "Leads practical design studios covering Photoshop, Illustrator, CorelDRAW, branding systems, and social media creatives.",
    phone: "+91 98110 00103",
    email: "design@edusphere.edu.in",
    specialty: "Graphic Design & Video Editing",
  },
  {
    id: "ragini",
    name: "Ragini Tiwari",
    role: "E-Accounting & Tally Trainer",
    initials: "RT",
    gradient: "from-[#059669] to-[#006ea6]",
    bio: "Specializes in Tally Prime, GST compliance, TDS filing, and corporate financial accounting workflows for job readiness.",
    phone: "+91 98110 00104",
    email: "accounts@edusphere.edu.in",
    specialty: "Tally Prime, GST & Payroll",
  },
  {
    id: "arshad",
    name: "Arshad Khan",
    role: "Full Stack Programming Lead",
    initials: "AK",
    gradient: "from-[#1e3a8a] to-[#2f57ef]",
    bio: "Mentors students in C, C++, Python, JavaScript, React, and real-world software engineering projects for tech placements.",
    phone: "+91 98110 00105",
    email: "tech@edusphere.edu.in",
    specialty: "MERN Stack & Python Development",
  },
  {
    id: "kamal",
    name: "Kamal Kumar Sahu",
    role: "Hardware & Networking Specialist",
    initials: "KS",
    gradient: "from-[#0284c7] to-[#0f766e]",
    bio: "Trains learners on computer hardware assembly, printer diagnostics, chip-level troubleshooting, and networking setups.",
    phone: "+91 98110 00106",
    email: "hardware@edusphere.edu.in",
    specialty: "Hardware, Networking & Diagnostics",
  },
];

const StaffSection = () => {
  const [sectionRef, inView] = useInView();
  const [activeId, setActiveId] = useState(staffMembers[0].id);

  const activeMember =
    staffMembers.find((member) => member.id === activeId) || staffMembers[0];

  return (
    <section id="faculty" ref={sectionRef} className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className={`reveal-up ${inView ? "is-visible" : ""}`}>
          <SectionTitle
            badge="OUR STAFFS"
            title="Meet Our Experienced Faculty & Mentors"
            tone="blue"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Active Profile Showcase Card */}
          <div className="lg:col-span-7">
            <div
              key={activeMember.id}
              style={{ animation: "popupFadeIn 0.35s ease" }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#eceef5] shadow-[0_18px_50px_rgba(16,24,40,0.08)] grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
            >
              {/* Portrait Panel */}
              <div
                className={`sm:col-span-5 rounded-2xl bg-gradient-to-br ${activeMember.gradient} p-6 text-white flex flex-col items-center justify-center min-h-[260px] relative overflow-hidden`}
              >
                <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-white/15" />
                <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/60 flex items-center justify-center text-3xl font-extrabold shadow-lg">
                  {activeMember.initials}
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold text-center">
                  <Award size={13} />
                  Certified Mentor
                </span>
              </div>

              {/* Bio & Contact Panel */}
              <div className="sm:col-span-7">
                <h3 className="text-2xl font-bold text-[#101828]">
                  {activeMember.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#006ea6]">
                  {activeMember.role}
                </p>

                <p className="mt-4 text-sm text-[#475467] leading-relaxed">
                  {activeMember.bio}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#f9f9ff] border border-[#eceef5] text-xs font-semibold text-[#2f57ef]">
                  <CheckCircle2 size={14} />
                  {activeMember.specialty}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 space-y-2 text-sm text-[#344054]">
                  <a
                    href={`tel:${activeMember.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2.5 hover:text-[#006ea6] transition-colors"
                  >
                    <Phone size={15} className="text-[#006ea6]" />
                    <span>{activeMember.phone}</span>
                  </a>
                  <a
                    href={`mailto:${activeMember.email}`}
                    className="flex items-center gap-2.5 hover:text-[#006ea6] transition-colors"
                  >
                    <Mail size={15} className="text-[#006ea6]" />
                    <span>{activeMember.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right 3x2 Thumbnail Selector Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {staffMembers.map((member) => {
              const isActive = member.id === activeMember.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setActiveId(member.id)}
                  className={`group rounded-2xl p-4 text-center border transition-all duration-250 cursor-pointer flex flex-col items-center ${
                    isActive
                      ? "bg-[#f4f9ff] border-[#006ea6] shadow-[0_12px_28px_rgba(0,110,166,0.16)] -translate-y-1"
                      : "bg-white border-[#eceef5] shadow-sm hover:border-[#006ea6]/40 hover:-translate-y-0.5"
                  }`}
                >
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.gradient} text-white font-bold text-lg flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105`}
                  >
                    {member.initials}
                  </div>
                  <p
                    className={`mt-3 text-xs sm:text-sm font-bold leading-tight ${
                      isActive ? "text-[#006ea6]" : "text-[#101828]"
                    }`}
                  >
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#667085] line-clamp-1">
                    {member.role.split("/")[0]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaffSection;
