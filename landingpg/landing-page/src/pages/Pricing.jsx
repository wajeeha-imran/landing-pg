//import "./Pricing.css";

export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "$19/month"
    },
    {
      name: "Pro",
      price: "$49/month"
    },
    {
      name: "Enterprise",
      price: "$99/month"
    }
  ];

  return (
    <section className="pricing">
      <h1>Pricing Plans</h1>

      <div className="price-cards">
        {plans.map((plan, index) => (
          <div className="price-card" key={index}>
            <h2>{plan.name}</h2>
            <h3>{plan.price}</h3>

            <button>Choose Plan</button>
          </div>
        ))}
      </div>
    </section>
  );
}