import { useNavigate } from "react-router-dom";
import { useApi } from "../../hooks/useApi";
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

/**
 * Home Page:
 *   - Fetches shared data from ApiContext using `useApi()`
 *   - Passes data and callbacks down to each section using `props`
 */
const Home = ({ onOpenEnroll }) => {
  const navigate = useNavigate();

  // Read global API data from ApiContext
  const {
    categories,
    courses,
    achievements,
    testimonials,
    partners,
    events,
    staff,
    posts,
    faqs,
    loading,
    error,
    refreshData,
  } = useApi();

  // Clicking a category navigates directly to the filtered /courses page
  const handleSelectCategory = (categoryName) => {
    navigate(`/courses?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <>
      {error && (
        <div className="bg-red-50 border-b border-red-200 px-4 py-3 text-center text-sm text-red-700">
          {error}{" "}
          <button
            type="button"
            onClick={refreshData}
            className="ml-2 font-semibold underline cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {loading && (
        <div className="bg-[#e6f4fa] text-[#006ea6] text-xs font-medium text-center py-1.5">
          Syncing latest institute data...
        </div>
      )}

      <HeroSlider />

      {/* Pass data from ApiContext to child sections via props */}
      <CategoriesSection
        categories={categories}
        onSelectCategory={handleSelectCategory}
      />
      <CoursesSection courses={courses} onOpenEnroll={onOpenEnroll} />
      <AboutSection onOpenEnroll={onOpenEnroll} />
      <AchievementsSection stats={achievements} />
      <TestimonialsSection testimonials={testimonials} />
      <PartnersSection partners={partners} />
      <EventsSection events={events} />
      <StaffSection staffMembers={staff} />
      <PostsSection posts={posts} />
      <FAQSection faqItems={faqs} />
    </>
  );
};

export default Home;
