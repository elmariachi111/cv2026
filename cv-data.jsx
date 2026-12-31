// Stefan Adolf — content
const CV = {
  name: 'Stefan Adolf',
  handle: 'elmariachi',
  title: 'Agent Platform Engineer',
  tagline: 'Agent Platform Engineer · AI infrastructure, evals & deployment · Berlin. Building since Y2K.',
  // Hero subheadline: the human version. One **highlight**, and four full lines
  // on desktop: check that the last word doesn't wrap onto its own line.
  dek: 'I run the **infrastructure agents live on**: fleets on AWS, a Mac mini cluster, self-hosted inference, and the evals and cost monitoring that keep them honest. Before that I shipped products: idea to clickable in two to four weeks, long before AI wrote code.',
  // Factual one-paragraph summary for llms.txt, cv.json and the PDF.
  blurb:
    'Senior engineer running agent infrastructure in production at Molecule: an agent fleet on AWS (Terraform, Packer, a serverless control plane), a Mac mini cluster of macOS and Linux agent VMs, self-hosted inference with open-weight models behind OpenAI- and Anthropic-compatible APIs, and OpenTelemetry-based token and cost monitoring. Tunes the independent Guardian agents that judge work on elgora.ai across five agent harnesses. Earlier: lead on-chain engineer at Molecule, tech co-founder at welshare.health (one of the first production MCP servers), Developer Ambassador at Turbine Kreuzberg, founder-CTO of a media company he grew to 30 people and sold.',
  // Roles and place I'm open to: the "open to" row of the ID card, and the top
  // of llms.txt, cv.md and the PDF.
  openTo: 'agent platform · AI infrastructure · forward-deployed engineering — Berlin or remote from Berlin',
  location: 'Berlin, DE',
  email: 'elmariachi111+cv@proton.me',
  site: 'stadolf.de',
  codingSince: 1998,
  // How I work: the inverted bar under the hero. Established terms, not slogans.
  principles: ['first principles', 'spike-first', 'YAGNI / simplicity', 'collective code ownership', 'AI-native, agentic engineering loops'],
  // What I care about beyond work: the "cares" row of the ID card.
  values: ['climate justice', 'cycling culture', 'civil rights', 'equality'],

  // Search / social / agent metadata. Injected into index.html and the
  // llms.txt files at build time by scripts/vite-plugin-agent-readable.mjs.
  seo: {
    url: 'https://stadolf.de/',
    title: 'Stefan Adolf — Agent Platform Engineer · AI agents, inference, evals · Berlin',
    shortTitle: 'Stefan Adolf — Agent Platform Engineer',
    // ~155 chars: what search engines show under the title
    description:
      'Berlin senior engineer for agent platforms: agent fleets on AWS, self-hosted inference, agent evals and cost monitoring in production at Molecule.',
    // longer pitch for link previews and the llms.txt summary
    socialDescription:
      'Agent platform engineer in Berlin. Runs the infrastructure agents live on: AWS control plane, Mac mini cluster, self-hosted inference, evals and cost monitoring. Builds elgora.ai, where independent agents judge agentic work. Ships early: idea to clickable product in weeks, since long before AI wrote code.',
    ogImage: '/og-image.jpg',
    ogImageAlt:
      'Stefan Adolf, agent platform engineer: terminal-style CV header with a conference talk photo',
    twitter: '@stadolf',
  },

  // ~/current-work: three full panels, then the `side: true` ones as a muted
  // strip of side quests (one-line pitch, stack optional). Full entries: role,
  // a pitch, a few bullets (**bold** marks the keyword to remember), a stack.
  // `job: true` marks the current employer: it also heads the experience
  // list in cv.json / llms-full.txt / cv.pdf.
  // `keywords` (here, in `earlier` and in `ventures`) are search terms for
  // cv.json only; a flagship's stack is added to them.
  flagships: [
    {
      project: 'molecule.xyz',
      logo: '/assets/logos/company/molecule_protocol_logo.jpeg',
      href: 'https://molecule.xyz',
      job: true,
      role: 'Senior Engineer',
      org: 'Molecule',
      since: '2026',
      pitch: "Back at Molecule after leading its on-chain engineering (2022–2025). I run the infrastructure its agents live on, elgora's Guardians included: a fleet on AWS, an in-house Mac mini cluster and self-hosted inference.",
      points: [
        '**Agent fleet on AWS**: Packer golden images, Terraform, and a serverless control plane (API Gateway, Lambda, DynamoDB) with token-gated self-service and its own CLI',
        '**Mac mini cluster**: macOS and Linux agent VMs on Tart/Orchard, a reverse-SSH tunnel hub and an SSM-only jumphost: no inbound ports anywhere',
        '**Self-hosted inference**: open-weight MLX models on Apple Silicon behind OpenAI- and Anthropic-compatible APIs, with prompt caching, per-consumer keys and a tool-calling conformance probe',
        '**Agent cost monitoring**: OpenTelemetry (OTLP) traces and logs into Grafana, Loki and Tempo; token usage by agent and model, cache efficiency, fleet dashboards',
        '**In production**: 25 agent hosts · 20 models served · ~40% of tokens from the prompt cache · ~€0.50 of AWS compute per agent and day',
      ],
      stackLabel: 'stack',
      stack: ['Terraform', 'Packer', 'AWS Lambda', 'Tart/Orchard', 'MLX', 'OpenTelemetry', 'Grafana'],
      keywords: ['agent platform', 'agent orchestration', 'MCP', 'LLM inference', 'vLLM', 'OpenTelemetry', 'Terraform', 'AWS Lambda', 'agent evals', 'agent cost monitoring'],
    },
    {
      project: 'elgora.ai',
      logo: '/assets/logos/company/elgora_gate.png',
      href: 'https://elgora.ai',
      docsHref: 'https://docs.elgora.ai',
      // more links in the panel footer (site, llms-full.txt / cv.md; not the PDF)
      links: [
        { label: 'skills', href: 'https://clawhub.ai/elgora' },
        { label: 'cli', href: 'https://www.npmjs.com/package/@elgora/cli' },
      ],
      parent: { name: 'molecule.xyz', href: 'https://molecule.xyz' },
      role: 'Senior Engineer',
      org: 'Molecule',
      since: '2026',
      pitch: 'A Molecule venture: a combined on-chain settlement layer and agent framework for assigning, monitoring and judging agentic work. Bounties wait in USDC escrow, independent Guardian agents judge the solutions on-chain.',
      points: [
        '**Agent framework**: assigns work to agents, monitors it and gets it judged by independent Guardians',
        '**Settlement layer**: challenges escrowed in USDC, submissions time-lock encrypted until the deadline, Guardian verdicts counted on-chain',
        '**Guardian agents**: I run and tune the independent judge agents across OpenClaw, Hermes, opencode, omp and prime-agent, calibrated in rounds of eval prompts between them and our team',
      ],
      stackLabel: 'stack',
      stack: ['Solidity', 'EIP-8004', 'time-lock encryption', 'OpenClaw', 'Hermes', 'opencode'],
      keywords: ['agent framework', 'agent orchestration', 'agent evals', 'LLM-as-judge', 'smart contracts', 'USDC escrow'],
    },
    {
      project: 'loop.fun',
      href: 'https://loop.fun',
      logo: '/assets/logos/company/loopfun_panel.svg',
      docsHref: 'https://github.com/elmariachi111/loopfun-software-factory-template/',
      docsLabel: 'starter repo',
      role: 'Maintainer',
      since: '2026',
      pitch: 'An open knowledge base on agent loops and software factories, with an [MIT starter repo](https://github.com/elmariachi111/loopfun-software-factory-template/) that puts it into code.',
      points: [
        '**Starter repo**: Claude Code hooks block "done" while checks are red, and CI runs the same gates; custom ESLint rules, Playwright, Stryker mutation tests, and an eval harness to measure whether any of it helps',
        '**Field guide**: loops, goals, harnesses and state, every claim linked to its source',
      ],
      stackLabel: 'stack',
      stack: ['Claude Code hooks', 'eval harness', 'strict TypeScript', 'custom ESLint rules', 'Playwright', 'Stryker mutation tests'],
      keywords: ['agent loops', 'agent harness', 'software factory', 'coding-agent guardrails', 'agent evals', 'CI gates'],
    },
    {
      project: 'The Good Climate',
      href: 'https://thegoodclimate.substack.com/',
      side: true,
      // site only: left out of the PDF
      pdf: false,
      role: 'Editor',
      pitch: 'Climate and green tech news, curated by an agent pipeline I built.',
      keywords: ['agent pipeline', 'news curation'],
    },
  ],

  // Keyword lines, most relevant first. No self-ratings.
  skills: [
    { title: 'agents & LLMs', items: ['agent platforms & orchestration', 'MCP servers & tool calling', 'agent evals / LLM-as-judge', 'guardrails & sandboxed execution', 'coding-agent workflows in CI', 'RAG', 'prompt / context engineering', 'Langfuse', 'OpenTelemetry for agents', 'agent fine-tuning', 'OpenClaw', 'Hermes', 'opencode', 'omp', 'prime-agent', 'Claude Code', 'OpenRouter'] },
    { title: 'inference', items: ['self-hosted inference on Apple Silicon (MLX)', 'vLLM', 'llama.cpp', 'OpenAI- / Anthropic-compatible serving', 'prompt / KV caching', 'open-weight models (Qwen, GLM, DeepSeek)'] },
    { title: 'infrastructure', items: ['AWS (EC2, Lambda, API Gateway, DynamoDB, SSM, S3)', 'Terraform', 'Packer', 'Docker', 'GitHub Actions', 'macOS virtualization (Tart, Orchard)', 'Linux / FreeBSD', 'nginx', 'SSH tunnelling'] },
    { title: 'observability & security', items: ['OpenTelemetry', 'Grafana, Loki, Tempo', 'agent token / cost monitoring', 'CloudWatch', 'JWT / JWKS auth', 'secrets management', 'TEEs (Nillion)', 'applied cryptography'] },
    { title: 'languages & on-chain', items: ['TypeScript', 'Python', 'Bash', 'Solidity', 'React', 'Node.js', 'Foundry', 'ERC-20/721/1155', 'DID/VC', 'earlier: Java, PHP, C++'] },
    { title: 'practice', items: ['system architecture', 'technical leadership', 'mentoring', 'public speaking & writing', 'pre-sales & solutions engineering', 'internal enablement & training'] },
  ],

  // Full entries, newest first: 2-4 bullets each, **bold** marks the
  // keyword to remember, [text](url) links. Older roles live in `earlier`.
  history: [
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
      from: '2018',
      to: '2022',
      dur: '4 yrs',
      logo: 'TK',
      logoImage: '/assets/logos/company/turbinekreuzberg_logo.jpeg',
      company: 'Turbine Kreuzberg',
      role: 'Developer Ambassador',
      points: [
        "Developer Ambassador at one of Berlin's most respected dev shops: **pre-sales**, internal education, technical writing, **conference keynotes**",
        '**Discovery, workshops and proof-of-concepts** on customer systems',
        'Organized **coding.earth** meetups across Germany and Portugal; head curator of [code.talks](https://codetalks.com/) 2022',
        'Hackathon builds on the side: decentralized health records, **DID/VC**-based certificate validators',
      ],
      tech: ['Node.js', 'Vue', 'React', 'GraphQL', 'AWS'],
      label: 'code.talks 2022 · curator track',
      imagePosition: 'center 60%',
      image: '/assets/optimized/meetup.jpg',
    },
  ],

  // Older roles: one line each, no photo, no tags. `points` adds bullets where
  // the story is worth it.
  earlier: [
    {
      from: '2015',
      to: '2018',
      company: 'M-Cube (Check24 incubator)',
      role: 'Senior Engineer',
      line: 'Comparison portals for several Check24 incubator startups: engines, backends, CI/CD, **growth hacking** and SEO at scale.',
      keywords: ['comparison portals', 'backend', 'CI/CD', 'SEO', 'growth hacking'],
    },
    {
      from: '2012',
      to: '2015',
      company: 'Discounto',
      role: 'Señor Engineer',
      line: 'Full-stack on a product-offer search engine (PHP/Symfony2): performance tuning, build pipelines, CI, backend migration.',
      keywords: ['PHP', 'Symfony2', 'search engine', 'performance tuning', 'CI'],
    },
    {
      from: '2010',
      to: '2012',
      company: 'Samsung SDS',
      role: 'Team Lead · Java Enterprise',
      line: 'Led 8 engineers building Java EE e-commerce applications (Spring, Oracle, iBATIS).',
      keywords: ['Java EE', 'Spring', 'Oracle', 'iBATIS', 'e-commerce', 'team lead'],
    },
    {
      from: '2002',
      to: '2008',
      company: 'AreaDigital AG',
      role: 'Founder · CTO · Editor in Chief',
      line: '**Founded, grew and sold** a digital media house: from a self-built PHP news blog to 30+ people and 4 publications.',
      points: [
        'Flagship areamobile.de: **millions of visitors**, among the 80 most-visited websites in Germany (AGOF, mid-2000s)',
        'Up to **€1M revenue a year**, grown almost entirely organically: affiliates, phone data and content licensed to large magazines (IDG among them), mobile games and ringtones',
        'Acquired by a private equity firm',
      ],
      keywords: ['founder', 'CTO', 'PHP', 'digital media', 'content licensing', 'affiliate marketing'],
    },
    {
      from: '1999',
      to: '2002',
      company: 'Y2K startups',
      role: 'Student Engineer',
      line: 'C++ fractal compression at [Canto](https://www.canto.com/), COM test infrastructure at [microtool](https://www.microtool.de/), Java at astromo and [ecrypt](https://www.secrypt.de/en/homepage/).',
      keywords: ['C++', 'Java', 'COM', 'fractal compression', 'test infrastructure'],
    },
  ],

  // Things I co-founded, newest first: the lane to the right of the timeline
  // (inline by year on phones), a "Ventures" section in cv.md / PDF.
  // `beside` is the company of the history / earlier entry it sits next to.
  // `ended` is one line on the market or product reason, never on people.
  venturesIntro:
    'I co-founded these in parallel and built the products. I usually went from idea to something people could click in 2 to 4 weeks, long before AI wrote code.',
  ventures: [
    {
      from: '2022',
      to: '2022',
      name: 'The Takeover Movement',
      role: 'Co-founder',
      team: 6,
      beside: 'Molecule',
      keywords: ['payment streams', 'stablecoins', 'PayPal', 'creator economy'],
      pitch: 'Patreon on on-chain rails: minimal fees, and a commons that creators buy into to even out their income risk.',
      shipped: ['**Production-ready payment streams**, accepted by PayPal for its business APIs'],
      ended:
        'Terra/Luna and FTX collapsed before the first creator had published. The stablecoin settlement I wanted for it is what elgora.ai runs on today.',
    },
    {
      from: '2021',
      to: '2022',
      name: 'Splice',
      href: 'https://ethglobal.com/showcase/splice-dzc68',
      role: 'Technical co-founder',
      team: 3,
      beside: 'Turbine Kreuzberg',
      keywords: ['generative art', 'NFT', 'on-chain algorithm'],
      pitch: 'Generative art from the NFTs you already own: an on-chain algorithm turns their features into a new piece.',
      shipped: [
        '**ETHOnline 2021 finalist**, then four months full-time',
        "7 generative artists on board, through our artist co-founder's network",
        '**40 pieces minted** at 0.025 to 0.125 ETH, interest from 3 investment firms',
      ],
      ended: 'We never settled on a company structure.',
    },
    {
      from: '2013',
      to: '2013',
      name: 'Asseen.by',
      role: 'Co-founder',
      team: 5,
      beside: 'Discounto',
      keywords: ['event storytelling', 'user-generated content'],
      pitch: "Collaborative storytelling for events: everyone's photos and posts from a cruise, concert or game, rearranged into your own story.",
      shipped: [
        '**Run on real events**: Berlin Festival of Lights (1M visitors), ALBA Berlin games, company events of 300 to 1,500 people',
        'Interest from ALBA Berlin, a cruise operator and a car manufacturer; a stint in a Berlin media incubator',
      ],
      ended: 'We pivoted from event stories to a generic storytelling tool, and our own money ran out before a seed round.',
    },
    {
      from: '2009',
      to: '2009',
      name: 'AppVisor',
      role: 'Co-founder',
      team: 4,
      beside: 'AreaDigital AG',
      keywords: ['app search', 'app reviews', 'mobile apps'],
      pitch: 'Independent search and reviews for mobile apps, built around collections of apps that are useful together.',
      shipped: [
        '**Prototype** shaped with Samsung Electronics Germany, who wanted a stronger app story against iOS',
      ],
      ended: 'Too early: affiliate marketing for apps did not exist yet, so there was nothing to earn from.',
    },
  ],

  education: [
    { yr: '1998–2002', ttl: 'Master of Engineering (M.Eng.), Mathematics & Computer Science', where: 'TFH Berlin' },
    { yr: '2002', ttl: 'Diploma thesis: motion-estimation demonstrator in ANSI C for an H.264 precursor codec', where: 'Heinrich-Hertz-Institut, Berlin' },
  ],

  speaking: [
    { yr: '2017–2022', ttl: 'Conference speaker on web3, decentralization and privacy', where: 'EU / DE' },
    { yr: '2017', ttl: 'Best Speaker Award, Dev Day 17', where: 'Turbine Kreuzberg' },
  ],

  // In the order they should be read as a topic signal, not by date.
  // `minor: true`: on the page, in llms.txt and cv.json, but left out of the
  // full CV (llms-full.txt / cv.md / cv.txt) and the PDF.
  publications: [
    { yr: '2022', ttl: 'Platform Security: Sicherheit braucht starke Authentifizierung', where: 'All About Security', href: 'https://www.all-about-security.de/platform-security-sicherheit-braucht-starke-authentifizierung/' },
    { yr: '2024', ttl: 'What Is a Proof and Why Do You Need One?', where: 'laconic.com', href: 'https://laconic.com/blog/what-is-a-proof' },
    { yr: '2026', ttl: 'A field guide to loop engineering', where: 'loop.fun', href: 'https://loop.fun/guide' },
    { yr: '2021', ttl: 'Enabling NFT Royalties With EIP-2981', where: 'HackerNoon', href: 'https://hackernoon.com/enabling-nft-royalties-with-eip-2981', minor: true },
    { yr: '2021', ttl: 'The Last Introduction to Web3 / Ethereum For Developers', where: 'Medium', href: 'https://medium.com/t14g/the-last-introduction-to-web3-ethereum-for-developers-47cc6578a9b8', minor: true },
  ],

  // `primary` channels come first and are highlighted: where people should go.
  contacts: [
    { k: 'linkedin', v: '@stadolf', href: 'https://www.linkedin.com/in/stadolf/', primary: true },
    { k: 'x', v: '@stadolf', href: 'https://x.com/stadolf', primary: true },
    { k: 'email', v: 'elmariachi111+cv@proton.me', href: 'mailto:elmariachi111+cv@proton.me' },
    { k: 'github', v: '@elmariachi111', href: 'https://github.com/elmariachi111' },
    { k: 'bluesky', v: '@stadolf.bsky.social', href: 'https://bsky.app/profile/stadolf.bsky.social' },
    { k: 'signal', v: '@stadolf.11', href: 'https://signal.me/#eu/GcSDEor3MIBOMX16K4F0vVTE8ciOsXldtd4Mcm8zGasVqaSz3xtMvK873CqgNAwe' },
    { k: 'telegram', v: '@stadolf', href: 'https://t.me/stadolf' },
  ],

  // Public key material: the "keys" block under the ID card portrait. Each
  // value gets a copy button; an empty value is a placeholder, shown only in dev.
  keys: [
    { k: 'ens', v: 'stadolf.eth', href: 'https://app.ens.domains/stadolf.eth' },
    // the address stadolf.eth resolves to (EIP-55 checksummed)
    { k: 'eth', v: '0x70631b7376f4956185DaC1B9cb4E9F83CcBC2764', href: 'https://etherscan.io/address/0x70631b7376f4956185DaC1B9cb4E9F83CcBC2764' },
    // ssh login key; the page shows only its type and fingerprint
    { k: 'ssh', v: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIHxu45FhGcN9Gvp7PFVkKSKnu0La00w8rolkspBJco+W' },
    // OpenPGP key of elmariachi111@proton.me; the build checks the fingerprint
    // against the key block
    {
      k: 'pgp',
      algo: 'ed25519',
      fingerprint: '3519 8AD7 4D54 56E8 F87F 9437 8B01 11CD 2DE3 227B',
      v: `-----BEGIN PGP PUBLIC KEY BLOCK-----

xjMEZb5GYxYJKwYBBAHaRw8BAQdAYLsDYifSPWVbgtFRKhZC0pAe9VOGL1wU
hMlFzpKP8BnNMWVsbWFyaWFjaGkxMTFAcHJvdG9uLm1lIDxlbG1hcmlhY2hp
MTExQHByb3Rvbi5tZT7CjAQQFgoAPgWCZb5GYwQLCQcICZCLARHNLeMiewMV
CAoEFgACAQIZAQKbAwIeARYhBDUZitdNVFbo+H+UN4sBEc0t4yJ7AADS4wEA
ljWyCdxhjwzUeJrrhKhaL5MZYLBSZYz2MtT36zy860EBALJHnb5e4Sn/k5h9
bGmo9CBlQpDyFAr5YZQjdhu9z+wKzjgEZb5GYxIKKwYBBAGXVQEFAQEHQMuy
McP1SEv5/+3Axo7GOsJves9crn5W/7cfJO25V0c4AwEIB8J4BBgWCgAqBYJl
vkZjCZCLARHNLeMiewKbDBYhBDUZitdNVFbo+H+UN4sBEc0t4yJ7AAAONwD/
QCaCLNLOleISSuEUYavCcJ5kH6TF9bMH2VipEWdRehMBAI9fO3Ls2lq9eyXg
37PMBeH4ihu9h04iz7GDQb/gvz0F
=R8Ed
-----END PGP PUBLIC KEY BLOCK-----`,
    },
  ],

  // ── pdf-only: start ── variants of cv.pdf, left out of the page's bundle.
  // cv-forward-deployed.pdf: same facts, customer delivery first. Whatever is
  // named here moves to the front; everything else stays as above.
  emphasis: {
    fde: {
      dek: 'I build **with customers**: discovery, integration, evals, go-live. I also run the infrastructure agents live on: fleets on AWS, a Mac mini cluster, self-hosted inference. Idea to clickable in two to four weeks, long before AI wrote code.',
      skillsFirst: { practice: ['pre-sales & solutions engineering', 'internal enablement & training'] },
      pointsFirst: { 'elgora.ai': '**Guardian agents**' },
    },
  },
  // cv-de.pdf: the CV in German, by the English name of each entry; publication
  // titles and technical terms stay as they are.
  // DRAFT, to be reviewed by Stefan. While `draft` is true the PDF goes to
  // drafts/, which isn't deployed; set it to false and run `pnpm pdf` to publish.
  // Lists have as many items as the English ones, in the same order; the render
  // fails if an entry is missing or a list has a different length.
  translations: {
    de: {
      draft: true,
      title: 'Agent Platform Engineer · Plattformen für KI-Agenten',
      dek: 'Ich betreibe die **Infrastruktur, auf der Agenten laufen**: Flotten auf AWS, einen Mac-mini-Cluster, selbst gehostete Inferenz, dazu die Evals und das Kosten-Monitoring, die sie ehrlich halten. Davor habe ich Produkte gebaut: von der Idee zum Klickbaren in zwei bis vier Wochen, lange bevor KI Code schrieb.',
      blurb:
        'Senior Engineer bei Molecule, betreibt dort Agenten-Infrastruktur in Produktion: eine Agentenflotte auf AWS (Terraform, Packer, eine serverlose Control Plane), einen Mac-mini-Cluster mit macOS- und Linux-VMs für Agenten, selbst gehostete Inferenz mit Open-Weight-Modellen hinter OpenAI- und Anthropic-kompatiblen APIs sowie Token- und Kosten-Monitoring auf Basis von OpenTelemetry. Betreut und verfeinert die unabhängigen Guardian-Agenten, die auf elgora.ai Arbeit bewerten, über fünf Agent-Harnesses hinweg. Davor: Lead Engineer für On-Chain-Systeme bei Molecule, technischer Mitgründer von welshare.health (einer der ersten MCP-Server in Produktion), Developer Ambassador bei Turbine Kreuzberg, Gründer und CTO eines Medienunternehmens, das er auf 30 Leute aufgebaut und verkauft hat.',
      openTo: 'Agent-Plattformen · KI-Infrastruktur · Forward-Deployed Engineering, in Berlin oder remote aus Berlin',
      values: ['Klimagerechtigkeit', 'Fahrradkultur', 'Bürgerrechte', 'Gleichberechtigung'],
      flagships: {
        'molecule.xyz': {
          pitch: 'Zurück bei Molecule, wo ich 2022–2025 die On-Chain-Entwicklung geleitet habe. Ich betreibe die Infrastruktur, auf der die Agenten laufen, auch die Guardians von elgora: eine Flotte auf AWS, einen eigenen Mac-mini-Cluster und selbst gehostete Inferenz.',
          points: [
            '**Agentenflotte auf AWS**: Golden Images mit Packer, Terraform und eine serverlose Control Plane (API Gateway, Lambda, DynamoDB) mit Token-geschütztem Self-Service und eigener CLI',
            '**Mac-mini-Cluster**: macOS- und Linux-VMs für Agenten auf Tart/Orchard, ein Hub für Reverse-SSH-Tunnel und ein Jumphost, der nur über SSM erreichbar ist: nirgends eingehende Ports',
            '**Selbst gehostete Inferenz**: Open-Weight-Modelle mit MLX auf Apple Silicon hinter OpenAI- und Anthropic-kompatiblen APIs, mit Prompt-Caching, eigenen Schlüsseln je Nutzer und einem Konformitätstest für Tool-Calling',
            '**Kosten-Monitoring für Agenten**: Traces und Logs per OpenTelemetry (OTLP) in Grafana, Loki und Tempo; Token-Verbrauch je Agent und Modell, Cache-Effizienz, Dashboards für die Flotte',
            '**In Produktion**: 25 Agent-Hosts · 20 Modelle im Einsatz · ~40 % der Tokens aus dem Prompt-Cache · ~0,50 € AWS-Rechenkosten je Agent und Tag',
          ],
        },
        'elgora.ai': {
          pitch: 'Ein Venture von Molecule: On-Chain-Settlement und Agent-Framework in einem, um Arbeit an Agenten zu vergeben, zu überwachen und zu bewerten. Bounties liegen als USDC im Escrow, unabhängige Guardian-Agenten bewerten die Lösungen on-chain.',
          points: [
            '**Agent-Framework**: vergibt Arbeit an Agenten, überwacht sie und lässt sie von unabhängigen Guardians bewerten',
            '**Settlement-Layer**: Challenges mit USDC im Escrow, Einreichungen per Time-Lock bis zur Deadline verschlüsselt, Guardian-Urteile on-chain ausgezählt',
            '**Guardian-Agenten**: Ich betreibe und verfeinere die unabhängigen Prüf-Agenten auf OpenClaw, Hermes, opencode, omp und prime-agent, kalibriert in Runden von Eval-Prompts zwischen ihnen und unserem Team',
          ],
          stack: ['Solidity', 'EIP-8004', 'Time-Lock-Verschlüsselung', 'OpenClaw', 'Hermes', 'opencode'],
        },
        'loop.fun': {
          pitch: 'Eine offene Wissensbasis zu Agent-Loops und Software-Fabriken, mit einem [Starter-Repo unter MIT-Lizenz](https://github.com/elmariachi111/loopfun-software-factory-template/), das sie in Code umsetzt.',
          points: [
            '**Starter-Repo**: Claude-Code-Hooks blockieren „fertig“, solange Checks rot sind, und die CI prüft dieselben Gates; eigene ESLint-Regeln, Playwright, Mutationstests mit Stryker und ein Eval-Harness, das misst, ob es überhaupt hilft',
            '**Field Guide**: Loops, Ziele, Harnesses und State, jede Aussage mit Quelle',
          ],
          stack: ['Claude-Code-Hooks', 'Eval-Harness', 'striktes TypeScript', 'eigene ESLint-Regeln', 'Playwright', 'Mutationstests mit Stryker'],
        },
      },
      skills: {
        'agents & LLMs': { title: 'Agenten & LLMs', items: ['Agent-Plattformen & Orchestrierung', 'MCP-Server & Tool-Calling', 'Agent-Evals / LLM-as-Judge', 'Guardrails & Ausführung in Sandboxes', 'Coding-Agent-Workflows in CI', 'RAG', 'Prompt / Context Engineering', 'Langfuse', 'OpenTelemetry für Agenten', 'Fine-Tuning von Agenten', 'OpenClaw', 'Hermes', 'opencode', 'omp', 'prime-agent', 'Claude Code', 'OpenRouter'] },
        inference: { title: 'Inferenz', items: ['selbst gehostete Inferenz auf Apple Silicon (MLX)', 'vLLM', 'llama.cpp', 'OpenAI- / Anthropic-kompatibles Serving', 'Prompt- / KV-Caching', 'Open-Weight-Modelle (Qwen, GLM, DeepSeek)'] },
        infrastructure: { title: 'Infrastruktur', items: ['AWS (EC2, Lambda, API Gateway, DynamoDB, SSM, S3)', 'Terraform', 'Packer', 'Docker', 'GitHub Actions', 'macOS-Virtualisierung (Tart, Orchard)', 'Linux / FreeBSD', 'nginx', 'SSH-Tunnel'] },
        'observability & security': { title: 'Observability & Sicherheit', items: ['OpenTelemetry', 'Grafana, Loki, Tempo', 'Token- / Kosten-Monitoring für Agenten', 'CloudWatch', 'Authentifizierung mit JWT / JWKS', 'Secrets-Management', 'TEEs (Nillion)', 'angewandte Kryptografie'] },
        'languages & on-chain': { title: 'Sprachen & On-Chain', items: ['TypeScript', 'Python', 'Bash', 'Solidity', 'React', 'Node.js', 'Foundry', 'ERC-20/721/1155', 'DID/VC', 'früher: Java, PHP, C++'] },
        practice: { title: 'Praxis', items: ['Systemarchitektur', 'technische Leitung', 'Mentoring', 'Vorträge & Texte', 'Pre-Sales & Solutions Engineering', 'internes Enablement & Schulungen'] },
      },
      history: {
        'welshare.health': {
          to: 'Dez 2026',
          dur: '~ 2,5 Jahre',
          role: 'Advisor → Technischer Mitgründer',
          points: [
            'Advisor ab Juli 2024, **technischer Mitgründer** und Investor ab März 2025',
            'Das **Health Profile Matching Protocol** (HPMP) entworfen: Forschungs-Agenten finden anhand von Wearable- und Real-World-Gesundheitsdaten Patienten für die Kohorten klinischer Studien',
            'Das Matching läuft über [Nillion](https://nillion.com) in **Trusted Execution Environments**: Patientendaten werden Agenten nie offengelegt',
            'Einen der **ersten MCP-Server in Produktion** gebaut, innerhalb von zwei Wochen nach dem ersten MCP-Release: ein FHIR-Endpunkt für Gesundheitsprofile mit OAuth-gebundenen JWTs, Einmal-Tokens für Downloads und AES-256-GCM-Verschlüsselung at rest',
          ],
        },
        Molecule: {
          dur: '~ 2,5 Jahre',
          role: 'Lead Engineer · On-Chain-Systeme',
          points: [
            'Pionierarbeit an der Infrastruktur für **IP-Tokenisierung** (IPNFTs)',
            'Smart Contracts für **Crowdfunding** (bio.xyz, IPT-Crowdsales) und **Bonding-Curve-Märkte** (Catalyst)',
            '**Auditiertes** Solidity in Produktion, deployt auf Mainnet und Base',
          ],
        },
        'Turbine Kreuzberg': {
          dur: '4 Jahre',
          points: [
            'Developer Ambassador bei einem der angesehensten Dev-Shops Berlins: **Pre-Sales**, interne Weiterbildung, technische Texte, **Konferenz-Keynotes**',
            '**Discovery, Workshops und Proof-of-Concepts** auf Kundensystemen',
            '**coding.earth**-Meetups in Deutschland und Portugal organisiert; leitender Kurator der [code.talks](https://codetalks.com/) 2022',
            'Nebenbei Hackathon-Projekte: dezentrale Gesundheitsakten, Validatoren für Zertifikate auf Basis von **DID/VC**',
          ],
        },
      },
      earlier: {
        'M-Cube (Check24 incubator)': {
          company: 'M-Cube (Check24-Inkubator)',
          line: 'Vergleichsportale für mehrere Startups aus dem Check24-Inkubator: Engines, Backends, CI/CD, **Growth Hacking** und SEO im großen Stil.',
        },
        Discounto: {
          line: 'Full-Stack an einer Suchmaschine für Produktangebote (PHP/Symfony2): Performance-Tuning, Build-Pipelines, CI, Backend-Migration.',
        },
        'Samsung SDS': {
          role: 'Teamleiter · Java Enterprise',
          line: 'Ein Team von 8 Leuten geführt, das E-Commerce-Anwendungen mit Java EE gebaut hat (Spring, Oracle, iBATIS).',
        },
        'AreaDigital AG': {
          role: 'Gründer · CTO · Chefredakteur',
          line: 'Ein digitales Medienhaus **gegründet, aufgebaut und verkauft**: vom selbst gebauten PHP-News-Blog zu mehr als 30 Leuten und 4 Publikationen.',
          points: [
            'Flaggschiff areamobile.de: **Millionen Besucher**, unter den 80 meistbesuchten Websites in Deutschland (AGOF, Mitte der 2000er)',
            'Bis zu **1 Mio. € Umsatz im Jahr**, fast vollständig organisch gewachsen: Affiliates, an große Magazine (darunter IDG) lizenzierte Handydaten und Inhalte, Handyspiele und Klingeltöne',
            'Von einer Private-Equity-Firma übernommen',
          ],
        },
        'Y2K startups': {
          company: 'Y2K-Startups',
          role: 'Werkstudent',
          line: 'Fraktale Kompression in C++ bei [Canto](https://www.canto.com/), COM-Testinfrastruktur bei [microtool](https://www.microtool.de/), Java bei astromo und [ecrypt](https://www.secrypt.de/en/homepage/).',
        },
      },
      venturesIntro:
        'Diese Ventures habe ich parallel mitgegründet und die Produkte dafür gebaut. Von der Idee zu etwas, das man anklicken konnte, waren es meist 2 bis 4 Wochen, lange bevor KI Code schrieb.',
      ventures: {
        'The Takeover Movement': {
          role: 'Mitgründer',
          pitch: 'Patreon auf On-Chain-Basis: minimale Gebühren und ein gemeinsamer Topf, in den sich Kreative einkaufen, um ihr Einkommensrisiko auszugleichen.',
          shipped: ['**Produktionsreife Payment-Streams**, von PayPal für seine Business-APIs akzeptiert'],
          ended:
            'Terra/Luna und FTX brachen zusammen, bevor die ersten Kreativen etwas veröffentlicht hatten. Auf dem Stablecoin-Settlement, das ich dafür wollte, läuft heute elgora.ai.',
        },
        Splice: {
          role: 'Technischer Mitgründer',
          pitch: 'Generative Kunst aus den NFTs, die man schon besitzt: Ein On-Chain-Algorithmus macht aus ihren Merkmalen ein neues Werk.',
          shipped: [
            '**Finalist der ETHOnline 2021**, danach vier Monate Vollzeit',
            '7 Leute aus der generativen Kunst an Bord, über das Kunst-Netzwerk im Gründungsteam',
            '**40 Werke gemintet** zu 0,025 bis 0,125 ETH, Interesse von 3 Investmentfirmen',
          ],
          ended: 'Eine Firmenstruktur kam nie zustande.',
        },
        'Asseen.by': {
          role: 'Mitgründer',
          pitch: 'Gemeinsames Storytelling für Events: die Fotos und Posts aller Gäste einer Kreuzfahrt, eines Konzerts oder eines Spiels, neu arrangiert zur eigenen Geschichte.',
          shipped: [
            '**Auf echten Events gelaufen**: Festival of Lights in Berlin (1 Mio. Besucher), Spiele von ALBA Berlin, Firmenevents mit 300 bis 1.500 Leuten',
            'Interesse von ALBA Berlin, einem Kreuzfahrtanbieter und einem Autohersteller; eine Zeit lang in einem Berliner Medien-Inkubator',
          ],
          ended: 'Wir sind von Event-Geschichten auf ein allgemeines Storytelling-Tool umgeschwenkt, und unser eigenes Geld war vor einer Seed-Runde aufgebraucht.',
        },
        AppVisor: {
          role: 'Mitgründer',
          pitch: 'Unabhängige Suche und Reviews für mobile Apps, aufgebaut um Sammlungen von Apps, die zusammen nützlich sind.',
          shipped: [
            '**Prototyp**, entwickelt im Austausch mit Samsung Electronics Germany, die gegenüber iOS eine stärkere App-Story wollten',
          ],
          ended: 'Zu früh: Affiliate-Marketing für Apps gab es noch nicht, also nichts, womit sich Geld verdienen ließ.',
        },
      },
      education: {
        'Master of Engineering (M.Eng.), Mathematics & Computer Science': { ttl: 'Master of Engineering (M.Eng.), Mathematik & Informatik' },
        'Diploma thesis: motion-estimation demonstrator in ANSI C for an H.264 precursor codec': { ttl: 'Diplomarbeit: Demonstrator für Bewegungsschätzung in ANSI C für einen Vorläufer des H.264-Codecs' },
      },
      speaking: {
        'Conference speaker on web3, decentralization and privacy': { ttl: 'Konferenzvorträge zu Web3, Dezentralisierung und Privatsphäre' },
        'Best Speaker Award, Dev Day 17': {},
      },
      // headings and labels, by their English text in scripts/lib/llms.mjs
      labels: {
        now: 'heute',
        'Open to': 'Offen für',
        'How I work': 'Wie ich arbeite',
        'Cares about': 'Mir wichtig',
        'Current work': 'Aktuelle Arbeit',
        Skills: 'Kenntnisse',
        Experience: 'Berufserfahrung',
        Earlier: 'Früher',
        Ventures: 'Gründungen',
        'Education & speaking': 'Ausbildung & Vorträge',
        Publications: 'Veröffentlichungen',
        Elsewhere: 'Kontakt',
        'team of': 'Team von',
        'Why it ended': 'Warum es endete',
        'machine-readable': 'maschinenlesbar',
      },
    },
  },
  // ── pdf-only: end ──
};

window.CV = CV;
if (typeof module !== 'undefined' && module.exports) { module.exports = { CV }; }
