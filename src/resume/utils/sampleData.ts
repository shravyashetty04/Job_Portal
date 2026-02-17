import type { ResumeData } from '../types';

function uid() {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export const SAMPLE_DATA: ResumeData = {
  personal: {
    name: 'Jane Doe',
    email: 'jane.doe@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA'
  },
  summary: 'Full-stack developer with 4 years of experience building scalable web applications. Passionate about clean code, user experience, and collaborative problem-solving. Led a team of 3 engineers to deliver a 40% performance improvement.',
  education: [
    { id: uid(), degree: 'B.S. Computer Science', school: 'University of California', dates: '2016–2020' }
  ],
  experience: [
    {
      id: uid(),
      title: 'Senior Software Engineer',
      company: 'Tech Corp',
      dates: '2021–Present',
      description: 'Built a real-time analytics dashboard used by 10k+ users.\nImproved API response time by 50%.\nLed migration to TypeScript.'
    },
    {
      id: uid(),
      title: 'Software Engineer',
      company: 'Startup Inc',
      dates: '2020–2021',
      description: 'Developed REST APIs for e-commerce platform.\nAutomated testing reduced bugs by 30%.'
    }
  ],
  projects: [
    {
      id: uid(),
      title: 'Open Source CLI Tool',
      description: 'Built a CLI that helps developers scaffold projects. 5k+ npm downloads.',
      techStack: ['Node.js', 'TypeScript', 'Commander.js'],
      githubUrl: 'https://github.com/janedoe/cli-tool',
      liveUrl: ''
    },
    {
      id: uid(),
      title: 'Portfolio Website',
      description: 'Designed and implemented a performant portfolio with 95+ Lighthouse score.',
      techStack: ['React', 'Vite'],
      githubUrl: 'https://github.com/janedoe/portfolio',
      liveUrl: 'https://janedoe.dev'
    }
  ],
  skills: {
    technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
    soft: ['Team Leadership', 'Problem Solving'],
    tools: ['Git', 'Docker', 'AWS']
  },
  links: {
    github: 'https://github.com/janedoe',
    linkedin: 'https://linkedin.com/in/janedoe'
  }
};
