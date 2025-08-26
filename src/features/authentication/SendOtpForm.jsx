import TextField from "../../ui/TextField";
import Loading from "../../ui/Loading";

function SendOtpForm({
  // phoneNumber,
  // onChange = { onChange },
  onSubmit,
  isSendingOtp,
  register
}) {
  return (
    <div>
      <form className="space-y-4" onSubmit={onSubmit}>
        <TextField
          label="شماره موبایل"
          name="phoneNumber"
          // value={phoneNumber}
          // onChange={onChange}
          register={register}
        />
        {isSendingOtp ? (
          <Loading />
        ) : (
          <button className="btn btn--primary w-full" type="submit">
            ارسال کد تایید
          </button>
        )}
      </form>
    </div>
  );
}

export default SendOtpForm;
