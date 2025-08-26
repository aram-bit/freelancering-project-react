import { useMutation } from "@tanstack/react-query";
import { completeProfile } from "../../services/authService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import TextFieldV2 from "../../ui/TextField-v2";
import { useForm } from "react-hook-form";
import RadioInputV2 from "../../ui/RadioInputV2";

function CompleteProfileV2() {
  const navigate = useNavigate();
  const {
    register,
    formState: { errors },
    handleSubmit,
    watch,
  } = useForm();
  const { data, error, isPending, mutateAsync } = useMutation({
    mutationFn: completeProfile,
  });
  const onSubmit = async (data) => {
    try {
      const { user, message } = await mutateAsync(data);
      toast.success(message);
      if (user.status !== 2) {
        navigate("/");
        toast("پروفایل شما در انتظار تایید است.", { icon: "🫰" });
        return;
      }
      if (user.role === "OWNER") return navigate("/owner");
      if (user.role === "FREELANCER") return navigate("/freelancer");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };
  return (
    <div className="flex justify-center pt-10">
      <div className="w-full sm:max-w-sm ">
        <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
          <TextFieldV2
            label="نام و نام خانوادگی"
            name="name"
            register={register}
            required
            validationSchema={{
              required: "مشخصات الزامیست!",
              minLength: {
                value: 10,
                message: "حداقل باید 10 کاراکتر باشد!",
              },
            }}
            errors={errors}
          />
          <TextFieldV2
            label="ایمیل"
            name="email"
            register={register}
            required
            validationSchema={{
              required: "ایمیل الزامیست",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "فرمت ایمیل صحیح نیست",
              },
            }}
            errors={errors}
          />
          <div className="flex flex-wrap items-center justify-center gap-x-8 text-secondary-600">
            <RadioInputV2
              value="OWNER"
              name="role"
              id="OWNER"
              label="کارفرما"
              watch={watch}
              register={register}
              validationSchema={{ required: "انتخاب نقش ضروریست" }}
            />
            <RadioInputV2
              value="FREELANCER"
              name="role"
              id="FREELANCER"
              label="فریلنسر"
              register={register}
              validationSchema={{ required: "انتخاب نقش ضروریست" }}
              watch={watch}
            />
            {errors && errors["role"] && (
              <span className="text-error block text-sm mb-2 flex-1">
                {errors["role"]?.message}
              </span>
            )}
          </div>
          <button className="btn btn--primary w-full" type="submit">
            تایید
          </button>
        </form>
      </div>
    </div>
  );
}

export default CompleteProfileV2;
