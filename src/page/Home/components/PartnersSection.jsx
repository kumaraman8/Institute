import { ShieldCheck, Award, Cpu, Globe, Briefcase, Layers, Landmark, Sparkles } from "lucide-react";

const partners = [
  { name: "ISO 9001:2015 Certified", icon: ShieldCheck },
  { name: "Skill India Aligned", icon: Award },
  { name: "TechCore Labs", icon: Cpu },
  { name: "Global Digital Academy", icon: Globe },
  { name: "CareerBridge Partners", icon: Briefcase },
  { name: "DesignCraft Studio", icon: Layers },
  { name: "FinBooks GST Council", icon: Landmark },
  { name: "EduSphere Placement Cell", icon: Sparkles },
];

const loopPartners = [...partners, ...partners];

const PartnersSection = () => {
  return (
    <section className="w-full py-12 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-8">
        <h5 className="text-base sm:text-lg font-bold text-[#101828]">
          Trusted by{" "}
          <span className="text-[#006ea6]">industry leaders</span> and valued
          partners worldwide
        </h5>
      </div>

      <div className="brand-marquee-wrapper w-full overflow-hidden">
        <div className="brand-marquee-track">
          {loopPartners.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <div
                key={`${partner.name}-${idx}`}
                className="flex items-center gap-3 px-6 py-3 rounded-xl bg-[#f9f9ff] border border-[#eceef5] opacity-80 hover:opacity-100 hover:border-[#006ea6]/40 transition-all shrink-0"
              >
                <Icon size={24} className="text-[#006ea6]" />
                <span className="text-sm sm:text-base font-bold tracking-tight text-[#344054] whitespace-nowrap">
                  {partner.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
