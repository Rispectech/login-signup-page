import { useState } from "react";
import z from "zod";
import { FormData, SnackbarType, ValidationErrors } from "../types/global";
import { LoginFormData, loginValidationSchema } from "../validation/auth";
import InputField from "./InputField";

const LoginForm: React.FC<{
  onSwitchToSignUp: () => void;
  showSnackbar: (message: string, type: SnackbarType) => void;
}> = ({ onSwitchToSignUp, showSnackbar }) => {
  const [formData, setFormData] = useState<FormData>({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = () => {
    try {
      loginValidationSchema.parse(formData);

      setErrors({});
      showSnackbar("Login successful! Welcome back! 🎉", "success");

      setFormData({ username: "", password: "" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<Record<keyof LoginFormData, string>> = {};

        error.issues.forEach((issue) => {
          const field = issue.path[0] as keyof LoginFormData;
          newErrors[field] = issue.message;
        });

        setErrors(newErrors);
        showSnackbar("Please fill in all required fields", "error");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-teal-100 p-4">
      <div className="w-full max-w-md">
        <div className="bg-teal-600 text-white text-center py-8 rounded-t-lg">
          <h1 className="text-3xl font-light">Login</h1>
          <p className="text-teal-100 mt-2">Sign in to continue</p>
        </div>

        <div className="bg-white p-8 rounded-b-lg shadow-lg">
          <form className="space-y-6">
            <InputField
              label="USERNAME"
              type="text"
              value={formData.username}
              onChange={(value) => handleInputChange("username", value)}
              error={errors.username}
              placeholder="Enter your username"
            />

            <InputField
              label="PASSWORD"
              type="password"
              value={formData.password}
              onChange={(value) => handleInputChange("password", value)}
              error={errors.password}
              showPasswordToggle={true}
              onTogglePassword={() => setShowPassword(!showPassword)}
              showPassword={showPassword}
              placeholder="Enter your password"
            />

            <button
              type="submit"
              className="w-full bg-teal-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-teal-700 transition-colors duration-200"
              onClick={handleSubmit}
            >
              LOGIN
            </button>

            <div className="text-center mt-6">
              <span className="text-gray-600">Don't have Account? </span>
              <button
                type="button"
                className="text-teal-600 font-medium hover:underline cursor-pointer"
                onClick={onSwitchToSignUp}
              >
                SignUp
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
