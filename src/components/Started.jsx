import React from "react";
import "../css/Started.css";
import person from "../assets/p1.png";
import card from "../assets/card.png";

export default function Started() {
  return (
    <div className="starter-container">
      <div className="first-container">
        <div className="person-div">
          <img src={person} alt="person" />
          <img src={person} alt="person" className="img-2" />
          <img src={person} alt="person" className="img-3" />
          <img src={person} alt="person" className="img-4" />
        </div>
        <div className="span-contain">
          <span className="span-1">Connect Today & Join</span>
          <span className="span-2">the KeenThemes Network</span>
        </div>
        <div className="started-info">
          Enhance your projects with premium themes and templates. Join the
          KeenThemes community today for top-quality designs and resources.
        </div>
      </div>
      <div className="started-card">
        <img src={card} alt=" card " />
      </div>
    </div>
  );
}
