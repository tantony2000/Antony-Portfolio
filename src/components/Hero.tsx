import { Github, Linkedin, Mail, MapPin, Download, Layers } from "lucide-react";
import { profile } from "@/data/profile";
import { MagneticLink } from "./Motion";
import { Field } from "./Field";

export function SocialLinks() {
  return (
    <div className="socials flex items-center">
      <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
        <Github />
      </a>
      <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
        <Linkedin />
      </a>
      <a href={"mailto:" + profile.email} aria-label="Email Antony">
        <Mail />
      </a>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="intro">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner wrap">
        <div className="intro">
          <div className="hero-kicker enter-item">
            <span className="role-line">
              Software Engineer <b>/</b> AI Engineer
            </span>
          </div>
          <h1 id="intro" className="enter-item">
            Hi, I’m <span>Antony.</span>
          </h1>
          <p className="tagline enter-item">
            Building intelligent software
            <br /> for real-world problems.
          </p>
          <p className="summary enter-item">{profile.intro}</p>
          <div className="actions flex items-center enter-item">
            <MagneticLink href="#projects">
              <Layers />
              View My Work
            </MagneticLink>
            <MagneticLink href={profile.resume} download>
              <Download />
              Download Resume
            </MagneticLink>
          </div>
          <div className="meta-row flex items-center enter-item">
            <SocialLinks />
            <span className="meta-divider" aria-hidden="true" />
            <span className="location">
              <MapPin />
              {profile.location}
            </span>
          </div>
        </div>
        <div className="portrait">
          <picture>
            <source
              media="(max-width: 700px)"
              srcSet="/images/antony-small.webp 540w, /images/antony.webp 1000w"
              sizes="68vw"
            />
            <img
              src="/images/antony.webp"
              alt="Antony Cyriac Thekkedath"
              width="1000"
              height="1250"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
      </div>
      <Field />
      <a href="#about" className="scroll-cue">
        <span aria-hidden="true" className="mouse" />
        Scroll to explore
      </a>
    </section>
  );
}
