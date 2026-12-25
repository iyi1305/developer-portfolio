# Iyioluwa Shofowora — Developer Portfolio

[![Portfolio CI](https://github.com/iyi1305/developer-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/iyi1305/developer-portfolio/actions/workflows/ci.yml)

[Live Portfolio](https://iyioluwa-shofowora.vercel.app/) ·
[LinkedIn](https://www.linkedin.com/in/iyioluwa/) ·
[GitHub](https://github.com/iyi1305)

A responsive personal portfolio built with React, TypeScript
and Vite to showcase my work across software engineering,
data analytics and enterprise systems.

![Portfolio homepage](docs/screenshots/homepage.png)

## Overview

I'm a Software Engineering student at the University of Guelph
with professional experience in corporate finance systems,
IT operations and research data management.

I built this portfolio to give visitors a way to explore my
projects, understand my technical contributions and review
my experience through an interactive interface.

The application also gave me an opportunity to apply
component-based architecture, automated testing, accessibility
practices and continuous integration in a production deployment.

## Features

### Interactive navigation

- Responsive desktop and mobile navigation
- Scroll-aware active section indicators
- Keyboard navigation and Escape key handling
- Skip-to-content functionality

### Project showcase

- Reusable project cards
- Detailed project dialogs
- Technology and development status indicators
- Repository links
- Structured TypeScript project data

![Project showcase](docs/screenshots/projects.png)

### Professional experience

- Expandable experience sections
- Role-specific responsibilities and technical contributions
- Interactive skills categories
- Education, certifications and recognition

![Professional experience](docs/screenshots/experience.png)

### GitHub integration

- Public GitHub profile data retrieved through the GitHub API
- Loading and error states
- Request cancellation when components unmount
- Direct links to public repositories

### Resume and contact

- Embedded PDF resume viewer
- Expandable document preview
- Download and external viewing controls
- Clipboard integration with success and failure feedback
- Direct email and professional profile links

## Technology stack

| Category               | Technologies                              |
| ---------------------- | ----------------------------------------- |
| Frontend               | React 19, TypeScript                      |
| Build tooling          | Vite                                      |
| Styling                | CSS, CSS custom properties, Flexbox, Grid |
| Animation              | Motion                                    |
| Icons                  | Lucide React, React Icons                 |
| Typography             | Bricolage Grotesque, DM Sans              |
| API integration        | GitHub REST API                           |
| Testing                | Vitest, React Testing Library, JSDOM      |
| Code quality           | ESLint                                    |
| Continuous integration | GitHub Actions                            |
| Deployment             | Vercel                                    |
| Version control        | Git, GitHub                               |

## Architecture

The application uses a section-based React architecture.

Shared interface components, page sections, application data
and reusable behaviour are maintained separately.

```text
src/
├── components/
│   ├── layout/
│   │   ├── Footer/
│   │   └── Navbar/
│   └── ui/
│       ├── IntroCard/
│       ├── ProjectCard/
│       ├── ProjectModal/
│       └── ResumeModal/
├── data/
│   ├── projectDetails.ts
│   ├── projects.ts
│   └── skills.ts
├── hooks/
│   ├── useActiveSection.ts
│   └── useGitHubProfile.ts
├── sections/
│   ├── About/
│   ├── Contact/
│   ├── Education/
│   ├── Experience/
│   ├── GitHub/
│   ├── Hero/
│   ├── Projects/
│   ├── Resume/
│   └── Skills/
├── styles/
│   ├── accessibility.css
│   ├── utilities.css
│   └── variables.css
├── test/
├── types/
├── App.tsx
└── main.tsx
```

### Application structure

```mermaid
flowchart TD
    A[App] --> B[Navigation and Footer]
    A --> C[Portfolio Sections]
    A --> D[Resume Viewer]
    C --> E[Reusable UI Components]
    C --> F[Typed Project and Skills Data]
    C --> G[GitHub Profile Hook]
    G --> H[GitHub REST API]
    B --> I[Active Section Hook]
```

## Engineering decisions

### Typed content management

Project information and skills are stored separately from
their presentation components. TypeScript interfaces define
the expected data structure and help identify incompatible
changes during development.

### Reusable components

Project cards, dialogs and layout components encapsulate
shared presentation and interaction patterns. Additional
projects can be introduced through the existing data structure.

### Custom hooks

`useActiveSection` manages scroll-aware navigation and responds
to changes in section dimensions.

`useGitHubProfile` manages GitHub API requests, loading states,
error handling and request cancellation using AbortController.

### Design system

Global CSS custom properties define the colour palette,
typography, spacing, borders and shadows.

Shared utility classes support consistent styling across
independently maintained sections.

## Accessibility

The portfolio includes the following accessibility features.

- Semantic HTML landmarks
- Keyboard-accessible navigation
- Visible focus indicators
- Skip-to-content navigation
- Reduced-motion preferences
- Accessible dialog controls
- Screen reader feedback for clipboard interactions
- Responsive layouts

## Getting started

### Prerequisites

- Node.js 22.20.0 or a compatible release
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/iyi1305/developer-portfolio.git
cd developer-portfolio
```

### Install dependencies

```bash
npx --yes npm@11 ci
```

### Start the development server

```bash
npm run dev
```

The development server typically runs at
http://localhost:5173.

The public GitHub profile integration does not require
an API key or authentication token.

## Available scripts

| Command                 | Purpose                                     |
| ----------------------- | ------------------------------------------- |
| `npm run dev`           | Start the development server                |
| `npm run build`         | Compile TypeScript and build for production |
| `npm run preview`       | Preview the production build                |
| `npm run lint`          | Run ESLint                                  |
| `npm test`              | Execute automated tests                     |
| `npm run test:watch`    | Run tests in watch mode                     |
| `npm run test:coverage` | Generate a coverage report                  |

## Automated testing

The project uses Vitest and React Testing Library to verify
component behaviour and user interactions.

The initial test suite contains 18 tests across three
components.

| Component | Tests | Tested behaviour                                        |
| --------- | ----: | ------------------------------------------------------- |
| Navbar    |     7 | Menu interactions, keyboard handling and navigation     |
| Contact   |     6 | Clipboard operations, error handling and external links |
| Footer    |     5 | Navigation, source links and dynamic copyright          |

Run the test suite locally.

```bash
npm test
```

Generate a coverage report.

```bash
npm run test:coverage
```

The HTML report is generated in `coverage/index.html`.

The current suite focuses on navigation, contact and footer
interactions. Additional coverage is planned for project
dialogs, resume interactions and API request handling.

## Continuous integration

The GitHub Actions workflow automates quality checks for
pull requests and configured development branches.

```mermaid
flowchart LR
    A[Push or PR] --> B[Install]
    B --> C[Lint]
    C --> D[Test]
    D --> E[Build]
```

The workflow performs the following checks.

1. Install dependencies from the lockfile.
2. Run ESLint with zero warnings permitted.
3. Execute automated component tests.
4. Generate code coverage reports.
5. Compile TypeScript and build the application.
6. Upload coverage reports as workflow artifacts.

[View CI workflow](.github/workflows/ci.yml)

## Deployment

The portfolio is hosted on Vercel and connected to GitHub.

Feature branches support preview deployments. Changes merged
into the production branch trigger production deployments.

**Production website**

https://iyioluwa-shofowora.vercel.app/

## Featured projects

### SchemaGuard

A planned database change impact analysis tool for identifying
dependencies and potential risks before PostgreSQL schema
changes are deployed.

[Repository](https://github.com/iyi1305/schemaguard)

### ShiftSense

A planned workforce simulation and optimization platform for
evaluating staffing disruptions, critical skill gaps and
alternative workforce allocations.

[Repository](https://github.com/iyi1305/shiftsense)

## Development workflow

This project follows a feature-based Git workflow.

- Dedicated branches for individual features
- Incremental commits
- Pull requests documenting implementation changes
- Automated quality checks
- Production deployments from the main branch

[Commit history](https://github.com/iyi1305/developer-portfolio/commits/main)

[Pull requests](https://github.com/iyi1305/developer-portfolio/pulls?q=is%3Apr)

## Future improvements

- Expand automated test coverage
- Introduce end-to-end browser testing
- Add detailed technical project case studies
- Improve production performance through code splitting
- Conduct additional accessibility audits

## Author

**Iyioluwa Shofowora**

Bachelor of Computing (Honours), Software Engineering
University of Guelph

[Portfolio](https://iyioluwa-shofowora.vercel.app/) ·
[LinkedIn](https://www.linkedin.com/in/iyioluwa/) ·
[GitHub](https://github.com/iyi1305)
