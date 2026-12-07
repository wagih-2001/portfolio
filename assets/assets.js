import clerk from './clerk.png';
import cssIcon from './css.png';
import htmlIcon from './html.png';
import jsIcon from './js-.png';
import nextIcon from './next.png';
import reactIcon from './react.png';
import reduxIcon from './redux.png';
import strapiIcon from './strapi.png';
import stripeIcon from './stripe.png';
import tailwindIcon from './tailwind.png';
import typescriptIcon from './typescript.png';
import vercelIcon from './vercel.png';
import FramerMotion from './FramerMotion.png';
import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import figma from './figma.png';
import git from './git.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import header_bg_color from './header-bg-color.png';

export const assets = {
  clerk,
  cssIcon,
  htmlIcon,
  jsIcon,
  nextIcon,
  reactIcon,
  reduxIcon,
  strapiIcon,
  stripeIcon,
  tailwindIcon,
  typescriptIcon,
  vercelIcon,
  FramerMotion,
  user_image,
  code_icon,
  code_icon_dark,
  edu_icon,
  edu_icon_dark,
  project_icon,
  project_icon_dark,
  vscode,
  figma,
  git,
  logo,
  logo_dark,
  mail_icon,
  mail_icon_dark,
  profile_img,
  header_bg_color,
};

export const workData = [
  {
    title: 'Online Learning Platform',
    description:
      'Learnfiy – Full-Stack learning platform built with Next.js, Strapi, Clerk Auth, and Tailwind CSS.',
    bgImage: '/work-1.png',
    tools: [
      { name: 'Next.js', icon: assets.nextIcon },
      { name: 'Tailwind CSS', icon: assets.tailwindIcon },
      { name: 'Strapi', icon: assets.strapiIcon },
      { name: 'Clerk Auth', icon: assets.clerk },
      { name: 'Context API', icon: assets.reactIcon }
    ],
    domain: 'https://learnfiy.vercel.app',
    github: 'https://github.com/wagih-2001/Learnfiy'
  },
  {
    title: 'Islamic Prayer Times App',
    description:
      'Prayer-Time – Responsive app displaying daily prayer times using Aladhan API.',
    bgImage: '/work-2.png',
    tools: [
      { name: 'React.js', icon: assets.reactIcon },
      { name: 'CSS3', icon: assets.cssIcon },
      { name: 'Fetch API', icon: assets.jsIcon }
    ],
    domain: 'https://prayer-time-flame.vercel.app',
    github: 'https://github.com/wagih-2001/prayer-time'
  },
  {
    title: 'Online Store',
    description:
      'E-commerce Topico – Modern e-commerce website with responsive design showcasing products & categories.',
    bgImage: '/work-3.png',
    tools: [
      { name: 'HTML5', icon: assets.htmlIcon },
      { name: 'CSS3', icon: assets.cssIcon },
      { name: 'JavaScript', icon: assets.jsIcon }
    ],
    domain: 'https://wagih-2001.github.io/E-commerce-Topico/',
    github: 'https://github.com/wagih-2001/E-commerce-Topico'
  },
  {
    title: 'Landing Page',
    description:
      'Logo Project – Responsive landing page showcasing logos with advanced CSS styling.',
    bgImage: '/work-4.png',
    tools: [
      { name: 'HTML5', icon: assets.htmlIcon },
      { name: 'CSS3', icon: assets.cssIcon },
      { name: 'JavaScript', icon: assets.jsIcon }
    ],
    domain: 'https://wagih-2001.github.io/logo-/',
    github: 'https://github.com/wagih-2001/logo-'
  }
];

export const serviceData = [
  {
    icon: 'frontend',
    title: 'Frontend Development',
    description:
      'Building responsive, interactive web apps using React.js, Next.js & Tailwind CSS.',
    link: ''
  },
  {
    icon: 'integration',
    title: 'Web App Integration',
    description:
      'API integration, state management, and backend connectivity with Strapi.',
    link: ''
  },
  {
    icon: 'design',
    title: 'UI/UX Design',
    description:
      'Creating modern, user-friendly designs with Figma & Tailwind.',
    link: ''
  },
  {
    icon: 'performance',
    title: 'Performance Optimization',
    description:
      'Improving load times, scalability, and accessibility for better user experience.',
    link: ''
  }
];

export const infoList = [
  {
    icon: assets.code_icon,
    iconDark: assets.code_icon_dark,
    title: 'Frameworks & Libraries',
    description: ' React.js, Next.js, Redux, Tailwind, TypeScript'
  },
  {
    icon: assets.edu_icon,
    iconDark: assets.edu_icon_dark,
    title: 'Education',
    description: ' Computer Science – Zagazig University'
  },
  {
    icon: assets.project_icon,
    iconDark: assets.project_icon_dark,
    title: 'Projects',
    description: 'Learning Platform , E-commerce , Prayer Time App , Landing Page '
  }
];

export const toolsData = [
  assets.vscode,
  assets.git,
  assets.figma,
  assets.vercelIcon
];
