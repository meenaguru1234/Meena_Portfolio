import { SiHtml5,  SiJavascript, SiReact, SiNodedotjs, SiExpress, SiMongodb } from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa'
// ...and in the Frontend skills, change  icon: SiCss3  to  icon: FaCss3Alt
export const profile = {
  name: 'Azhagumeena A',
  firstName: 'Azhagumeena',
  role: 'MERN Stack Developer',
  jobTitle: 'Junior MERN Stack Developer',
  qualification: 'Master of Computer Applications (MCA)',
  email: 'a.meena5115@gmail.com',
  summary:
    'I am an MCA graduate and MERN Stack Developer with a strong interest in building responsive, user-friendly, and dynamic web applications. I have completed MERN Stack Full Stack Development training and developed projects including an ERP Admin Dashboard, E-commerce Website, and Company Website. I am passionate about learning new technologies and improving my development skills.',
  intro:
    'I build responsive, user-friendly web applications from the database to the browser, and I am looking for a Junior MERN Stack Developer role where I can keep growing.',
  linkedin: 'https://www.linkedin.com/in/your-profile',
  github: 'https://github.com/your-username',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const aboutPoints = [
  'MCA graduate',
  'Completed MERN Stack Full Stack Development course',
  'Interested in both frontend and backend development',
  'Hands-on experience building practical projects',
  'Passionate about responsive, user-friendly web applications',
  'Looking for opportunities to grow as a Junior MERN Stack Developer',
]

export const education = [
    {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Sri Parasakthi College for Woman',
    year: '2013',
    note: 'Postgraduate degree in computer applications, covering programming, databases and web technologies.',
  },
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'IGNOU',
    year: '2020',
    note: 'Postgraduate degree in computer applications, covering programming, databases and web technologies.',
  },
  {
    degree: 'MERN Stack Full Stack Development',
    institution: 'KitKat Software Technologies, Coimbatore',
    year: 'Sep, 2026',
    note: 'Hands-on training in MongoDB, Express.js, React.js and Node.js through project work.',
  },
]

export const projects = [
  {
    id: 'erp',
    visual: 'dashboard',
    title: 'ERP – Admin Dashboard',
    description:
      'An ERP admin dashboard with student and employee management modules. Includes CRUD operations, data management and easy dashboard navigation.',
    tags: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    demo: 'http://localhost:3000/authpage',
    source: 'https://github.com/meenaguru1234/KitkatFinalProject_AdminDashboard.git',
  },
  {
    id: 'ecommerce',
    visual: 'store',
    title: 'E-commerce Website',
    description:
      'An e-commerce web application with product listing, product details and shopping cart functionality, built around responsive design and simple navigation.',
    tags: ['React.js', 'JavaScript', 'CSS3', 'Node.js', 'Express.js', 'MongoDB'],
    demo: 'http://localhost:5174/',
    source: 'https://github.com/meenaguru1234/Ecommerce_Website_SriKumaran.git',
  },
  {
    id: 'company',
    visual: 'company',
    title: 'Company Website',
    description:
      'A responsive company website with professional page layouts and navigation, focused on a clean interface and a good user experience.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    demo: 'http://localhost:5174/',
    source: 'https://github.com/meenaguru1234/KitKat-Website.git',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    items: [
      { name: 'HTML5', icon: SiHtml5, level: 90, color: '#f97316' },
      { name: 'CSS3', icon: FaCss3Alt, level: 85, color: '#3b82f6' },
      { name: 'JavaScript', icon: SiJavascript, level: 80, color: '#facc15' },
      { name: 'React.js', icon: SiReact, level: 80, color: '#38bdf8' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, level: 75, color: '#4ade80' },
      { name: 'Express.js', icon: SiExpress, level: 75, color: '#cbd5e1' },
    ],
  },
  {
    title: 'Database',
    items: [{ name: 'MongoDB', icon: SiMongodb, level: 75, color: '#22c55e' }],
  },
]
