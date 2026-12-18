import HeroSlider from "../../components/Hero/HeroSlider";
import CategoriesSection from "./components/CategoriesSection";
import CoursesSection from "./components/CoursesSection";
import AboutSection from "./components/AboutSection";
import AchievementsSection from "./components/AchievementsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import PartnersSection from "./components/PartnersSection";
import EventsSection from "./components/EventsSection";
import StaffSection from "./components/StaffSection";
import PostsSection from "./components/PostsSection";
import FAQSection from "./components/FAQSection";

const Home = ({ onOpenEnroll }) => {
  const handleSelectCategory = (categoryName) => {
    const coursesEl = document.getElementById("courses");
    if (coursesEl) {
      coursesEl.scrollIntoView({ behavior: "smooth" });
    } else {
      onOpenEnroll?.(categoryName);
    }
  };

  return (
    <>
      <HeroSlider />
      <CategoriesSection onSelectCategory={handleSelectCategory} />
      <CoursesSection onOpenEnroll={onOpenEnroll} />
      <AboutSection onOpenEnroll={onOpenEnroll} />
      <AchievementsSection />
      <TestimonialsSection />
      <PartnersSection />
      <EventsSection />
      <StaffSection />
      <PostsSection />
      <FAQSection />
    </>
  );
};

export default Home;
