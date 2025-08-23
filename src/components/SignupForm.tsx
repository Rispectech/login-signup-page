import { useState } from "react";
import z from "zod";
import { FormData, SnackbarType, ValidationErrors } from "../types/global";
import { UserFormData, userValidationSchema } from "../validation/auth";
import InputField from "./InputField";

const SignUpForm: React.FC<{
  onSwitchToLogin: () => void;
  showSnackbar: (message: string, type: SnackbarType) => void;
}> = ({ onSwitchToLogin, showSnackbar }) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = () => {
    try {
      userValidationSchema.parse(formData);

      setErrors({});
      showSnackbar("Registration successful! Welcome aboard! 🎉", "success");

      setFormData({
        name: "",
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => onSwitchToLogin(), 1000);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<Record<keyof UserFormData, string>> = {};

        error.issues.forEach((issue) => {
          const field = issue.path[0] as keyof UserFormData;
          newErrors[field] = issue.message;
        });

        setErrors(newErrors);
        showSnackbar("Please fix the errors in the form", "error");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-teal-100 p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-teal-600 text-white text-center py-8 rounded-t-lg">
          <h1 className="text-3xl font-light">Create new Account</h1>
        </div>

        <div className="bg-white p-8 rounded-b-lg shadow-lg">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="NAME"
                type="text"
                value={formData.name || ""}
                onChange={(value) => handleInputChange("name", value)}
                error={errors.name}
              />

              <InputField
                label="USERNAME"
                type="text"
                value={formData.username}
                onChange={(value) => handleInputChange("username", value)}
                error={errors.username}
              />

              <InputField
                label="EMAIL"
                type="email"
                value={formData.email || ""}
                onChange={(value) => handleInputChange("email", value)}
                error={errors.email}
              />

              <InputField
                label="PHONE NO."
                type="tel"
                value={formData.phone || ""}
                onChange={(value) => handleInputChange("phone", value)}
                error={errors.phone}
                placeholder="+91XXXXXXXXXX"
              />

              <InputField
                label="NEW PASSWORD"
                type="password"
                value={formData.password}
                onChange={(value) => handleInputChange("password", value)}
                error={errors.password}
                showPasswordToggle={true}
                onTogglePassword={() => setShowPassword(!showPassword)}
                showPassword={showPassword}
              />

              <InputField
                label="CONFIRM NEW PASSWORD"
                type="password"
                value={formData.confirmPassword || ""}
                onChange={(value) => handleInputChange("confirmPassword", value)}
                error={errors.confirmPassword}
                showPasswordToggle={true}
                onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                showPassword={showConfirmPassword}
              />
            </div>

            <div className="flex flex-col md:flex-row md:justify-end mt-8 gap-2">
              <button
                type="button"
                onClick={onSwitchToLogin}
                className=" border-2 border-teal-600 text-teal-600 bg-transparent py-3 px-12 rounded-md font-semibold hover:bg-teal-50 transition-colors duration-200 cursor-pointer"
              >
                LOG IN
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                className="bg-teal-600 text-white py-3 px-12 rounded-lg font-medium hover:bg-teal-700 transition-colors duration-200 cursor-pointer"
              >
                SIGN UP
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpForm;
