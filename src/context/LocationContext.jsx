import { createContext, useEffect, useState } from "react";

export const LocationContext = createContext();

function LocationProvider({ children }) {
  const [location, setLocation] = useState(() => {
    return localStorage.getItem("deliveryLocation") || "Bangalore";
  });

  useEffect(() => {
    localStorage.setItem("deliveryLocation", location);
  }, [location]);

  return (
    <LocationContext.Provider value={{ location, setLocation }}>
      {children}
    </LocationContext.Provider>
  );
}

export default LocationProvider;