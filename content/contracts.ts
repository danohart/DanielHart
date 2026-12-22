export const contracts = [
  {
    slug: 'coefficient-giving',
    title: 'Coefficient Giving',
    url: 'https://coefficientgiving.org/',
    service: 'Ongoing WordPress development',
    summary: 'What happens when a footnote runs longer than the paragraph it explains? At Coefficient Giving, I help the research team publish complex articles without compromising readability.',
    sections: [
      ['When the content outgrows the design', 'On some research pages, a long footnote could overlap the article. I adjusted the layout to give longer notes room while keeping the main text readable.'],
      ['Keeping navigation predictable', 'The project and fund titles did two jobs. On an overview page they identified the section. Deeper in the site they linked back to the overview. I refined the hover treatment while preserving that route back for readers.'],
      ['Supporting the publishing team', 'The team also wanted to give people access based on their responsibilities. I prepared custom WordPress roles for review so editors could get the permissions they needed without everyone becoming an administrator.'],
    ],
    tags: ['WordPress', 'PHP', 'JavaScript', 'React', 'Yoast SEO'],
  },
  {
    slug: 'the-equity-fund',
    title: 'The Equity Fund',
    url: 'https://theequityfund.org/',
    service: 'Craft CMS gallery development',
    summary: 'How do you translate one Figma layout into a gallery editors can use across different stories? I built a Craft CMS component that lets the content determine which details appear.',
    sections: [
      ['A gallery that fits the story', 'Some galleries need a title. Others sit under an existing heading. I made the title optional and gave each image its own optional caption and credit, so editors can mix photos from different sources in the same gallery.'],
      ['From Figma to the browser', 'I implemented the gallery within the existing site, using custom JavaScript for its interactions and incorporating accessibility details from the design.'],
    ],
    tags: ['Craft CMS', 'JavaScript', 'Accessibility'],
  },
  {
    slug: 'waverley-street-foundation',
    title: 'Waverley Street Foundation',
    url: 'https://www.waverleystreet.org/',
    service: 'Technical SEO for Craft CMS',
    summary: 'A story page was describing itself as an entire website. I traced the issue to the structured data in Craft CMS during an audit for search and AI crawlers.',
    sections: [
      ['What does a crawler see?', 'I updated the SEOmatic configuration to distinguish each Article from the WebSite it belongs to. I also filled in missing publisher details so the markup names the organization behind the story.'],
      ['A clearer carousel interaction', 'I also updated the image carousel to enlarge the active image and scale it as visitors move between slides. That gives readers a visual cue about which image is in focus.'],
    ],
    tags: ['Craft CMS', 'SEOmatic', 'Structured data'],
  },
  {
    slug: 'ocean-state-media',
    title: 'Ocean State Media',
    url: 'https://www.oceanstatemedia.org/',
    service: 'Front-end development for NPR Grove CMS',
    summary: 'Listeners should be able to reach the audio controls halfway through a story. I translated Figma designs for a Rhode Island public media site into CSS for NPR Grove, including a persistent Listen Live bar.',
    sections: [
      ['Keeping live audio in reach', 'I prepared a version of the Listen Live bar that stays at the bottom of the screen while readers scroll through a story. The work fits within the existing NPR Grove CMS.'],
      ['Sitewide design details', 'I applied the typography and button styles across the site and adapted the header, navigation, footer, article layouts and carousel spacing. I prepared these changes for quality review.'],
    ],
    tags: ['NPR Grove CMS', 'CSS', 'JavaScript', 'Figma'],
  },
  // {
  //   slug: 'agog',
  //   title: 'Agog',
  //   url: 'https://agog.org/',
  //   service: 'WordPress maintenance and analytics',
  //   summary: 'I provide ongoing WordPress maintenance for Agog, from security updates to answering a practical question for the team about whether analytics tracking was already in place.',
  //   sections: [
  //     ['Maintaining an existing installation', 'I reviewed the versions of WordPress and its plugins to identify maintenance needs, handled security updates and checked the PHP version after an update.'],
  //     ['Checking the analytics setup', 'The team wanted to know whether Google Analytics was already in place. I inspected the existing site code for the tracking implementation.'],
  //   ],
  //   tags: ['WordPress', 'PHP', 'Google Analytics'],
  // },
];

export const contractCards = contracts.map(({ slug, title, service, summary, tags }) => ({
  title,
  image: `/images/portfolio/${slug}.webp`,
  caseStudy: `/work/${slug}/`,
  description: `<p class="case-study-label">${service}</p><p>${summary}</p>`,
  tags,
}));
