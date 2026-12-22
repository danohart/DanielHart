import Link from 'next/link';
import { Row, Col } from 'react-bootstrap';

const services = [
  ['Custom websites', 'From your first business website to a custom React storefront, I’ll take your project from design through launch.', '/hire/', 'Plan a new site'],
  ['Ongoing development', 'Have a site already? I can work from your designer’s Figma files, build new features and support your team every month.', '/services/ongoing-website-development/', 'Explore ongoing support'],
  ['Website audits', 'Bring me a URL. In a 30-minute screen share, we’ll find what’s slowing visitors down. You’ll get a written list of fixes.', '/audit/', 'See the $198 audit'],
];

export default function Benefits() {
  return (
    <section className="home-block">
      <p className="kicker">Services</p>
      <h2>How can I help?</h2>
      <Row className="g-4">
        {services.map(([title, description, href, action]) => (
          <Col key={href} lg={4}>
            <Link className="service-link" href={href}>
              <h3>{title}</h3>
              <p>{description}</p>
              <strong>{action} <span aria-hidden="true">→</span></strong>
            </Link>
          </Col>
        ))}
      </Row>
      <p className="mt-4"><Link className="text-action" href="/services/">All services <span aria-hidden="true">→</span></Link></p>
    </section>
  );
}
