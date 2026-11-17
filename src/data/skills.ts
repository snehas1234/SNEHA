import cssLogo from '../assets/brands/css3.svg'
import excelLogo from '../assets/brands/excel.svg'
import githubLogo from '../assets/brands/github.svg'
import htmlLogo from '../assets/brands/html5.svg'
import javascriptLogo from '../assets/brands/javascript.svg'
import mlLogo from '../assets/brands/tensorflow.svg'
import mysqlLogo from '../assets/brands/mysql.svg'
import officeLogo from '../assets/brands/office.svg'
import pythonLogo from '../assets/brands/python.svg'
import pytorchLogo from '../assets/brands/pytorch.svg'
import reactLogo from '../assets/brands/react.svg'
import sqlLogo from '../assets/brands/sql.svg'
import sqlServerLogo from '../assets/brands/microsoftsqlserver.svg'
import vscodeLogo from '../assets/brands/vscode.svg'
import type { OrbitSkill } from '../types'

// Official / authentic multi-colour brand assets, bundled locally so every logo
// keeps its original colours instead of inheriting the site theme.
export const orbitSkills: OrbitSkill[] = [
  {
    id: 'python',
    name: 'Python',
    logo: pythonLogo,
    description: 'A versatile language I use for automation, data work, and intelligent applications.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    logo: javascriptLogo,
    description: 'The language that brings the interfaces I build to life in the browser.',
  },
  {
    id: 'html5',
    name: 'HTML5',
    logo: htmlLogo,
    description: 'The semantic foundation that keeps every page structured and accessible.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    logo: cssLogo,
    description: 'How I shape responsive layouts, thoughtful details, and smooth visual polish.',
  },
  {
    id: 'react',
    name: 'React',
    logo: reactLogo,
    description: 'My go-to library for building reusable, component-driven interfaces.',
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    logo: mlLogo,
    description: 'Building models that learn from data to solve practical, real-world problems.',
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning',
    logo: pytorchLogo,
    description: 'Exploring neural networks for perception, prediction, and intelligent systems.',
  },
  {
    id: 'sql',
    name: 'SQL',
    logo: sqlLogo,
    description: 'Writing queries to explore, shape, and make sense of relational data.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    logo: mysqlLogo,
    description: 'Designing and managing reliable databases that power real applications.',
  },
  {
    id: 'sql-server',
    name: 'Microsoft SQL Server',
    logo: sqlServerLogo,
    description: 'Working with enterprise-grade data storage, queries, and reporting.',
  },
  {
    id: 'excel',
    name: 'Excel',
    logo: excelLogo,
    description: 'Organising, analysing, and visualising data with spreadsheets.',
  },
  {
    id: 'ms-office',
    name: 'MS Office',
    logo: officeLogo,
    description: 'The documents, presentations, and collaboration tools I use every day.',
  },
  {
    id: 'github',
    name: 'GitHub',
    logo: githubLogo,
    description: 'Version control, collaboration, and a home for the projects I build.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    logo: vscodeLogo,
    description: 'The editor where I write, debug, and refine most of my code.',
  },
]
