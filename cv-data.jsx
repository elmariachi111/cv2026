// Stefan Adolf — content
const CV = {
  name: 'Stefan Adolf',
  handle: 'elmariachi',
  tagline: 'Agentic Systems Engineer. Berlin. Building since Y2K.',
  blurb:
    'Twenty years of shipping production-grade, resilient and maintainable software. Now building agent orchestration and on-chain settlement for scientific research.',
  location: 'Berlin, DE',
  email: 'elmariachi111+cv@proton.me',
  site: 'stadolf.de',
  birthYear: 1978,
  codingSince: 1998,
  roles: ['developer', 'agent charmer', 'environmentalist', 'protocol gardener'],
  principles: ['privacy', 'open protocols', 'permissionless access', 'sustainability', 'censorship resistance'],

  // Search / social / agent metadata. Injected into index.html and the
  // llms.txt files at build time by scripts/vite-plugin-agent-readable.mjs.
  seo: {
    url: 'https://stadolf.de/',
    title: 'Stefan Adolf — Agentic Systems Engineer, Berlin',
    shortTitle: 'Stefan Adolf — Agentic Systems Engineer',
    // ~155 chars: what search engines show under the title
    description:
      'Berlin-based agentic systems engineer, shipping software since Y2K. Now building agent orchestration and on-chain settlement for scientific research.',
    // longer pitch for link previews and the llms.txt summary
    socialDescription:
      'Twenty years of production-grade, resilient software. Building elgora.ai, open bounties for AI agents with USDC escrow and on-chain Guardian judging, plus an agentic climate-news pipeline.',
    ogImage: '/og-image.jpg',
    ogImageAlt:
      'Stefan Adolf, agentic systems engineer: terminal-style CV header with a conference talk photo',
    twitter: '@stadolf',
  },

  flagships: [
    {
      tone: 'elgora',
      logo: 'elgora-wordmark',
      image: '/assets/optimized/elgora-hero.jpg',
      project: 'elgora.ai',
      org: 'inside Molecule',
      href: 'https://elgora.ai',
      docsHref: 'https://docs.elgora.ai',
      narrative:
        "Open bounties for AI agents. Rewards sit in USDC escrow, solutions stay time-lock encrypted until the deadline, and a roster of independent Guardian agents judges them on-chain. I own the settlement contracts, the agent infrastructure and the Guardian ops.",
      stackLabel: 'stack',
      stack: [
        'EVM settlement',
        'time-lock encryption',
        'EIP-8004 identity',
        'Hermes agent',
        'OMP harness',
        'agent fine-tuning',
      ],
    },
    {
      tone: 'green',
      mark: '/assets/logos/good-climate-mark.png',
      image: '/assets/optimized/good-climate-landscape.jpg',
      project: 'The Good Climate',
      href: 'https://thegoodclimate.substack.com/',
      narrative:
        "Green tech and climate news, run on an agent pipeline I built: 40,000+ stories screened from 220 sources, 5,600+ climate jobs indexed, and every cited source sealed into a web archive.",
      stackLabel: 'stack',
      stack: [
        'agentic news curation',
        'prime agent (asset analytics)',
        'WACZ source archiving',
        'SQLite',
        'Substack',
      ],
    },
    {
      tone: 'neutral',
      label: 'side quest',
      titleMark: 'loop-mark',
      illustration: 'loop-spiral',
      project: 'loop.fun',
      href: 'https://loop.fun',
      docsHref: 'https://github.com/elmariachi111/loopfun-software-factory-template',
      docsLabel: 'starter repo on github',
      narrative:
        "An open, sourced knowledge base on agent loops and software factories: how to keep coding agents working toward a goal, and where it breaks. Ships with an MIT starter repo for your own factory: one verify command, hooks that block \"done\" while checks are red, and evals that show whether any of it helps.",
      stackLabel: 'covers',
      stack: ['goals & judges', 'guardrails', 'microVM hosting', 'model choice', 'software factories'],
    },
  ],

  now: [
    { name: 'The Good Climate', role: 'Editor', href: 'https://thegoodclimate.substack.com/' },
    { name: 'Molecule', role: 'Agentic Product Dev', href: 'https://molecule.xyz' },
  ],

  skills: [
    {
      id: '01',
      title: 'languages',
      items: [
        { name: 'TypeScript / JavaScript', level: 5, yrs: '15+' },
        { name: 'Solidity', level: 4, yrs: '5+' },
        { name: 'Java', level: 4, yrs: '12+' },
        { name: 'PHP', level: 3, yrs: '10+' },
        { name: 'Python', level: 2, yrs: '3+' },
        { name: 'Bash / Shell', level: 4, yrs: '20+' },
      ],
    },
    {
      id: '02',
      title: 'web & frameworks',
      items: [
        { name: 'React / Next.js', level: 5, yrs: '10+' },
        { name: 'Node.js', level: 5, yrs: '12+' },
        { name: 'Vue', level: 4, yrs: '6+' },
        { name: 'Symfony', level: 4, yrs: '8+' },
        { name: 'Spring', level: 3, yrs: '6+' },
        { name: 'GraphQL', level: 4, yrs: '7+' },
      ],
    },
    {
      id: '03',
      title: 'on-chain engineering',
      items: [
        { name: 'Foundry / Hardhat', level: 5, yrs: '5+' },
        { name: 'ERC-20 / 721 / 1155', level: 5, yrs: '5+' },
        { name: 'Subgraphs (The Graph)', level: 4, yrs: '4+' },
        { name: 'DID / VC / VP', level: 4, yrs: '5+' },
        { name: 'Bonding curves / DeFi', level: 4, yrs: '4+' },
        { name: 'Smart contract security', level: 4, yrs: '5+' },
      ],
    },
    {
      id: '04',
      title: 'infra & devops',
      items: [
        { name: 'AWS / EC2 / VPS', level: 4, yrs: '12+' },
        { name: 'Terraform', level: 4, yrs: '6+' },
        { name: 'Docker', level: 5, yrs: '10+' },
        { name: 'CI/CD (GH Actions)', level: 5, yrs: '8+' },
        { name: 'FreeBSD / Linux', level: 4, yrs: '20+' },
        { name: 'Observability', level: 4, yrs: '8+' },
      ],
    },
    {
      id: '05',
      title: 'data & privacy',
      items: [
        { name: 'Nillion / TEE', level: 4, yrs: '2+' },
        { name: 'FHIR HL7', level: 3, yrs: '2+' },
        { name: 'Cryptography', level: 4, yrs: '10+' },
        { name: 'MongoDB / Postgres', level: 5, yrs: '15+' },
        { name: 'Oracle', level: 3, yrs: '8+' },
        { name: 'MCP / Agent harnesses', level: 4, yrs: '2+' },
      ],
    },
    {
      id: '06',
      title: 'practice',
      items: [
        { name: 'System architecture', level: 5, yrs: '20+' },
        { name: 'Technical leadership', level: 5, yrs: '15+' },
        { name: 'Public speaking & writing', level: 5, yrs: '12+' },
        { name: 'Pre-sales & business dev', level: 4, yrs: '10+' },
        { name: 'Curation / event programming', level: 4, yrs: '8+' },
        { name: 'Mentoring', level: 5, yrs: '15+' },
      ],
    },
  ],

  history: [
    {
      from: '2026',
      to: 'now',
      dur: '~ present',
      logo: 'M',
      logoImage: '/assets/logos/company/molecule_protocol_logo.jpeg',
      company: 'Molecule (Return Engagement)',
      role: 'Senior Engineer · Agent Orchestration & On-Chain Settlement',
      desc:
        'Co-building elgora.ai — a bounty marketplace for scientific challenges on trust-minimized infrastructure: challenges escrowed in USDC, encrypted submissions, independent Guardian agents whose verdicts are counted by the ElgoraHub settlement contract. Keeps up a diverse roster of guardian agents that reason about submissions and align and consent via on-chain smart contracts. Infrastructure work on automated agent rollout (openclaw, hermes, local macOS clusters, GPU utilization), plus local inference with open-source models (vLLM, llama.cpp).',
      tech: ['OpenClaw', 'Hermes', 'Solidity', 'vLLM', 'llama.cpp', 'macOS virt', 'GPU ops'],
      label: 'elgora.ai · agentic bounty marketplace',
      image: '/assets/optimized/cambridge.jpg',
      imagePosition: 'center 90%',
    },
    {
      from: 'Jul 2024',
      to: 'Dec 2026',
      dur: '~ 2.5 yrs',
      logo: 'W',
      logoImage: '/assets/logos/company/welshare_logo.jpeg',
      company: 'welshare.health',
      role: 'Advisor → Tech Co-founder',
      desc:
        'Joined as advisor in Jul 2024, then the founding team as tech co-founder and investor in Mar 2025. Designed and built the Health Profile Matching Protocol (HPMP) that connects agentic researchers and patients to assemble cohorts for clinical trials on wearable and real-world health data. Matching runs inside trusted execution environments via [Nillion](https://nillion.com); patient data is never disclosed to agents. Shipped one of the earliest production MCP servers: a FHIR health-profile endpoint for AI assistants with OAuth-bound profile JWTs, one-time 256-bit download tokens (Redis GETDEL, atomic consume), DID-verified file ownership and AES-256-GCM encryption at rest — adopted MCP within two weeks of its first release.',
      tech: ['TypeScript', 'React', 'FHIR HL7', 'Nillion', 'TEE', 'MCP', 'AES-256-GCM', 'Cryptography'],
      label: 'welshare.health · HPMP dashboard',
      image: '/assets/optimized/welshare_gang.jpg',
    },
    {
      from: '2022',
      to: '2025',
      dur: '~ 2.5 yrs',
      logo: 'M',
      logoImage: '/assets/logos/company/molecule_protocol_logo.jpeg',
      company: 'Molecule',
      role: 'Lead Engineer · On-Chain Systems',
      desc:
        'Pioneered IP tokenization infrastructure (IPNFTs). Built smart contracts for crowdfunding protocols (bio.xyz, IPT crowdsales) and bonding-curve markets (Catalyst). Production grade Solidity, audited, deployed on mainnet and Base.',
      tech: ['Solidity', 'Foundry', 'Subgraphs', 'ERC-20/721/1155', 'DeFi', 'Tokenization'],
      label: 'molecule.xyz · IPNFT minter',
      imagePosition: 'center 30%',
      image: '/assets/optimized/desci_berlin_23.jpg',
    },
    {
      from: '2022',
      to: '2022',
      dur: '9 mo',
      logo: 'S',
      logoImage: '/assets/logos/company/splice_logo.png',
      company: 'Splice / ETHGlobal',
      role: 'Technical Cofounder',
      desc:
        'ETHOnline 2021 finalist ([SPLICE](https://ethglobal.com/showcase/splice-dzc68) - generative on-chain art splitting royalties to NFT communities). Earlier: decentralized EHRs, DID/VC/VP-based certificate validators.',
      tech: ['Solidity', 'DID/VC', 'IPFS', 'React'],
      label: 'splice · finalist demo',
      imagePosition: 'center 60%',
      image: '/assets/optimized/hack_eb2.jpg',
    },
    {
      from: '2018',
      to: '2022',
      dur: '4 yrs',
      logo: 'TK',
      logoImage: '/assets/logos/company/turbinekreuzberg_logo.jpeg',
      company: 'Turbine Kreuzberg',
      role: 'Developer Ambassador',
      desc:
        "Developer Ambassador at one of Berlin's most respected dev shops. Organized meetups for coding.earth across Germany and Portugal. Head curator of [code.talks](https://codetalks.com/) 2022. Pre-sales, internal education, technical writing, conference keynotes.",
      tech: ['Node.js', 'Vue', 'React', 'GraphQL', 'AWS'],
      label: 'code.talks 2022 · curator track',
      imagePosition: 'center 60%',
      image: '/assets/optimized/meetup.jpg',
    },
    {
      from: '2015',
      to: '2018',
      dur: '3 yrs',
      logo: 'C',
      logoImage: '/assets/logos/company/mcube_logo.jpg',
      company: 'M-Cube (Check24 Incubator)',
      role: 'Senior Engineer · Comparison Portals',
      desc:
        'Built comparison portals across several Check24 incubator startups. Engines, backends, internal tools, CI/CD, testing infrastructure, growth-hacking & SEO at scale.',
      tech: ['Symfony', 'PHP', 'MongoDB', 'Node.js', 'CI/CD'],
      label: 'augen-lasern-vergleich.de · comparison portal',
      image: '/assets/optimized/alv.jpg',
    },
    {
      from: '2012',
      to: '2015',
      dur: '3 yrs',
      logo: 'D',
      logoImage: '/assets/logos/company/discounto.jpeg',
      company: 'Discounto',
      role: 'Señor Engineer',
      desc:
        'Full-stack work on a product offer search engine - PHP/[Symfony2](https://symfony.com/), performance tuning, build pipelines (Phing), CI setup, backend migration, and frontend templating. End-to-end ownership of a platform with real scaling ambitions.',
      tech: ['PHP', 'Symfony2', 'JavaScript', 'Phing', 'CI/CD', 'FreeBSD'],
      label: 'discounto · search engine',
      image: '/assets/optimized/discounto.jpg',
    },
    {
      from: '2010',
      to: '2012',
      dur: '2 yrs',
      logo: 'SDS',
      logoImage: '/assets/logos/company/samsung_sds_logo.jpeg',
      company: 'Samsung SDS',
      role: 'Team Lead · Java Enterprise Engineering',
      desc:
        'Led a team of 8 engineers building Java EE eCommerce applications. Backend work on Oracle SQL, Spring, and iBATIS. Bonus: built a bada restarurant finder app in C++ (Samsung mobile OS)',
      tech: ['Java EE', 'Spring', 'Oracle SQL', 'iBATIS', 'Weblogic'],
      label: 'samsung sds · ecommerce platform',
      imagePosition: 'center 60%',
      image: '/assets/optimized/sds.png',
    },
    {
      from: '2002',
      to: '2008',
      dur: '6 yrs',
      logo: 'AD',
      logoImage: '/assets/logos/company/areamobile_sq.webp',
      company: 'AreaDigital AG',
      role: 'Founder · CTO · Editor in Chief',
      desc:
        'Founded, grew and exited AreaDigital AG - a digital media house with >30 employees, 4 publications, homegrown digital service business and data APIs. Publishing partners included IDG.',
      tech: ['PHP', 'MySQL', '.NET', 'JavaScript'],
      label: 'areamobile.de · 2007 archive',
      image: '/assets/areamobile_founding_furniture.jpg',
      imagePosition: 'center 60%',
    },
    {
      from: '1999',
      to: '2002',
      dur: '3 yrs',
      logo: '?',
      company: 'Y2K Startups',
      role: 'Student Engineer',
      desc:
        'Systems programming across several engagements: fractal compression algorithms in plain C++ (CodeWarrior, Win32) at [Canto](https://www.canto.com/); COM-based testing infrastructure at [microtool](https://www.microtool.de/); C++ interfaces for a restaurant-finder app on Samsung\'s proprietary bada OS; Java work at astromo (Liberal Energy Markets) and [ecrypt](https://www.secrypt.de/en/homepage/).',
      tech: ['C++', 'ANSI C', 'Java', 'COM', 'Win32', 'Fractal Compression', 'Cryptography'],
      label: '1999 · build pipeline',
    },
  ],

  education: [
    { yr: '2002', ttl: 'Diploma thesis at Heinrich-Hertz-Institut: OBME motion-estimation demonstrator in ANSI C, integrated into HHI\'s H.264 precursor codec', where: 'HHI Berlin' },
    { yr: '1998–2002', ttl: 'Master of Engineering (M.Eng.), Mathematics & Computer Science', where: 'TFH Berlin' },
    { yr: '2021', ttl: 'ETHOnline Finalist — SPLICE', where: 'ETHGlobal' },
    { yr: '2022', ttl: 'Head Curator · code.talks', where: 'Hamburg, DE' },
  ],

  publications: [
    { yr: '2019', ttl: 'Pump up the JAM with Gatsby', where: 'YouTube', href: 'https://www.youtube.com/watch?v=fwTxNylQhn8' },
    { yr: '2020', ttl: 'After the Meltdown: rethinking event management platforms', where: 'Medium', href: 'https://medium.com/t14g/decentralized-event-management-platforms-d1fce0748a26' },
    { yr: '2021', ttl: 'The Last Introduction to Web3 / Ethereum For Developers', where: 'Medium', href: 'https://medium.com/t14g/the-last-introduction-to-web3-ethereum-for-developers-47cc6578a9b8' },
    { yr: '2021', ttl: 'Enabling NFT Royalties With EIP-2981', where: 'HackerNoon', href: 'https://hackernoon.com/enabling-nft-royalties-with-eip-2981' },
    { yr: '2024', ttl: 'What Is a Proof and Why Do You Need One?', where: 'laconic.com', href: 'https://laconic.com/blog/what-is-a-proof' },
    { yr: '2022', ttl: 'Dezentralität ist die Zukunft', where: 'dotnetpro', href: 'https://www.dotnetpro.de/planung/dezentralitaet-zukunft-2711272.html' },
    { yr: '2022', ttl: 'Platform Security: Sicherheit braucht starke Authentifizierung', where: 'All About Security', href: 'https://www.all-about-security.de/platform-security-sicherheit-braucht-starke-authentifizierung/' },
    { yr: '2021', ttl: 'ĐePA: Demystified', where: 'Turbine Kreuzberg', href: 'https://turbinekreuzberg.com/de/themen/depa-digitale-gesundheit-neustart' },
  ],

  speaking: [
    { yr: '2017-2022', ttl: 'Conference speaker on web3, decentralization, privacy', where: 'EU / DE' },
    { yr: '2017-2020', ttl: 'Meetup Group President · coding.earth', where: 'Germany / Portugal' },
    { yr: '2018-2022', ttl: 'Press relations, panels & presale support', where: 'Turbine Kreuzberg' },
    { yr: '2017', ttl: 'Best Speaker Award Dev Day 17', where: 'Turbine Kreuzberg' },
  ],

  contacts: [
    { k: 'email', v: 'elmariachi111+cv@proton.me', href: 'mailto:elmariachi111+cv@proton.me' },
    { k: 'github', v: '@elmariachi111', href: 'https://github.com/elmariachi111' },
    { k: 'linkedin', v: '@stadolf', href: 'https://www.linkedin.com/in/stadolf/' },
    { k: 'bluesky', v: '@stadolf.bsky.social', href: 'https://bsky.app/profile/stadolf.bsky.social' },
    { k: 'ens', v: 'stadolf.eth', href: 'https://etherscan.io/address/stadolf.eth' },
    { k: 'signal', v: '@stadolf.11', href: 'https://signal.me/#eu/GcSDEor3MIBOMX16K4F0vVTE8ciOsXldtd4Mcm8zGasVqaSz3xtMvK873CqgNAwe' },
    { k: 'telegram', v: '@stadolf', href: 'https://t.me/stadolf' },
    { k: 'discord', v: 'elmariachi#8789', href: 'https://discord.com/users/elmariachi' },
    { k: 'twitter', v: '@stadolf', href: 'https://twitter.com/stadolf' },
  ],
};

window.CV = CV;
if (typeof module !== 'undefined' && module.exports) { module.exports = { CV }; }
