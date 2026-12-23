export interface TimelineMilestone {
  id: string;
  step: string;
  title: string;
  dateRange: string;
  summary: string;
  details: string;
  technologies: string[];
  isPlanned?: boolean;
}

export const timelineMilestones: TimelineMilestone[] = [
  {
    id: 'phase-01',
    step: '01',
    title: 'Technical Foundation',
    dateRange: '1–14 June 2026',
    summary: 'WordPress, Hostinger and frontend fundamentals.',
    details:
      'Familiarized with hosting environments, WordPress setup, HTML5, CSS3, JavaScript, and React component foundations.',
    technologies: ['WordPress', 'Hostinger', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'phase-02',
    step: '02',
    title: 'Website & LMS Development',
    dateRange: '15 June – 5 July 2026',
    summary: 'MediKatha and SkillGroom LMS contributions.',
    details:
      'Contributed React UI revisions and enquiry improvements for MediKatha alongside course, quiz, and Vimeo lesson organization for SkillGroom LMS.',
    technologies: ['React.js', 'CSS3', 'LMS', 'Vimeo'],
  },
  {
    id: 'phase-03',
    step: '03',
    title: 'Web Optimization & Computer Vision',
    dateRange: '6 July – 15 August 2026',
    summary: 'Samarth website and Anand Motors assignments.',
    details:
      'Refined responsive layouts and on-page SEO for Samarth Technoologies, and prepared industrial product annotations and preliminary YOLOv26 testing for Anand Motors (Haldex).',
    technologies: ['Responsive Design', 'SEO', 'Make Sense', 'YOLOv26'],
  },
  {
    id: 'phase-04',
    step: '04',
    title: 'Evaluation Workflow',
    dateRange: '16–31 August 2026',
    summary: 'VIT Smart India Hackathon evaluation.',
    details:
      'Supported Round 1 and Round 2 evaluation records, jury score tallying, and structured result formatting.',
    technologies: ['Data Management', 'Evaluation Workflow', 'Reporting'],
  },
  {
    id: 'phase-05',
    step: '05',
    title: 'Dataset Preparation',
    dateRange: '1–14 September 2026',
    summary: 'Ayurvedic text extraction and structured datasets.',
    details:
      'Extracted, formatted, and reviewed Ayurvedic source material for Piyush Nitripharma while preserving original domain terminology.',
    technologies: ['Text Processing', 'Data Structuring', 'Consistency Review'],
  },
  {
    id: 'phase-06',
    step: '06',
    title: 'Enterprise Applications',
    dateRange: 'Ongoing / Planned',
    summary: 'Global Enterprise business platform requirements.',
    details:
      'Outlined planned system requirements across CRM, ERP, inventory, B2B/B2C store, billing, and business analytics modules.',
    technologies: ['CRM & ERP', 'Inventory', 'Commerce', 'Analytics'],
    isPlanned: true,
  },
];
