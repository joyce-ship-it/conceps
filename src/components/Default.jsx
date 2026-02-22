import React from "react";
import Widgets from "./Widgets";
import Started from "./Started";
import "../css/Default.css";

export default function Default() {
  return (
    <div className=".default">
      <div className="default-div">
        <Widgets />
        <Started />
      </div>
    </div>
  );
}
