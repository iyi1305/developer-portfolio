import type { ProjectDetails } from '../types/project'

export const projectDetails: Record<string, ProjectDetails> = {
  schemaguard: {
    problem:
      'A seemingly minor database schema modification can affect queries, views and applications that depend on the changed object. Identifying these dependencies manually becomes increasingly difficult as databases grow.',

    approach:
      'SchemaGuard will analyze database metadata and represent relationships as a dependency graph. Developers will be able to simulate proposed schema changes and inspect potentially affected objects before implementing a migration.',

    architecture: [
      'React and TypeScript interface for interactive dependency visualization.',
      'Java and Spring Boot backend for schema inspection and impact analysis.',
      'PostgreSQL metadata extraction using database system catalogues.',
      'Directed graph traversal to identify direct and indirect dependencies.',
      'Docker-based development environment for reproducible testing.',
    ],

    contributions: [
      'Design the database metadata extraction service.',
      'Implement dependency graph construction and traversal algorithms.',
      'Develop REST APIs for schema inspection and change simulation.',
      'Build an interactive interface for exploring affected database objects.',
      'Create automated tests using sample database schemas.',
    ],

    roadmap: [
      'Database connectivity and metadata extraction.',
      'Dependency graph construction.',
      'Schema change simulation.',
      'Interactive impact visualization.',
      'Schema version comparison.',
      'GitHub integration and automated migration checks.',
    ],
  },

  shiftsense: {
    problem:
      'Unexpected employee absences, qualification requirements and staffing shortages can disrupt operations. Managers need a way to evaluate alternative staffing arrangements and understand their potential operational and financial consequences.',

    approach:
      'ShiftSense will combine workforce data, constraint-based optimization and statistical simulation to evaluate staffing disruptions and recommend feasible employee allocations.',

    architecture: [
      'Python and FastAPI backend for workforce management.',
      'PostgreSQL database for employees, qualifications and shift requirements.',
      'OR-Tools optimization engine for constraint-based scheduling.',
      'Monte Carlo simulation for evaluating operational uncertainty.',
      'React and TypeScript dashboard for scenario comparison.',
      'Power BI reporting for workforce and cost analysis.',
    ],

    contributions: [
      'Design a relational workforce management database.',
      'Generate synthetic workforce and scheduling datasets.',
      'Implement employee qualification and availability constraints.',
      'Develop staffing optimization and absence simulation models.',
      'Create dashboards for comparing staffing scenarios and overtime costs.',
    ],

    roadmap: [
      'Workforce database and synthetic data generation.',
      'Employee and qualification management.',
      'Constraint-based staffing optimization.',
      'Absence and disruption simulation.',
      'Overtime cost and operational risk analysis.',
      'Interactive analytics and deployment.',
    ],
  },

  fanorona: {
    problem:
      'Fanorona involves complex movement rules, multiple capture methods and sequential captures. Translating these rules into a multiplayer web application required careful coordination between game logic, persistent data and user interactions.',

    approach:
      'Our team developed the application through successive software design milestones, progressing from requirements analysis and UML modelling to implementation and real-time web integration.',

    architecture: [
      'Ruby on Rails application using the MVC architectural pattern.',
      'Active Record models for persistent game and match information.',
      'JavaScript-based board interaction and move selection.',
      'Action Cable integration for real-time match updates.',
      'Server-side coordination between game logic and web requests.',
    ],

    contributions: [
      'Implemented the interactive web interface and board controls.',
      'Developed JavaScript functionality for board selection.',
      'Integrated real-time match updates into the frontend.',
      'Created the saved games interface.',
      'Updated controller and asset configuration to support frontend integration.',
      'Collaborated on software design and system integration.',
    ],

    roadmap: [],
  },

  'developer-portfolio': {
    problem:
      'A traditional resume provides limited space to demonstrate technical decisions, project architecture and the development process behind completed work.',

    approach:
      'I developed a responsive portfolio that combines project case studies, professional experience and technical skills within a consistent visual design system.',

    architecture: [
      'React component-based frontend architecture.',
      'TypeScript interfaces for structured project and experience data.',
      'Reusable CSS design tokens and responsive layouts.',
      'Motion for interactive transitions and scroll-based animations.',
      'Vite development and production build tooling.',
      'Feature-based Git workflow with GitHub pull requests.',
    ],

    contributions: [
      'Designed and implemented the portfolio interface.',
      'Created reusable components and a centralized design system.',
      'Developed interactive professional and technical profile views.',
      'Implemented data-driven project and experience sections.',
      'Managed incremental development through Git branches and pull requests.',
    ],

    roadmap: [
      'Interactive project case studies.',
      'GitHub repository integration.',
      'Technical skills filtering.',
      'Resume viewer and download functionality.',
      'Automated testing and continuous integration.',
      'Production deployment.',
    ],
  },
}
