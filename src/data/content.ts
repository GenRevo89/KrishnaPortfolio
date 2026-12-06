// ─────────────────────────────────────────────────────────────
// KRISHNA PATEL PORTFOLIO — CONTENT DATA
// All structured content for the portfolio, centralized here
// ─────────────────────────────────────────────────────────────

// ─── VENTURES ──────────────────────────────────────────────────

export interface Venture {
  name: string;
  role: string;
  period: string;
  location: string;
  description: string;
  details: string[];
  tags: string[];
  featured?: boolean;
  category: 'tech' | 'science' | 'media' | 'agriculture' | 'energy';
  image?: string;
  link?: string;
  accent: string;
  secondaryAccent?: string;
}

export interface BasaltSuiteApp {
  id: string;
  name: string;
  suffix: string;
  kicker: string;
  tagline: string;
  description: string;
  details: string[];
  tags: string[];
  shield: string;
  url: string;
  accent: string;
  secondaryAccent?: string;
  badge?: string;
}

export const BASALT_SUITE_APPS: BasaltSuiteApp[] = [
  {
    id: 'aegis',
    name: 'BasaltAegis',
    suffix: 'AEGIS',
    kicker: 'Post-Quantum Security',
    tagline: 'Sovereign Post-Quantum Cybersecurity & Autonomous Intervention',
    description:
      'Zero-dependency security control plane and AI firewall protecting apps, wallets, and agents with NIST FIPS 203/204/205 cryptography and six mathematical defense engines.',
    details: [
      'Zero third-party runtime dependencies; implements NIST FIPS 203 (ML-KEM-512/768/1024), IETF X-Wing, FIPS 204 (ML-DSA-87), and stateless FIPS 205 (SLH-DSA) under strict NSA CNSA 2.0 mode.',
      'Six mathematical defense engines: Ollivier-Ricci spectral lateral-pivot graphs, Ising-TAP susceptibility, Hawkes-Ville supermartingales, C2 periodograms, Control Barrier QP + Biba/Bell-LaPadula AI tool firewalls, and 18-decimal BigInt Noether settlement verification.',
      'RFC 10024 TLS 1.3 PQC wire prober, CycloneDX v1.6 CBOM, Mosca (X + Y > Z) HNDL risk engine, 10 compliance frameworks, 6 autonomous SOAR playbooks, 90 MCP tools, and 7 zero-dependency SDKs.',
      '1-command White-Glove Sovereign Enclave provisioner with blinded AEGIS-SHAMIR-V2 threshold key escrow plus an integrated Cyber Academy, CTF range, and Tri-Shield PQC certifications.',
    ],
    tags: ['NIST PQC', 'Zero-Dep', 'AI Firewall', 'Control Barriers', 'MCP', 'SOC'],
    shield: '/images/basalthq/shields/aegis.png',
    url: 'https://aegis.basalthq.com',
    accent: '#34F5A6',
    secondaryAccent: '#22D3EE',
    badge: 'NEW · v9.0',
  },
  {
    id: 'erp',
    name: 'BasaltERP',
    suffix: 'ERP',
    kicker: 'Universal ERP',
    tagline: 'AI-Assisted Universal ERP & Varuni Module Builder',
    description:
      'Modular business operations platform pairing industry-specific ERP workflows with the Varuni AI builder for finance, inventory, HR, and real-time analytics.',
    details: [
      'Multi-tenant operational core uniting general ledger accounting, inventory management, procurement, payroll, and supply chain telemetry.',
      'Varuni AI module builder generates tailored operational screens, schemas, and automations for vertical-specific Main Street workflows.',
      'Real-time bidirectional synchronization with BasaltCRM, BasaltSurge commerce settlement, and BasaltEcho voice interfaces.',
      'Built on Next.js, TypeScript, and MongoDB with fine-grained role-based access control and audit logging.',
    ],
    tags: ['Varuni AI', 'ERP', 'Accounting', 'Inventory', 'Next.js'],
    shield: '/images/basalthq/shields/erp.png',
    url: 'https://erp.basalthq.com',
    accent: '#2BFFF8',
    secondaryAccent: '#0EA5E9',
  },
  {
    id: 'crm',
    name: 'BasaltCRM',
    suffix: 'CRM',
    kicker: 'Sales Intelligence',
    tagline: 'AI-First Customer & Pipeline Intelligence',
    description:
      'Autonomous lead discovery, outbound sales agents, deal pipeline orchestration, and customer intelligence engineered for high-velocity teams.',
    details: [
      'Multi-agent AutoGen v0.4 pipelines automate account research, lead enrichment, outreach drafting, and follow-up cadences.',
      'Unified customer graph links email, voice transcripts, invoicing, and support history across every account.',
      'Real-time forecasting dashboards, custom pipeline stages, and direct integration with BasaltEcho AI voice reps.',
      'Protected inline by BasaltAegis tenant PII confidentiality policies and session-epoch enforcement.',
    ],
    tags: ['AutoGen v0.4', 'Sales Agents', 'Pipelines', 'Enrichment'],
    shield: '/images/basalthq/shields/crm.png',
    url: 'https://crm.basalthq.com',
    accent: '#06B6D4',
    secondaryAccent: '#52E6DF',
  },
  {
    id: 'echo',
    name: 'BasaltEcho',
    suffix: 'ECHO',
    kicker: 'Voice AI',
    tagline: 'Enterprise Voice AI & Real-Time WebRTC Agents',
    description:
      'Low-latency voice agents for customer service, meetings, and live streams with native Base micro-billing and direct ERP/CRM tool calling.',
    details: [
      'Sub-second conversational audio pipelines built over WebRTC for inbound support desks, outbound qualification, and live meeting participation.',
      'Function-calling bridges let voice agents query inventory, book appointments, update CRM records, and trigger workflows live on calls.',
      'Metered usage with native Base USDC micro-billing alongside standard enterprise invoicing.',
      'Customizable voice personas, multilingual routing, and structured post-call summaries with transcript search.',
    ],
    tags: ['WebRTC', 'Voice AI', 'Base Micro-Billing', 'Tool Calling'],
    shield: '/images/basalthq/shields/echo.png',
    url: 'https://echo.basalthq.com',
    accent: '#FFC029',
    secondaryAccent: '#F59E0B',
  },
  {
    id: 'surge',
    name: 'BasaltSurge',
    suffix: 'SURGE',
    kicker: 'Web3 Commerce',
    tagline: 'Web3-Native Payments & 90+ Chain Settlement',
    description:
      'Non-custodial merchant commerce protocol supporting crypto and USDC x402 checkout, instant settlement, and routing across 90+ blockchain networks.',
    details: [
      'Accepts stablecoin and multi-chain digital asset payments across 90+ networks with instant merchant settlement and x402 programmatic billing.',
      'Noether conservation verification ensures exact atomic accounting across merchant shares, partner splits, reserves, and network fees.',
      'Drop-in checkout embeds, point-of-sale portals, and real-time ledger reconciliation into BasaltERP.',
      'Engineered with Solidity, Thirdweb, and Base settlement rails for low-fee global commerce.',
    ],
    tags: ['Solidity', 'x402', 'Base USDC', '90+ Chains', 'Settlement'],
    shield: '/images/basalthq/shields/surge.png',
    url: 'https://surge.basalthq.com',
    accent: '#35FF7C',
    secondaryAccent: '#FF8157',
  },
  {
    id: 'vigil',
    name: 'BasaltVigil',
    suffix: 'VIGIL',
    kicker: 'Legal Operations',
    tagline: 'Multi-Agent AI Legal Intelligence & Governance',
    description:
      'AI legal operations platform for contract drafting, corporate governance, regulatory compliance, and tokenized securities workflows.',
    details: [
      'Multi-agent review pipelines analyze redlines, surface clause risk, and assemble structured contract packages from verified templates.',
      'Tracks corporate bylaws, board resolutions, cap tables, and tokenized securities compliance in one auditable workspace.',
      'Continuous regulatory monitoring maps policy changes directly to affected agreements and operational controls.',
      'Integrates cryptographic audit trails and role-scoped document rooms for counsel and executives.',
    ],
    tags: ['Legal AI', 'Governance', 'Contracts', 'Compliance'],
    shield: '/images/basalthq/shields/vigil.png',
    url: 'https://vigil.basalthq.com',
    accent: '#FF616C',
    secondaryAccent: '#FB7185',
  },
  {
    id: 'onyx',
    name: 'BasaltOnyx',
    suffix: 'ONYX',
    kicker: 'Social Intelligence',
    tagline: 'Autonomous Social Intelligence & Browser Agents',
    description:
      'Agent fleet that monitors industry conversations, schedules multi-channel publishing, operates browser workflows, and builds audience reach.',
    details: [
      'Autonomous browser and API agents track market signals, competitor launches, and narrative trends across social platforms.',
      'Coordinates campaign calendars, tailored visual media generation, and engagement workflows from a unified queue.',
      'Feeds high-intent social signals directly into BasaltCRM pipelines for rapid account follow-up.',
      'Built with strict rate governance, brand voice rules, and approval gates for enterprise teams.',
    ],
    tags: ['Browser Agents', 'Social AI', 'Campaigns', 'Analytics'],
    shield: '/images/basalthq/shields/onyx.png',
    url: 'https://onyx.basalthq.com',
    accent: '#C3A0FF',
    secondaryAccent: '#B24DFF',
  },
  {
    id: 'cms',
    name: 'BasaltCMS',
    suffix: 'CMS',
    kicker: 'Content Command',
    tagline: 'AI-Voice Content & Visual Publishing Platform',
    description:
      'Unified content command center for managing websites, media libraries, documentation, forms, and voice-directed publishing.',
    details: [
      'Centralizes pages, structured collections, media assets, forms, and documentation portals under one headless and visual editor.',
      'Voice-directed authoring lets teams draft, revise, and publish updates hands-free using integrated AI assistants.',
      'Supports multi-site publishing, custom brand themes, and edge-cached delivery for sub-second page loads.',
      'Connects directly to BasaltCRM lead forms and BasaltOnyx distribution schedules.',
    ],
    tags: ['Headless CMS', 'Voice Authoring', 'Publishing', 'Media'],
    shield: '/images/basalthq/shields/cms.png',
    url: 'https://cms.basalthq.com',
    accent: '#B7A5FF',
    secondaryAccent: '#4DD9CF',
  },
];

export const VENTURES: Venture[] = [
  {
    name: 'The Utility Company, LLC',
    image: '/images/medallions/tuc.png',
    role: 'Founder',
    period: '2021 – Present',
    location: 'Albuquerque, NM',
    description:
      'Holding company and infrastructure for a proposed network state. Parent entity for a constellation of subsidiaries innovating across blockchain, manufacturing, agriculture, real estate, sports, and creative economies.',
    details: [
      'Architected and implemented the technical foundation for a decentralized Network State, overseeing 10+ active subsidiaries.',
      'Authored the complete codebase for proprietary blockchain resource management protocols and digital governance frameworks.',
      'Published and distributed "The Utility Network" book series (9 volumes) alongside trade non-fiction, fiction, epic verse, and children\'s books across the ecosystem.',
      'Actively maintain an ecosystem of over 60 GitHub repositories across all enterprise and Web3 subsidiaries.',
    ],
    tags: ['Blockchain', 'Infrastructure', 'Network State', 'Publishing', 'Holding Company'],
    featured: true,
    category: 'tech',
    link: 'https://theutilitycompany.co',
    accent: '#F54029',
    secondaryAccent: '#FF7A59',
  },
  {
    name: 'BasaltHQ',
    image: '/images/basalthq/shields/hq.png',
    role: 'Founder & Chairman',
    period: '2023 – Present',
    location: 'Albuquerque, NM',
    description:
      'AI-Assisted Universal Enterprise Platform empowering Main Street with Fortune 500 software. Eight specialized applications spanning ERP, CRM, Voice AI, Web3 commerce, legal operations, content, social intelligence, and post-quantum security (BasaltAegis).',
    details: [
      'Engineered the entire multi-tenant SaaS architecture from scratch using Next.js, MongoDB, and Tailwind CSS.',
      'Built production-grade multi-agent AI systems (AutoGen v0.4) and low-latency WebRTC voice agents for enterprise ERP/CRM.',
      'Developed and deployed the BasaltSurge Web3 commerce protocol, BasaltVigil AI legal-ops platform, and BasaltAegis v9.0 zero-dependency post-quantum security control plane.',
      'Co-manage the continuous integration and full-stack deployment pipelines across the entire product suite as CTO with my Co-Founder/CEO, Eric Turner.',
    ],
    tags: ['Next.js', 'AutoGen v0.4', 'WebRTC', 'NIST PQC', 'Solidity', 'MongoDB'],
    featured: true,
    category: 'tech',
    link: 'https://basalthq.com',
    accent: '#119DFF',
    secondaryAccent: '#FF6B00',
  },
  {
    name: 'LuminaPMS + Companion',
    image: '/images/medallions/lumina.png',
    role: 'Founder & Chief Architect',
    period: '2024 – Present',
    location: 'Albuquerque, NM',
    description:
      'Unified hospitality operating platform engineered in two deployment modes: a Companion Overlay running alongside mandated franchise PMS platforms (HotelKey + G6 Grow for Motel 6/Studio 6 and ChoiceADVANTAGE for all 22 Choice Hotels & Radisson Americas flags) and a Standalone Cloud PMS for independent and extended-stay properties.',
    details: [
      'Built a 15-minute Revenue Autopilot that evaluates comp-set rates, occupancy, and booking pace under strict owner-configured price floors, ceilings, and max-change guardrails (Shadow, Recommend, and Autopilot modes).',
      'Engineered 6-language frontline QR/PIN shift kiosks (English, Spanish, Hindi, Gujarati, Modern Standard Arabic, and Sudanese Arabic with RTL support) for housekeeping, preventative maintenance, and Team Quests gamification.',
      'Architected a living Property Digital Twin with interactive floorplans, Tape Chart reservations, multi-window folios, automated 28/30-day extended-stay tax exemptions, and automated night audit closeout packets.',
      'Integrated Channex-certified 2-way OTA channel synchronization, smart IoT hardware controls, passport scanning, and role-specific operational modules (GM Command, FDUltra, HKUltra, MUltra).',
    ],
    tags: ['Cloud PMS', 'Companion Overlay', 'Revenue Autopilot', 'HotelKey / Choice', '6-Language RTL', 'Channex OTA'],
    featured: true,
    category: 'tech',
    link: 'https://luminapms.com',
    accent: '#7B9E78',
    secondaryAccent: '#D8CEB2',
  },
  {
    name: 'Imursi Ethomics, LLC',
    image: '/imursi-symbol-logo.png',
    role: 'Founder',
    period: '2019 – Present',
    location: 'Albuquerque, NM',
    description:
      'Developing high-throughput behavior tracking systems using video and ultrasound for biological research. Building tools for the next generation of ethomics.',
    details: [
      'Designed, 3D-printed, and assembled custom hardware devices for high-throughput Drosophila behavioral tracking.',
      'Wrote Python and R-based software architectures for real-time tracking (Ethoscope) and closed-loop virtual reality (PiVR).',
      'Engineered a programmable peristaltic pump system for precise, automated pharmacological delivery in biological experiments.',
      'Integrated comprehensive data pipelines leveraging machine vision and Rethomics for large-scale academic research.',
    ],
    tags: ['Ethoscope', 'PiVR', 'Python', 'Raspberry Pi', 'R', 'Rethomics'],
    featured: true,
    category: 'science',
    accent: '#00B4FF',
    secondaryAccent: '#22D3EE',
  },
  {
    name: 'Requiem Electric, LLC',
    image: '/images/medallions/requiem-electric.png',
    role: 'Founder',
    period: '2022 – Present',
    location: 'Albuquerque, NM',
    description:
      'Designs, installs, and operates renewable energy and electric vehicle charging systems for commercial and multi-family residential clients.',
    details: [
      'Developed a smart-contract-enabled cooperative framework for decentralized electric vehicle (EV) charging networks.',
      'Led the technical design and physical installation of renewable solar and EV infrastructure for commercial real estate.',
      'Programmed custom smart contracts to manage cooperative yield distribution and stakeholder equity.',
    ],
    tags: ['Renewable Energy', 'EV Charging', 'Solar'],
    featured: false,
    category: 'energy',
    link: 'https://theutilitycompany.co/requiem-electric',
    accent: '#FACC15',
    secondaryAccent: '#F59E0B',
  },
  {
    name: 'Cornucopia Robotics',
    image: '/images/medallions/cornucopia.png',
    role: 'Founder',
    period: 'Current',
    location: 'Albuquerque, NM',
    description:
      'Automated agriculture solutions for home and neighborhood use — robots capable of planting, monitoring soil, mulching, watering, fertilizing, and harvesting.',
    details: [
      'Architected the hardware and software foundations for autonomous, neighborhood-scale agricultural robotics.',
      'Built custom IoT sensor arrays and automated control systems for planting, soil monitoring, mulching, and harvesting.',
      'Developed the complete codebase for remote telemetry and robotics orchestration.',
    ],
    tags: ['Robotics', 'Agriculture', 'Automation', 'IoT'],
    featured: false,
    category: 'agriculture',
    link: 'https://theutilitycompany.co/cornucopia-robotics',
    accent: '#E13895',
    secondaryAccent: '#C026D3',
  },
  {
    name: 'The Loch Ness Botanical Society',
    image: '/images/medallions/loch-ness.png',
    role: 'Founder',
    period: 'Current',
    location: 'Albuquerque, NM',
    description:
      'Using molecular and genetic techniques to fine-tune botanicals for specific use-cases, providing access to the full gradient of genetic expression.',
    details: [
      'Developed an on-chain agricultural yield appropriation system leveraging blockchain for transparent spot sponsorship.',
      'Engineered precision hydroponic and aquaponic hardware systems, including automated shallow water culture (SWC) rigs.',
      'Programmed comprehensive tracking software for fine-tuning the genetic expression and molecular profiles of botanicals.',
    ],
    tags: ['Molecular Biology', 'Genetics', 'Botanicals'],
    featured: false,
    category: 'agriculture',
    link: 'https://thelochnessbotanicalsociety.com',
    accent: '#58D628',
    secondaryAccent: '#2AA8F2',
  },
  {
    name: 'The Graine Ledger, LLC',
    image: '/images/medallions/graine-ledger.png',
    role: 'Founder',
    period: '2022 – Present',
    location: 'Albuquerque, NM',
    description:
      'Leveraging genetic technologies to unlock the potential of yeast in distilling, defining chemical compounds to study structures and effects on spirits.',
    details: [
      'Created a tokenized, automated distillery platform allowing stakeholders to customize whiskey barrel yields via NFTs.',
      'Wrote all smart contracts governing fractional ownership, provenance tracking, and automated fulfillment.',
      'Integrated fermentation tracking software to study the chemical structures and effects of genetic yeast variations.',
    ],
    tags: ['Fermentation', 'Genetics', 'Chemistry'],
    featured: false,
    category: 'science',
    link: 'https://thegraineledger.com',
    accent: '#F59E0B',
    secondaryAccent: '#D97706',
  },
  {
    name: "Teacher's Pet LLC",
    image: '/TpLogoV2Small.png',
    role: 'Founder & COO',
    period: '2014 – Present',
    location: 'Remote / Albuquerque',
    description:
      'Developing ML-driven apps to automate narrative-based progress reporting for educators. Wrote v1 backend in Python on Google Cloud App Engine.',
    details: [
      'Built the version 1.0 backend architecture from scratch using Python on Google Cloud App Engine.',
      'Developed machine learning and natural language generation (NLG) models to automate narrative-based progress reporting for educators.',
      'Scaled the infrastructure to support automated Individualized Education Program (IEP) generation.',
    ],
    tags: ['Python', 'NLG', 'ML', 'Google Cloud', 'EdTech'],
    featured: false,
    category: 'tech',
    link: 'https://software4teachers.com',
    accent: '#E25343',
    secondaryAccent: '#4E7A5B',
  },
  {
    name: 'Arthaneeti',
    image: '/images/medallions/arthaneeti.png',
    role: 'Founder',
    period: '2022 – Present',
    location: 'Albuquerque, NM',
    description:
      'An AI-powered platform designed for meaningful political and social engagement, leveraging NFTs for transparent governance and civic participation.',
    details: [
      'Architected an AI-powered platform designed to facilitate transparent political and social engagement.',
      'Wrote and deployed NFT-based civic engagement smart contracts and decentralized governance frameworks.',
      'Developed custom AI-driven policy analysis tools to track and synthesize legislative data.',
    ],
    tags: ['AI', 'NFT', 'Civic Tech', 'Governance'],
    featured: false,
    category: 'tech',
    link: 'https://arthaneeti.org',
    accent: '#3B82F6',
    secondaryAccent: '#38BDF8',
  },
  {
    name: 'Osiris Protocol',
    image: '/images/medallions/osiris.png',
    role: 'Founder',
    period: '2023 – Present',
    location: 'Albuquerque, NM',
    description:
      'Enterprise-grade blockchain infrastructure providing onchain data pipelines, prediction markets, and token launch platforms via the OsirisFlow AMM and OsirisBond staking system.',
    details: [
      'Engineered an enterprise-grade blockchain infrastructure suite, including the OsirisFlow AMM and OsirisBond staking systems.',
      'Wrote the complete Solidity smart contract architecture for on-chain prediction markets and the Ma\'at reputation protocol.',
      'Developed the SpawnCamp token launchpad, featuring complex application builders and industry-leading anti-predatory mechanics.',
      'Currently maintain the expansive suite of Web3 SDKs and administrative dashboards on GitHub.',
    ],
    tags: ['Solidity', 'DeFi', 'AMM', 'Staking', 'Prediction Markets'],
    featured: false,
    category: 'tech',
    link: 'https://osirisprotocol.org',
    accent: '#A855F7',
    secondaryAccent: '#7C3AED',
  },
  {
    name: 'Vulcan Forge',
    image: '/images/medallions/vulcan-forge.png',
    role: 'Founder',
    period: '2022 – Present',
    location: 'Albuquerque, NM',
    description:
      'Revolutionizing manufacturing with tokenized 3D printing and distributed production networks. Enables decentralized fabrication and supply chain management.',
    details: [
      'Developed a decentralized fabrication protocol enabling tokenized 3D printing across a distributed production network.',
      'Built custom integrations between blockchain provenance tracking systems and physical 3D printing hardware.',
      'Programmed supply chain management interfaces to automate manufacturing order fulfillment and tracking.',
    ],
    tags: ['3D Printing', 'Manufacturing', 'Blockchain', 'Supply Chain'],
    featured: false,
    category: 'tech',
    link: 'https://theutilitycompany.co/vulcan-forge',
    accent: '#FF6B1A',
    secondaryAccent: '#38BDF8',
  },
  {
    name: 'Elysium Athletica',
    image: '/images/medallions/elysium.png',
    role: 'Founder',
    period: '2023 – Present',
    location: 'Albuquerque, NM',
    description:
      'Next-generation sports ecosystem focused on tokenized operations, athlete management, and immersive AR experiences for fans and stakeholders.',
    details: [
      'Created a next-generation sports ecosystem by writing smart contracts for tokenized athlete operations and sponsorships.',
      'Developed immersive Augmented Reality (AR) experiences for fan engagement using modern web technologies.',
      'Built the underlying data pipelines to integrate real-time sports analytics with the blockchain ecosystem.',
    ],
    tags: ['Sports Tech', 'AR', 'NFT', 'Fan Engagement'],
    featured: false,
    category: 'tech',
    link: 'https://theutilitycompany.co/elysium-athletica',
    accent: '#E84A36',
    secondaryAccent: '#1CA392',
  },
  {
    name: 'DigiBazaar',
    image: '/images/medallions/digibazaar.png',
    role: 'Founder',
    period: '2022 – Present',
    location: 'Albuquerque, NM',
    description:
      'The home of the creative revolution — an NFT marketplace featuring the $2 sweep mechanism for democratic asset discovery and the democratization of digital art ownership.',
    details: [
      'Architected and deployed a comprehensive NFT marketplace featuring a proprietary $2 sweep mechanism for asset discovery.',
      'Wrote all frontend interfaces and backend smart contracts to ensure a secure, creator-first digital art platform.',
      'Implemented decentralized curation systems to democratize digital asset ownership.',
    ],
    tags: ['NFT', 'Marketplace', 'Digital Art', 'Web3'],
    featured: false,
    category: 'tech',
    link: 'https://theutilitycompany.co/digibazaar',
    accent: '#E387BC',
    secondaryAccent: '#F0523E',
  },
  {
    name: 'Hyperion Realty',
    image: 'https://storage.googleapis.com/tgl_cdn/images/Medallions/HR.png',
    role: 'Founder',
    period: '2023 – Present',
    location: 'Albuquerque, NM',
    description:
      'A sovereign wealth-grade real estate acquisition protocol tokenizing physical commercial assets for fractional ownership and decentralized property management.',
    details: [
      'Developed a sovereign wealth-grade real estate acquisition protocol for tokenizing physical commercial assets.',
      'Programmed the fractional ownership smart contracts and decentralized property management dashboards.',
      'Established the technical foundation to bridge physical real estate transactions with on-chain liquidity.',
    ],
    tags: ['Real Estate', 'Tokenization', 'RWA', 'DeFi'],
    featured: false,
    category: 'tech',
    link: 'https://hyperion.theutilitycompany.co',
    accent: '#D4AF37',
    secondaryAccent: '#F5C451',
  },
];

// ─── MEDIA & FILM ──────────────────────────────────────────────

export interface MediaEntry {
  name: string;
  role: string;
  period: string;
  location: string;
  description: string;
}

export const MEDIA_ENTRIES: MediaEntry[] = [
  {
    name: 'RevoVision',
    role: 'CEO & Founder',
    period: '2014',
    location: 'Mumbai, India',
    description:
      'Boutique media agency focusing on international content trading. Produced press kits, analyzed marketplaces, worked with A-List Bollywood talent.',
  },
  {
    name: 'Sahara Pariwar India',
    role: 'Presenter',
    period: '2011',
    location: 'London, UK',
    description:
      'Presented plan for international broadcast content format trading division.',
  },
  {
    name: 'Krishna Patel Design & Photography',
    role: 'Freelance',
    period: '2011 – 2021',
    location: 'Mumbai / Albuquerque',
    description:
      'A decade of graphic design, web development, animation, and photography for diverse clients.',
  },
  {
    name: 'Vijay Amritraj Foundation Gala 2010',
    role: 'Producer & Technical Director',
    period: '2010 – 2011',
    location: 'Los Angeles, CA',
    description:
      'Designed execution of live taping — tennis matches and Beach Boys concert. Coordinated technical crews, camera, lighting, and sound.',
  },
  {
    name: '2Change Films / Avang Music',
    role: 'Creative Director',
    period: '2009 – 2010',
    location: 'Los Angeles, CA',
    description: 'Produced 150 music videos. Managed schedule, budget, and creative concepts.',
  },
  {
    name: 'Godboy',
    role: 'Producer & Director',
    period: '2008 – 2009',
    location: 'Houston, TX',
    description:
      'Arranged financing and managed all aspects of production. Completed pre-production in 3 weeks; marketed finished production.',
  },
  {
    name: 'PBS — Hurricane Katrina Documentary',
    role: 'Assistant Producer & Supervising Editor',
    period: '2006',
    location: 'New Orleans, LA',
    description:
      '30-minute documentary on Jazz artists after Hurricane Katrina. Monitored live broadcasts and oversaw post-production.',
  },
  {
    name: 'NIW Films',
    role: 'Producer & Technical Director',
    period: '2006 – 2007',
    location: 'Houston, TX',
    description:
      'Multi-camera productions of local sports teams. Two award-winning short films.',
  },
];

// ─── PUBLICATIONS ──────────────────────────────────────────────

export interface Publication {
  title: string;
  subtitle: string;
  series:
    | 'utility-network'
    | 'non-fiction'
    | 'fiction'
    | 'meditations'
    | 'epic'
    | 'childrens'
    | 'cinema';
  description: string;
  keyConcepts: string[];
  audience: string;
  color: string;
  cover?: string;
  link?: string;
  linkLabel?: string;
  secondaryLink?: string;
  secondaryLinkLabel?: string;
  badge?: string;
}

export const PUBLICATIONS: Publication[] = [
  // ── THE UTILITY NETWORK ──────────────────────────────────────
  {
    title: 'The Master Work Function',
    cover: '/images/covers/master-work-function.jpeg',
    subtitle: 'A Scalar Potential for Hybrid Human–Machine Meaningful Work',
    series: 'utility-network',
    description:
      'A technical treatise synthesizing mathematical economics, control theory, and nonequilibrium thermodynamics to derive a scalar potential for meaningful work in hybrid human-AI systems. Accompanied by the open-access engrXiv preprint (427 downloads).',
    keyConcepts: ['Scalar Potential Theory', 'Hybrid Optimization', 'Mechanism Design'],
    audience: 'Economists, Systems Engineers, AI Researchers',
    color: '#3DD8B0',
    link: 'https://www.amazon.com/dp/B0G87BZ2J8',
    linkLabel: 'Amazon Kindle',
    secondaryLink: 'https://engrxiv.org/preprint/view/4530',
    secondaryLinkLabel: 'engrXiv Paper · 427 Downloads',
    badge: 'Kindle + engrXiv (427 Downloads)',
  },
  {
    title: 'The Work Worth Doing',
    cover: '/images/covers/work-worth-doing.jpeg',
    subtitle: 'A Book for Everyone About Meaningful Work in the Age of AI',
    series: 'utility-network',
    description:
      'Translates The Master Work Function into a practical guide for navigating the AI transition. Introduces the 6-Dimension Meaning Framework and the Normie Manifesto.',
    keyConcepts: ['6-Dimension Framework', 'Normie Manifesto', 'Future-Proofing'],
    audience: 'Professionals, Students, Career Changers',
    color: '#0EA5E9',
    link: 'https://www.amazon.com/dp/B0G87CRJZG',
    linkLabel: 'Amazon Kindle',
    badge: 'Live on Kindle',
  },
  {
    title: 'Neuro-Mimetic Architecture',
    cover: '/images/covers/neuro-mimetic.jpeg',
    subtitle: 'Culturing the Autonomous Conglomerate',
    series: 'utility-network',
    description:
      'An alternative to corporate hierarchies modeled on the human nervous system. Details the Autonomous Conglomerate using neurobiology, graph signal processing, chaos theory, and blockchain.',
    keyConcepts: ['Bio-Inspired Design', 'Dragonfly Paradigm', 'Blockchain Nervous System'],
    audience: 'DAO Architects, Complexity Scientists, Strategists',
    color: '#8B5CF6',
    link: 'https://www.amazon.com/dp/B0G87VR35K',
    linkLabel: 'Amazon Kindle',
    badge: 'Live on Kindle',
  },
  {
    title: 'Growing Companies Like Brains',
    cover: '/images/covers/growing-companies.jpeg',
    subtitle: 'The Biological Path to Infinite Scale',
    series: 'utility-network',
    description:
      'The narrative companion to Neuro-Mimetic Architecture. Uses neurodevelopment as a blueprint for scaling organizations through childhood, adolescence, and maturity phases.',
    keyConcepts: ['Tri-Phasic Dynamics', 'Culturing Culture', 'The Infinite Game'],
    audience: 'Founders, CEOs, Venture Capitalists',
    color: '#F59E0B',
    link: 'https://www.amazon.com/dp/B0G71WFSHK',
    linkLabel: 'Amazon Kindle',
    badge: 'Live on Kindle',
  },
  {
    title: 'Dynamic Phenomenology',
    cover: '/images/covers/dynamic-phenomenology.jpeg',
    subtitle: 'A Nine-Order Architecture of Experience',
    series: 'utility-network',
    description:
      'Maps experience using nine orders of temporal derivatives — from position through schizoanalysis. A formal system integrating phenomenology, physics, and Eastern contemplative traditions.',
    keyConcepts: ['Nine Orders', 'Attention as Practice', 'Integration with Physics'],
    audience: 'Philosophers, Consciousness Researchers, Systems Thinkers',
    color: '#EC4899',
    link: 'https://www.amazon.com/dp/B0G88PCWY5',
    linkLabel: 'Amazon Kindle',
    badge: 'Live on Kindle',
  },
  {
    title: 'The Post-Scarcity Manifesto',
    cover: '/images/covers/post-scarcity.jpeg',
    subtitle: 'A Grand Synthesis',
    series: 'utility-network',
    description:
      'Brings together the mathematical apparatus of the Master Work Function, institutional architecture of Neuro-Mimetic Architecture, and phenomenological structure of Dynamic Phenomenology into a synthesis for civilization beyond scarcity.',
    keyConcepts: ['Scarcity Operating System', 'Post-Labor Architecture', 'Transformation Roadmap'],
    audience: 'Policy Makers, Futurists, Systems Architects',
    color: '#EF4444',
    link: 'https://www.amazon.com/dp/B0G866SW52',
    linkLabel: 'Amazon Kindle',
    badge: 'Live on Kindle',
  },
  {
    title: 'Design Principles for Modern Industrial Automation',
    cover: '/images/covers/industrial-automation.jpg',
    subtitle: 'The Spectrum of Agency and Optionality in Human–Machine Systems',
    series: 'utility-network',
    description:
      'A five-part engineering treatise on industrial philosophy and human-machine systems architecture. Examines the primacy of operator agency, accountability of autonomous machines, and resilient factory control design.',
    keyConcepts: ['Industrial Control', 'Operator Agency', 'Autonomous Operations'],
    audience: 'Control Engineers, Robotics Architects, Operations Leaders',
    color: '#D97706',
    link: 'https://shop.theutilitycompany.co',
    badge: '2026 Treatise',
  },
  {
    title: 'The Theory of Intentionality',
    cover: '/images/covers/theory-of-intentionality.jpg',
    subtitle: 'Criticality, Singularity, and the Chimeric Phase',
    series: 'utility-network',
    description:
      'A mathematical, cosmological, and philosophical treatise modeling the universe as an informational substrate evolving toward directed agency through criticality, phase transitions, and Gödelian incompleteness.',
    keyConcepts: ['Informational Ontology', 'Criticality Attractor', 'Gödelian Engine'],
    audience: 'Physicists, Philosophers of Mind, Complexity Researchers',
    color: '#14B8A6',
    link: 'https://shop.theutilitycompany.co',
    badge: '2026 Treatise',
  },
  {
    title: 'The Metaphysics of Memory',
    cover: '/images/covers/metaphysics-of-memory.jpg',
    subtitle: 'Impression, Retention, and the Dynamism of Being',
    series: 'utility-network',
    description:
      'A five-part treatise across analytical philosophy, natural philosophy, and speculative ontology investigating physical impression, the spectrum of material retention, and how matter records history.',
    keyConcepts: ['Memory of Objects', 'Spectrum of Retention', 'Speculative Ontology'],
    audience: 'Philosophers, Systems Theorists, Cognitive Scientists',
    color: '#CD7F32',
    link: 'https://shop.theutilitycompany.co',
    badge: '2026 Treatise',
  },

  // ── TRADE NON-FICTION ────────────────────────────────────────
  {
    title: 'The Art of Synchronization',
    cover: '/images/covers/art-of-synchronization.jpg',
    subtitle: 'A Guided Tour of Spontaneous Order, from Pendulums to Minds',
    series: 'non-fiction',
    description:
      'A fifteen-chapter tour of spontaneous order — from Huygens’s coupled pendulum clocks, flashing fireflies, and Kuramoto’s phase transition to continental power grids, chimera states, cortical gamma waves, and quantum time crystals.',
    keyConcepts: ['Coupled Oscillators', 'Kuramoto Transition', 'Biophysics & Chaos'],
    audience: 'Science Readers, Mathematicians, Engineers, Curious Generalists',
    color: '#38BDF8',
    link: 'https://www.amazon.com/dp/B0HRC25WPX',
    linkLabel: 'Amazon Kindle',
    badge: 'Live on Kindle',
  },
  {
    title: 'Karma & AI',
    cover: '/images/covers/karma-and-ai.jpg',
    subtitle: 'From Ancient Intention to Agency, Alignment, and Meaning in the Age of Intelligent Machines',
    series: 'non-fiction',
    description:
      'Connects 3,500 years of classical Indian and East Asian philosophy with cybernetics, reinforcement learning, evolutionary game theory, and AI alignment — showing how computer science independently rediscovered the formal dynamics of causal memory and intention.',
    keyConcepts: ['AI Alignment', 'Credit Assignment', 'Cybernetics & Ethics'],
    audience: 'AI Engineers, Philosophers, Technologists, Policy Thinkers',
    color: '#A855F7',
    link: 'https://www.amazon.com/dp/B0HRCBQ8R4',
    linkLabel: 'Amazon Kindle',
    badge: 'Live on Kindle',
  },
  {
    title: 'The History & Future of Value',
    cover: '/images/covers/history-future-of-value.jpg',
    subtitle: 'From Clay Ledgers and Marginal Scarcity to Meaning in an Age of Abundant Intelligence',
    series: 'non-fiction',
    description:
      'Traces valuation from microbial energy budgets and dopamine prediction errors through Mesopotamian clay tablets, marginal utility, and Hayekian price signals to Baumol’s cost disease, AI bottlenecks, and Kant’s distinction between price and dignity.',
    keyConcepts: ['Economic History', 'Thermodynamics of Value', 'AI Bottlenecks'],
    audience: 'Economists, Founders, Technologists, General Non-Fiction Readers',
    color: '#F59E0B',
    link: 'https://shop.theutilitycompany.co',
    badge: '2026 Release',
  },

  // ── FICTION & THE BANSI INQUIRIES ────────────────────────────
  {
    title: 'The Rickshaw Diaries',
    cover: '/images/covers/the-rickshaw-diaries.jpg',
    subtitle: 'A Novel',
    series: 'fiction',
    description:
      'Two Indian-American college friends land in Mumbai, stumble into a loan-collection brawl under a flyover, lose their passports, and wind up fleeing across monsoon India in a yellow auto-rickshaw named Madhuri on the trail of a stolen tenth-century Chola bronze of Shiva.',
    keyConcepts: ['Literary Crime Comedy', 'Cross-India Road Novel', 'Antiquities Heist'],
    audience: 'Literary Fiction, Dark Comedy & Crime Thriller Readers',
    color: '#EAB308',
    badge: 'Novel',
  },
  {
    title: 'The Uncarved Mountain',
    cover: '/images/covers/the-uncarved-mountain.jpg',
    subtitle: 'A Novel of Ellora',
    series: 'fiction',
    description:
      'India, 972 CE. As a warlord marches on the rock-cut cliffs of Ellora, master architect Viśva Somapura and rival Buddhist, Śaiva, and Jain thinkers face a Great Debate that could end all three traditions — while uncovering the acoustic secret hidden for four centuries inside the stone.',
    keyConcepts: ['Historical Fiction', '10th-Century Deccan', 'Sacred Architecture'],
    audience: 'Historical Fiction & Philosophical Novel Readers',
    color: '#EA580C',
    badge: 'Novel',
  },
  {
    title: 'Latency',
    cover: '/images/covers/latency.jpg',
    subtitle: 'A Novel',
    series: 'fiction',
    description:
      'After sixteen elite operators breach a mountain lab in the Caucasus and lay down their rifles alongside their enemies, cortical biophysicist Dr. Aleksander Vanev stands trial in a Faraday-shielded Virginia courtroom. On Day Twenty-One — the exact threshold of cortical percolation — he begins cross-examining the prosecution himself.',
    keyConcepts: ['Speculative Legal Thriller', 'Cortical Neurobiology', 'Free Will & Agency'],
    audience: 'Hard Sci-Fi, Legal Thriller & Speculative Fiction Readers',
    color: '#06B6D4',
    badge: 'Novel',
  },
  {
    title: 'The Embalming of Baba Bhairav',
    cover: '/images/covers/baba-bhairav.jpg',
    subtitle: 'A Novel',
    series: 'fiction',
    description:
      'A former Mumbai mortality actuary living beside Varanasi’s cremation ghats accidentally goes viral after auditing a Cabinet Minister’s cardiac odds over ginger tea served in a 1912 medical cranium. Swept into the Chief Minister’s chair by a freak populist wave, he must shatter his own cult of mandatory non-conformity before it consumes him.',
    keyConcepts: ['Political Satire', 'Dark Comedy', 'Varanasi'],
    audience: 'Literary Satire & Political Comedy Readers',
    color: '#F43F5E',
    badge: 'Novel',
  },
  {
    title: 'The Ninth Stepwell',
    cover: '/images/covers/the-ninth-stepwell.jpg',
    subtitle: 'A Novel · The Bansi Inquiries, Book 1',
    series: 'fiction',
    description:
      'Zalawad, Gujarat, March 1928. When a feared feudal landlord is found murdered ninety feet underground in an ancient stepwell, a barefoot bone-setter and well-listener named Bansi and a dyspeptic Parsi clerk carrying Dante’s Inferno have nine days to clear their village before a colonial blood-fine destroys it. Also written in Gujarati as નવમી વાવ.',
    keyConcepts: ['Historical Mystery', '1928 Colonial Gujarat', 'The Bansi Inquiries'],
    audience: 'Historical Mystery & Literary Detective Readers',
    color: '#0D9488',
    badge: 'The Bansi Inquiries #1',
  },

  // ── MEDITATIONS SERIES ───────────────────────────────────────
  {
    title: 'Imperial Topographies',
    cover: '/images/covers/imperial-topographies.jpeg',
    subtitle: "Milton's Paradise Lost and the Architecture of British Dominion",
    series: 'meditations',
    description:
      "Traces the arc from Milton's vision of obedience, hierarchy, and redemption to its embodiment in the pedagogical systems of the British Raj — showing how literary form becomes political force.",
    keyConcepts: ['Topography as Ideology', 'The Arminian Turn', 'Pedagogy and Power'],
    audience: 'Literary Scholars, Historians of Empire, Postcolonial Theorists',
    color: '#D97706',
    link: 'https://www.amazon.com/dp/B0G7RTFXPW',
    linkLabel: 'Amazon Kindle',
    badge: 'Live on Kindle',
  },
  {
    title: 'American Transcendentalism',
    cover: '/images/covers/american-transcendentalism.jpeg',
    subtitle: 'A Meditation for the Age of Machines',
    series: 'meditations',
    description:
      'Emerson, Thoreau, and modern networks. A synthesis of Dynamic Phenomenology, symbolic interactionism, and technological realities examining how to reclaim agency in an age of algorithmic control.',
    keyConcepts: ['The Neon Cage', 'The Symbolic Order', 'Solarpunk Horizon'],
    audience: 'Philosophers, Technologists, Community Organizers',
    color: '#10B981',
    link: 'https://www.amazon.com/dp/B0G8D92XL3',
    linkLabel: 'Amazon Kindle',
    badge: 'Live on Kindle',
  },

  // ── EPIC SERIES ──────────────────────────────────────────────
  {
    title: 'Atlantis',
    cover: '/images/covers/atlantis.png',
    subtitle: 'An Epic in Three Books',
    series: 'epic',
    description:
      "4,700 lines of Miltonic blank verse spanning from before the Big Bang to the transformation of human destiny. Follows the corruption of Aethon, the discovery of Lyra, and the hidden history of humanity's cosmic origin.",
    keyConcepts: ['Miltonic Blank Verse', 'Numerological Structure', 'Cosmic Scope'],
    audience: 'Lovers of Epic Poetry, Science Fiction Readers, Milton Enthusiasts',
    color: '#6366F1',
    link: 'https://shop.theutilitycompany.co',
    badge: 'Verse Epic',
  },
  {
    title: 'Contemporanea',
    cover: '/images/covers/contemporanea.jpg',
    subtitle: 'A Modern Ramayana',
    series: 'epic',
    description:
      'A seven-book modern verse epic recasting Valmiki’s Ramayana inside an $80-billion American industrial dynasty — following Raymond Ashford, an heir engineered to embody duty, through corporate succession, exile, war, and moral reckoning.',
    keyConcepts: ['Modern Verse Epic', 'Seven-Book Retelling', 'Dynastic Tragedy'],
    audience: 'Readers of Literary Epics, Verse Novels & Classical Retellings',
    color: '#818CF8',
    badge: '7-Book Verse Epic',
  },

  // ── CHILDREN'S BOOKS: CHANDRA'S BIG WIDE WORLD ───────────────
  {
    title: "Chandra's Adventure in Asia",
    cover: '/images/covers/chandra-asia.jpg',
    subtitle: "Chandra's Big Wide World · Book 1",
    series: 'childrens',
    description:
      'A read-aloud watercolor picture book for ages 0–3 following Baby Chandra and her stitched blue elephant Nila across twelve stops in Asia — from marigolds in India and hill trains in Sri Lanka to pandas in China, koi ponds in Japan, and starry domes in Uzbekistan.',
    keyConcepts: ['Ages 0–3 Read-Aloud', 'Travelogue Watercolors', 'Find-the-Moon Game'],
    audience: 'Babies, Toddlers, Parents & Grandparents',
    color: '#FB923C',
    badge: 'Picture Book #1',
  },
  {
    title: "Chandra's Adventures in Europe",
    cover: '/images/covers/chandra-europe.jpg',
    subtitle: "Chandra's Big Wide World · Book 2",
    series: 'childrens',
    description:
      'Book 2 in the read-aloud picture book series following Baby Chandra and Nila from sunrise olive hills in Greece through Venetian canals, Swiss Alps cowbells, Paris croissants, Lisbon trams, Scottish Highland calves, and northern lights in Norway.',
    keyConcepts: ['Ages 0–3 Read-Aloud', 'Twelve European Stops', 'Bedtime Lullaby Rhythm'],
    audience: 'Babies, Toddlers, Parents & Grandparents',
    color: '#38BDF8',
    badge: 'Picture Book #2',
  },
  {
    title: "Chandra's Adventures in Africa",
    cover: '/images/covers/chandra-africa.jpg',
    subtitle: "Chandra's Big Wide World · Book 3",
    series: 'childrens',
    description:
      'Book 3 in the series traveling across twelve stops in Africa — from orange blossoms in Morocco and sails on the Nile to carved drums in Ghana, baby elephants beneath Kilimanjaro, rainbow mist at Victoria Falls, water lilies in Botswana, and penguins at Cape Town.',
    keyConcepts: ['Ages 0–3 Read-Aloud', 'Twelve African Stops', 'Interactive Sound Words'],
    audience: 'Babies, Toddlers, Parents & Grandparents',
    color: '#FBBF24',
    badge: 'Picture Book #3',
  },

  // ── CINEMA SERIES ────────────────────────────────────────────
  {
    title: 'Mantri (मंत्री)',
    cover: '/images/covers/mantri.jpeg',
    subtitle: 'A Political Thriller',
    series: 'cinema',
    description:
      'A Home Minister captured by militants is forced to relive memories of those his policies harmed. Structured as a mainstream Hindi cinema screenplay with six original songs and trilingual dialogue.',
    keyConcepts: ['Memory Extraction', 'Political Drama', 'Bollywood Format'],
    audience: 'Producers, Directors, Film Students',
    color: '#F97316',
    link: 'https://shop.theutilitycompany.co',
    badge: 'Feature Screenplay',
  },
];

// ─── ACADEMIC ──────────────────────────────────────────────────

export interface AcademicEntry {
  type: 'publication' | 'presentation' | 'poster' | 'lecture';
  title: string;
  venue: string;
  date: string;
  description: string;
  doi?: string;
  authors?: string;
  link?: string;
  pdfUrl?: string;
  downloads?: number;
  highlightMetric?: string;
}

export const ACADEMIC_ENTRIES: AcademicEntry[] = [
  {
    type: 'publication',
    title: 'The Master Work Function: A Scalar Potential for Hybrid Human–Machine Meaningful Work',
    venue: 'engrXiv (Engineering Archive)',
    date: 'April 2025 · Updated Nov 2026',
    description:
      'Axiomatic, dynamical, and empirically validated framework deriving a scalar socio-technical potential for meaningful human-AI work, a socio-technical Jarzynski equality, and a minimum-dissipation deployment geodesic — tested across 873 U.S. occupations (124.0M workers in O*NET 30.1, BLS OEWS, and Anthropic Economic Index telemetry) and 10,483 NORC General Social Survey respondents.',
    doi: '10.31224/4530',
    authors: 'Patel, K.',
    link: 'https://engrxiv.org/preprint/view/4530',
    pdfUrl: 'https://engrxiv.org/preprint/download/4530/14314',
    downloads: 427,
    highlightMetric: '427 Downloads on engrXiv',
  },
  {
    type: 'publication',
    title:
      'Stem cell-specific ecdysone signaling regulates the development and function of a Drosophila sleep homeostat',
    venue: 'Current Biology',
    date: '2024',
    description:
      'Published research on stem cell ecdysone signaling and sleep homeostasis in Drosophila melanogaster.',
    doi: 'S0960-9822(24)01231-4',
    authors: 'Wani, A.R., Chowdhury, B., Luong, J., Chaya, G.M., Patel, K., et al.',
    link: 'https://www.cell.com/current-biology/fulltext/S0960-9822(24)01231-4',
  },
  {
    type: 'lecture',
    title: 'Open-source research tools and ethomics',
    venue: 'Pueblo Brain Science Workshop (Zia Pueblo / Albuquerque)',
    date: 'May 2022',
    description:
      'Lectured on open-source tools for behavioral neuroscience research to diverse audience of researchers and students.',
  },
  {
    type: 'presentation',
    title: 'Transcription factor AP-2 and sleep behavior in Drosophila',
    venue: 'Biochemistry & Molecular Biology Research Day',
    date: 'May 2022',
    description:
      'Presented original research on the role of AP-2 transcription factor in regulating sleep behavior.',
  },
  {
    type: 'poster',
    title: 'Therapeutic applications of CRISPR-Cas9',
    venue: 'Genetics Poster Presentation',
    date: 'May 2019',
    description:
      'Explored current and future therapeutic applications of CRISPR-Cas9 gene editing technology.',
  },
  {
    type: 'presentation',
    title: 'Changes in male attraction after experiencing vaginal birth',
    venue: 'United Sociologists of the Valley',
    date: 'July 2016',
    description: 'Early research exploring intersections of biology and social behavior.',
  },
];

// ─── EDUCATION ─────────────────────────────────────────────────

export interface Education {
  degree: string;
  institution: string;
  location: string;
  year: string;
  honors?: string[];
  description?: string;
}

export const EDUCATION: Education[] = [
  {
    degree: 'Ph.D. in Mechanical Engineering & Biology (Neuroscience)',
    institution: 'University of New Mexico',
    location: 'Albuquerque, NM',
    year: '2022 – 2023',
    description:
      'Interdisciplinary research focused on reservoir computing, synchronization, and chaos theory. Discontinued to pursue entrepreneurial ventures.',
  },
  {
    degree: 'Bachelor of Science in Biochemistry',
    institution: 'University of New Mexico',
    location: 'Albuquerque, NM',
    year: '2022',
    honors: [
      'Summa Cum Laude',
      'Richard B. Loftfield Award for exemplary research',
      'Top of graduating class',
    ],
  },
  {
    degree: 'Bachelor of Arts in English Studies',
    institution: 'University of New Mexico',
    location: 'Albuquerque, NM',
    year: '2022',
    honors: [
      'Summa Cum Laude',
      'Elsie and James Demas Scholarship',
      'Top of graduating class',
    ],
  },
  {
    degree: 'Conservatory in Film Direction',
    institution: 'New York Film Academy',
    location: 'Los Angeles, CA',
    year: '2010',
  },
  {
    degree: 'Associates in Creative Arts',
    institution: 'Whistling Woods International',
    location: 'Mumbai, India',
    year: '',
  },
];

// ─── SKILLS ────────────────────────────────────────────────────

export interface SkillCategory {
  name: string;
  skills: string[];
}

export const SKILLS: SkillCategory[] = [
  {
    name: 'Programming & Data',
    skills: [
      'Python', 'TypeScript', 'JavaScript', 'C++', 'SQL', 'MongoDB',
      'PostgreSQL', 'MATLAB', 'R / Rethomics', 'Solidity', 'Smart Contracts',
    ],
  },
  {
    name: 'Cloud & AI',
    skills: [
      'Google Cloud', 'OpenAI API', 'Docker', 'AutoGen v0.4',
      'WebRTC Voice AI', 'Claude', 'Local LLMs', 'Generative Art',
    ],
  },
  {
    name: 'Hardware & Scientific',
    skills: [
      '3D Printing (FDM & Resin)', 'Laser CNC', 'Blender (3D Modeling)',
      'Ethoscope', 'PiVR', 'DAM System', 'Flywire Connectome',
      'Bioinformatics (Chimera)',
    ],
  },
  {
    name: 'Creative & Media',
    skills: [
      'Adobe Suite', 'Final Cut Pro', 'Logic Pro', 'After Effects',
      'Unreal Engine', 'Motion', 'InDesign', 'Premiere Pro',
    ],
  },
];

// ─── BUILDS ────────────────────────────────────────────────────

export interface Build {
  title: string;
  category: string;
  description: string;
  specs: string[];
  image?: string;
  images?: string[];
  videos?: string[];
}

export const BUILDS: Build[] = [
  {
    title: 'Ethoscope Array',
    category: 'Neuroscience',
    description:
      'High-throughput Drosophila behavior and sleep tracking system. Ethoscopes use machine vision and real-time tracking for long-duration experiments with minimal manual intervention.',
    specs: [
      'Raspberry Pi-based tracking units',
      'Infrared illumination for dark-cycle recording',
      'Machine vision tracking algorithms',
      'Multi-unit parallel experiment support',
    ],
    images: [
      '/images/ethoscopes/IMG_1020.JPEG',
      '/images/ethoscopes/IMG_1477.JPG',
      '/images/ethoscopes/IMG_2043.jpeg',
      '/images/ethoscopes/IMG_2145.jpg',
      '/images/ethoscopes/IMG_2146.jpg',
      '/images/ethoscopes/IMG_2996.JPEG',
    ],
  },
  {
    title: 'PiVR System',
    category: 'Neuroscience',
    description:
      'Raspberry Pi Virtual Reality system for closed-loop optogenetic and thermogenetic experiments on freely moving insects. Enables real-time stimulus delivery based on animal position.',
    specs: [
      'Real-time animal tracking at 30+ fps',
      'Closed-loop LED/thermal stimulus delivery',
      'Custom 3D-printed enclosures',
      'Python control software',
    ],
    images: [
      '/images/pivr/IMG_2920.JPEG',
      '/images/pivr/7E3DAE6F-5EE6-4A3D-A59B-8195097572F7.JPEG',
      '/images/pivr/Figure Final.PNG',
    ],
    videos: [
      '/images/pivr/moonwalkers.mp4',
    ],
  },
  {
    title: 'Peristaltic Pump System',
    category: 'Lab Engineering',
    description:
      'Custom-built peristaltic pump for precise fluid delivery in biological experiments. Designed for controlled drug administration in ethomics setups.',
    specs: [
      'Stepper motor-driven peristalsis',
      'Programmable flow rate control',
      'Arduino/RPi microcontroller interface',
      'Multi-channel capability',
    ],
    videos: [
      '/images/peristalticpump/pump_demo.mp4',
      '/images/peristalticpump/IMG_5332.mp4',
    ],
  },
  {
    title: 'Shallow Water Culture Grow',
    category: 'Agriculture',
    description:
      'Hydroponic shallow water culture (SWC) system for cannabis vegetation. Optimized for root oxygenation, nutrient uptake, and rapid vegetative growth.',
    specs: [
      'Aerated nutrient reservoir',
      'Net pot suspension system',
      'pH and EC monitoring',
      'LED grow lighting integration',
    ],
    images: [
      '/images/swc/IMG_1418.JPEG',
      '/images/swc/IMG_1773.JPEG',
    ],
    videos: [
      '/images/swc/IMG_0420_web.mp4',
      '/images/swc/IMG_0423_web.mp4',
      '/images/swc/IMG_0425_web.mp4',
      '/images/swc/IMG_0432_web.mp4',
      '/images/swc/IMG_0433_web.mp4',
      '/images/swc/IMG_0435_web.mp4',
      '/images/swc/IMG_1418.mp4',
      '/images/swc/IMG_1773.mp4',
    ],
  },
  {
    title: 'Seedling Propagation Station',
    category: 'Agriculture',
    description:
      'Controlled-environment seedling propagation system for starting clones and seedlings under optimized light, humidity, and temperature conditions before transplanting to vegetative growth systems.',
    specs: [
      'Humidity dome propagation trays',
      'T5 fluorescent and LED lighting',
      'Temperature-controlled heating mats',
      'Misting and clone nutrient protocols',
    ],
    videos: [
      '/images/seedlingprop/IMG_1056.mp4',
    ],
  },
  {
    title: 'Microtubule Cymatic Reservoir Computer',
    category: 'Unconventional Computing',
    description:
      'A GPU-native, neuroplastic Language Reservoir Model (LRM) built to simulate biological cytoskeletal dynamics. It features a 6,500-dimensional, 4-layer hierarchical architecture (Φ-Fast, Φ-Mid, Φ-Slow, Σ-Record) that utilizes Hebbian and Anti-Hebbian learning alongside Intrinsic Plasticity. The system uses Jaeger Conceptors to govern intentional state spaces, allowing it to translate chaotic real-time telemetry into coherent semantic responses.',
    specs: [
      '6,500-dimensional 4-layer architecture',
      'Hebbian + Anti-Hebbian learning with Oja\'s Rule',
      'Intrinsic Plasticity (gain/bias adaptation)',
      'Conceptor-gated semantic generation',
    ],
    images: [
      '/images/reservoir/nominal.png',
      '/images/reservoir/elevated.png',
      '/images/reservoir/catastrophic.png',
    ],
  },
];

// ─── RESEARCH FRAMEWORKS ───────────────────────────────────────

export interface DPFOrder {
  order: number;
  name: string;
  japanese?: string;
  derivative: string;
  theme: string;
  philosophy: string;
  practical: string;
  principle: string;
  image?: string;
}

export const DPF_ORDERS: DPFOrder[] = [
  {
    order: 0,
    name: 'Kaizen',
    japanese: '改善',
    derivative: 'x (Position)',
    theme: 'Observe',
    philosophy: "Husserl's attention to the \"now,\" Heidegger's \"thrownness\"",
    practical: 'Honest baseline assessment, SWOT, quarterly audits',
    principle: 'Continuous improvement begins with rigorous acceptance of the current state.',
    image: '/images/dpf/IMG_1011.JPG',
  },
  {
    order: 1,
    name: 'Ikigai',
    japanese: '生き甲斐',
    derivative: 'v = dx/dt (Velocity)',
    theme: 'Process',
    philosophy: "Bergson's élan vital, Aristotelian telos",
    practical: 'Strategic alignment, OKRs, kill-switches for misaligned growth',
    principle: 'Purpose-driven movement. Speed without direction is noise.',
    image: '/images/dpf/IMG_1012.JPG',
  },
  {
    order: 2,
    name: 'Shoshin',
    japanese: '初心',
    derivative: 'a = dv/dt (Acceleration)',
    theme: 'Integrate',
    philosophy: "Beginner's Mind, Platonic ascent",
    practical: 'Retrospectives, double-loop learning, market feedback',
    principle: "Cultivating the beginner's mind to allow trajectories to adapt.",
    image: '/images/dpf/IMG_1013.JPG',
  },
  {
    order: 3,
    name: 'Kintsugi',
    japanese: '金継ぎ',
    derivative: 'j = da/dt (Jerk)',
    theme: 'Observe',
    philosophy: 'Hegelian Aufhebung, episteme shifts',
    practical: 'Post-mortem gilding, valuing scars as data assets',
    principle: 'Finding beauty in the breaks. Discontinuity is a gateway.',
    image: '/images/dpf/IMG_1014.JPG',
  },
  {
    order: 4,
    name: 'Wabi-Sabi',
    japanese: '侘寂',
    derivative: 's = dj/dt (Snap)',
    theme: 'Process',
    philosophy: "Gadamer's fusion of horizons, Confucian Li",
    practical: 'Decisive action at tipping points, acceptance of transience',
    principle: 'Embracing transience and imperfection at thresholds.',
    image: '/images/dpf/wabi_sabi_square.png',
  },
  {
    order: 5,
    name: 'Shinrin-Yoku',
    japanese: '森林浴',
    derivative: 'c = ds/dt (Crackle)',
    theme: 'Integrate',
    philosophy: "Islamic Tawḥīd, Daoist Qi, Huayan Buddhism's Indra's Net",
    practical: 'Multi-scale organizational design, signal detection',
    principle: 'Immersing in the forest of complexity to discover patterns.',
    image: '/images/dpf/IMG_1016.JPG',
  },
  {
    order: 6,
    name: 'Omotenashi',
    japanese: 'おもてなし',
    derivative: 'p = dc/dt (Pop)',
    theme: 'Orchestrate',
    philosophy: 'Levinasian ethics, Buddhist Karuṇā',
    practical: 'Servant leadership, anticipatory fulfillment',
    principle: 'Wholehearted hospitality. Interdependence orchestrated.',
    image: '/images/dpf/IMG_1017.JPG',
  },
  {
    order: 7,
    name: 'Ecology',
    japanese: '生態学',
    derivative: 'Systemic Sustainability',
    theme: 'Integrate',
    philosophy: "Islamic Khalīfa, Daoist Ziran, Aristotelian telos",
    practical: 'ESG integration, long-cycle thinking',
    principle: 'To injure the web of life is to fray oneself.',
    image: '/images/dpf/IMG_1018.JPG',
  },
  {
    order: 8,
    name: 'Schizoanalysis',
    japanese: 'スキゾ分析',
    derivative: 'Creative Emergence',
    theme: 'Orchestrate',
    philosophy: "Deleuze-Guattari's Plane of Consistency, Zen Mu",
    practical: 'Hara Hachi Bu (80% capacity), 20% innovation reserve',
    principle: "Breaking yesterday's idols to stride beyond design.",
    image: '/images/dpf/IMG_1019.JPG',
  },
];

// ─── HERO DOMAINS ──────────────────────────────────────────────

export interface DomainCard {
  title: string;
  subtitle: string;
  href: string;
  icon: string;
  accent: string;
}

export const DOMAIN_CARDS: DomainCard[] = [
  {
    title: 'Research',
    subtitle: 'Theory of Intentionality · DPF · Reservoir Computing',
    href: '/research',
    icon: '◇',
    accent: '#3DD8B0',
  },
  {
    title: 'Ventures',
    subtitle: 'BasaltHQ Suite · LuminaPMS · TUC · Imursi',
    href: '/ventures',
    icon: '△',
    accent: '#8B5CF6',
  },
  {
    title: 'Publications',
    subtitle: '24 Books · Screenplay · Current Biology · engrXiv',
    href: '/publications',
    icon: '▢',
    accent: '#F59E0B',
  },
  {
    title: 'Builds',
    subtitle: 'Ethoscope · PiVR · Peristaltic Pump · Hydroponics',
    href: '/builds',
    icon: '⬡',
    accent: '#EC4899',
  },
  {
    title: 'Design',
    subtitle: 'Interior · Graphic · Photography · Film · Animation',
    href: '/design',
    icon: '○',
    accent: '#0EA5E9',
  },
  {
    title: 'About',
    subtitle: 'Biochemistry × English · Summa Cum Laude × 2',
    href: '/about',
    icon: '◎',
    accent: '#EF4444',
  },
];
