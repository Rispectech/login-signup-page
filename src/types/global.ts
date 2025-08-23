interface ValidationErrors {
  [key: string]: string;
}

interface FormData {
  name?: string;
  username: string;
  email?: string;
  phone?: string;
  password: string;
  confirmPassword?: string;
}

interface InputFieldProps {
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  showPasswordToggle?: boolean;
  onTogglePassword?: () => void;
  showPassword?: boolean;
}

export type SnackbarType = "success" | "error" | "warning" | "info";

export type { ValidationErrors, FormData, InputFieldProps };
