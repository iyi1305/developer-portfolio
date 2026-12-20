import { ChevronDown } from 'lucide-react'
import './Experience.css'

const experiences = [
    {
      id: 'linamar',
      role: 'Business Systems Analyst Co-op',
      officialTitle: 'Official title: Business Analyst Co-op',
      company: 'Linamar · Corporate Finance Systems',
      dates: 'Sep–Dec 2024 · Jan–Aug 2026',
      summary:
        'Worked at the intersection of finance, data and enterprise technology, supporting the systems and information used in corporate financial reporting.',
      details: [
        'Worked with OneStream XF and BPCDW to understand financial information, reporting workflows and connections between enterprise systems.',
        'Used SQL Server and Power BI to investigate financial data and support reporting needs.',
        'Examined data inconsistencies in the context of business processes, connecting technical findings with their reporting implications.',
        'Developed knowledge of how financial information moves between systems and how data quality affects downstream reporting.',
      ],
      tags: [
        'SQL Server',
        'Power BI',
        'OneStream XF',
        'BPCDW',
        'Data analysis',
        'Business systems',
      ],
    },
    {
      id: 'sunlink',
      role: 'IT Intern',
      company: 'Sunlink Energies',
      dates: 'May–Aug 2025',
      summary:
        'Applied a software engineering foundation in a professional IT environment, building practical experience with technical problem-solving and business technology.',
      details: [
        'Applied structured problem-solving to technical tasks, breaking issues into smaller steps and checking potential solutions.',
        'Connected technical concepts from software engineering studies with the practical needs of a business environment.',
        'Strengthened the ability to learn unfamiliar tools, ask focused questions and communicate technical information clearly.',
      ],
      tags: [
        'Information technology',
        'Technical problem-solving',
        'Analytical thinking',
        'Communication',
      ],
    },
    {
      id: 'housing',
      role: 'Residential Life Staff',
      company: 'University of Guelph · Student Housing Services',
      dates: 'Oct 2024–Mar 2025',
      summary:
        'Worked in a student-facing residence environment requiring clear communication, sound judgment and collaboration.',
      details: [
        'Communicated with students to understand concerns and respond clearly to different needs and situations.',
        'Applied situational judgment to competing priorities in a shared residential environment.',
        'Worked collaboratively with colleagues, contributing to consistent support and a dependable team environment.',
        'Balanced residence responsibilities with academic commitments, strengthening organization and accountability.',
      ],
      tags: [
        'Interpersonal communication',
        'Problem-solving',
        'Teamwork',
        'Prioritization',
      ],
    },
    {
      id: 'research',
      role: 'Research Assistant',
      company:
        'University of Guelph · Office of the Vice-President Research',
      dates: 'May–Aug 2024',
      summary:
        'Organized international research agreement information into a structured database to support research administration.',
      details: [
        'Organized records covering 24 active international research agreements in a database.',
        'Translated agreement information into structured records that could be reviewed and referenced consistently.',
        'Worked with detailed administrative information, maintaining a focus on clear organization and accurate representation.',
        'Connected database organization with the practical information needs of research administration.',
      ],
      tags: [
        'Database organization',
        'Information management',
        'Attention to detail',
        'Research administration',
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

  {experience.officialTitle && (
    <span className="experience-official-title">
      {experience.officialTitle}
    </span>
  )}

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
