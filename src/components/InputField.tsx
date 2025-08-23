import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { InputFieldProps } from "../types/global";

const InputField: React.FC<InputFieldProps> = ({
  label,
  type,
  value,
  onChange,
  error,
  placeholder,
  showPasswordToggle,
  onTogglePassword,
  showPassword,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const isFloating = isFocused || value;

  return (
    <div className="mb-4">
      <div className="relative">
        <input
          type={showPasswordToggle ? (showPassword ? "text" : "password") : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={isFocused && !value ? placeholder : ""}
          className={`flex h-12 w-full rounded-md border bg-transparent px-3 py-3 text-base shadow-sm transition-colors placeholder:text-gray-400 placeholder:transition-opacity placeholder:duration-200 focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 ${
            error
              ? "border-red-500 focus-visible:ring-red-500"
              : "border-teal-600 focus-visible:ring-teal-600"
          }`}
        />
        <label
          className={`absolute left-3 px-1 bg-white font-medium text-teal-600 uppercase tracking-wide transition-all duration-200 ease-in-out pointer-events-none ${
            isFloating ? "-top-2 text-xs scale-90" : "top-3 text-sm scale-100"
          } ${error} ? text-red-500`}
        >
          {label}
        </label>
        {showPasswordToggle && (
          <button
            type="button"
            onClick={onTogglePassword}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
