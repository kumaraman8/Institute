import { createContext } from "react";

/**
 * Separate file for the Context object so Vite Fast Refresh works cleanly
 * without mixing non-component exports with Provider components.
 */
export const ApiContext = createContext(null);
