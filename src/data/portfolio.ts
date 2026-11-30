export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  githubUrl: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  about: string;
  avatarUrl: string;
  email: string;
  githubUrl: string;
  linkedinUrl?: string;
}

export const personalInfo: PersonalInfo = {
  name: 'Alex Morgan',
  role: 'Full-Stack Developer',
  tagline: 'Crafting warm, fast, and thoughtful web experiences.',
  about:
    'I am a software developer who enjoys building clean, reliable web applications from front to back. I care deeply about intuitive user interfaces, maintainable architecture, and shipping products that solve real problems.',
  avatarUrl: '/images/avatar-placeholder.svg',
  email: 'alex.morgan@example.com',
  githubUrl: 'https://github.com/Hasby23',
  linkedinUrl: 'https://linkedin.com/in/yourusername',
};

export const skills: string[] = [
  'Kotlin',
  'Android',
  'Jetpack Compose',
  'Room Database',
  'Python',
  'CNN / Deep Learning',
  'Jupyter Notebook',
  'HTML & CSS',
  'Git & GitHub',
];

export const projects: Project[] = [
  {
    id: 'device-monitor',
    title: 'Device Monitor',
    description:
      'Native Android app built with Kotlin and Jetpack Compose for real-time system performance monitoring, FPS tracking, background telemetry recording, and a floating HUD overlay.',
    image: '/images/device-monitor-icon.svg',
    githubUrl: 'https://github.com/Hasby23/Device_Monitor',
  },
  {
    id: 'spending-monitor',
    title: 'Spending Monitor',
    description:
      'Android app built with Kotlin, Jetpack Compose, and Room Database to capture, log, and filter app notifications by date, app, and financial keywords.',
    image: '/images/spending-monitor-icon.svg',
    githubUrl: 'https://github.com/Hasby23/Spending_Monitor',
  },
  {
    id: 'leaf-classification-deployment',
    title: 'Leaf Classification Deployment',
    description:
      'Web application for deploying the leaf classification model, allowing users to upload leaf images in the browser to classify kemangi and seledri leaves.',
    image: '/images/project-3.svg',
    githubUrl: 'https://github.com/Hasby23/Leaf_Classification_Deployment',
  },
  {
    id: 'leaf-classification',
    title: 'Leaf Classification',
    description:
      'Image classification project using a Convolutional Neural Network (CNN) to distinguish between kemangi (basil) and seledri (celery) leaves.',
    image: '/images/project-4.svg',
    githubUrl: 'https://github.com/Hasby23/Leaf_Classification',
  },
];
