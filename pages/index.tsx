import Arrow from '../components/arrow';
import { contractCards } from '../content/contracts';
import React from 'react';
import Link from 'next/link';
import Layout from '../components/layout';
import { Row, Col } from 'react-bootstrap';
import Header from '../components/header';
import Validators from '../components/validators';
import Benefits from '../components/benefits';
import Image from 'next/image';
import SEO from '../components/seo';
const Home = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Daniel Hart',
    jobTitle: 'Senior Front-End Developer',
    description:
      'Ongoing website development, custom React and eCommerce work for agencies and in-house teams.',
    url: 'https://danielhart.co',
    knowsAbout: [
      'React',
      'Accessibility',
      'WordPress',
      'Craft CMS',
      'Technical SEO',
      'eCommerce',
      'Core Web Vitals',
      'Frontend Performance',
      'Analytics Reliability',
      'Platform Migration',
      'Subscription Architecture',
    ],
  };

  return (
    <Layout>
      <SEO
        title="Daniel Hart | Senior Front-End Developer in Chicago"
        absoluteTitle
        description="Chicago-based freelance developer for custom React sites, eCommerce and ongoing WordPress and Craft CMS support. Available for agency and in-house retainers."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />
      <Validators />
      <Benefits />
      <section className="home-block">
        <p className="kicker">Selected work</p>
        <h2>Recent projects</h2>
        <Row className="g-4">
          {contractCards.slice(0, 2).map(project => (
            <Col key={project.title} md={6}>
              <Link className="project-link" href={project.caseStudy}>
                <Image width={600} height={400} src={project.image} alt=""
                  sizes="(max-width: 767px) 100vw, 50vw" />
                <h3>{project.title} <Arrow /></h3>
                <p>{project.tags.join(' · ')}</p>
              </Link>
            </Col>
          ))}
        </Row>
        <Link className="text-action" href="/work/">View all work <span aria-hidden="true">→</span></Link>
      </section>
      <section className="home-block">
        <p className="kicker">Work with me</p>
        <h2>What’s on your list?</h2>
        <p>Tell me about the site you want to launch or the first thing you’d change on your current one.</p>
        <Link className="btn btn-primary" href="/hire/">Start a conversation <Arrow /></Link>
        <p className="mt-4">Hiring for your team? <Link href="/about/">Explore my experience</Link> or{' '}
          <a href="https://www.linkedin.com/in/danohart/">connect on LinkedIn</a>.</p>
      </section>
    </Layout>
  );
};

export default Home;
