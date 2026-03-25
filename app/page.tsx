"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { projects, type Project } from "./data/projects";

/* ── Data ─────────────────────────────────────────────── */

const capabilities = [
  "Brand Identity",
  "UI/UX Design",
  "Web Design",
  "App Design",
  "Design Systems",
  "Art Direction",
];

const socials = [
  { name: "Behance", href: "https://www.behance.net/jacktan4" },
  { name: "LinkedIn", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "X", href: "#" },
];

// Survives client-side navigation but resets on full page refresh
let introPlayed = false;

/* ── Hooks ────────────────────────────────────────────── */

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    // Observe self and all reveal children
    const targets = el.querySelectorAll(
      ".reveal, .reveal-stagger, .word-split, .line-reveal, .scale-reveal, .line-grow"
    );
    targets.forEach((t) => observer.observe(t));
    // Also observe the container if it has a reveal class
    if (
      el.classList.contains("reveal") ||
      el.classList.contains("reveal-stagger") ||
      el.classList.contains("word-split")
    ) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}

function useIntro() {
  const [phase, setPhase] = useState<"counting" | "sliding" | "done">(
    "counting"
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Skip intro if already played (client-side nav back)
    if (introPlayed) {
      setPhase("done");
      setProgress(100);
      return;
    }

    let realProgress = 0;
    let displayProgress = 0;
    let raf: number;
    let settled = false;

    // Track real loading milestones
    const milestones = { dom: false, fonts: false, window: false };

    function recalc() {
      let p = 0;
      if (milestones.dom) p += 30;
      if (milestones.fonts) p += 40;
      if (milestones.window) p += 30;
      realProgress = p;
    }

    // 1. DOM interactive (usually instant since component is mounted)
    if (
      document.readyState === "interactive" ||
      document.readyState === "complete"
    ) {
      milestones.dom = true;
    } else {
      document.addEventListener(
        "DOMContentLoaded",
        () => {
          milestones.dom = true;
          recalc();
        },
        { once: true }
      );
    }

    // 2. Fonts loaded
    document.fonts.ready.then(() => {
      milestones.fonts = true;
      recalc();
    });

    // 3. Window load (all sub-resources: images, styles, etc.)
    if (document.readyState === "complete") {
      milestones.window = true;
    } else {
      window.addEventListener(
        "load",
        () => {
          milestones.window = true;
          recalc();
        },
        { once: true }
      );
    }

    recalc();

    // Smoothly animate displayProgress toward realProgress
    function tick() {
      if (settled) return;

      const gap = realProgress - displayProgress;
      // Lerp faster when further behind, min step of 0.5
      const step = Math.max(gap * 0.08, 0.5);
      displayProgress = Math.min(displayProgress + step, realProgress);

      const rounded = Math.round(displayProgress);
      setProgress(rounded);

      if (rounded >= 100 && !settled) {
        settled = true;
        introPlayed = true;
        // Small pause at 100, then slide away
        setTimeout(() => setPhase("sliding"), 300);
        setTimeout(() => setPhase("done"), 1100);
        return;
      }

      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  return { phase, progress };
}

/* ── Word Splitter Component ─────────────────────────── */

function WordSplit({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={`word-split ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block">
          <span className="word inline-block">
            {word}
            {i < words.length - 1 && "\u00A0"}
          </span>
        </span>
      ))}
    </span>
  );
}

/* ── Intro Overlay ───────────────────────────────────── */

function IntroOverlay({
  phase,
  progress,
}: {
  phase: string;
  progress: number;
}) {
  if (phase === "done") return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #0043c8, #0057ff)",
        transform: phase === "sliding" ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 0.8s cubic-bezier(0.14, 1, 0.34, 1)",
      }}
    >
      <div
        className="text-white text-[4.5rem] font-semibold tabular-nums"
        style={{
          letterSpacing: "-0.03em",
          fontFamily: "var(--font-space)",
          opacity: phase === "counting" ? undefined : 0,
          transform:
            phase === "counting" ? "translateY(0)" : "translateY(-20px)",
          transition: "all 0.4s cubic-bezier(0.14, 1, 0.34, 1)",
          animation:
            phase === "counting" ? "breathe 1.8s ease-in-out infinite" : "none",
        }}
      >
        {progress}
      </div>
    </div>
  );
}

/* ── Navbar ────────────────────────────────────────────── */

function Navbar({ visible }: { visible: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled ? "rgba(252,249,248,0.80)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        boxShadow: scrolled ? "0 20px 80px rgba(28,27,27,0.05)" : "none",
        transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-20px)",
        transitionDelay: visible ? "0.1s" : "0s",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-10 py-7">
        {/* Logo */}
        <a
          href="#"
          className="text-ink text-[0.6875rem] font-semibold uppercase leading-[1.2]"
          style={{ letterSpacing: "0.1rem" }}
        >
          Jack Tan
        </a>

        {/* Links */}
        <div className="flex items-center gap-10">
          {["Work", "About", "Contact"].map((item, i) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="nav-link text-ink-secondary text-[0.6875rem] uppercase"
              style={{
                letterSpacing: "0.1rem",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(10px)",
                transition: `all 0.6s cubic-bezier(0.14, 1, 0.34, 1)`,
                transitionDelay: visible ? `${0.2 + i * 0.08}s` : "0s",
              }}
            >
              <span>{item}</span>
              <span className="text-primary">{item}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Hero ──────────────────────────────────────────────── */

function HeroLine({
  children,
  visible,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  visible: boolean;
  delay: number;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        style={{
          transform: visible ? "translateY(0)" : "translateY(110%)",
          transition: `transform 1s cubic-bezier(0.14, 1, 0.34, 1)`,
          transitionDelay: visible ? `${delay}s` : "0s",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Hero({ visible }: { visible: boolean }) {
  return (
    <div className="bg-surface relative overflow-hidden">
      {/* Architectural grid overlay */}
      <div className="arch-grid absolute inset-0" />

      <div className="relative flex h-[calc(100dvh-5rem)] mt-[5rem] flex-col justify-between px-6 pt-8 pb-8 sm:px-10 sm:pb-10">
        {/* Main heading — fills the viewport */}
        <div className="flex flex-1 flex-col justify-center">
          <h1
            className="text-ink font-bold uppercase"
            style={{
              fontSize: "clamp(3rem, 17vw, 18rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
            }}
          >
            <HeroLine visible={visible} delay={0.1}>
              Hi.
            </HeroLine>
            <HeroLine visible={visible} delay={0.22}>
              <span>I Am</span>
            </HeroLine>
            <HeroLine visible={visible} delay={0.34} className="text-accent">
              Jack Tan
            </HeroLine>
          </h1>
        </div>

        {/* Bottom bar — label left, scroll right */}
        <div className="flex items-end justify-between gap-6">
          <div
            className="text-ink-secondary max-w-[340px] text-[0.6875rem] font-semibold uppercase sm:text-[0.75rem]"
            style={{
              letterSpacing: "0.1rem",
              fontFamily: "var(--font-space)",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.8s cubic-bezier(0.14, 1, 0.34, 1)",
              transitionDelay: visible ? "0.6s" : "0s",
            }}
          >
            Senior Executive Graphic Designer
            <br />
            Kuala Lumpur, MY
          </div>

          <div
            className="text-ink-secondary text-[0.6875rem] font-semibold uppercase shrink-0"
            style={{
              letterSpacing: "0.1rem",
              fontFamily: "var(--font-space)",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.8s cubic-bezier(0.14, 1, 0.34, 1)",
              transitionDelay: visible ? "0.7s" : "0s",
            }}
          >
            Scroll
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Marquee Strip ────────────────────────────────────── */

function MarqueeStrip() {
  const items = [
    "Brand Identity",
    "UI/UX",
    "Web Design",
    "App Design",
    "Design Systems",
    "Art Direction",
    "Creative Strategy",
    "Visual Identity",
  ];

  return (
    <div className="bg-ink overflow-hidden py-5">
      <div className="marquee-track flex whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="text-on-primary mx-8 text-[0.6875rem] font-semibold uppercase"
            style={{
              letterSpacing: "0.15rem",
              fontFamily: "var(--font-space)",
            }}
          >
            {item}
            <span className="text-accent ml-8">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Work ──────────────────────────────────────────────── */

function Work() {
  const ref = useScrollReveal();

  return (
    <div id="work" className="bg-surface-low" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 py-[6rem] sm:px-10 sm:py-[8.5rem]">
        {/* Pill label */}
        <div
          className="reveal text-ink-secondary mb-12 sm:mb-20 text-[0.6875rem] font-semibold uppercase inline-block"
          style={{
            letterSpacing: "0.1rem",
            fontFamily: "var(--font-space)",
            border: "1px solid var(--outline-variant)",
            borderRadius: "999px",
            padding: "0.4rem 1rem",
          }}
        >
          Selected Work
        </div>

        {/* Project grid — 3 columns on lg, 2 on sm, 1 on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14 sm:gap-y-20">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const ref = useScrollReveal();
  const router = useRouter();

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    router.push(`/work/${project.slug}`);
  }

  return (
    <div ref={ref}>
      <a
        href={`/work/${project.slug}`}
        onClick={handleClick}
        className="group block cursor-pointer"
      >
        {/* Image */}
        <div className="scale-reveal relative">
          <div
            className="bg-surface-lowest flex aspect-[4/3] items-center justify-center overflow-hidden"
          >
            <div className="text-center">
              <div
                className="text-accent text-[2.25rem] font-semibold"
                style={{ letterSpacing: "-0.02em" }}
              >
                {project.title}
              </div>
              <div
                className="text-ink-secondary mt-3 text-[0.6875rem] uppercase"
                style={{
                  letterSpacing: "0.1rem",
                  fontFamily: "var(--font-space)",
                }}
              >
                {project.subtitle}
              </div>
            </div>
          </div>

          {/* Tag pills overlaid top-left */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[0.6rem] font-semibold uppercase px-2.5 py-1"
                style={{
                  letterSpacing: "0.05rem",
                  fontFamily: "var(--font-space)",
                  background: "rgba(255,255,255,0.92)",
                  backdropFilter: "blur(4px)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Caption */}
        <div className="mt-5 text-center">
          <span className="text-ink text-[0.8125rem] font-bold uppercase" style={{ letterSpacing: "0.02em" }}>
            {project.title}
          </span>
          <span className="text-ink-secondary text-[0.8125rem]">
            {" — "}{project.description}
          </span>
        </div>
      </a>
    </div>
  );
}

/* ── About ─────────────────────────────────────────────── */

function About() {
  const ref = useScrollReveal();

  return (
    <div id="about" className="bg-surface relative overflow-hidden" ref={ref}>
      <div className="arch-grid absolute inset-0" />
      <div className="mx-auto max-w-[1400px] px-6 py-[6rem] sm:px-10 sm:py-[8.5rem] relative">
        {/* Label pill */}
        <div
          className="reveal text-ink-secondary mb-12 sm:mb-20 text-[0.6875rem] font-semibold uppercase inline-block"
          style={{
            letterSpacing: "0.1rem",
            fontFamily: "var(--font-space)",
            border: "1px solid var(--outline-variant)",
            borderRadius: "999px",
            padding: "0.4rem 1rem",
          }}
        >
          Introduction
        </div>

        {/* Big statement text */}
        <div className="reveal">
          <p
            className="text-ink font-bold leading-[1.1]"
            style={{
              fontSize: "clamp(1.75rem, 4.5vw, 4.5rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Senior Executive Graphic Designer based in Kuala Lumpur,
            specializing in brand identity, UI/UX, and digital experiences. My
            work sits at the intersection of design and technology — crafting
            unified brand ecosystems and designing platforms that foster
            real-life human connection. Never afraid to challenge the
            conventional, believing in purposeful, relevant design for every
            project.
          </p>
        </div>

        {/* Bottom row: capabilities + socials */}
        <div className="reveal-stagger mt-16 sm:mt-24 flex flex-col gap-10 sm:flex-row sm:justify-between">
          {/* Capabilities */}
          <div>
            <div
              className="text-ink-secondary mb-5 text-[0.6875rem] font-semibold uppercase"
              style={{
                letterSpacing: "0.1rem",
                fontFamily: "var(--font-space)",
              }}
            >
              Capabilities
            </div>
            <div className="flex flex-wrap gap-x-10 gap-y-3">
              {capabilities.map((skill) => (
                <div key={skill} className="text-ink text-[0.875rem]">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <div
              className="text-ink-secondary mb-5 text-[0.6875rem] font-semibold uppercase"
              style={{
                letterSpacing: "0.1rem",
                fontFamily: "var(--font-space)",
              }}
            >
              Connect
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link text-ink text-[0.875rem] uppercase"
                  style={{ letterSpacing: "0.05rem" }}
                >
                  <span>{s.name}</span>
                  <span className="text-primary">{s.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Contact ───────────────────────────────────────────── */

function Contact() {
  const ref = useScrollReveal();

  return (
    <div id="contact" className="overflow-hidden" ref={ref}>
      <div className="contact-cta px-6 pt-10 sm:px-10 sm:pt-16">
        <div
          className="reveal text-[0.6875rem] font-semibold uppercase inline-block mb-0"
          style={{
            letterSpacing: "0.1rem",
            fontFamily: "var(--font-space)",
            border: "1px solid currentColor",
            borderRadius: "999px",
            padding: "0.4rem 1rem",
            opacity: 0.6,
          }}
        >
          Contact
        </div>
      </div>
      {/* Giant email CTA — shed "SEE WORK" style */}
      <a
        href="mailto:hello@jacktan.design"
        className="contact-cta group block px-6 pb-16 pt-8 sm:px-10 sm:pb-24 sm:pt-12"
      >
        <div className="reveal flex items-center justify-center sm:justify-between gap-6">
          <h2
            className="font-bold uppercase whitespace-nowrap"
            style={{
              fontSize: "clamp(2rem, 10vw, 12rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
            }}
          >
            Get In Touch
          </h2>

          <div className="hidden sm:grid grid-cols-2 gap-x-6 gap-y-1">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="text-[0.6875rem]"
                style={{
                  letterSpacing: "0.05rem",
                  fontFamily: "var(--font-space)",
                }}
              >
                JACK TAN
              </div>
            ))}
          </div>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 155 157"
            className="w-10 h-10 sm:w-16 sm:h-16 lg:w-28 lg:h-28 shrink-0"
          >
            <path
              stroke="currentColor"
              strokeWidth="3"
              d="M1.5 87.688v1.5h109.691l-48.798 48.797-1.064 1.064 1.068 1.061 13.046 12.954 1.06 1.054 1.058-1.057 73.5-73.5 1.06-1.061-1.06-1.06-73.5-73.5L76.5 2.878l-1.06 1.06-12.955 12.955-1.06 1.06 1.059 1.06 48.711 48.799H1.5v19.874Z"
            />
          </svg>
        </div>
      </a>
    </div>
  );
}

/* ── Footer ────────────────────────────────────────────── */

function Footer() {
  const ref = useScrollReveal();

  return (
    <div className="bg-surface" ref={ref}>
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:px-10 sm:py-16">
        <div className="reveal-stagger flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          {/* Left — socials */}
          <div className="flex flex-col gap-4">
            <div
              className="text-ink-secondary text-[0.6875rem] font-semibold uppercase mb-2"
              style={{
                letterSpacing: "0.1rem",
                fontFamily: "var(--font-space)",
              }}
            >
              Follow
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link text-ink text-[0.6875rem] font-semibold uppercase"
                  style={{ letterSpacing: "0.1rem" }}
                >
                  <span>{s.name}</span>
                  <span className="text-primary">{s.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Middle — nav */}
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {["Work", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link text-ink-secondary text-[0.6875rem] uppercase"
                style={{ letterSpacing: "0.1rem" }}
              >
                <span>{item}</span>
                <span className="text-primary">{item}</span>
              </a>
            ))}
          </div>

          {/* Right — copyright */}
          <div
            className="text-ink-secondary text-[0.6875rem]"
            style={{
              letterSpacing: "0.05rem",
              fontFamily: "var(--font-space)",
            }}
          >
            &copy; 2025 Jack Tan
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────── */

export default function Home() {
  const { phase, progress } = useIntro();
  const contentReady = phase === "sliding" || phase === "done";

  // Enable smooth scroll after initial render (so back-nav scroll restore is instant)
  useEffect(() => {
    const t = setTimeout(() => {
      document.documentElement.classList.add("smooth-scroll");
    }, 100);
    return () => {
      clearTimeout(t);
      document.documentElement.classList.remove("smooth-scroll");
    };
  }, []);

  return (
    <>
      <IntroOverlay phase={phase} progress={progress} />
      <Navbar visible={contentReady} />
      <Hero visible={contentReady} />
      <MarqueeStrip />
      <Work />
      <About />
      <Contact />
      {/* <Footer /> */}
    </>
  );
}
