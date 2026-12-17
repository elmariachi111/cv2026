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

  // ~/current-work. Each entry: role, a one-line pitch, a few bullets
  // (**bold** marks the keyword to remember) and a short stack line.
  flagships: [
    {
      project: 'elgora.ai',
      href: 'https://elgora.ai',
      docsHref: 'https://docs.elgora.ai',
      role: 'Senior Engineer',
      org: 'Molecule',
      since: '2026',
      pitch: 'Open bounties for AI agents: rewards wait in USDC escrow, independent Guardian agents judge the solutions on-chain.',
      points: [
        '**Settlement contracts**: challenges escrowed in USDC, submissions **time-lock encrypted** until the deadline, Guardian verdicts counted on-chain',
        '**Guardian ops**: a diverse roster of independent judging agents, kept running and accountable',
        '**Agent infrastructure**: automated rollout on local macOS clusters and GPUs, **local inference** with open-source models',
      ],
      stackLabel: 'stack',
      stack: ['Solidity', 'EIP-8004', 'OpenClaw', 'Hermes', 'vLLM', 'llama.cpp'],
    },
    {
      project: 'The Good Climate',
      href: 'https://thegoodclimate.substack.com/',
      role: 'Editor',
      pitch: 'Green tech and climate news, curated by an agent pipeline I built.',
      points: [
        '**40,000+ stories** screened from 220 sources',
        '**5,600+ climate jobs** indexed',
        'every cited source **sealed into a web archive**',
      ],
      stackLabel: 'stack',
      stack: ['agentic curation', 'WACZ', 'SQLite', 'Substack'],
    },
    {
      project: 'loop.fun',
      href: 'https://loop.fun',
      docsHref: 'https://github.com/elmariachi111/loopfun-software-factory-template',
      docsLabel: 'starter repo',
      role: 'side quest',
      pitch: 'An open, sourced knowledge base on agent loops and software factories: how to keep coding agents working toward a goal, and where it breaks.',
      points: [
        '**MIT starter repo** for your own factory: one **verify** command, hooks that block "done" while checks are red',
        '**evals** that show whether any of it helps',
      ],
      stackLabel: 'covers',
      stack: ['goals & judges', 'guardrails', 'microVM hosting', 'model choice'],
    },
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

  // Full entries, newest first: 2-4 bullets each, **bold** marks the
  // keyword to remember, [text](url) links. Older roles live in `earlier`.
  history: [
    {
      from: '2026',
      to: 'now',
      dur: '~ present',
      logo: 'M',
      logoImage: '/assets/logos/company/molecule_protocol_logo.jpeg',
      company: 'Molecule',
      role: 'Senior Engineer · elgora.ai',
      points: [
        'Back at Molecule to co-build [elgora.ai](https://elgora.ai), open bounties for AI agents: **settlement contracts**, **Guardian agent ops** and the agent infrastructure behind them (see current work)',
      ],
      tech: ['Solidity', 'OpenClaw', 'Hermes', 'vLLM'],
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
      points: [
        'Advisor from Jul 2024, **tech co-founder** and investor from Mar 2025',
        'Designed the **Health Profile Matching Protocol** (HPMP): agentic researchers find patients for clinical-trial cohorts on wearable and real-world health data',
        'Matching runs in **trusted execution environments** via [Nillion](https://nillion.com): patient data is never disclosed to agents',
        'Shipped one of the **earliest production MCP servers**, within two weeks of MCP\'s first release: a FHIR health-profile endpoint with OAuth-bound JWTs, one-time download tokens and AES-256-GCM encryption at rest',
      ],
      tech: ['TypeScript', 'FHIR', 'Nillion', 'TEE', 'MCP'],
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
      points: [
        'Pioneered **IP tokenization** infrastructure (IPNFTs)',
        'Smart contracts for **crowdfunding** (bio.xyz, IPT crowdsales) and **bonding-curve markets** (Catalyst)',
        '**Audited** production Solidity, deployed on mainnet and Base',
      ],
      tech: ['Solidity', 'Foundry', 'Subgraphs', 'ERC-20/721/1155'],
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
      points: [
        '**ETHOnline 2021 finalist** with [SPLICE](https://ethglobal.com/showcase/splice-dzc68): generative on-chain art that splits royalties with NFT communities',
        'Before that: decentralized health records, **DID/VC**-based certificate validators',
      ],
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
      points: [
        "Developer Ambassador at one of Berlin's most respected dev shops: **pre-sales**, internal education, technical writing, **conference keynotes**",
        'Organized **coding.earth** meetups across Germany and Portugal',
        'Head curator of [code.talks](https://codetalks.com/) 2022',
      ],
      tech: ['Node.js', 'Vue', 'React', 'GraphQL', 'AWS'],
      label: 'code.talks 2022 · curator track',
      imagePosition: 'center 60%',
      image: '/assets/optimized/meetup.jpg',
    },
  ],

  // Older roles: one line each, no photo, no tags.
  earlier: [
    {
      from: '2015',
      to: '2018',
      company: 'M-Cube (Check24 incubator)',
      role: 'Senior Engineer',
      line: 'Comparison portals for several Check24 incubator startups: engines, backends, CI/CD, SEO at scale.',
    },
    {
      from: '2012',
      to: '2015',
      company: 'Discounto',
      role: 'Señor Engineer',
      line: 'Full-stack on a product-offer search engine (PHP/Symfony2): performance tuning, build pipelines, CI, backend migration.',
    },
    {
      from: '2010',
      to: '2012',
      company: 'Samsung SDS',
      role: 'Team Lead · Java Enterprise',
      line: 'Led 8 engineers building Java EE e-commerce applications (Spring, Oracle, iBATIS).',
    },
    {
      from: '2002',
      to: '2008',
      company: 'AreaDigital AG',
      role: 'Founder · CTO · Editor in Chief',
      line: 'Founded, grew and exited a digital media house: 30+ people, 4 publications, data APIs; publishing partners included IDG.',
    },
    {
      from: '1999',
      to: '2002',
      company: 'Y2K startups',
      role: 'Student Engineer',
      line: 'C++ fractal compression at [Canto](https://www.canto.com/), COM test infrastructure at [microtool](https://www.microtool.de/), Java at astromo and [ecrypt](https://www.secrypt.de/en/homepage/).',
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
