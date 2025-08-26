import React from "react";
import { useForm } from "react-hook-form";
import TextField from "../../ui/TextField";
import TextFieldV2 from "../../ui/TextField-v2";
import RHFSelect from "../../ui/RHFSelect";

function CreateProjectForm() {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();
  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <div>
      <form className="space-y-8 p-6" onSubmit={handleSubmit(onSubmit)}>
        <TextFieldV2
          label="عنوان پروژه"
          name="title"
          register={register}
          required
          validationSchema={{
            required: "عنوان پروژه الزامیست!",
            minLength: {
              value: 10,
              message: "عنوان پروژه حداقل باید 10 کاراکتر باشد!",
            },
          }}
          errors={errors}
        />
        <TextFieldV2
          label="توضیحات"
          name="description"
          register={register}
          required
          validationSchema={{
            required: "توضیحات پروژه الزامیست!",
            minLength: {
              value: 15,
              message: "حداقل 15 کاراکتر را وارد کنید",
            },
          }}
          errors={errors}
        />
        <TextFieldV2
          label="بودجه"
          name="budget"
          type="number"
          register={register}
          required
          validationSchema={{
            required: "بودجه ضروری است",
          }}
          errors={errors}
        />
        <RHFSelect
          label="دسته بندی"
          name="category"
          register={register}
          required
          options={[]}
        />
        <button className="btn btn--primary w-full" type="submit">
          تایید
        </button>
      </form>
    </div>
  );
}

export default CreateProjectForm;
