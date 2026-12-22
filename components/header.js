import Arrow from './arrow';
import Link from 'next/link';
import Image from 'next/image';
import { Row, Col } from 'react-bootstrap';
import { getYearsOfExperience } from '../utils/yearsOfExperience';

export default function Header() {
  return (
    <header className="intro">
      <Row className="align-items-center">
        <Col lg={7}>
          <p className="kicker">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M20 9c0 6-8 13-8 13S4 15 4 9a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="9" r="2.7" />
            </svg>
            Chicago, Illinois
          </p>
          <h1>Hi, I’m Daniel.<br />I build <span>websites.
            <svg viewBox="0 0 360 22" preserveAspectRatio="none" aria-hidden="true">
              <path fill="currentColor" d="M2 17Q146 -8 339 7Q364 10 353 14Q165 6 9 22Z" />
            </svg>
          </span></h1>
          <p className="intro-copy">
            I’m an independent web developer with {getYearsOfExperience()}+ years of experience.
            I help businesses and agencies launch new sites and improve the ones they already have.
          </p>
          <div className="d-flex flex-wrap align-items-center gap-4">
            <Link className="btn btn-primary" href="/hire/">Start a project <Arrow /></Link>
            <Link className="text-action" href="/work/">See my work <span aria-hidden="true">→</span></Link>
          </div>
        </Col>
        <Col lg={5}>
          <figure className="snapshot">
            <Image priority src="/about.jpg" width={600} height={800} sizes="(max-width: 991px) 320px, 420px"
              alt="Daniel Hart at the Belmont L station in Chicago" />
            <figcaption>Belmont Station, Chicago
              <svg viewBox="0 0 100 24" aria-hidden="true">
                {[0, 25, 50, 75].map(x => <path key={x} transform={`translate(${x})`} fill="currentColor" d="M12 0l3 8 8-2-6 6 6 6-8-2-3 8-3-8-8 2 6-6-6-6 8 2Z" />)}
              </svg>
            </figcaption>
            <svg className="rays" viewBox="0 0 90 90" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="8" aria-hidden="true">
              <path d="M10 46L25 6M36 58L74 21M48 80L86 70" />
            </svg>
          </figure>
        </Col>
      </Row>
    </header>
  );
}
