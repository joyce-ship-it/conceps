import React from "react";
import Sidebar from "./Sidebar";
import "../css/Dashboard.css";
import Default from "./Default";
import TeamTable from "./Table";

export default function Dashboard() {
  const [openSidebar, setOpenSidebar] = React.useState(false);
  const [showDash, setShowDash] = React.useState(true);
  const [showTable, setShowTable] = React.useState(false);

  function openSide() {
    setOpenSidebar(true);
  }
  function closeSide() {
    setOpenSidebar(false);
  }
  function showDashFun() {
    console.log("dash");
    setShowDash(true);
    setShowTable(false);
  }
  function showTableFun() {
    setShowTable(true);
    setShowDash(false);
  }
  return (
    <div className="dashboard">
      <button className="open-sidebar" onClick={openSide}>
        Open Sidebar
      </button>
      <Sidebar
        openSidebar={openSidebar}
        closeSide={closeSide}
        showDash={showDashFun}
        showTable={showTableFun}
      />
      {showDash && <Default />}
      {showTable && <TeamTable />}
    </div>
  );
}
