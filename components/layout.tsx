import React, { useEffect, ReactNode } from 'react';
import ReactGA from 'react-ga4';
import { Container, Row, Col } from 'react-bootstrap';
import Nav from './nav';
import Footer from './footer';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') {
      ReactGA.initialize('G-B3KBWT41PX');
      ReactGA.send({
        hitType: 'pageview',
        page: window.location.pathname + window.location.search,
      });
    }
  }, []);

  return (
    <>
      <Container>
        <Nav />
        <main>
          <Row>
            <Col>{children}</Col>
          </Row>
        </main>

        <Footer />
      </Container>
    </>
  );
};

export default Layout;