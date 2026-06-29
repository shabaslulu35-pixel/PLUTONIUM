import "./Pricing.css";

const plans = [
  {
    name: "Hobby",
    nameColor: "#2dd4bf",
    price: "$10",
    btnText: "Buy Hobby",
    features: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    ],
    highlighted: false,
  },
  {
    name: "Freelancer",
    nameColor: "#2dd4bf",
    price: "$20",
    btnText: "Buy Freelancer",
    features: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    nameColor: "#2dd4bf",
    price: "$30",
    btnText: "Buy Enterprise",
    features: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    ],
    highlighted: false,
  },
];

const Pricing = () => {
  return (
    <section className="pricing" id="pricing">
      <h2 className="pricing-title">
        All with <span style={{ color: "#a855f7" }}>affordable</span> and{" "}
        <span style={{ color: "#f472b6" }}>friendly</span> pricing.
      </h2>
      <p className="pricing-sub">
        Plutonium is a <strong>free</strong> template to kickstart your app,
        business, or portfolio. We don't take a single penny.
      </p>
      <div className="pricing-grid">
        {plans.map((plan, i) => (
          <div
            className={`pricing-card ${plan.highlighted ? "highlighted" : ""}`}
            key={i}
          >
            <h3 style={{ color: plan.nameColor }}>{plan.name}</h3>
            <p className="plan-desc">
              All the basics for your {plan.name.toLowerCase()}.
            </p>
            <div className="plan-price">
              {plan.price}<span>/mo</span>
            </div>
            <button className="plan-btn">{plan.btnText}</button>
            <hr className="plan-divider" />
            <p className="whats-included">WHAT'S INCLUDED</p>
            <ul className="plan-features">
              {plan.features.map((f, j) => (
                <li key={j}>
                  <img src="tick.svg" alt="check" className="tick-icon" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;