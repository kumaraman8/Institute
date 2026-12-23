import { useApi } from "../../hooks/useApi";
import AboutSection from "../Home/components/AboutSection";
import AchievementsSection from "../Home/components/AchievementsSection";
import StaffSection from "../Home/components/StaffSection";
import TestimonialsSection from "../Home/components/TestimonialsSection";

/**
 * AboutPage ("/about")
 * Reuses our existing Home section components by passing API data via props.
 */
const AboutPage = ({ onOpenEnroll }) => {
  const { achievements, staff, testimonials } = useApi();

  return (
    <>
      <AboutSection onOpenEnroll={onOpenEnroll} />
      <AchievementsSection stats={achievements} />
      <StaffSection staffMembers={staff} />
      <TestimonialsSection testimonials={testimonials} />
    </>
  );
};

export default AboutPage;
