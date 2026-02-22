import React from "react";
import Button from "./Button";
import "../css/SignIn.css";
import googleIcon from "../assets/google.png";
import appleIcon from "../assets/apple-logo.png";

export default function SignUp({ toggle, signIn }) {
  return (
    <form onSubmit={signIn}>
      <h2>Sign Up</h2>
      <div className="firstDiv">
        <span className="lightSpan">Already have an account?</span>
        <a href="#" className="signUp" onClick={toggle}>
          Sign In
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
          {/* <span className="forgot--password">Forgot password?</span> */}
        </div>
        <div className="input--container">
          <label htmlFor="password">Confirm Password</label>
          <input
            type="password"
            id="password"
            placeholder="Re-enter password"
            required
          />
        </div>
      </div>

      <div className="remember--div">
        <input type="checkbox" name="remember" id="remember" />
        <label htmlFor="remember">
          I accept <a href="#">Terms & Conditions</a>
        </label>
      </div>
      <Button className={"signIn"}>Sign In</Button>
    </form>
  );
}
