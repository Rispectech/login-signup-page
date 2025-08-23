import { InputFieldProps } from "../types/global";

const InputField: React.FC<InputFieldProps> = ({ label, type, value, onChange, error }) => {
  return (
    <div className="mb-4">
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-4 py-3 border-b-2 bg-transparent focus:outline-none transition-colors ${
            error
              ? "border-red-500 focus:border-red-600"
              : "border-teal-600 focus:border-teal-700"
          }`}
        />
        <label className="absolute left-0 -top-3 text-xs font-medium text-teal-600 uppercase tracking-wide">
          {label}
        </label>
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
