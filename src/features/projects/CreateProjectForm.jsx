import React, { useState } from "react";
import { useForm } from "react-hook-form";
// import TextField from "../../ui/TextField";
import TextFieldV2 from "../../ui/TextField-v2";
import RHFSelect from "../../ui/RHFSelect";
import { TagsInput } from "react-tag-input-component";
import DatePickerField from "../../ui/DatePickerField";
import useCategories from "../hooks/useCategories";
import useCreateProject from "./useCreateProject";
import Loading from "../../ui/Loading";
import useEditProject from "./useEditProject";
function CreateProjectForm({ onClose, projectToEdit = {} }) {
  const { _id: editId } = projectToEdit;
  const isEditSession = Boolean(editId);
  const {
    title,
    description,
    budget,
    category,
    tags: prevTags,
    deadline,
  } = projectToEdit;
  let editValues = {};
  if (isEditSession) {
    editValues = {
      title,
      description,
      deadline,
      category: category._id,
      budget,
    };
  }
  const [tags, setTags] = useState(prevTags || []);
  const [date, setDate] = useState(new Date(deadline || ""));
  const { categories } = useCategories();
  const { isEditting, editProject } = useEditProject();
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({ defaultValues: editValues });
  const { isCreating, createProject } = useCreateProject();
  const onSubmit = (data) => {
    const newProject = {
      ...data,
      deadline: new Date(date).toISOString(),
      tags,
    };
    if (isEditSession) {
      editProject(
        { id: editId, newProject },
        {
          onSuccess: () => {
            onClose();
            reset();
          },
        }
      );
    } else {
      createProject(newProject, {
        onSuccess: () => {
          onClose();
          reset();
        },
      });
    }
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
          options={categories}
        />
        <div>
          <label className="mb-2 block text-secondary-700">تگ ها</label>
          <TagsInput value={tags} onChange={setTags} name="tags" />
        </div>
        <DatePickerField label="ددلاین" date={date} setDate={setDate} />
        <div className="!mt-8">
          {isCreating ? (
            <Loading />
          ) : (
            <button className="btn btn--primary w-full" type="submit">
              تایید
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default CreateProjectForm;
