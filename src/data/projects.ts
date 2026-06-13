import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'storytime',
    title: 'Storytime for Kids',
    category: 'pm',
    tags: ['EdTech', 'Mobile', '0→1', 'iOS & Android', 'Ongoing'],
    description:
      "Led end-to-end delivery on a 0→1 AI children's storytelling and literacy app, from product definition through to MVP launch on iOS and Android. Defined user journeys, feature specifications, screen-level UI/UX, and acceptance criteria. Coordinated 60+ contributors across mobile, backend, QA, DevOps, and marketing. Owned API validation, regression testing, and app store submission across both platforms. Post-launch, managing the feedback pipeline and using findings to inform the next iteration.",
    link: 'https://storytimeapp.me',
    linkLabel: 'storytimeapp.me',
  },
  {
    id: 'skillbridge-credlane',
    title: 'SkillBridge / CredLane',
    category: 'pm',
    tags: ['SaaS', 'Platform', '0→1', 'HNG i14'],
    description:
      'Led product definition and strategy for a two-sided verified talent pipeline connecting pre-assessed African professionals with employers. Defined the full platform architecture across both talent and employer flows, covering user journeys, edge cases, system interactions, and screen-level UI/UX specifications. Authored 20+ product artefacts spanning PRD, FRD, Mini FRD, and split frontend and backend TRDs. Wrote 60+ engineering tickets with full user stories, acceptance criteria, and endpoint behaviour. Worked directly with developers on implementation, reviewing builds against Figma, flagging deviations, and resolving edge cases in real time.',
    link: 'https://docs.google.com/document/d/1Yy6TsvSDDmNpOQmZdrOpIf27l4A4xX6jx5kmxWGJSgY/edit?usp=sharing',
    linkLabel: 'CredLane PRD',
  },
  {
    id: 'synaptra',
    title: 'Synaptra',
    category: 'pm',
    tags: ['NeuroTech', 'Research', 'AI', 'Personal'],
    description:
      'Independently conceptualised a VR cognitive intervention platform for adults with Mild Cognitive Impairment. Started from scratch with no brief, researched neurodegeneration, behavioural biomarkers, existing clinical tools, and the MR/VR landscape before writing a single requirement. Authored a full MVP PRD covering system architecture, the Digital Neuro Fingerprint profiling model, clinical use cases, and a 12-month phased roadmap. Personal project at the intersection of computational neuroscience and AI. Not yet built.',
    link: 'https://docs.google.com/document/d/1NIl1miLFgYTaXxi2jxYqVGHzZ5GP6yW3mhmAJb_yiFU/edit',
    linkLabel: 'View PRD',
  },
  {
    id: 'oasis',
    title: 'Oasis',
    category: 'pm',
    tags: ['EdTech', 'SDG', 'Accessibility', '0→1'],
    description:
      'Led product definition for a disability-first learning platform for the SDG Design Challenge 2026. Grounded the product in real research, scraped the web, worked through academic papers, and reviewed accessibility compliance frameworks to understand what actually exists, what fails users, and where the gap was. Built the product around those findings rather than assumptions. Won.',
  },
  {
    id: 'table4thirteen',
    title: 'Table4Thirteen',
    category: 'pm',
    tags: ['Operations', 'Product', '0→1', 'London'],
    description:
      'Joined at idea stage and built the operational and product foundation for what is now a private luxury social club for founders and professionals in London. Translated a concept into an executable product model, defining the experience formats, member journey, and operational workflows from scratch. Supported the build of the website, coordinated vendors, and established the systems that allowed the brand to scale across event types without rebuilding from scratch each time.',
    link: 'https://table4thirteen.com',
    linkLabel: 'table4thirteen.com',
  },
  {
    id: 'ealing-council',
    title: 'Ealing Council: Garage Asset Management',
    category: 'ba',
    tags: ['Public Sector', 'Process Improvement', 'BA'],
    description:
      'Ealing Council had a 1,900-garage portfolio where 37% of assets carried incorrect status classifications due to system limitations and no reconciliation process. Led the full business analysis engagement, conducting stakeholder interviews across departments, mapping the as-is and to-be processes to identify where classifications were breaking down, and designing the to-be state. Delivered a BRD, SOPs, RACI matrices, and reconciliation protocols that gave the council a repeatable process for maintaining asset accuracy going forward.',
    link: 'https://docs.google.com/document/d/154sFo8lTJF8uWAY6L8BnS797jIPFfELA4r-nvrziK6o/edit?usp=sharing',
    linkLabel: 'BRD doc',
  },
  {
    id: 'leasehold',
    title: 'Leasehold Enfranchisement Process Documentation',
    category: 'ba',
    tags: ['Legal', 'Compliance', 'Process Documentation', 'BA'],
    description:
      'A property law firm was managing 12 statutory deadlines across 7+ coordinating parties manually, creating real compliance risk. Documented the full statutory process, identified where deadline management was failing, and built a structured framework to fix it, covering an 8-phase process architecture, RACI matrices, standardized legal templates, and a deadline tracking system designed to remove reliance on individual memory and informal coordination.',
  },
  {
    id: 'former-tenant-arrears',
    title: 'Former Tenant Arrears Management',
    category: 'ba',
    tags: ['Social Housing', 'Process Redesign', 'BA'],
    description:
      'A social housing provider was managing former tenant arrears manually across Finance and Housing with no centralized tracking, particularly for high-value cases over £100. The lack of structure was creating compliance vulnerabilities and revenue leakage. Conducted cross-departmental analysis and requirements gathering, then redesigned the process around a rules-driven framework with automated case identification, escalation workflows, and system integration specifications to standardize decision-making and improve audit trails.',
  },
  {
    id: 'process-maps',
    title: 'Selected Process Maps',
    category: 'ba',
    tags: ['Process Mapping', 'BA', 'Documentation'],
    description:
      'A collection of process diagrams and workflow documentation across multiple projects, covering swimlane diagrams, BPMN workflows, data flows, and system interaction maps.',
  },
  {
    id: 'habit-tracker',
    title: 'Habit Tracker PWA',
    category: 'se',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vitest', 'Playwright'],
    description:
      'Built a progressive web app for tracking daily habits with offline-first support. Implemented full unit, integration, and E2E test coverage using Vitest and Playwright. Designed with a mobile-first approach and deployed on Vercel.',
    link: 'https://habit-tracker-brown-rho.vercel.app',
    linkLabel: 'Live demo',
  },
  {
    id: 'invoice-manager',
    title: 'Invoice Manager',
    category: 'se',
    tags: ['React', 'Tailwind CSS v4', 'TypeScript', 'HNG i14'],
    description:
      'Built a full invoice management application with complete CRUD operations, real-time search, and dark and light mode support. Implemented full test coverage across unit, integration, and E2E layers.',
  },
  {
    id: 'todo-app',
    title: 'Todo App',
    category: 'se',
    tags: [
      'React 19',
      'React Router v7',
      'TanStack Query',
      'Tailwind CSS',
      'Dexie.js',
      'Vite',
    ],
    description:
      'Built a full-featured todo application with real-time search, advanced filtering, pagination, and dedicated detail views per item. Implemented optimistic updates with error rollback, offline support via IndexedDB, and intelligent data caching. Structured around atomic component architecture and custom hooks.',
    link: 'https://todo-alt-psi.vercel.app',
    linkLabel: 'Live demo',
  },
  {
    id: 'todo-card',
    title: 'Todo Card Component',
    category: 'se',
    tags: ['HTML5', 'CSS3', 'Vanilla JavaScript'],
    description:
      'Built an accessible, responsive task card component as a standalone UI challenge. Implemented a live time-remaining counter, checkbox toggle with status updates, priority badge, and tag chips. Ensured full keyboard navigation, ARIA labels, and screen reader support throughout.',
    link: 'https://tdc-0.vercel.app',
    linkLabel: 'Live demo',
  },
  {
    id: 'advice-generator',
    title: 'Advice Generator',
    category: 'se',
    tags: ['HTML5', 'CSS Flexbox', 'Vanilla JavaScript', 'Advice Slip API'],
    description:
      'Built a responsive advice generator that fetches and displays random advice from the Advice Slip API on demand. Implemented async data fetching, hover and focus states, and a mobile-first responsive layout.',
    link: 'https://advice-generator-snowy-rho.vercel.app',
    linkLabel: 'Live demo',
  },
  {
    id: 'card-form',
    title: 'Interactive Card Details Form',
    category: 'se',
    tags: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'CSS Grid', 'Flexbox'],
    description:
      'Built an interactive payment card form with real-time card preview that updates as the user types. Implemented input formatting for card numbers, form validation with error feedback, and a clean responsive layout across mobile and desktop.',
    link: 'https://interactive-card-ten-zeta.vercel.app',
    linkLabel: 'Live demo',
  },
];
