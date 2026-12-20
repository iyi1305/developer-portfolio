import { Award, GraduationCap, Users } from 'lucide-react'
import './Education.css'

const involvement = [
  {
    id: 'gbsa',
    organization: 'Guelph Black Students Association',
    role: 'Member',
    description:
    'Created an Excel tracker for event registrations, volunteer assignments and outstanding tasks. Summarized attendee feedback to help organizers identify scheduling and communication improvements, and prepared handover notes for future events.',
    confirmed: true,
  },
  {
    id: 'wise',
    organization: 'WISE (Women in Science and Engineering)',
    role: 'Member',
    description:
    'Helped prepare beginner coding workshops by checking setup instructions, testing exercises and supporting participants with installation issues. Documented recurring questions and worked with facilitators to improve learning materials.',
    confirmed: true,
  },
  {
    id: 'volunteering',
    organization: 'University of Guelph',
    role: 'Campus Event Volunteer',
    description:
      'Supported event setup, attendee check-in and participant questions, coordinating with organizers to keep activities running smoothly.',
    confirmed: true,
  },
]

function Education() {
  const confirmedInvolvement = involvement.filter(
    (activity) => activity.confirmed,
  )

  return (
    <section
      id="education"
      className="education section"
      aria-labelledby="education-heading"
    >
      <div className="container">
        <header className="education-header">
          <span className="eyebrow">Education and involvement</span>

          <h2 id="education-heading" className="education-heading">
            A foundation in software engineering.
          </h2>
        </header>

        <article
          className="education-card education-degree"
          aria-labelledby="degree-heading"
        >
          <div className="education-icon">
            <GraduationCap size={36} aria-hidden="true" />
          </div>

          <div>
            <p className="education-label">University of Guelph</p>

            <h3 id="degree-heading">Bachelor of Computing</h3>

            <p className="education-program">
              Software Engineering · Honours, Co-op
            </p>
          </div>
        </article>

        <article
          className="education-card education-recognition"
          aria-labelledby="recognition-heading"
        >
          <div className="education-icon">
            <Award size={36} aria-hidden="true" />
          </div>

          <div>
            <p className="education-label">Academic recognition</p>

            <h3 id="recognition-heading">Awards and honours</h3>

            <ul className="education-awards">
              <li>Dean’s Honours List</li>
              <li>University of Guelph Scholarship</li>
            </ul>
          </div>
        </article>

        {confirmedInvolvement.length > 0 && (
          <article
            className="education-card education-involvement"
            aria-labelledby="involvement-heading"
          >
            <div className="education-icon">
              <Users size={36} aria-hidden="true" />
            </div>

            <div>
              <p className="education-label">Beyond academics</p>

              <h3 id="involvement-heading">Campus involvement</h3>

              <ul className="education-activities">
                {confirmedInvolvement.map((activity) => (
                  <li key={activity.id}>
                    <h4>{activity.organization}</h4>

                    <p className="education-activity-role">
                      {activity.role}
                    </p>

                    <p className="education-activity-description">
                      {activity.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        )}
      </div>
    </section>
  )
}

export default Education
