import React, { useState } from "react";

function SendOtpForm() {
  const [phoneNumber, setPhoneNumber] = useState("");
  return (
    <div>
      <form className="space-y-4">
        <div>
          <label htmlFor="phonenumber" className="mb-1">
            شماره موبایل
          </label>
          <input
            type="text"
            className="textField__input"
            id="phonenumber"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </div>
        <button className="btn btn--primary w-full">ارسال کد تایید</button>
      </form>
    </div>
  );
}

export default SendOtpForm;
