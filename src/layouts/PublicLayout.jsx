import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Navbar from "../components/Navbar/Navbar";
import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar";
import Footer from "../components/Footer/Footer";
import ScrollToTop from "../components/Common/ScrollToTop";
import PromoPopup from "../components/Common/PromoPopup";
import EnrollModal from "../components/Common/EnrollModal";

/**
 * PublicLayout provides the shared shell (Header, Navbar, Footer, Modals)
 * for all public pages.
 *
 * All values come clearly from App.jsx via props,
 * and the current active page renders inside <Outlet />.
 */
const PublicLayout = ({
  siteInfo,
  enrollOpen,
  selectedCourse,
  onOpenEnroll,
  onCloseEnroll,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-white pb-20 sm:pb-0">
      <Header siteInfo={siteInfo} />
      <Navbar siteInfo={siteInfo} onOpenEnroll={onOpenEnroll} />
      <AnnouncementBar message={siteInfo.announcement} />

      {/* React Router renders the matching child route page here */}
      <main className="flex-1">
        <Outlet />
      </main>

      <Footer siteInfo={siteInfo} onOpenEnroll={onOpenEnroll} />
      <ScrollToTop />
      {/* <PromoPopup onEnroll={onOpenEnroll} /> */}

      {enrollOpen && (
        <EnrollModal
          key={selectedCourse}
          initialCourse={selectedCourse}
          siteInfo={siteInfo}
          onClose={onCloseEnroll}
        />
      )}
    </div>
  );
};

export default PublicLayout;
