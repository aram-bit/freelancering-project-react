import React from "react";
import CompleteProfileForm from "../authentication/CompleteProfileForm";
import CompleteProfileV2 from "../authentication/CompleteProfileV2";

function CompleteProfile() {
  return (
    <div className="container xl:max-w-screen-xl">
      <div>
        {/* <CompleteProfileForm /> */}
        <CompleteProfileV2/>
      </div>
    </div>
  );
}

export default CompleteProfile;
