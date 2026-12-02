"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type ErrorMessage = {
  title: string;
  details: string;
};

type ErrorContextType = {
  error: ErrorMessage | null;
  showError: (message: ErrorMessage) => void;
  clearError: () => void;
};

const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

export const useError = () => {
  const context = useContext(ErrorContext);

  if (!context) {
    throw new Error("useError must be used within ErrorProvider");
  }

  return context;
};

const ErrorProvider = ({ children }: { children: ReactNode }) => {
  const [error, setError] = useState<ErrorMessage | null>(null);

  const showError = useCallback((message: ErrorMessage) => {
    setError(message);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return (
    <ErrorContext.Provider value={{ error, showError, clearError }}>
      {children}
    </ErrorContext.Provider>
  );
};

export default ErrorProvider;
