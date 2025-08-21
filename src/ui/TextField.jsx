import React from "react";

function TextField({label,name,value,onChange}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block">
        {label}
      </label>
      <input
        type="text"
        className="textField__input"
        id={name}
        value={value}
        onChange={onChange}
        autoComplete="off"
        name={name}
      />
    </div>
  );
}

export default TextField;
