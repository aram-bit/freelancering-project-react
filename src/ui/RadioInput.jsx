import React from "react";

function RadioInput({ label,name,id,value,onChange,checked }) {
  return (
    <div className="flex items-center gap-x-2">
      <input
        className="cursor-pointer w-4 h-4 form-radio text-primary-900 focus:ring-primary-900"
        type="radio"
        name={name}
        id={id}
        value={value}
        onChange={onChange}
        checked={checked}
      />
      <label htmlFor="OWNER"> {label} </label>
    </div>
  );
}

export default RadioInput;
