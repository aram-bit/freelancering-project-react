import React from "react";
import RadioInputV2 from "./RadioInputV2";

function RadioInputGroup({ register, watch, configs, errors }) {
  const { options, name, validationSchema = {} } = configs;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-x-8 text-secondary-600">
        {options.map((option) => (
          <RadioInputV2
            key={option.value}
            value={option.value}
            name={name}
            id={option.value}
            label={option.label}
            watch={watch}
            register={register}
            validationSchema={validationSchema}
            errors={errors}
          />
        ))}
        {errors && errors[name] && (
          <span className="text-error block text-sm mb-2 flex-1">
            {errors[name]?.message}
          </span>
        )}
      </div>
    </div>
  );
}

export default RadioInputGroup;
