import React from "react";
import InputChecker from "./components/InputChecker";
import UserProfile from "./components/UserProfile";
import Welcome from "./components/Welcome";

function App() {
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Demo React với useState</h2>
      <InputChecker />

      <h2 style={{ textAlign: "center" }}>Demo Form với useState</h2>
      <UserProfile />

      <Welcome />
    </div>
  );
}

export default App;
