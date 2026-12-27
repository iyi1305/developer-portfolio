import {
    Database,
    ChartNoAxesCombined,
    Layers,
    Globe,
  } from 'lucide-react'

  import type { Project } from '../types/project'

  export const projects: Project[] = [
    {
      id: 'schemaguard',
      title: 'SchemaGuard',
      category: 'Database Engineering',
      description:
        'A planned database change impact analysis platform designed to visualize schema dependencies, simulate structural changes and identify potentially affected database objects before deployment.',
      technologies: [
        'Java',
        'Spring Boot',
        'PostgreSQL',
        'React',
        'TypeScript',
        'Docker',
      ],
      colour: 'lime',
      icon: Database,
      year: '2026–2027',
      projectType: 'Individual',
      status: 'In Development',
      githubUrl: 'https://github.com/iyi1305/schemaguard',
    },
    {
      id: 'shiftsense',
      title: 'ShiftSense',
      category: 'Data Science & Optimization',
      description:
        'A planned workforce optimization platform designed to simulate staffing disruptions, identify critical skill gaps and evaluate alternative workforce allocations using mathematical optimization and statistical modelling.',
      technologies: [
        'Python',
        'FastAPI',
        'PostgreSQL',
        'React',
        'OR-Tools',
        'Power BI',
      ],
      colour: 'blue',
      icon: ChartNoAxesCombined,
      year: '2027',
      projectType: 'Individual',
      status: 'Planned',
      githubUrl: 'https://github.com/iyi1305/shiftsense',
    },
    {
      id: 'fanorona',
      title: 'Fanorona Web Application',
      category: 'Full-Stack Development',
      description:
        'A web-based implementation of the traditional strategy game Fanorona featuring real-time multiplayer interaction, persistent game state and interactive board controls. Developed collaboratively using the MVC architectural pattern.',
      technologies: [
        'Ruby on Rails',
        'JavaScript',
        'Action Cable',
        'MVC',
        'Active Record',
      ],
      colour: 'coral',
      icon: Layers,
      year: '2026',
      projectType: 'Team',
      status: 'Completed',
    },
    {
      id: 'developer-portfolio',
      title: 'Developer Portfolio',
      category: 'Frontend Development',
      description:
        'A responsive personal portfolio built with reusable React components, typed data structures, animated interactions and a custom design system, supported by a feature-based Git workflow.',
      technologies: [
        'React',
        'TypeScript',
        'Vite',
        'CSS',
        'Motion',
        'Git',
      ],
      colour: 'lavender',
      icon: Globe,
      year: '2026',
      projectType: 'Individual',
      status: 'Completed',
      githubUrl: 'https://github.com/iyi1305/developer-portfolio',
    },
  ]
