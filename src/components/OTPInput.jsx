import React from "react";
import "../css/VerifyOTP.css";

export default function OTPInput({ length = 6 }) {
  const [otp, setOtp] = React.useState(Array(length).fill(""));
  const inputs = React.useRef([]);

  function handleChange(e, index) {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < length - 1) {
      inputs.current[index + 1].focus();
    }
  }
  function handleKeyDown(e, index) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  }

  return (
    <div className="otp--container">
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputs.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
        />
      ))}
    </div>
  );
}
