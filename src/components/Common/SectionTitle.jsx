const badgeTones = {
  blue: "bg-[#eef2ff] text-[#2f57ef]",
  pink: "bg-[#fdf2f8] text-[#db2777]",
  peach: "bg-[#fff1f2] text-[#e11d48]",
  cyan: "bg-[#e6f4fa] text-[#006ea6]",
  glass: "bg-white/20 text-white backdrop-blur-sm",
};

/**
 * Reusable pill-badge + heading header matching the reference section title style.
 */
const SectionTitle = ({
  badge,
  title,
  subtitle,
  tone = "blue",
  align = "center",
  light = false,
}) => {
  const alignment =
    align === "left" ? "text-left items-start" : "text-center items-center mx-auto";

  return (
    <div className={`flex flex-col max-w-3xl ${alignment}`}>
      {badge && (
        <span
          className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-4 ${
            badgeTones[tone] || badgeTones.blue
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl md:text-[38px] font-bold leading-tight ${
          light ? "text-white" : "text-[#101828]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm sm:text-base leading-relaxed ${
            light ? "text-white/90" : "text-[#475467]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
