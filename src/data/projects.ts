export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  description: string;
  contributions: string[];
  technologies: string[];
  liveUrl?: string;
  prUrl?: string;
  prPubliclyAccessible?: boolean;
  companyLogoUrl?: string;
  /**
   * Optional authorized logo(s) shown on neutral card covers when no full
   * project screenshot is available.
   */
  coverLogos?: Array<{ src: string; alt: string }>;
  coverTagline?: string;
  images: ProjectImage[];
  requiresAuth?: boolean;
  authNote?: string;
}

export interface PlannedProject {
  id: string;
  name: string;
  category: string;
  status: string;
  title: string;
  description: string;
  plannedScope: string[];
}

export interface CompanyWebsiteFeature {
  /**
   * Remains `false` until PR #1 (`rushikeshtanksale/TwoRegistersWebsite/pull/1`)
   * is accessible and its actual changes are verified.
   */
  enabled: boolean;
  title: string;
  category: string;
  description: string;
  contributions: string[];
  technologies: string[];
  liveUrl: string;
  prUrl: string;
  prPubliclyAccessible: boolean;
  logoUrl: string;
  images: ProjectImage[];
}

/**
 * Featured entry for Two Registers' official website.
 * Note: https://github.com/rushikeshtanksale/TwoRegistersWebsite/pull/1 returned
 * HTTP 404 (private/inaccessible repository), so PR changes and merge/deployment
 * status could not be verified. Set `enabled: true` and populate `contributions`
 * with verified items once confirmed.
 */
export const companyWebsiteFeature: CompanyWebsiteFeature = {
  enabled: false,
  title: 'Two Registers – Official Website Enhancement',
  category: 'Company Website Development & Optimization',
  description:
    'Frontend refinements, search engine optimization, performance tuning, and metadata updates for the official RS’s Two Registers (OPC) Pvt. Ltd. website.',
  contributions: [
    // Add only verified contributions after inspecting PR #1:
    // 'Search Engine Optimization.',
    // 'Website UI improvements.',
    // 'Frontend refinements.',
    // 'Performance optimization.',
    // 'Website content and metadata improvements.',
  ],
  technologies: ['React', 'SEO', 'Frontend Optimization'],
  liveUrl: 'https://www.tworegisters.com/',
  prUrl: 'https://github.com/rushikeshtanksale/TwoRegistersWebsite/pull/1',
  prPubliclyAccessible: false,
  logoUrl: '/images/company/two-registers-mark.png',
  images: [
    {
      src: '/images/company/two-registers-website.webp',
      alt: 'RS’s Two Registers (OPC) Pvt. Ltd. official website',
      caption: 'Official website — tworegisters.com',
    },
  ],
};

export const projects: ProjectItem[] = [
  {
    id: 'medikatha',
    name: 'MediKatha',
    category: 'Healthcare Website',
    description:
      'Improved website interfaces, page organization and enquiry features while supporting deployment.',
    contributions: [
      'React-based frontend revisions.',
      'Navigation improvements.',
      'Website page organization.',
      'Contact and enquiry interface improvements.',
      'Deployment support.',
    ],
    technologies: ['React.js', 'CSS3', 'JavaScript'],
    liveUrl: 'https://www.medikatha.in/',
    images: [
      {
        src: '/images/projects/medikatha/homepage.webp',
        alt: 'MediKatha clinical research website homepage',
        caption: 'Homepage and primary navigation',
      },
      {
        src: '/images/projects/medikatha/contact.webp',
        alt: 'MediKatha contact and enquiry page',
        caption: 'Contact page and multi-step enquiry interface',
      },
    ],
  },
  {
    id: 'skillgroom-lms',
    name: 'SkillGroom LMS',
    category: 'Educational Technology',
    description:
      'Organized course materials, quizzes and video lessons for a structured learning experience.',
    contributions: [
      'Theory page preparation.',
      'Course management.',
      'Quiz organization.',
      'Vimeo-based video lessons.',
      'Learning content preparation.',
    ],
    technologies: ['LMS', 'Vimeo', 'Content Management'],
    liveUrl: 'https://lms.skillgroom.in/login/index.php?loginredirect=1',
    coverLogos: [
      {
        src: '/images/projects/skillgroom/logo.webp',
        alt: 'SkillGroom official logo',
      },
    ],
    coverTagline: 'Course Modules · Quizzes · Vimeo Lessons',
    images: [],
  },
  {
    id: 'samarth-technoologies',
    name: 'Samarth Technoologies',
    category: 'Website Development & SEO',
    description:
      'Refined responsive layouts, website content and on-page SEO.',
    contributions: [
      'Responsive website improvements.',
      'Interface refinements.',
      'Website content updates.',
      'SEO improvements.',
      'Collaborative review.',
    ],
    technologies: ['Responsive Design', 'CSS3', 'SEO'],
    liveUrl: 'https://samarthtechnoologies.com/',
    images: [
      {
        src: '/images/projects/samarth/homepage.webp',
        alt: 'Samarth Technoologies homepage',
        caption: 'Homepage layout and service overview',
      },
    ],
  },
  {
    id: 'anand-motors-haldex',
    name: 'Anand Motors (Haldex)',
    category: 'Computer Vision',
    description:
      'Prepared industrial product image annotations and performed preliminary object detection testing.',
    contributions: [
      'Industrial product image annotation.',
      'Bounding box labelling.',
      'Dataset organization.',
      'Component identification.',
      'Preliminary YOLOv26 testing.',
      'Prediction output review.',
    ],
    technologies: ['YOLOv26', 'Make Sense', 'Computer Vision'],
    images: [
      {
        src: '/images/projects/anand-motors/detection.webp',
        alt: 'Anand Motors Haldex preliminary object detection prediction output',
        caption: 'Preliminary YOLOv26 component detection output',
      },
      {
        src: '/images/projects/anand-motors/annotation.webp',
        alt: 'Make Sense bounding-box annotation interface for Haldex industrial component',
        caption: 'Component-level bounding-box annotation in Make Sense',
      },
      {
        src: '/images/projects/anand-motors/dataset.webp',
        alt: 'Dataset class and defect subclass distribution overview',
        caption: 'Dataset class distribution overview',
      },
    ],
  },
  {
    id: 'vit-smart-india-hackathon',
    name: 'VIT Smart India Hackathon',
    category: 'Evaluation Management',
    description:
      'Supported multi-round evaluation workflows, score management and structured result reporting.',
    contributions: [
      'Round 1 and Round 2 evaluation.',
      'Team and evaluator records.',
      'Jury score management.',
      'Score tallying.',
      'Result preparation.',
    ],
    technologies: ['Data Management', 'Evaluation Workflow', 'Reporting'],
    liveUrl: 'https://si-h-phi.vercel.app/',
    coverLogos: [
      {
        src: '/images/projects/vit-sih/vit-logo.webp',
        alt: 'Vishwakarma Institute of Technology logo',
      },
      {
        src: '/images/projects/vit-sih/sih-logo.webp',
        alt: 'Smart India Hackathon emblem',
      },
    ],
    coverTagline: 'Round 1 & Round 2 Evaluation Workflow',
    images: [],
    requiresAuth: true,
    authNote: 'Access to the live platform may require authorization.',
  },
  {
    id: 'piyush-nitripharma',
    name: 'Piyush Nutripharma',
    category: 'Data Preparation',
    description:
      'Extracted and organized Ayurvedic source text into structured datasets while preserving the original terminology.',
    contributions: [
      'Text extraction.',
      'Dataset structuring.',
      'Information organization.',
      'Formatting.',
      'Consistency review.',
    ],
    technologies: ['Text Processing', 'Data Structuring', 'Data Validation'],
    liveUrl: 'https://piyushnutripharma.com/',
    images: [
      {
        src: '/images/projects/piyush-nutripharma/preview.webp',
        alt: 'Piyush Nutripharma official website',
        caption: 'Piyush Nutripharma × Sahyadri Nutraceuticals website',
      },
    ],
  },
];

export const plannedProject: PlannedProject = {
  id: 'global-enterprise',
  name: 'Global Enterprise',
  category: 'Enterprise Software',
  status: 'Ongoing / Planned',
  title: 'Integrated Business Management Platform',
  description:
    'Integrated business management platform covering CRM, ERP, inventory, commerce and business operations.',
  plannedScope: [
    'CRM & Sales',
    'ERP & Inventory',
    'B2B & B2C Commerce',
    'Billing & Payment Tracking',
    'Business Analytics',
    'Notification Automation',
  ],
};
