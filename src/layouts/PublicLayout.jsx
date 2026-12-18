import { useState } from "react";
import Header from "../components/Header/Header";
import Navbar from "../components/Navbar/Navbar";
import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar";
import Footer from "../components/Footer/Footer";
import ScrollToTop from "../components/Common/ScrollToTop";
import PromoPopup from "../components/Common/PromoPopup";
import EnrollModal from "../components/Common/EnrollModal";

const PublicLayout = ({ renderContent }) => {
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  const openEnroll = (courseTitle = "") => {
    setSelectedCourse(courseTitle);
    setEnrollOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white pb-20 sm:pb-0">
      <Header />
      <Navbar onOpenEnroll={openEnroll} />
      <AnnouncementBar />

      <main className="flex-1">{renderContent({ onOpenEnroll: openEnroll })}</main>

      <Footer onOpenEnroll={openEnroll} />
      <ScrollToTop />
      <PromoPopup onEnroll={openEnroll} />
      {enrollOpen && (
        <EnrollModal
          key={selectedCourse}
          initialCourse={selectedCourse}
          onClose={() => setEnrollOpen(false)}
        />
      )}
    </div>
  );
};

export default PublicLayout;
