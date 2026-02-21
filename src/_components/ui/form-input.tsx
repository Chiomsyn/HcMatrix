"use client";

import React from "react";
import { AlertCircle, LucideIcon } from "lucide-react";

interface FormInputProps {
  label: string;
  type: string;
  placeholder: string;
  icon: LucideIcon;
  error?: string;
  disabled?: boolean;
  endContent?: React.ReactNode;
  field: any;
  className?: string;
}

const FormInput = ({
  label,
  type,
  placeholder,
  icon: Icon,
  error,
  disabled,
  endContent,
  field,
  className = "",
}: FormInputProps) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        {label}
      </label>
      <div className="relative">
        <input
          {...field}
          type={type}
          className={`w-full px-4 py-3 pl-11 pr-11 rounded-lg border ${
            error
              ? "border-red-500 focus:ring-red-500/20"
              : "border-gray-100 focus:border-pri-main"
          } focus:ring-2 focus:ring-pri-main/20 focus:outline-none text-gray-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
          placeholder={placeholder}
          disabled={disabled}
        />
        <div className="absolute left-3.5 top-1/2 transform -translate-y-1/2">
          <Icon className="w-4 h-4 text-gray-400" />
        </div>
        {endContent && (
          <div className="absolute right-3.5 top-1/2 transform -translate-y-1/2">
            {endContent}
          </div>
        )}
      </div>
      {error && (
        <div className="flex items-start gap-2 text-red-600 text-sm mt-1.5">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default FormInput;
