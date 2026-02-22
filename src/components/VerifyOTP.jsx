import React from "react";
import Button from "./Button";
import smartphoneSvg from "../assets/smartphone.svg";
import "../css/VerifyOTP.css";
import OTPInput from "./OTPInput";

export default function VerifyOTP({ onVerify }) {
  return (
    <main>
      <div className="img--container">
        <img src={smartphoneSvg} alt="smartphone svg" />
      </div>
      <h2>Verify your phone</h2>
      <div className="verify--code">
        <span>Enter the verification code we sent to</span>
        <span>******7859</span>
      </div>
      <div className="otp--div">
        {/* otp */}
        <OTPInput />
        <div className="otp-info">
          <span>Didn’t receive a code?(37s) </span>
          <span className="resend">Resend</span>
        </div>
      </div>
      <Button className="continue" onClick={onVerify}>
        Continue
      </Button>
    </main>
  );
}
