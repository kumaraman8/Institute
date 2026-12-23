import { useContext } from "react";
import { ApiContext } from "../context/apiContextObject";

/**
 * Custom hook to read ApiContext easily inside any component.
 * Example:
 *   const { courses, submitEnquiry, loading } = useApi();
 */
export function useApi() {
  const context = useContext(ApiContext);

  if (!context) {
    throw new Error("useApi must be used inside an <ApiProvider>.");
  }

  return context;
}
