
export const profile = {
  name: 'Hazeeb Ahamed',
  email: 'hazeebahamedmml@gmail.com',
  github: 'https://github.com/hazeebahamed',
  linkedin: 'https://www.linkedin.com/in/hazeeb-ahamed-2a0130360',
};

export const skills = [
  [
    'Languages',
    'Java, JavaScript, Python, PHP, C++',
  ],
  [
    'Frontend',
    'React, React Native, Next.js, Expo, Vite, HTML, CSS, Tailwind CSS, Bootstrap',
  ],
  [
    'Backend',
    'Spring Boot, Node.js, Express.js, FastAPI, REST APIs',
  ],
  [
    'Databases & ORM',
    'MongoDB, MongoDB Atlas, MySQL, PostgreSQL, SQLite, Mongoose, SQLAlchemy',
  ],
  [
    'Tools & Cloud',
    'Git, GitHub, VS Code, Postman, Render, Vercel, Cloudinary, Expo EAS',
  ],
  [
    'Testing & Architecture',
    'Pytest, Multi-Agent Systems',
  ],
  [
    'Authentication & Security',
    'JWT, bcrypt, Role-Based Access Control, CORS, Helmet, Rate Limiting',
  ],
  [
    'Data Visualization',
    'Recharts',
  ],
];

export type Project = {
  name: string;
  type: string;
  description: string;
  stack: string[];
  github: string;
  demo: string;
  metric: string;
  artwork: string;
  theme: string;
  demoLabel?: string;
  apk?: string;
};

export const projects: Project[] = [
  {
    name: 'EventSphere',

    type: '01 / FULL-STACK · MULTI-AGENT',

    description:
      'Intelligent event and venue management with multi-agent communication, QR ticket validation, automated waitlists and role-based authentication.',

    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Bootstrap',
      'Render',
    ],

    github:
      'https://github.com/hazeebahamed/EventSphere_FastApi_Project',

    demo:
      'https://eventsphere-fastapi-project.onrender.com/',

    metric: '5 agents · 20 passed tests',

    artwork: 'AGENT ORCHESTRATION',

    theme: 'eventsphere',
  },

  {
    name: 'Student Grievance Management Portal',

    type: '02 / ACADEMIC TEAM PROJECT',

    description:
      'A full-stack portal for submitting and tracking student grievances, with an admin dashboard, REST APIs, session management and document uploads.',

    stack: [
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'JavaScript',
      'Tailwind CSS',
    ],

    github:
      'https://github.com/dragon-udfly/Grievance-Portal',

    demo: '',

    metric: 'Team project · Full-stack',

    artwork: 'GRIEVANCE WORKFLOW',

    theme: 'grievance',
  },

  {
    name: 'BookWorm – Full-Stack Mobile & Web Application',

    type: '03 / FULL-STACK · MOBILE · CLOUD',

    description:
      'A full-stack book recommendation platform featuring an Android mobile application and a responsive web-based admin portal with interactive analytics, user management, content moderation and role-based access control.',

    stack: [
      'JavaScript',
      'HTML',
      'CSS',
      'React Native',
      'Expo',
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Cloudinary',
      'JWT',
      'Recharts',
      'Render',
      'Vercel',
      'Expo EAS',
    ],

    github:
      'https://github.com/hazeebahamed/react-native-bookworm',

    demo:
      'https://react-native-bookworm-92in.vercel.app',

    demoLabel: 'Admin Portal',

    apk:
      'https://expo.dev/accounts/hazeebahamed/projects/frontend/builds/32e91384-d3eb-4c91-847f-f9d02a8d9001',

    metric: 'Cloud deployed · Render · Vercel · Expo EAS',

    artwork: 'MOBILE · WEB · CLOUD',

    theme: 'bookworm',
  },
];
