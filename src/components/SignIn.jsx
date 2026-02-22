import React from "react";
import Button from "./Button";
import "../css/SignIn.css";
import googleIcon from "../assets/google.png";
import appleIcon from "../assets/apple-logo.png";

export default function SignIn({ toggle, signIn }) {
  return (
    <form onSubmit={signIn} className="signIn-form">
      <h2>Sign in</h2>
      <div className="firstDiv">
        <span className="lightSpan">Need an account?</span>
        <a href="#" className="signUp" onClick={toggle}>
          Sign up
        </a>
      </div>

      <div className="buttonContainer">
        <button type="button">
          <span className="icon--container">
            <img src={googleIcon} alt="google icon" />
          </span>
          <span>Use Google</span>
        </button>
        <button type="button">
          <span className="icon--container">
            <img src={appleIcon} alt="apple icon" />
          </span>
          <span>Use Apple</span>
        </button>
      </div>
      <div className="separate">
        <hr />
        <span>OR</span>
      </div>
      <div className="input--parent">
        <div className="input--container">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="email@email.com"
            required
          />
        </div>
        <div className="input--container">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter password"
            required
          />
          <span className="forgot--password">Forgot password?</span>
        </div>
      </div>

      <div className="remember--div">
        <input type="checkbox" name="remember" id="remember" />
        <label htmlFor="remember">Remember me</label>
      </div>
      <Button className={"signIn"} type={"submit"}>
        Sign In
      </Button>
    </form>
  );
}
