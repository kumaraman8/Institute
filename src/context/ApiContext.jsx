import { useCallback, useEffect, useState } from "react";
import { ApiContext } from "./apiContextObject";
import { INITIAL_INSTITUTE_DATA } from "../data/instituteData";
import {
  fetchInstituteData,
  submitEnquiryApi,
  verifyCertificateApi,
} from "../services/apiService";

/**
 * ApiProvider wraps the entire app in App.jsx.
 * It stores shared API data (courses, events, staff, etc.) and helper
 * functions so ANY page or component can access them using `useApi()`.
 */
export function ApiProvider({ children }) {
  // Start with INITIAL_INSTITUTE_DATA so the UI renders immediately without blank screens.
  const [data, setData] = useState(INITIAL_INSTITUTE_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [enquiries, setEnquiries] = useState([]);

  // Load institute data from the API service (real backend or local mock fallback)
  const refreshData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await fetchInstituteData();
      setData(result);
    } catch (err) {
      setError(err.message || "Failed to load institute data.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch data once when the app first loads
  useEffect(() => {
    let isMounted = true;

    async function loadInitialData() {
      try {
        const result = await fetchInstituteData();
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load institute data.");
        }
      }
    }

    loadInitialData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Submit an enrollment/contact enquiry and record it in local state
  const submitEnquiry = useCallback(async (enquiryPayload) => {
    const response = await submitEnquiryApi(enquiryPayload);

    if (response.success) {
      setEnquiries((prev) => [
        { ...enquiryPayload, id: response.id, createdAt: new Date().toISOString() },
        ...prev,
      ]);
    }

    return response;
  }, []);

  // Verify a student certificate code
  const verifyCertificate = useCallback(async (certificateCode) => {
    return verifyCertificateApi(certificateCode);
  }, []);

  // Everything inside `value` becomes available to child components via `useApi()`
  const value = {
    data,
    courses: data.courses,
    categories: data.categories,
    achievements: data.achievements,
    testimonials: data.testimonials,
    partners: data.partners,
    events: data.events,
    staff: data.staff,
    posts: data.posts,
    faqs: data.faqs,
    loading,
    error,
    enquiries,
    refreshData,
    submitEnquiry,
    verifyCertificate,
  };

  return <ApiContext.Provider value={value}>{children}</ApiContext.Provider>;
}
