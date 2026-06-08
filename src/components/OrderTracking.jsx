import "../styles/OrderTracking.css";

function OrderTracking({ status }) {
  const steps = [
    {
      label: "Ordered",
      icon: "✅",
    },
    {
      label: "Packed",
      icon: "📦",
    },
    {
      label: "Shipped",
      icon: "🚚",
    },
    {
      label: "Out For Delivery",
      icon: "📍",
    },
    {
      label: "Delivered",
      icon: "🎉",
    },
  ];

  const statusIndex = steps.findIndex(
    (step) => step.label === status
  );

  const activeIndex =
    statusIndex === -1 ? 0 : statusIndex;

  return (
    <div className="vilora-tracking-wrapper">
      {steps.map((step, index) => (
        <div
          key={step.label}
          className={
            index <= activeIndex
              ? "vilora-tracking-step vilora-tracking-active"
              : "vilora-tracking-step"
          }
        >
          <div className="vilora-tracking-icon">
            {step.icon}
          </div>

          <p>{step.label}</p>

          {index < steps.length - 1 && (
            <span className="vilora-tracking-line"></span>
          )}
        </div>
      ))}
    </div>
  );
}

export default OrderTracking;