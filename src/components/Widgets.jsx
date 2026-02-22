import React from "react";
import linkedinIcon from "../assets/linkedin.png";
import youtubeIcon from "../assets/youtube.png";
import tiktok from "../assets/tiktok.png";
import instagram from "../assets/instagram.png";
import "../css/Widgets.css";

export default function Widgets() {
  return (
    <div className="widget-container">
      <div className="widget">
        <img src={linkedinIcon} alt="icon" />
        <div className="widget-span">
          <span className="w-value">9.3k</span>
          <span className="w-text">Amazing mates</span>
        </div>
      </div>

      <div className="widget">
        <img src={youtubeIcon} alt="youtube icon" />
        <div className="widget-span">
          <span className="w-value">24k</span>
          <span className="w-text">Lessons Views</span>
        </div>
      </div>

      <div className="widget">
        <img src={instagram} alt="instagram icon" />
        <div className="widget-span">
          <span className="w-value">608</span>
          <span className="w-text">New subscribers</span>
        </div>
      </div>

      <div className="widget">
        <img src={tiktok} alt="tiktok icon" />
        <div className="widget-span">
          <span className="w-value">2.5k</span>
          <span className="w-text">Stream audience</span>
        </div>
      </div>
    </div>
  );
}
