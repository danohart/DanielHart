import Link from 'next/link';
import { contractCards } from '../../content/contracts';
import Layout from '../../components/layout';
import Work from '../../components/work';
import SEO from '../../components/seo';
import { workContent } from '../../content/work';
import { GetStaticProps } from 'next';
import { WorkItem } from '../../components/work';

interface WorkPageProps {
  portfolioItems: WorkItem[];
}

export const getStaticProps: GetStaticProps<WorkPageProps> = async () => {
  return {
    props: {
      portfolioItems: workContent.sites,
    },
    revalidate: 60 * 60 * 24,
  };
};

const WorkPage: React.FC<WorkPageProps> = ({ portfolioItems }) => {
  return (
    <Layout>
      <SEO
        title="Contract Development & Case Studies"
        description="Explore Daniel Hart’s WordPress, Craft CMS and NPR Grove development work, from Figma components and technical SEO to eCommerce migrations."
      />
      <h1>Recent Contract Work</h1>
      <p className="lead mb-4">
        I usually work as the sole developer alongside the designer assigned to
        each client. I take their Figma files, learn how the existing site works
        and build components that fit the codebase and the way editors publish.
      </p>
      <p><Link href="/services/ongoing-website-development/">How I work on an ongoing retainer</Link></p>
      <Work pages={contractCards} />
      <h2 className="mt-5">More Case Studies</h2>
      <Work pages={portfolioItems} />
    </Layout>
  );
};

export default WorkPage;