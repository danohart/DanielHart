import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../components/layout';
import { Row, Col, Card } from 'react-bootstrap';
import SEO from '../components/seo';
import YearsOfExperience from '../components/yearsOfExperience';
import { getYearsOfExperience } from '../utils/yearsOfExperience';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTachometerAlt,
  faMobileAlt,
  faChartLine,
  IconDefinition,
} from '@fortawesome/free-solid-svg-icons';
import { GetStaticProps } from 'next';

interface ExpertiseArea {
  title: string;
  description: string;
  icon: IconDefinition;
}

interface AboutPageProps {
  yearsWorked: number;
  expertiseAreas: ExpertiseArea[];
}

export const getStaticProps: GetStaticProps<AboutPageProps> = async () => {
  const yearsWorked = getYearsOfExperience();

  const expertiseAreas: ExpertiseArea[] = [
    {
      title: 'Core Web Vitals & Mobile Revenue',
      description:
        'LCP, CLS, and INP are not abstract scores - they are measurable levers on mobile conversion and ad spend efficiency. I audit, prioritize, and fix the issues that move revenue.',
      icon: faTachometerAlt,
    },
    {
      title: 'Conversion-Focused Frontend Architecture',
      description:
        'Every architectural decision has a performance cost and a business consequence. I build and migrate frontends with checkout conversion and load time as first-class constraints - not afterthoughts.',
      icon: faMobileAlt,
    },
    {
      title: 'Analytics Integrity & Data Layer Ownership',
      description:
        'Broken event tracking means your team optimizes against bad data. I own the full data layer - from client-side pixel health to warehouse reconciliation - so your dashboards reflect what actually happened.',
      icon: faChartLine,
    },
  ];

  return {
    props: {
      yearsWorked,
      expertiseAreas,
    },
    revalidate: 60 * 60 * 24,
  };
};

const About: React.FC<AboutPageProps> = ({ yearsWorked, expertiseAreas }) => {
  return (
    <Layout>
      <SEO
        title="About Daniel Hart | Chicago Web Developer"
        description="Independent Chicago developer with experience in React, eCommerce, WordPress and Craft CMS. See my background and how I work with designers and engineering teams."
      />
      <Row className="mb-5 align-items-center">
        <Col xs={12} md={8}>
          <h1>Hello, I&apos;m Daniel Hart</h1>
          <h2>Chicago-based developer with {yearsWorked}+ years of experience</h2>
          <p className="lead mb-4">
            I run a one-person web development business. When you tell me what
            you need, you’re talking to the person who will write the code.
            I also work alongside agency designers and in-house engineering teams.
          </p>
          <Link className="btn btn-primary mb-4" href="/work/">View case studies</Link>
        </Col>

        <Col xs={12} md={4}>
          <div className="profile-image-container">
            <Image
              src="/daniel hart black and white-hilo.png"
              alt="Daniel Hart, web developer"
              title="Daniel Hart, web developer"
              width={1200}
              height={900}
              className="img-fluid rounded"
            />
          </div>
        </Col>
      </Row>

      <h3 className="mb-3 text-center">Years of Experience in Numbers</h3>
      <YearsOfExperience />

      <Row className="mb-5">
        <Col>
          <h3 className="mb-4">Professional Background</h3>
          <p>
            I’ve worked on everything from subscription storefronts to enterprise
            sites for Grainger and Yum! Brands. At Bump Boxes, I led front-end
            development through the move from WordPress to a custom React storefront.
          </p>
          <p>
            On established projects, I start with the conventions your team uses.
            I can take a Figma design through implementation, testing and deployment,
            then leave the next developer with familiar patterns to follow.
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col xs={12}>
          <h3>Areas of Expertise</h3>
        </Col>
        {expertiseAreas.map((area, index) => (
          <Col xs={12} md={6} key={index} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <div className="icon-wrapper me-3">
                    <FontAwesomeIcon icon={area.icon} size="2x" />
                  </div>
                  <Card.Title className="mb-0">{area.title}</Card.Title>
                </div>
                <Card.Text>{area.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="mb-5 text-center">
        <Col>
          <h3>Have a project or a role in mind?</h3>
          <Link className="btn btn-primary my-3" href="/hire/">Contact me</Link>
          <p><a href="https://www.linkedin.com/in/danohart/" target="_blank" rel="noopener noreferrer">View my LinkedIn profile</a></p>
        </Col>
      </Row>
    </Layout>
  );
};

export default About;