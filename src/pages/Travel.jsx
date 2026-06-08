import { useState } from "react";

import travelDeals from "../data/travelData";

import "../styles/Travel.css";

function Travel() {
  const [tripType, setTripType] = useState("Flight");
  const [from, setFrom] = useState("Bangalore");
  const [to, setTo] = useState("Goa");
  const [date, setDate] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    alert(
      `${tripType} search started from ${from} to ${to}`
    );
  };

  return (
    <div className="vilora-travel-page">
      <section className="vilora-travel-hero">
        <div className="vilora-travel-left">
          <span className="vilora-travel-badge">
            ✈️ Vilora Travel
          </span>

          <h1>
            Plan your next journey with Vilora
          </h1>

          <p>
            Discover flights, hotels and holiday packages with smart deals and a smooth booking experience.
          </p>
        </div>

        <form
          className="vilora-travel-search"
          onSubmit={handleSearch}
        >
          <div className="vilora-trip-tabs">
            <button
              type="button"
              className={
                tripType === "Flight"
                  ? "vilora-trip-active"
                  : ""
              }
              onClick={() => setTripType("Flight")}
            >
              ✈️ Flights
            </button>

            <button
              type="button"
              className={
                tripType === "Hotel"
                  ? "vilora-trip-active"
                  : ""
              }
              onClick={() => setTripType("Hotel")}
            >
              🏨 Hotels
            </button>

            <button
              type="button"
              className={
                tripType === "Holiday"
                  ? "vilora-trip-active"
                  : ""
              }
              onClick={() => setTripType("Holiday")}
            >
              🌴 Holidays
            </button>
          </div>

          <label>
            From
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </label>

          <label>
            To
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </label>

          <label>
            Travel Date
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>

          <button type="submit">
            Search {tripType}
          </button>
        </form>
      </section>

      <section className="vilora-travel-benefits">
        <div>
          <h3>✅ Easy Booking</h3>
          <p>Simple and fast travel planning.</p>
        </div>

        <div>
          <h3>💰 Best Deals</h3>
          <p>Affordable travel packages.</p>
        </div>

        <div>
          <h3>🔒 Secure Trips</h3>
          <p>Trusted and safe experience.</p>
        </div>
      </section>

      <section className="vilora-travel-deals">
        <h2>Popular Travel Deals</h2>

        <div className="vilora-travel-grid">
          {travelDeals.map((deal) => (
            <div
              key={deal.id}
              className="vilora-travel-card"
            >
              <img
                src={deal.image}
                alt={deal.destination}
              />

              <div className="vilora-travel-card-body">
                <span>{deal.type}</span>

                <h3>{deal.destination}</h3>

                <p>{deal.duration}</p>

                <div className="vilora-travel-meta">
                  <strong>₹{deal.price}</strong>
                  <small>⭐ {deal.rating}</small>
                </div>

                <button>
                  View Package
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Travel;