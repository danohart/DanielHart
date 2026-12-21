import { contractCards } from '../content/contracts';
import React from 'react';
import Link from 'next/link';
import Layout from '../components/layout';
import { Row, Col, Button } from 'react-bootstrap';
import Header from '../components/header';
import Validators from '../components/validators';
import Benefits from '../components/benefits';
import Work from '../components/work';
import SEO from '../components/seo';
import { workContent } from '../content/work';
import { GetStaticProps } from 'next';

interface HomePageProps {
  featuredWork: typeof workContent.sites;
}

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  return {
    props: {
      featuredWork: workContent.sites,
    },
    revalidate: 60 * 60 * 24 * 7,
  };
};

const Home: React.FC<HomePageProps> = ({ featuredWork }) => {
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

  const CTA = (
    <Row>
      <Col className="text-center m-4">
        <h3>Looking for a developer you can work with every month?</h3>
        <Button variant="primary" size="lg">
          <Link href="/hire">Start the Conversation</Link>
        </Button>
      </Col>
    </Row>
  );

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
      {CTA}
      <Benefits />
      <p className="text-center"><Link href="/services/">Explore my services</Link> · <Link href="/audit/">Get a store audit</Link></p>
      <h2>Recent Contract Work</h2>
      <p className="lead">
        I’m often the sole developer on a client project. I follow the conventions
        already in place so the next developer can find and extend my work.
      </p>
      <Work pages={contractCards.slice(0, 2)} />
      <p className="text-center my-4">
        <Link href="/work/" className="btn btn-primary btn-lg">View All Work</Link>
      </p>
      <Work pages={featuredWork} />
      {CTA}
    </Layout>
  );
};

export default Home;