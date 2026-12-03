import React from "react";

function LabeledInput({
  label,
  type = "text",
  placeholder = "",
  name,
  id,
  required = false,
}) {
  return (
    <>
      <label htmlFor={id} className="mb-2 block text-sm">
        {label}
      </label>

      <input
        type={type}
        className="w-full rounded-md border border-gray-02 bg-special-mainBg py-3 pl-4 text-sm placeholder:text-gray-03 focus:outline-none focus:ring-1 focus:ring-primary"
        placeholder={placeholder}
        name={name}
        id={id}
        required={required}
      />
    </>
  );
}

export default LabeledInput;
