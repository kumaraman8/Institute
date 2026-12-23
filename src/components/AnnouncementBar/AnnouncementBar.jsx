import { APP_CONFIG } from "../../config/appConfig";
import "./AnnouncementBar.css";

/**
 * Displays a scrolling marquee announcement bar.
 * Accepts `message` via props from PublicLayout.
 */
const AnnouncementBar = ({ message = APP_CONFIG.announcement }) => {
  return (
    <div className="announcement-bar">
      <div className="announcement-track">
        <span className="announcement-text">{message}</span>
        <span className="announcement-text" aria-hidden="true">
          {message}
        </span>
      </div>
    </div>
  );
};

export default AnnouncementBar;
