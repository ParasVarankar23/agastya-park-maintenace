"use client";

import React from "react";

const Input = React.forwardRef(
  (
    {
      label,
      type = "text",
      placeholder,
      name,
      required = false,
      ...props
    },
    ref
  ) => {
    return (
      <div className="mb-5 w-full">

        <label className="mb-2 block text-sm font-semibold text-gray-700">
          {label}
        </label>

        <input
          ref={ref}
          type={type}
          name={name}
          required={required}
          placeholder={placeholder}
          className="
            w-full
            rounded-lg
            border
            border-gray-300
            bg-white
            px-4
            py-3
            text-gray-700
            shadow-sm
            transition
            duration-300
            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-200
          "
          {...props}
        />

      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;