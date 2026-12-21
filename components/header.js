import Link from 'next/link';
import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { getYearsOfExperience } from '../utils/yearsOfExperience';

const Header = () => {
  const years = getYearsOfExperience();
  return (
    <Row className="main-header-section">
      <Col xs={12}>
        <header className="main-header">
          <h1>
            <Link href="/">
              Daniel Hart
              <br />
              <div className="header-role">
                Senior front-end developer
                <br />
                for agencies and teams. {years}+&nbsp;years.
              </div>
            </Link>
          </h1>
          <Row>
            <Col
              xs={12}
              md={{ span: 8, offset: 2 }}
              lg={{ span: 8, offset: 2 }}
            >
              <h2>
                I build new websites and pick up where your last developer left off.
              </h2>
              <div className="subtext">
                I work with designers and in-house teams to turn Figma files into
                responsive websites, add features to existing sites and make content
                easier to publish. Need a developer you can come back to each month?
                I offer ongoing support on retainer.
                <Row>
                  <Col>
                    <Link className="btn btn-lg btn-primary" href="/services/ongoing-website-development/">
                      Ongoing Support
                    </Link>
                    <Link className="btn btn-lg btn-secondary inverse" href="/work/">
                      View Case Studies
                    </Link>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </header>
      </Col>
    </Row>
  );
};

export default Header;
