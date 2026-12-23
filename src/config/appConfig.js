/**
 * Central application configuration.
 * Keep institute details and environment settings in one place
 * so you never have to hunt through multiple components to update them.
 */
export const APP_CONFIG = {
  instituteName: "EDUSPHERE INSTITUTE OF TECHNOLOGY",
  shortName: "EduSphere",
  welcomeText: "Welcome to EduSphere",
  certificationText: "AN ISO 9001:2015 Certified Computer Education",
  tagline: "Computer & Professional Education",
  logoLetter: "E",
  announcement:
    "Welcome to EduSphere Institute of Technology. We provide the latest technical training, hands-on experience, and quality education to help every student achieve career success.",
  contact: {
    phones: ["+91 98110 00101", "+91 98110 00102"],
    email: "admissions@edusphere.edu.in",
    whatsappNumber: "919811000101",
    address:
      "EduSphere Institute of Technology Campus, Computer & Professional Education Center",
    hours: "Mon - Sat: 9:00 AM - 7:00 PM",
  },
  // Optional: set VITE_API_BASE_URL in a .env file to connect a real backend API.
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "",
};
