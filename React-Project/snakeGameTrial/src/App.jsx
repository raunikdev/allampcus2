import React from "react";
import SnakeGame from "./SnakeGame.jsx";

function App() {
  return (
    <div style={{
      backgroundColor: "#000",
      height: "90vh",
      color: "white",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      justifyContent:"center",
      alignItems:"center"
    }}>
      <h1 style={{ textAlign: "center" }}>🐍 Snake Game</h1>
      <SnakeGame />
    </div>
  );
}

export default App;
