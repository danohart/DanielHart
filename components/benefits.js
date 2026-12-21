import React from 'react';
import Image from 'next/image';
import { Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBarcode,
  faCodeBranch,
  faCode,
} from '@fortawesome/free-solid-svg-icons';

const benefitsIcon = (icon) => (
  <Row>
    <Col>
      <div className="benefits-icon">
        <div className="icon-background">
          <FontAwesomeIcon icon={icon} />
        </div>
      </div>
    </Col>
  </Row>
);

const Benefits = () => (
  <Row className="benefits">
    <Col xs={12} sm={12} md={4} lg={4} className="benefits-card">
      <Row>
        <Col>
          <Image
            src="/mobile.jpg"
            alt="Mobile Design Development Online"
            width="300"
            height="300"
          />
        </Col>
      </Row>
      {/* {benefitsIcon(faBarcode)} */}
      <Col className="benefits-description">
        <h3>From Figma to Code</h3>
        <p>
          I build custom React sites and reusable components that stay true
          to the design across screen sizes.
        </p>
      </Col>
    </Col>
    <Col xs={12} sm={12} md={4} lg={4} className="benefits-card">
      <Row>
        <Col>
          <Image
            src="/data.jpg"
            alt="Analytics data integrity"
            width="300"
            height="300"
          />
        </Col>
      </Row>
      {/* {benefitsIcon(faCodeBranch)} */}
      <Col className="benefits-description">
        <h3>Website Audits</h3>
        <p>
          I check accessibility, speed and how search engines and AI crawlers
          read your content. You get a prioritized list of fixes.
        </p>
      </Col>
    </Col>
    <Col xs={12} sm={12} md={4} lg={4} className="benefits-card">
      <Row>
        <Col>
          <Image
            src="/speed.jpg"
            alt="Tech debt elimination"
            width="300"
            height="300"
          />
        </Col>
      </Row>
      {/* {benefitsIcon(faCode)} */}
      <Col className="benefits-description">
        <h3>eCommerce Development</h3>
        <p>
          I improve product pages and mobile checkouts, then check that
          analytics capture the steps shoppers take.
        </p>
      </Col>
    </Col>
  </Row>
);

export default Benefits;
