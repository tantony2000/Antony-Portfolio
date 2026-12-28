"use client";

import { useRef, type ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";

export function Motions({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}

// Content remains visible with scripting disabled or delayed.
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <m.div
      className={className}
      ref={ref}
      initial={false}
      onViewportEnter={() => ref.current?.classList.add("entered")}
      viewport={{ once: true, amount: "some", margin: "0px 0px -24px" }}
    >
      {children}
    </m.div>
  );
}

export function MagneticLink({
  href,
  children,
  download,
}: {
  href: string;
  children: ReactNode;
  download?: boolean;
}) {
  return (
    <m.a
      href={href}
      download={download}
      className={"button " + (download ? "secondary" : "primary")}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.translate =
          (e.clientX - r.left - r.width / 2) * 0.035 +
          "px " +
          (e.clientY - r.top - r.height / 2) * 0.08 +
          "px";
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.translate = "";
      }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </m.a>
  );
}
