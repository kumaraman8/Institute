import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// 1. ApiProvider shares global API data & actions (ApiContext)
import { ApiProvider } from "./context/ApiContext";

// 2. Central app info passed to components using props
import { APP_CONFIG } from "./config/appConfig";

// 3. Shared Layout & Route helper
import PublicLayout from "./layouts/PublicLayout";
import RouteScrollManager from "./components/Common/RouteScrollManager";

// 4. Page Components
import Home from "./page/Home/Home";
import CoursesPage from "./page/Courses/CoursesPage";
import AboutPage from "./page/About/AboutPage";
import EventsPage from "./page/Events/EventsPage";
import ContactPage from "./page/Contact/ContactPage";
import VerificationPage from "./page/Verification/VerificationPage";
import NotFoundPage from "./page/NotFound/NotFoundPage";

/**
 * App.jsx is the root of our application.
 * It clearly connects 3 core React concepts:
 *   1. ApiContext (ApiProvider) -> shares data & API actions everywhere
 *   2. BrowserRouter / Routes   -> handles page navigation without reloads
 *   3. Props                    -> passes siteInfo & modal controls to pages
 */
function App() {
  // State for the Enrollment Modal (shared with Header, Navbar, Footer, and Pages via props)
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  // Opens the modal and pre-fills the course name (if provided)
  const handleOpenEnroll = (courseTitle = "") => {
    setSelectedCourse(courseTitle);
    setEnrollOpen(true);
  };

  // Closes the modal
  const handleCloseEnroll = () => {
    setEnrollOpen(false);
  };

  return (
    <ApiProvider>
      <BrowserRouter>
        {/* Keeps scroll position smooth on every route change */}
        <RouteScrollManager />

        <Routes>
          {/* Shared Layout wraps all child pages using <Outlet /> */}
          <Route
            path="/"
            element={
              <PublicLayout
                siteInfo={APP_CONFIG}
                enrollOpen={enrollOpen}
                selectedCourse={selectedCourse}
                onOpenEnroll={handleOpenEnroll}
                onCloseEnroll={handleCloseEnroll}
              />
            }
          >
            {/* Default Home Page: "/" */}
            <Route
              index
              element={<Home onOpenEnroll={handleOpenEnroll} />}
            />

            {/* Courses Page: "/courses" */}
            <Route
              path="courses"
              element={<CoursesPage onOpenEnroll={handleOpenEnroll} />}
            />

            {/* About Us Page: "/about" */}
            <Route
              path="about"
              element={<AboutPage onOpenEnroll={handleOpenEnroll} />}
            />

            {/* Events Page: "/events" */}
            <Route
              path="events"
              element={<EventsPage onOpenEnroll={handleOpenEnroll} />}
            />

            {/* Contact Page: "/contact" */}
            <Route
              path="contact"
              element={<ContactPage siteInfo={APP_CONFIG} />}
            />

            {/* Certificate Verification & FAQ Page: "/verification" */}
            <Route
              path="verification"
              element={<VerificationPage onOpenEnroll={handleOpenEnroll} />}
            />

            {/* Catch-all 404 Page for any unknown URL */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ApiProvider>
  );
}

export default App;
