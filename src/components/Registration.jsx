import React from "react";
import "../css/Registration.css";
import Button from "./Button";
export default function Registration({ close }) {
  function onSubmit(e) {
    e.preventDefault();
    close();
  }
  return (
    <form className="reg-form" onSubmit={onSubmit}>
      <div className="reg-div">
        <div className="reg-input--container">
          <label htmlFor="fullname">Full Name*</label>
          <input
            id="fullname"
            name="fullname"
            type="text"
            placeholder="Full Name*"
          />
        </div>
        <div className="reg-input--container">
          <label htmlFor="email">Email Address*</label>
          <input
            id="email"
            type="text"
            name="email"
            placeholder="Email Address*"
          />
        </div>
      </div>
      <div className="reg-div">
        <div className="reg-input--container">
          <label htmlFor="contact">Contact Number*</label>
          <input
            id="contact"
            name="contact"
            type="text"
            placeholder="Contact Number*"
          />
        </div>
        <div className="reg-input--container">
          <label htmlFor="department">Department*</label>
          <input
            id="department"
            type="text"
            name="department"
            placeholder="Department"
          />
        </div>
      </div>
      <div className="reg-div">
        <div className="reg-input--container">
          <label htmlFor="state">State*</label>
          <input
            id="state"
            name="state"
            type="text"
            placeholder="State*"
            list="states"
          />
          <datalist id="states">
            <option value="Kerala" />
            <option value="Tamil Nadu" />
            <option value="Mizoram" />
            <option value="Maharashtra" />
          </datalist>
        </div>
        <div className="reg-input--container">
          <label htmlFor="city">City*</label>
          <input
            id="city"
            type="text"
            name="city"
            placeholder="City*"
            list="cities"
          />
          <datalist id="cities">
            <option value="Kovai" />
            <option value="Madurai" />
            <option value="Agra" />
            <option value="Chennai" />
          </datalist>
        </div>
      </div>
      <div className="reg-input--container">
        <label htmlFor="address">Address</label>
        <input
          id="address"
          type="textarea"
          name="address"
          placeholder="Address"
        />
      </div>
      <div className="reg-radio-container">
        <label>Gender</label>
        <div className="reg-radio">
          <div>
            <input type="radio" id="male" name="gender" value="male" />
            <label htmlFor="male">Male</label>
          </div>

          <div>
            <input type="radio" id="female" name="gender" value="female" />
            <label htmlFor="female">Female</label>
          </div>
        </div>
      </div>
      <div className="reg-check-container">
        <span>Years of Experience</span>
        <div className="check-div">
          <input type="checkbox" name="one" id="one" />
          <label htmlFor="one">1 year</label>
        </div>
        <div className="check-div">
          <input type="checkbox" name="two" id="two" />
          <label htmlFor="two">2+ year</label>
        </div>
        <div className="check-div">
          <input type="checkbox" name="four" id="four" />
          <label htmlFor="four">4+ year</label>
        </div>
      </div>
      <Button type={"submit"} className={"reg-button"}>
        Submit
      </Button>
    </form>
  );
}
