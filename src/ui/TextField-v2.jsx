import React from "react";

function TextFieldV2({
  label,
  register,
  name,
  type = "text",
  required,
  validationSchema,
  errors,
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-secondary-700">
        {label}
        {required && <span className="text-error">*</span>}
      </label>
      <input
        {...register(name, validationSchema)}
        type={type}
        className="textField__input"
        id={name}
        autoComplete="off"
      />
      {errors && errors[name] && <span className="text-error block text-sm mb-2">{errors[name]?.message}</span>}
    </div>
  );
}

export default TextFieldV2;
