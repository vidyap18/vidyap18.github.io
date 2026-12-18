// Homepage: a short intro and four tiles. Everything else lives on the destination pages.

export const intro = {
  name: 'Vidya Patil',
  title: 'Documentation Lead · Product Education · AI',
  facts: ['Prague', 'Authorized to work in the Czech Republic'],
  line: 'I help people learn complex software through docs, in-product help and video, and I build the AI workflows that keep it all in step with each release.',
};

export type Tile = {
  n: string;
  title: string;
  text: string;
  links: {label: string; to: string}[];
};

export const tiles: Tile[] = [
  {
    n: '01',
    title: 'Writing',
    text: 'User guides for a complex supply chain planning platform, with demos readers can try, release notes that range from plain to playful, and API documentation.',
    links: [
      {label: 'User guides', to: '/writing/user-guides'},
      {label: 'Release notes', to: '/writing/release-notes'},
      {label: 'API documentation', to: '/samples/api'},
    ],
  },
  {
    n: '02',
    title: 'AI',
    text: 'One product change turned into docs, release notes, in-product help and video; help that finds users inside the product; rules and guardrails that AI agents follow; and AI answers tested against the docs.',
    links: [{label: 'See the AI work', to: '/ai'}],
  },
  {
    n: '03',
    title: 'Program management',
    text: 'How I run a release launch end to end: planning, the Customer Success briefing, the customer email, the release note and the walkthrough video.',
    links: [{label: 'See the program work', to: '/program-management'}],
  },
  {
    n: '04',
    title: 'Videos & podcasts',
    text: 'Release walkthroughs, product explainers and a release podcast, all published to customers.',
    links: [{label: 'Open the library', to: '/videos'}],
  },
];
