import React, { useState } from "react";
import SendOtpForm from "./SendOtpForm";
import CheckOtpForm from "./CheckOtpForm";

function AuthContainer() {
  const [step, setStep] = useState(2);
  const renderStep = () => {
    switch (step) {
      case 1:
        return <SendOtpForm setStep={setStep} />;

      case 2:
        return <CheckOtpForm />;
      default:
        return null;
    }
  };
  return <div className="w-full sm:max-w-sm">{renderStep()}</div>;
}

export default AuthContainer;
