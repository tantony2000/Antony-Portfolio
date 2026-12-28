import { GraduationCap, Minus, Plus } from "lucide-react";
import { jobs, education, profile } from "@/data/profile";
import { SectionTitle, Tags } from "./Section";
import { Reveal } from "./Motion";

export function About() {
  return (
    <section className="section wrap about split" id="about" aria-labelledby="about-title">
      <SectionTitle number="01" label="About me" title={profile.name} id="about-title" />
      <Reveal className="prose">
        <p className="lead">
          I like following a user action all the way from a screen to the database and back.
        </p>
        <p>
          In Kochi, I worked on React interfaces, REST APIs and PostgreSQL databases. Some of my
          favourite engineering problems started with a small detail, like making sure a form catches a
          bad submission before it reaches the next step.
        </p>
        <p>
          During my MSc in Human-Centred Artificial Intelligence at Technological University Dublin, I
          built a machine learning pipeline to study missed hospital appointments. I used SHAP to
          understand individual predictions and Fairlearn to check whose missed appointments the model
          was most likely to overlook.
        </p>
        <p>
          I keep learning by building. Right now that means connecting Postify’s backend to a React
          Native client and exploring how to make software easier to maintain as it grows.
        </p>
      </Reveal>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section wrap" id="experience" aria-labelledby="jobs-title">
      <SectionTitle number="02" label="Career" title="Experience" id="jobs-title" />
      <div className="timeline">
        {jobs.map((job, i) => (
          <Reveal key={job.company} className="job">
            <div className="dates">
              <span>{job.dates}</span>
              <small>{job.location}</small>
            </div>
            <div className="job-content">
              <h3>{job.title}</h3>
              <p className="company">{job.company}</p>
              <p>{job.focus}</p>
              <details open={i === 0}>
                <summary>
                  <Plus size={16} />
                  <Minus size={16} /> <span>Contributions</span>
                  <span className="sr-only"> at {job.company}</span>
                </summary>
                <ul className="bullets">
                  {job.work.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </details>
              <Tags items={job.stack} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section className="section wrap" id="education" aria-labelledby="education-title">
      <SectionTitle number="05" label="Academic background" title="Education" id="education-title" />
      <div className="degrees">
        {education.map((degree) => (
          <Reveal key={degree.college} className="degree">
            <GraduationCap aria-hidden="true" />
            <div>
              <h3>{degree.degree}</h3>
              {degree.specialisation && <p className="specialism">{degree.specialisation}</p>}
              <p>
                {degree.college} <span>·</span> {degree.location}
              </p>
              {degree.focus && <Tags items={degree.focus} />}
            </div>
            <div className="dates">{degree.dates}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
