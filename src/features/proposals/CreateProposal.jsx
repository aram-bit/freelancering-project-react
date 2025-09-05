import React from "react";
import { useForm } from "react-hook-form";
import TextFieldV2 from "../../ui/TextField-v2";
import Loading from "../../ui/Loading";
import { Button } from "@headlessui/react";
import useCreateProposal from "./useCreateProposal";
function CreateProposal({ onClose, projectId }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { isCreating, createProposal } = useCreateProposal();
  const onSubmit = (data) => {
    createProposal({ ...data, projectId }, { onSuccess: onClose() });
  };
  return (
    <div>
      <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
        <TextFieldV2
          label="توضیحات"
          name="description"
          register={register}
          required
          validationSchema={{
            required: "توضیحات پروژه الزامیست!",
            minLength: {
              value: 10,
              message: "عنوان پروژه حداقل باید 10 کاراکتر باشد!",
            },
          }}
          errors={errors}
        />
        <TextFieldV2
          label="قیمت"
          name="price"
          type="number"
          register={register}
          required
          validationSchema={{
            required: "قیمت پروژه الزامیست!",
          }}
          errors={errors}
        />
        <TextFieldV2
          label="مدت زمان"
          name="duration"
          type="number"
          register={register}
          required
          validationSchema={{
            required: "مدت زمان پروژه الزامیست!",
          }}
          errors={errors}
        />
        <div className="!mt-8">
          {1 ? (
            <Loading />
          ) : (
            <button type="submit" className="btn btn--primary w-full">
              تایید
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default CreateProposal;
