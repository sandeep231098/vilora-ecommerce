import "../styles/TrustHighlights.css";

function TrustHighlights() {
  return (
    <section className="vilora-trust-highlights">
      <div className="vilora-trust-card">
        <span>🚚</span>
        <h3>Fast Delivery</h3>
        <p>Quick delivery across major cities.</p>
      </div>

      <div className="vilora-trust-card">
        <span>🔐</span>
        <h3>Secure Payments</h3>
        <p>Safe checkout with trusted payment options.</p>
      </div>

      <div className="vilora-trust-card">
        <span>↩️</span>
        <h3>Easy Returns</h3>
        <p>Simple return process for selected products.</p>
      </div>

      <div className="vilora-trust-card">
        <span>🎟️</span>
        <h3>Best Offers</h3>
        <p>Coupons and smart discounts every day.</p>
      </div>
    </section>
  );
}

export default TrustHighlights;