import { Experience } from '@/v4/shared/types/experience'

export const experiences: Experience[] = [
  {
    id: 'devstree-fullstack',
    company: 'Devstree IT Services Pvt. Ltd.',
    role: 'Full Stack Developer',
    type: 'full-time',
    location: 'Ahmedabad, Gujarat, India',
    remote: false,
    startDate: '2024-08-01',
    description:
      'Promoted to lead Full Stack development for complex enterprise solutions. Responsible for end-to-end architecture, from database design to high-fidelity frontend implementations.',
    achievements: [
      'Leading the architecture and development of scalable web applications using Next.js and Nest.js.',
      'Integrating advanced features like real-time notifications with Socket.io and secure payments with Stripe.',
      'Mentoring junior developers and interns, fostering a culture of clean code and performance optimization.',
      'Successfully delivered 10+ large-scale projects across various industries including E-commerce and Logistics.',
    ],
    impact: [
      {
        label: 'System Uptime',
        value: '99.9%',
        description: 'Ensured through AWS and Docker-based deployments.',
      },
      {
        label: 'Project Delivery',
        value: '10+',
        description: 'End-to-end management of client-facing products.',
      },
      { label: 'Team Growth', value: '5+', description: 'Engineers mentored and onboarded.' },
    ],
    techStack: ['Next.js', 'React', 'Node.js', 'Nest.js', 'PostgreSQL', 'Docker', 'AWS'],
    skills: ['Leadership', 'System Design', 'Project Management'],
    companyUrl: 'https://www.devstree.com',
  },
  {
    id: 'devstree-react',
    company: 'Devstree IT Services Pvt. Ltd.',
    role: 'React Developer',
    type: 'full-time',
    location: 'Ahmedabad, Gujarat, India',
    remote: false,
    startDate: '2023-11-01',
    endDate: '2024-07-31',
    description:
      'Specialized in building high-performance frontend interfaces and interactive dashboards for data-heavy applications.',
    achievements: [
      'Engineered complex React/Next.js components with focus on reusability and SEO efficiency.',
      'Implemented TanStack Query for efficient server state management, reducing API latency perception.',
      'Collaborated closely with design teams to translate Figma wireframes into pixel-perfect responsive code.',
    ],
    impact: [
      {
        label: 'Performance Score',
        value: '95+',
        description: 'Average Lighthouse score for delivered web pages.',
      },
      {
        label: 'Code Reusability',
        value: '40%',
        description: 'Increased through internal UI component library.',
      },
    ],
    techStack: ['React', 'Next.js', 'TanStack Query', 'Redux', 'Tailwind CSS', 'Framer Motion'],
    skills: ['Frontend Optimization', 'Responsive Design'],
    companyUrl: 'https://www.devstree.com',
  },
  {
    id: 'devstree-intern',
    company: 'Devstree IT Services Pvt. Ltd.',
    role: 'React Intern',
    type: 'internship',
    location: 'Ahmedabad, Gujarat, India',
    remote: false,
    startDate: '2023-04-01',
    endDate: '2023-10-31',
    description:
      'Gained hands-on experience in the MERN stack while contributing to production-level features.',
    achievements: [
      'Assisted in developing cross-platform components for client dashboards.',
      'Mastered the basics of state management and component lifecycle in large-scale applications.',
      'Integrated RESTful APIs and handled complex form state validations.',
    ],
    impact: [
      {
        label: 'Learning Velocity',
        value: 'Fast',
        description: 'Assigned to production projects within 2 months.',
      },
    ],
    techStack: ['JavaScript', 'HTML/CSS', 'React', 'Git', 'Bootstrap'],
    skills: ['MERN Stack', 'Collaboration'],
    companyUrl: 'https://www.devstree.com',
  },
]
