"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Download, FileText, Menu, X } from "lucide-react";
import { profile, sections } from "@/data/profile";
import { Brand } from "./Brand";

export function Navigation() {
  const path = usePathname();
  const [active, setActive] = useState(path === "/" ? "Home" : "Projects");
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const resume = useRef<HTMLDialogElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    const anchors = [...sections, "GitHub"].map((name) => ({
      name,
      el: document.getElementById(name.toLowerCase()),
    }));
    let frame = 0;
    function measure() {
      frame = 0;
      const total = document.documentElement.scrollHeight - innerHeight;
      if (progress.current)
        progress.current.style.transform =
          "scaleX(" + Math.max(0, Math.min(1, scrollY / (total || 1))) + ")";
      if (path !== "/") {
        setActive(path.startsWith("/projects/") ? "Projects" : "");
        return;
      }
      const current = anchors
        .filter(({ el }) => el && el.getBoundingClientRect().top <= innerHeight * 0.32)
        .sort((a, b) => b.el!.offsetTop - a.el!.offsetTop)[0]?.name;
      setActive(total - scrollY < 3 ? "Contact" : current === "GitHub" ? "Projects" : current || "Home");
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (e: Event) => {
      if (!nav.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const links = sections.map((section) => (
    <Link
      key={section}
      className="section-link"
      href={"/#" + section.toLowerCase()}
      aria-current={active === section ? "location" : undefined}
      onClick={() => setOpen(false)}
    >
      {section}
    </Link>
  ));

  return (
    <>
      <div aria-hidden="true" className="progress" ref={progress} />
      <header ref={nav} className="site-header">
        <Link
          className="home-link"
          aria-label="Antony Cyriac Thekkedath, home"
          href="/#home"
          onClick={() => setOpen(false)}
        >
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main">
          {links}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="nav-resume"
            aria-haspopup="dialog"
            onClick={() => {
              setOpen(false);
              resume.current?.showModal();
            }}
          >
            <FileText size={17} /> Resume
          </button>
          <button
            ref={toggle}
            type="button"
            className="icon-btn menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="mobile-nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav className="mobile-nav" id="mobile-nav" hidden={!open} aria-label="Mobile">
          {links}
        </nav>
      </header>
      <dialog
        ref={resume}
        className="resume-dialog"
        aria-labelledby="resume-heading"
        onClick={(event) => {
          if (event.target === resume.current) resume.current.close();
        }}
      >
        <div className="dialog-content">
          <div className="flex items-center justify-between gap-3">
            <h2 id="resume-heading" className="font-semibold text-lg">
              Resume
            </h2>
            <div className="flex items-center gap-2">
              <a href={profile.resume} download className="nav-resume">
                <Download size={16} />
                Download PDF
              </a>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close preview"
                onClick={() => resume.current?.close()}
              >
                <X />
              </button>
            </div>
          </div>
          <iframe loading="lazy" src={profile.resume + "#view=FitH"} title="Antony’s resume PDF" />
          <a className="text-link" href={profile.resume} rel="noreferrer" target="_blank">
            Open the full PDF in a new tab
          </a>
        </div>
      </dialog>
    </>
  );
}
