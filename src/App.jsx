import "./App.css";
import React from "react";
import LoginFlow from "./components/LoginFlow";
import Dashboard from "./components/Dashboard";

function App() {
  const [showDashboard, setShowDashboard] = React.useState(false);
  function displayDash() {
    console.log(888);
    setShowDashboard(true);
  }
  return (
    <>
      {!showDashboard && <LoginFlow displayDash={displayDash} />}
      {showDashboard && <Dashboard />}
    </>
  );
}

export default App;
