import React from "react";

function RadioInputV2({
  label,
  name,
  id,
  value,
  register,
  watch,
  validationSchema,
}) {
  return (
    <div className="flex items-center gap-x-2">
      <input
        className="cursor-pointer w-4 h-4 form-radio text-primary-900 focus:ring-primary-900"
        type="radio"
        name={name}
        id={id}
        value={value}
        checked={watch(name) === value}
        {...register(name, validationSchema)}
      />
      <label htmlFor="OWNER"> {label} </label>
    </div>
  );
}

export default RadioInputV2;
