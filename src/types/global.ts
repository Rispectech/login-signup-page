interface ValidationErrors {
  [key: string]: string;
}

interface FormData {
  username: string;
  password: string;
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
export type { ValidationErrors, FormData, InputFieldProps };
