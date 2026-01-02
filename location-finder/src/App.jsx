import { useState } from "react";
import "./App.css";

function App() {
  const [location, setLocation] = useState("");

  const findLocation = () => {
    if (!location) {
      alert("Please enter a location");
      return;
    }
    alert(`Searching location for: ${location}`);
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Location Finder</h1>

        <input
          type="text"
          placeholder="Enter location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <button onClick={findLocation}>Find Location</button>
      </div>
    </div>
  );
}

export default App;
