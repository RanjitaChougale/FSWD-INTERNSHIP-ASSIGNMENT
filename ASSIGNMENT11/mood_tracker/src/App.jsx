import { useState } from "react";
import "./App.css";

function App() {

  const [mood, setMood] = useState("");

  const getMoodData = () => {
    switch (mood) {
      case "Happy":
        return {
          text: "You are Happy 😊",
          color: "#ffe066"
        };
      case "Sad":
        return {
          text: "You are Sad 😢",
          color: "#74c0fc"
        };
      case "Angry":
        return {
          text: "You are Angry 😡",
          color: "#ff6b6b"
        };
      default:
        return {
          text: "Select your mood",
          color: "#f1f3f5"
        };
    }
  };

  const moodData = getMoodData();

  return (
    <div className="app" style={{ backgroundColor: moodData.color }}>
      
      <h1>Mood Tracker</h1>

      <h2>{moodData.text}</h2>

      <div className="buttons">
        <button onClick={() => setMood("Happy")}>😊 Happy</button>
        <button onClick={() => setMood("Sad")}>😢 Sad</button>
        <button onClick={() => setMood("Angry")}>😡 Angry</button>
      </div>

    </div>
  );
}

export default App;