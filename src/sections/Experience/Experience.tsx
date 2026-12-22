import { ChevronDown } from 'lucide-react'
import './Experience.css'

const experiences = [
    {
      id: 'linamar',
      role: 'Business Systems Analyst Co-op',
      company: 'Linamar · Corporate Finance Systems',
      dates: 'Sep–Dec 2024 · Jan–Aug 2026',
      summary:
        'Worked across enterprise financial systems, combining SQL development, data analysis, reporting automation and application testing to support corporate finance operations.',
      details: [
        'Developed SQL queries using joins, subqueries and stored procedures to investigate financial data discrepancies and validate reporting accuracy.',
        'Built and maintained Power BI dashboards and DAX measures to support financial analysis and corporate reporting.',
        'Investigated data integration issues across OneStream XF and BPCDW, tracing inconsistencies between source data and reporting outputs.',
        'Automated repetitive data validation and reporting tasks to reduce manual processing.',
        'Performed regression testing and supported user acceptance testing during system upgrades, documenting defects and validating application functionality.',
        'Collaborated with finance and technology stakeholders to gather requirements, document system workflows and develop technical support resources.',
      ],
      tags: [
        'SQL Server',
        'T-SQL',
        'Power BI',
        'DAX',
        'OneStream XF',
        'BPCDW',
        'Data Integration',
        'Process Automation',
        'Regression Testing',
        'UAT',
        'Requirements Analysis',
      ],
    },
    {
      id: 'sunlink',
      role: 'IT Intern',
      company: 'Sunlink Energies',
      dates: 'May–Aug 2025',
      summary:
        'Contributed to internal IT operations, web application maintenance and database troubleshooting, supporting the reliability of workplace systems and digital platforms.',
      details: [
        'Used SQL to compare system outputs, investigate data discrepancies and troubleshoot database-related issues.',
        'Maintained website functionality through layout adjustments, plugin updates and content management system support.',
        'Conducted cross-device quality checks to identify layout inconsistencies and functional issues across desktop and mobile interfaces.',
        'Diagnosed hardware, software and network connectivity issues, identifying underlying causes and documenting resolution procedures.',
        'Supported employee account configuration and access management through Active Directory and Microsoft 365.',
        'Troubleshot Microsoft 365, SharePoint and collaboration tools to restore access to workplace applications.',
        'Developed scripts to support routine IT operations and reduce repetitive manual tasks.',
        'Analyzed recurring technical issues and created troubleshooting guides to support consistent incident resolution.',
      ],
      tags: [
        'SQL',
        'HTML',
        'CSS',
        'JavaScript',
        'Database Troubleshooting',
        'Application Testing',
        'Active Directory',
        'Microsoft 365',
        'SharePoint',
        'IT Operations',
        'Technical Documentation',
      ],
    },
    {
      id: 'housing',
      role: 'Residential Life Staff',
      company: 'University of Guelph · Student Housing Services',
      dates: 'Oct 2024–Mar 2025',
      summary:
        'Supported residence operations through incident management, risk assessment, documentation and coordination with students and campus services.',
      details: [
        'Assessed incoming incidents and prioritized responses according to urgency, operational impact and established procedures.',
        'Maintained accurate and confidential incident records to support administrative review and continuity between staff.',
        'Coordinated with campus services and colleagues to escalate concerns and facilitate appropriate resolutions.',
        'Communicated institutional policies and next steps while managing sensitive situations with discretion.',
        'Managed competing requests in a student-facing environment, applying sound judgment and conflict resolution techniques.',
      ],
      tags: [
        'Incident Management',
        'Risk Assessment',
        'Documentation',
        'Stakeholder Communication',
        'Prioritization',
        'Conflict Resolution',
      ],
    },
    {
      id: 'research',
      role: 'Research Assistant',
      company:
        'University of Guelph · Office of the Vice-President Research',
      dates: 'May–Aug 2024',
      summary:
        'Supported research operations through database development, data preparation, information analysis and technical reporting.',
      details: [
        'Designed and maintained a centralized database covering 24 active international research partnerships.',
        'Cleaned, validated and structured research datasets to support accurate analysis and reporting.',
        'Extracted relevant information from unstructured source documents and transformed it into standardized, searchable database records.',
        'Performed data integrity checks by comparing structured records against original source documentation.',
        'Analyzed qualitative and quantitative research information to identify relevant findings and support administrative decisions.',
        'Investigated digital tools and data management practices to identify opportunities for improving research workflows.',
        'Developed technical documentation and presentations to communicate research findings to non-technical stakeholders.',
      ],
      tags: [
        'Database Design',
        'Data Cleaning',
        'Data Validation',
        'Data Analysis',
        'Data Transformation',
        'Data Integrity',
        'Information Management',
        'Technical Reporting',
        'Research Documentation',
      ],
    },
  ]

function Experience() {
  return (
    <section
      id="experience"
      className="experience section"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <header className="experience-header">
          <span className="eyebrow">Where I’ve contributed</span>

          <h2 id="experience-heading" className="experience-heading">
  Experience across software, data and enterprise systems.
</h2>

<p className="experience-intro">
  My professional experience spans corporate financial systems,
  database management, application support and research operations.
  I've worked with technical and business teams to investigate
  complex issues, improve data quality and support the systems
  organizations rely on every day.
</p>
        </header>

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <details
              key={experience.id}
              className="experience-item"
              open={index === 0}
            >
              <summary className="experience-summary">
                <span className="experience-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>


                <span className="experience-title-group">
  <span className="experience-role">
    {experience.role}
  </span>

  <span className="experience-company">
    {experience.company}
  </span>
</span>

                <span className="experience-dates">
                  {experience.dates}
                </span>

                <ChevronDown
                  className="experience-chevron"
                  size={24}
                  aria-hidden="true"
                />
              </summary>

              <div className="experience-content">
                <p>{experience.summary}</p>

                <ul className="experience-details">
                  {experience.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>

                <ul
                  className="experience-tags"
                  aria-label={`${experience.company} tools and skills`}
                >
                  {experience.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
