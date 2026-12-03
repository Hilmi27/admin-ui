import React from "react";

function CheckBox({
  label = "Keep me signed in",
  name = "status",
  id = "status",
  required = false,
}) {
  return (
    <>
      <input
        type="checkbox"
        className="text-sm accent-primary"
        name={name}
        id={id}
        required={required}
      />

      <label htmlFor={id} className="ml-4 text-sm text-gray-01">
        {label}
      </label>
    </>
  );
}

export default CheckBox;
