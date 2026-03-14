import React from "react";
import "./Modal.css";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    features: [
      "1,000 requests/day (Groq limit)",
      "Llama 3.3 70B model",
      "Chat history saved",
      "Markdown & code support",
    ],
    current: true,
    cta: "Current Plan",
  },
  {
    name: "Pro",
    price: "₹299",
    period: "per month",
    features: [
      "Higher daily usage priority",
      "Faster response queue",
      "Early access to new features",
      "Priority support",
    ],
    current: false,
    cta: "Coming Soon",
  },
];

const UpgradeModal = ({ onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Upgrade Plan</h2>
          <button className="modal-close" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="modal-body">
          <p className="upgrade-sub">Choose the plan that works for you.</p>
          <div className="plans-grid">
            {plans.map((plan, i) => (
              <div
                className={`plan-card ${plan.current ? "plan-current" : "plan-pro"}`}
                key={i}
              >
                {!plan.current && <div className="plan-tag">Coming Soon</div>}
                <div className="plan-name">{plan.name}</div>
                <div className="plan-price">
                  {plan.price} <span>{plan.period}</span>
                </div>
                <ul className="plan-features">
                  {plan.features.map((f, j) => (
                    <li key={j}>
                      <i className="fa-solid fa-check"></i> {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={
                    plan.current ? "plan-btn-ghost" : "plan-btn-coming"
                  }
                  disabled
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
          <p className="upgrade-note">
            * Free tier limits are set by Groq's API. Groqify does not control
            these limits.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;
