import { GetStaticProps, GetStaticPaths } from 'next';
import Layout from '../../components/layout';
import SEO from '../../components/seo';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

import Link from 'next/link';
import Work from '../../components/work';
import { contracts } from '../../content/contracts';

interface CaseStudyProps {
  contentHtml: string;
  title: string;
  description: string;
  client: string;
  date: string;
  technologies: string[];
}

type ContractProps = { project: typeof contracts[number] };

export default function CaseStudy(props: CaseStudyProps | ContractProps) {
  if ('project' in props) return <ContractProject project={props.project} />;
  const { title, description, contentHtml } = props;
  return (
    <Layout>
      <SEO title={title} description={description} />
      <article className="case-study">
        <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
      </article>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const caseStudiesDirectory = path.join(process.cwd(), 'content/case-studies');
  const filenames = fs.readdirSync(caseStudiesDirectory);
  
  const paths = filenames.map(filename => {
    return {
      params: {
        slug: filename.replace(/\.md$/, ''),
      },
    };
  });
  
  return {
    paths: [...paths, ...contracts.map(({ slug }) => ({ params: { slug } }))],
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug;
  const project = contracts.find(item => item.slug === slug);
  if (project) return { props: { project } };

  const filePath = path.join(process.cwd(), 'content/case-studies', `${slug}.md`);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  
  const { data, content } = matter(fileContents);
  
  const processedContent = await remark()
    .use(html)
    .process(content);
  const contentHtml = processedContent.toString();

  return {
    props: {
      contentHtml,
      ...data,
    },
  };
};

function ContractProject({ project }: ContractProps) {
  const { title, slug, summary, service, sections, tags, url } = project;
  const image = `/images/portfolio/${slug}.webp`;
  return (
    <Layout>
      <SEO
        title={`${title} | ${service} | Daniel Hart`}
        absoluteTitle
        description={summary}
        image={`https://danielhart.co${image}`}
      />
      <Link className="btn btn-secondary inverse" href="/work/">All work</Link>
      <h1 className="mt-3">{title}</h1>
      <p className="lead">{summary}</p>
      <Work pages={[{
        title: service,
        image,
        url,
        tags,
        description: sections.map(([heading, body]) => `
          <div class="case-study-block">
            <h3 class="case-study-label">${heading}</h3>
            <p>${body}</p>
          </div>
        `).join(''),
      }]} />
      <div className="text-center my-4">
        <h3>Need help with an existing website?</h3>
        <Link className="btn btn-primary btn-lg" href="/services/ongoing-website-development/">
          Explore ongoing support
        </Link>
        <p className="mt-3"><Link className="btn btn-secondary inverse" href="/hire/">Tell me about your project</Link></p>
      </div>
    </Layout>
  );
}
