// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────
import htmlIcon from './assets/icons/html.svg?raw';
import cssIcon from './assets/icons/css.svg?raw';
import jsIcon from './assets/icons/javascript.svg?raw';
import reactIcon from './assets/icons/react.svg?raw';
import nodeIcon from './assets/icons/nodejs.svg?raw';
import expressIcon from './assets/icons/express.svg?raw';
import pythonIcon from './assets/icons/python.svg?raw';
import sqlIcon from './assets/icons/sql.svg?raw';
import gitIcon from './assets/icons/git.svg?raw';
import githubIcon from './assets/icons/github.svg?raw';
import leetcodeIcon from './assets/icons/leetcode.svg?raw';
import linkedinIcon from './assets/icons/linkedin.svg?raw';
import gfgIcon from './assets/icons/geeksforgeeks.svg?raw';

import javaCert from './assets/certs/java.jpg';
import mongoCert from './assets/certs/mongodb.jpg';
import gitCert from './assets/certs/git.jpg';

import badge100 from './assets/badges/100-days-2026.jpg';
import badge50a from './assets/badges/50-days-2026.jpg';
import badge50b from './assets/badges/50-days-2025.jpg';
import badgeSql from './assets/badges/sql-50.jpg';

export const profile = {
  name: 'Harshiga',
  logo: '⟨ Harsh /⟩',
  role: 'Full Stack Developer',
  cv: '/Harshiga_CV.pdf', // put your CV in the /public folder with this name
  email: 'harshiga642@gmail.com',
  phone: '+91 73970 82757',
  location: 'Tiruppur, India',
};

// TODO: replace with your real profile URLs
export const socials = [
  { label: 'GitHub', href: 'https://github.com/harshiga-3', icon: githubIcon },
  { label: 'LeetCode', href: 'https://leetcode.com/u/harshiga', icon: leetcodeIcon },
  { label: 'GeeksforGeeks', href: 'https://www.geeksforgeeks.org/profile/harshiged8c', icon: gfgIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harshiga-k-143942318/', icon: linkedinIcon },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certifications' },
  { label: 'LeetCode', href: '#leetcode' },
  { label: 'Contact', href: '#contact' },
];

export const aboutChips = ['HTML', 'CSS', 'JavaScript', 'ReactJS', 'NodeJS', 'ExpressJS', 'Python', 'SQL', 'Git'];

export const skills = [
  { title: 'HTML5', label: 'HTML', type: 'Structure Engine', icon: htmlIcon, desc: 'Semantic, accessible page structures that form the foundation of every web page.' },
  { title: 'CSS3', label: 'CSS', type: 'Design Engine', icon: cssIcon, desc: 'Responsive layouts with Flexbox and Grid, smooth animations and polished styling.' },
  { title: 'JavaScript', label: 'JS', type: 'Logic Engine', icon: jsIcon, desc: 'Interactive behaviour, DOM manipulation and asynchronous programming with modern ES6+.' },
  { title: 'ReactJS', label: 'React', type: 'UI Engine', icon: reactIcon, desc: 'Component-based interfaces with state, hooks and reusable building blocks.' },
  { title: 'NodeJS', label: 'Node', type: 'Runtime Engine', icon: nodeIcon, desc: 'Server-side JavaScript for building fast, scalable backend services.' },
  { title: 'ExpressJS', label: 'Express', type: 'API Engine', icon: expressIcon, desc: 'REST APIs and middleware on top of Node.js for MERN-stack applications.' },
  { title: 'Python', label: 'Python', type: 'Data Engine', icon: pythonIcon, desc: 'Scripting and machine-learning work, including deep-learning models for molecular toxicity prediction.' },
  { title: 'SQL', label: 'SQL', type: 'Query Engine', icon: sqlIcon, desc: 'Relational database design and querying for structured application data.' },
  { title: 'Git', label: 'Git', type: 'Version Engine', icon: gitIcon, desc: 'Version control, branching and collaboration workflows with Git and GitHub.' },
];

// orbit: 1 = inner ring, 2 = outer ring · angle: start position on the ring
export const projects = [
  { id: 'foods', short: 'TN Foods', sub: 'MERN', orbit: 1, angle: 0, title: 'Tamilnadu Foods', tag: 'MERN Stack', desc: 'A Tamil Nadu food web application built end to end on the MERN stack.', tech: ['MongoDB', 'Express', 'React', 'Node.js'], git: '', demo: 'https://foodordering-and-deliveryservice-c9.vercel.app/' },
  { id: 'expense', short: 'Expense Mgr', sub: 'Spring + React', orbit: 1, angle: 180, title: 'Expense Manager', tag: 'Spring Boot + React', desc: 'An expense management application with a Spring Boot backend and a React frontend.', tech: ['Spring Boot', 'Java', 'React', 'SQL'], git: 'https://github.com/harshiga-3/Expense_Manager', demo: '' },
  { id: 'aqua', short: 'AquaSafe', sub: 'MERN · AWS', orbit: 2, angle: 30, title: 'AquaSafe', tag: 'MERN · Deployed on AWS', desc: 'A MERN stack application deployed on AWS.', tech: ['MongoDB', 'Express', 'React', 'Node.js', 'AWS'], git: 'https://github.com/Charuleela06/Consultancy-Aquafix', demo: '' },
  { id: 'eqkagcn', short: 'EQKAGCN', sub: 'ML & DL', orbit: 2, angle: 150, title: 'EQKAGCN', tag: 'Machine Learning & Deep Learning', desc: 'Molecular toxicity prediction using machine learning and deep learning.', tech: ['Python', 'Machine Learning', 'Deep Learning'], git: 'https://github.com/harshiga-3/Final_project_chemical', demo: '' },
  { id: 'genai', short: 'GenAI QPaper', sub: 'React · Gemini', orbit: 2, angle: 270, title: 'GenAI Question Paper Generator', tag: 'Generative AI', desc: 'Generates question papers with the Gemini API. React frontend with a backend that calls Gemini.', tech: ['React', 'Gemini API', 'Node.js'], git: '', demo: 'https://gen-ai-question-paper-generator.vercel.app/' },
];

export const certificates = [
  { key: 'java', num: '01 // LANGUAGE', card: 'Java SE 17', title: 'Java SE 17 Developer', subtitle: 'Oracle Certified Professional', color: 'purple', image: javaCert, link: '',
    details: [['Issuer', 'Oracle University'], ['Issued', 'May 19, 2026'], ['Credential ID', '101971672OCPJSE17']] },
  { key: 'mongodb', num: '02 // DATABASE', card: 'MongoDB', title: 'MongoDB Associate Developer', subtitle: 'NoSQL Database Certification', color: 'teal', image: mongoCert, link: 'https://www.credly.com/go/Ec8QkKPc',
    details: [['Issuer', 'MongoDB'], ['Issued', '09 May 2025']] },
  { key: 'git', num: '03 // GITHUB', card: 'GitHub Foundations', title: 'GitHub Foundations', subtitle: 'Version Control Certification', color: 'coral', image: gitCert, link: 'https://www.credly.com/go/3YTN4isV',
    details: [['Issuer', 'GitHub'], ['Issued', '11 Apr 2025'], ['Expires', '11 Apr 2028']] },
];

export const leetcodeBadges = [
  { name: '100 Days Badge 2026', sub: 'Solving problems 100+ days in 2026', img: badge100 },
  { name: '50 Days Badge 2026', sub: 'Solving problems 50+ days in 2026', img: badge50a },
  { name: '50 Days Badge 2025', sub: 'Solving problems 50+ days in 2025', img: badge50b },
  { name: 'SQL 50', sub: 'LeetCode SQL 50 study plan', img: badgeSql },
];

export { leetcodeIcon };
