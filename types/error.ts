export type ErrorMessage = {
  title: string;
  details: string;
};

export type ErrorContextType = {
  error: ErrorMessage | null;
  showError: (message: ErrorMessage) => void;
  clearError: () => void;
};
