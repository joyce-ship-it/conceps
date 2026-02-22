import React from "react";
import "../css/Sidebar.css";
import dashImg from "../assets/dashIcon.png";
import rocket from "../assets/rocket.png";
import plus from "../assets/plus.png";
import shop from "../assets/shop.png";
export default function Sidebar({
  openSidebar,
  closeSide,
  showTable,
  showDash,
}) {
  let classes = "sidebar";
  if (!openSidebar) {
    classes = "close";
  }
  return (
    <div className={classes}>
      <span className="conceps">CONCEPS</span>
      <div className="side-dash" onClick={showDash}>
        <img src={dashImg} alt=" dash icon" />
        <span>Dashboards</span>
      </div>
      <div>
        <span className="user">USER</span>
        <div className="list-contain" onClick={showTable}>
          <div className="list-div">
            <img src={rocket} alt="rocket icon" />
            <span>List</span>
          </div>
          <img src={plus} alt="plus icon" />
        </div>
      </div>
      <div>
        <span className="apps">APPS</span>
        <div className="list-contain">
          <div className="list-div">
            <img src={shop} alt="shop icon" />
            <span>Store client</span>
          </div>
          <img src={plus} alt="plus icon" />
        </div>
      </div>
      <button onClick={closeSide}>close</button>
    </div>
  );
}
