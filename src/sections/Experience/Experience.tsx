import { ChevronDown } from 'lucide-react'
import './Experience.css'

const experiences = [
    {
      id: 'linamar',
      role: 'Business Systems Analyst Co-op',
      company: 'Linamar · Corporate Finance Systems',
      dates: 'Sep–Dec 2024 · Jan–Aug 2026',
      summary:
      'Supported corporate finance systems through financial data analysis, reporting and investigation of inconsistencies across enterprise workflows.',
    details: [
      'Used SQL Server to investigate financial data inconsistencies and examine their implications for reporting.',
      'Worked with Power BI to support financial reporting and communicate information in a business context.',
      'Worked across OneStream XF and BPCDW within Corporate Finance Systems, connecting financial information with reporting processes.',
      'Analyzed how data quality and system workflows affect the consistency and usefulness of financial information.',
    ],
    tags: [
      'SQL Server',
      'Power BI',
      'OneStream XF',
      'BPCDW',
      'Financial data analysis',
      'Business systems',
    ],
    },
    {
        id: 'sunlink',
        role: 'IT Intern',
        company: 'Sunlink Energies',
        dates: 'May–Aug 2025',
        summary:
          'Supported internal technology operations through troubleshooting, user support and technical documentation.',
        details: [
          'Investigated hardware, software and connectivity issues, identifying likely causes and escalating problems requiring further support.',
          'Assisted with workstation setup, software configuration and routine checks to support reliable access to workplace tools.',
          'Documented technical issues and resolution steps to make recurring problems easier to address.',
          'Gathered information from users to clarify problems, assess their impact and communicate next steps.',
          'Reviewed recurring technical issues to identify opportunities for clearer guidance and more consistent support.',
        ],
        tags: [
          'Technical troubleshooting',
          'IT operations',
          'User support',
          'Technical documentation',
          'Issue tracking',
        ],
      },
      {
        id: 'housing',
        role: 'Residential Life Staff',
        company: 'University of Guelph · Student Housing Services',
        dates: 'Oct 2024–Mar 2025',
        summary:
          'Supported residence operations through incident response, documentation and coordination with students and campus staff.',
        details: [
          'Assessed student concerns and emerging incidents, prioritizing responses according to urgency and established procedures.',
          'Documented incidents and follow-up information to support accurate handovers and continuity between staff.',
          'Coordinated with colleagues and campus services to route concerns to appropriate resources.',
          'Communicated policies and next steps clearly while handling sensitive situations with discretion.',
          'Managed competing requests in a student-facing environment, applying sound judgment and de-escalation skills.',
        ],
        tags: [
          'Incident response',
          'Documentation',
          'Stakeholder communication',
          'Prioritization',
          'Conflict resolution',
        ],
      },
      {
        id: 'research',
        role: 'Research Assistant',
        company:
          'University of Guelph · Office of the Vice-President Research',
        dates: 'May–Aug 2024',
        summary:
          'Supported research administration through database organization and structured information management, translating detailed documentation into accessible records.',
        details: [
          'Organized source documentation into structured database records to support information retrieval and administrative review.',
          'Extracted relevant information from detailed documents and presented it in a consistent format.',
          'Maintained a centralized dataset covering 24 active international research partnerships.',
          'Structured records around administrative information needs, making complex documentation easier to navigate and reference.',
        ],
        tags: [
          'Database management',
          'Data organization',
          'Information management',
          'Documentation',
          'Research operations',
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
            Experience across technology, data and people.
          </h2>

          <p className="experience-intro">
  Experience across enterprise systems, financial data,
  IT and university operations—with a consistent focus on
  analytical problem-solving, communication and understanding
  how technology supports people’s work.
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
