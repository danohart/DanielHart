import Link from 'next/link';
import { Row, Col } from 'react-bootstrap';

const pathways = [
  {
    title: 'Build a new website',
    detail: 'Custom sites, React applications and online stores.',
    href: '/hire/',
    icon: 'M3 4h26v24H3zM3 11h26M8 7.5h.1M12 7.5h.1M16 15v9m-4.5-4.5h9',
  },
  {
    title: 'Improve your existing site',
    detail: 'New features, fixes and ongoing monthly support.',
    href: '/services/ongoing-website-development/',
    icon: 'M4 8h5m6 0h13M4 24h13m6 0h5M4 16h15m6 0h3 M15 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M25 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0M23 24a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  },
  {
    title: 'Add a developer to your team',
    detail: 'Senior front-end help for agencies and in-house teams.',
    href: '/about/',
    icon: 'M15 10a5 5 0 1 1-10 0 5 5 0 1 1 10 0M2 27v-2a8 7 0 0 1 16 0v2M20 6a5 5 0 0 1 0 9M21 18q9 0 9 9',
  },
  {
    title: 'Get a second opinion',
    detail: 'A 30-minute website audit with a written action list.',
    href: '/audit/',
    icon: 'M23 14a10 10 0 1 1-20 0 10 10 0 1 1 20 0M20 21l9 9M9 14l3 3 5-6',
  },
];

export default function Header() {
  return (
    <header className="intro">
      <Row className="align-items-center">
        <Col lg={6}>
          <p className="kicker">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M20 9c0 6-8 13-8 13S4 15 4 9a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="9" r="2.7" />
            </svg>
            Chicago-based web developer
          </p>
          <h1>
            Hi, I’m Daniel.
            <br />I build <span>websites.</span>
          </h1>
          <p className="intro-copy">
            I help businesses and agencies launch new websites and keep
            existing ones running. From the first call through launch, you
            work directly with me.
          </p>
          <div className="d-flex flex-wrap align-items-center gap-2 gap-sm-3">
            <Link className="btn btn-primary" href="/hire/">
              Start a project
            </Link>
            <Link className="btn btn-secondary inverse" href="/work/">
              See my work
            </Link>
          </div>
        </Col>
        <Col lg={6}>
          <nav className="pathways" aria-labelledby="pathways-heading">
            <h2 className="kicker" id="pathways-heading">What brings you here?</h2>
            {pathways.map(({ title, detail, href, icon }) => (
              <Link key={href} href={href}>
                <svg aria-hidden="true" viewBox="0 0 32 32" fill="none"
                  stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon} />
                </svg>
                <span><strong>{title}</strong>{detail}</span>
              </Link>
            ))}
          </nav>
        </Col>
      </Row>
    </header>
  );
}
