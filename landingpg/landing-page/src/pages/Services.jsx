//import "./Services.css";

export default function Services() {
  const services = [
    {
      title: "Web Design",
      desc: "Beautiful responsive designs."
    },
    {
      title: "Development",
      desc: "Fast and scalable applications."
    },
    {
      title: "SEO",
      desc: "Rank higher on search engines."
    }
  ];

  return (
    <section className="services">
      <h1>Our Services</h1>

      <div className="cards">
        {services.map((service, index) => (
          <div className="card" key={index}>
            <h2>{service.title}</h2>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}