import { useContext } from "react";
import { LocationContext } from "../context/LocationContext";
import "../styles/LocationSelector.css";

function LocationSelector() {
  const { location, setLocation } = useContext(LocationContext);

  return (
    <div className="vilora-location-box">
      <span className="vilora-location-icon">📍</span>

      <select
        className="vilora-location-select"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      >
        <option>Bangalore</option>
        <option>Mumbai</option>
        <option>Delhi</option>
        <option>Pune</option>
        <option>Hyderabad</option>
      </select>
    </div>
  );
}

export default LocationSelector;