import React from "react";
import Input from "./Input";

function LabeledInput(props) {
  const { label, id, ...rest } = props;

  return (
    <>
      <label htmlFor={id} className="mb-2 block text-sm">
        {label}
      </label>

      <Input id={id} {...rest} />
    </>
  );
}

export default LabeledInput;
