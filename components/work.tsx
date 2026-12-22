import React from 'react';
import { Row, Col, Badge } from 'react-bootstrap';
import Link from 'next/link';
import Image from 'next/image';

export interface WorkItem {
  title: string;
  description: string;
  image: string;
  caseStudy?: string;
  url?: string;
  tags: string[];
}

interface WorkProps {
  pages: WorkItem[];
}

const Work: React.FC<WorkProps> = ({ pages }) => {
  return (
    <Row className="card-wrapper">
      {pages.map((page) => (
        <Col xs={12} sm={12} md={12} lg={12} key={page.title}>
          <div className="card">
            <h2>{page.title}</h2>
            <Row>
              <Col xs={12} sm={12} md={6} lg={6} className="card-image">
                <Image
                  width={600}
                  height={400}
                  src={page.image}
                  alt={page.title}
                  sizes="(max-width: 767px) 100vw, 50vw"
                />
                {(page.caseStudy || page.url) && (
                  <Row className="card-button mt-3 mt-md-4">
                    <Col className='d-flex justify-content-center'>
                      {page.caseStudy ? (
                        <Link className="btn btn-primary btn-lg" href={page.caseStudy}
                          aria-label={`View case study for ${page.title}`}>
                          View Case Study
                        </Link>
                      ) : (
                        <a className="btn btn-primary btn-lg" href={page.url}
                          target="_blank" rel="noopener noreferrer">
                          View Project
                        </a>
                      )}
                    </Col>
                  </Row>
                )}
              </Col>
              <Col xs={12} sm={12} md={6} lg={6}>
                <div
                  className="card-description"
                  dangerouslySetInnerHTML={{ __html: page.description }}
                ></div>
                <Row>
                  <Col>
                    <p className="case-study-tags-label">Stack</p>
                    {page.tags.map((tag, index) => (
                      <Badge bg="primary" key={`${page.title}-${tag}-${index}`}>
                        {tag}
                      </Badge>
                    ))}
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>
        </Col>
      ))}
    </Row>
  );
};

export default Work;