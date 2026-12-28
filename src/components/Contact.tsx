import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { canDeliver } from "@/lib/site";
import { Reveal } from "./Motion";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section className="section wrap contact" id="contact" aria-labelledby="contact-title">
      <Reveal>
        <span className="kicker">
          <b>06</b>Contact
        </span>
        <h2 id="contact-title">
          Let’s build something meaningful<span>.</span>
        </h2>
        <div className="contact-links">
          <a href={"mailto:" + profile.email}>
            <Mail />
            {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin />
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github />
            GitHub
          </a>
          <span>
            <MapPin />
            {profile.location}
          </span>
        </div>
      </Reveal>
      <ContactForm direct={canDeliver} />
    </section>
  );
}
