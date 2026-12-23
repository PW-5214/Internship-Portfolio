export interface NavItem {
  id: string;
  label: string;
}

export const navItems: NavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'documents', label: 'Documents' },
  { id: 'contact', label: 'Contact' },
];

export interface TechStripItem {
  name: string;
  iconKey:
    | 'react'
    | 'javascript'
    | 'html5'
    | 'css3'
    | 'wordpress'
    | 'hostinger'
    | 'seo'
    | 'yolo'
    | 'makesense'
    | 'data';
}

export const portfolioData = {
  brand: 'PW.',
  personal: {
    fullName: 'Prathmesh Navnath Wavhal',
    displayName: 'Prathmesh Wavhal',
    role: 'Prompt Engineering Intern',
    organizationFull: 'RS’s Two Registers (OPC) Pvt. Ltd.',
    companyShort: 'Two Registers Pvt. Ltd.',
    companyWebsite: 'https://www.tworegisters.com/',
    domain: 'Prompt Engineering and Applied Web Development',
    duration: '1 June 2026 – 30 December 2026 (Scheduled)',
    status: 'Ongoing',
    location: 'Baramati, Maharashtra, India',
    introLabel: 'INTERNSHIP EXPERIENCE • 2026',
    summary:
      'During my internship at Two Registers, I worked on client websites, learning platforms, computer vision tasks and structured datasets, gaining practical experience across different areas of technology.',
    companyLogoUrl: '/images/company/two-registers-mark.png',
    companyWordmarkUrl: '/images/company/two-registers-logo.png',
  },
  techStrip: [
    { name: 'React.js', iconKey: 'react' },
    { name: 'JavaScript', iconKey: 'javascript' },
    { name: 'HTML5', iconKey: 'html5' },
    { name: 'CSS3', iconKey: 'css3' },
    { name: 'WordPress', iconKey: 'wordpress' },
    { name: 'Hostinger', iconKey: 'hostinger' },
    { name: 'SEO', iconKey: 'seo' },
    { name: 'YOLOv26', iconKey: 'yolo' },
    { name: 'Make Sense', iconKey: 'makesense' },
    { name: 'Data Preparation', iconKey: 'data' },
  ] satisfies TechStripItem[],
  groupPhoto: {
    /**
     * Add your internship group photograph inside `public/images/internship/`
     * and set `image: '/images/internship/internship_2rs.jpeg'`.
     */
    image: '/images/internship/internship_2rs.jpeg',
    alt: 'Internship group photograph at Two Registers',
    caption: 'Memories from my internship at Two Registers',
  },
  contact: {
    /**
     * Add your contact links below. Empty values are hidden cleanly in the footer.
     */
    email: '',
    linkedinUrl: '',
    githubUrl: '',
    resumeUrl: '',
    resumeFileName: 'Prathmesh_Wavhal_Resume.pdf',
  },
  footer: {
    bottomText: 'Internship Experience • Two Registers Pvt. Ltd. • 2026',
  },
};
