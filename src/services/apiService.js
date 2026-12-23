import { APP_CONFIG } from "../config/appConfig";
import {
  INITIAL_INSTITUTE_DATA,
  SAMPLE_CERTIFICATES,
} from "../data/instituteData";

/**
 * Simple helper to simulate network delay when running with mock data.
 * This lets beginners easily see how loading spinners work in React.
 */
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Helper for making real HTTP requests when VITE_API_BASE_URL is configured.
 */
async function requestJson(endpoint, options = {}) {
  const url = `${APP_CONFIG.apiBaseUrl}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API request failed (${response.status}): ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch all public institute data (courses, events, faculty, FAQs, etc.).
 * If no backend URL is set in .env, it returns our structured local mock data.
 */
export async function fetchInstituteData() {
  if (APP_CONFIG.apiBaseUrl) {
    return requestJson("/institute-data");
  }

  await wait(250);
  return INITIAL_INSTITUTE_DATA;
}

/**
 * Submit an enrollment or contact enquiry.
 */
export async function submitEnquiryApi(enquiry) {
  if (APP_CONFIG.apiBaseUrl) {
    return requestJson("/enquiries", {
      method: "POST",
      body: JSON.stringify(enquiry),
    });
  }

  await wait(400);
  return {
    success: true,
    id: `ENQ-${Date.now()}`,
    message: "Enquiry submitted successfully.",
    data: enquiry,
  };
}

/**
 * Verify a student certificate by its unique code.
 */
export async function verifyCertificateApi(certificateCode) {
  const normalizedCode = certificateCode.trim().toUpperCase();

  if (APP_CONFIG.apiBaseUrl) {
    return requestJson(`/certificates/verify?code=${encodeURIComponent(normalizedCode)}`);
  }

  await wait(350);
  const found = SAMPLE_CERTIFICATES.find(
    (cert) => cert.code.toUpperCase() === normalizedCode
  );

  if (!found) {
    return {
      found: false,
      message: "No certificate found for that code. Try EDS-2026-1001.",
    };
  }

  return {
    found: true,
    certificate: found,
  };
}
