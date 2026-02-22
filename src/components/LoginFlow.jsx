import React from "react";
import SignIn from "./SignIn";
import SignUp from "./SignUp";
import VerifyOTP from "./VerifyOTP";
import Registration from "./Registration";
import "../css/LoginFlow.css";

export default function LoginFlow({ displayDash }) {
  const [showSignIn, setShowSignIn] = React.useState(true);
  const [showSignUp, setShowSignUp] = React.useState(false);
  const [isSignedIn, setIsSignedIn] = React.useState(false);
  const [isVerified, setIsVerified] = React.useState(false);

  function onVerified() {
    setIsSignedIn(false);
    setIsVerified(true);
  }
  function onSignedIn(event) {
    event.preventDefault();
    setIsSignedIn(true);
    setShowSignIn(false);
    setShowSignUp(false);
  }
  function toggle() {
    setShowSignIn((prev) => !prev);
    setShowSignUp((prev) => !prev);
  }
  function closeRegistration() {
    setIsVerified(false);
    displayDash();
  }

  return (
    <div className="container">
      {showSignIn && <SignIn toggle={toggle} signIn={onSignedIn} />}
      {showSignUp && <SignUp toggle={toggle} signIn={onSignedIn} />}
      {isSignedIn && <VerifyOTP onVerify={onVerified} />}
      {isVerified && <Registration close={closeRegistration} />}
    </div>
  );
}
