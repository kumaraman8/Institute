
import "./AnnouncementBar.css";

const AnnouncementBar = () => {
  const announcement =
    "Welcome to our Successful Institute of Technology. We provide the latest technical training, hands-on experience, and quality education to help every student achieve career success.";

  return (
    <div className="announcement-bar">
      <div className="announcement-track">

        <span className="announcement-text">
          {announcement}
        </span>

        <span className="announcement-text" aria-hidden="true">
          {announcement}
        </span>

      </div>
    </div>
  );
};

export default AnnouncementBar;
