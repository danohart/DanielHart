import Link from 'next/link';
import { Col, Row } from 'react-bootstrap';
import Layout from '../../components/layout';
import SEO from '../../components/seo';

export default function OngoingDevelopment() {
  return (
    <Layout>
      <SEO
        title="Ongoing Website Development & Monthly Retainers | Daniel Hart"
        absoluteTitle
        description="Hire a senior front-end developer for ongoing WordPress, Craft CMS, React and eCommerce work. Monthly retainers, agency support and individual projects."
      />
      <Row>
        <Col lg={{ span: 10, offset: 1 }}>
          <h1>Ongoing Website Development</h1>
          <p className="lead">
            Your designer has a new layout in Figma. Your editors need a better
            way to publish it. Who can take it from there?
          </p>
          <p>
            I work with agencies and in-house teams as their ongoing front-end
            developer. On a monthly retainer, you can bring me the next project
            without having to walk someone new through your site each time.
          </p>
          <Link className="btn btn-primary btn-lg" href="/hire/">Discuss a retainer</Link>

          <h2 className="mt-5">What can we tackle together?</h2>
          <h3>Design and development</h3>
          <p>
            I build custom React sites, improve eCommerce product pages and
            checkout flows, and turn Figma designs into components for WordPress
            and Craft CMS. I pay attention to what happens when a headline wraps,
            a photo lacks a caption or a reader navigates by keyboard.
          </p>
          <p>
            For <Link href="/work/the-equity-fund/">The Equity Fund</Link>, I
            built a gallery that lets editors credit each photo individually.
            At <Link href="/work/coefficient-giving/">Coefficient Giving</Link>,
            I worked out how to keep long footnotes from covering the research
            they explain.
          </p>
          <h3>Website audits and follow-up work</h3>
          <p>
            I review accessibility, performance and publishing workflows to find
            where a site slows people down. For technical SEO and AI search
            visibility (GEO) audits, I check what crawlers can read and how the
            site describes its content. See how I approached
            this for <Link href="/work/waverley-street-foundation/">Waverley Street Foundation</Link>.
          </p>

          <h2 className="mt-5">How I pick up an existing site</h2>
          <p>
            With repository and account access, I can usually start contributing
            on day one. I read the project notes and trace a similar feature
            through the codebase. That tells me where a new component belongs
            and which patterns the next developer will expect to find.
          </p>
          <p>
            I handle local setup, Git, testing, staging and deployment, following
            your team’s review and release procedures. If I spot an improvement
            outside our scope, I put it on a list for you to approve when the
            timing and budget make sense.
          </p>

          <h2 className="mt-5">Questions about working together</h2>
          <h3>Can you work directly with our agency’s designer?</h3>
          <p>
            Yes. I’m often the sole developer on a client project. Your designer
            can walk me through the Figma files and I’ll own the implementation,
            including the details we need to resolve together on smaller screens.
          </p>
          <h3>Do we need a monthly commitment?</h3>
          <p>
            No. A retainer works well if you have a steady stream of updates.
            I also take on hourly work and individual projects. One component
            or a focused audit is a good place to start.
          </p>
          <h3>What should we send first?</h3>
          <p>
            Send your website URL, the first change you have in mind and any
            deadline. If you have a backlog, tell me which item is holding up
            your team.
          </p>
          <Link className="btn btn-primary btn-lg" href="/hire/">Tell me about your site</Link>
        </Col>
      </Row>
    </Layout>
  );
}
