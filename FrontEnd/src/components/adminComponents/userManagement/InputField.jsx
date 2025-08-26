import React from "react";
const InputField = ({
  label,
  name,
  type = "text",
  register,
  error,
  placeholder,
}) => (
  <div className="space-y-2">
    <label htmlFor={name} className="block text-sm font-semibold text-gray-700">
      {label}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      {...register}
      placeholder={placeholder}
      className={`w-full px-4 py-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
        error ? "border-red-500 bg-red-50" : "border-gray-300 bg-white"
      }`}
    />
    {error && (
      <p className="text-red-600 text-sm font-medium flex items-center">
        <span className="mr-1">⚠️</span>
        {error}
      </p>
    )}
  </div>
);

export default InputField;
