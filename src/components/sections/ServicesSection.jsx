import './ServicesSection.css';

const services = [
  {
    id: '01',
    title: 'The Standard',
    description: '6 Hours of Coverage. Online Gallery. High-Res Images.',
    price: '$2,500'
  },
  {
    id: '02',
    title: 'The Deluxe',
    description: '8 Hours of Coverage. 2 Photographers. Online Gallery. High-Res Images. Engagement Session.',
    price: '$3,800'
  },
  {
    id: '03',
    title: 'The Ultimate',
    description: 'Full Day Coverage. 2 Photographers. Premium Heirloom Album. Engagement Session.',
    price: '$5,200'
  }
];

function ServiceCard({ service }) {
  return (
    <div className="pricing-card">
      <div className="pricing-info">
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
      <div className="pricing-price">{service.price}</div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        
        <div className="services-header">
          <span className="subtitle">Pricing & Packages</span>
          <h2 className="title-xl" style={{ fontSize: '3rem', marginBottom: '3rem' }}>Investment</h2>
        </div>

        <div className="pricing-list">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

      </div>
    </section>
  );
}
