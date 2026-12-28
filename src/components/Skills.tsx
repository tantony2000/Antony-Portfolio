import { Plus } from "lucide-react";
import { skills } from "@/data/skills";
import { SectionTitle } from "./Section";
import { Reveal } from "./Motion";

export function Skills() {
  return (
    <section className="section wrap" id="skills" aria-labelledby="skills-title">
      <SectionTitle number="03" label="Toolkit" title="Technical skills" id="skills-title" />
      <div className="skill-grid">
        {skills.map(({ title, icon: Icon, skills: items, example }) => (
          <Reveal className="skill-group" key={title}>
            <div className="skill-title">
              <Icon size={23} aria-hidden="true" />
              <h3>{title}</h3>
            </div>
            <ul className="skills">
              {items.map(([name, Logo, color]) => (
                <li key={name}>
                  {"path" in Logo ? (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill={color || "#" + Logo.hex}
                      aria-hidden="true"
                    >
                      <path d={Logo.path} />
                    </svg>
                  ) : (
                    <Logo size={17} aria-hidden="true" />
                  )}
                  {name}
                </li>
              ))}
            </ul>
            <details>
              <summary>
                <Plus size={16} /> In practice<span className="sr-only">, {title}</span>
              </summary>
              <p>{example}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
