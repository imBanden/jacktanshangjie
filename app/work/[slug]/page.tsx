"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProjectBySlug } from "../../data/projects";

export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const project = getProjectBySlug(slug);

  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger slide-up entrance
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setEntered(true));
    });
  }, []);

  function handleBack() {
    setExiting(true);
    setTimeout(() => {
      router.back();
    }, 600);
  }

  if (!project) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-ink-secondary">Project not found.</p>
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      className="fixed inset-0 z-[100] overflow-y-auto"
      style={{
        background: "var(--surface)",
        transform: exiting
          ? "translateY(100%)"
          : entered
          ? "translateY(0)"
          : "translateY(100%)",
        transition: exiting
          ? "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
          : "transform 0.7s cubic-bezier(0.14, 1, 0.34, 1)",
      }}
    >
      {/* Sticky nav */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-6 py-5 sm:px-10 sm:py-7">
        <button
          onClick={handleBack}
          className="text-[0.6875rem] font-semibold uppercase inline-block cursor-pointer"
          style={{
            letterSpacing: "0.1rem",
            fontFamily: "var(--font-space)",
            border: "1px solid var(--outline-variant)",
            borderRadius: "999px",
            padding: "0.4rem 1rem",
            background: "rgba(252,249,248,0.8)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            transition: "all 0.3s cubic-bezier(0.14, 1, 0.34, 1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--on-background)";
            e.currentTarget.style.color = "var(--surface)";
            e.currentTarget.style.borderColor = "var(--on-background)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(252,249,248,0.8)";
            e.currentTarget.style.color = "var(--on-background)";
            e.currentTarget.style.borderColor = "var(--outline-variant)";
          }}
        >
          Back to Work
        </button>
      </div>

      {/* Hero */}
      <div
        className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center sm:px-10"
        style={{ background: project.color }}
      >
        <h1
          className="font-bold uppercase text-white"
          style={{
            fontSize: "clamp(3rem, 14vw, 14rem)",
            lineHeight: 0.9,
            letterSpacing: "-0.03em",
            opacity: entered && !exiting ? 1 : 0,
            transform:
              entered && !exiting ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.8s cubic-bezier(0.14, 1, 0.34, 1) 0.2s",
          }}
        >
          {project.title}
        </h1>
        <p
          className="mt-6 text-white/70 text-[0.9375rem] max-w-[500px] sm:text-[1.0625rem]"
          style={{
            opacity: entered && !exiting ? 1 : 0,
            transform:
              entered && !exiting ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.14, 1, 0.34, 1) 0.35s",
          }}
        >
          {project.subtitle}
        </p>
      </div>

      {/* Details section */}
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-col gap-14 lg:flex-row lg:gap-24">
          {/* Left — metadata */}
          <div
            className="lg:w-[30%] flex flex-col gap-8"
            style={{
              opacity: entered && !exiting ? 1 : 0,
              transform:
                entered && !exiting ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.14, 1, 0.34, 1) 0.45s",
            }}
          >
            <div>
              <div
                className="text-ink-secondary text-[0.6875rem] font-semibold uppercase mb-1.5"
                style={{
                  letterSpacing: "0.1rem",
                  fontFamily: "var(--font-space)",
                }}
              >
                Location
              </div>
              <div className="text-ink text-[0.9375rem]">
                {project.details.location}
              </div>
            </div>

            <div>
              <div
                className="text-ink-secondary text-[0.6875rem] font-semibold uppercase mb-1.5"
                style={{
                  letterSpacing: "0.1rem",
                  fontFamily: "var(--font-space)",
                }}
              >
                Sector
              </div>
              <div className="text-ink text-[0.9375rem]">
                {project.details.sector}
              </div>
            </div>

            <div>
              <div
                className="text-ink-secondary text-[0.6875rem] font-semibold uppercase mb-1.5"
                style={{
                  letterSpacing: "0.1rem",
                  fontFamily: "var(--font-space)",
                }}
              >
                What I Did
              </div>
              <div className="text-ink text-[0.9375rem]">
                {project.details.whatWeDid.join(", ")}
              </div>
            </div>

            {/* External link */}
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-[0.6875rem] font-semibold uppercase mt-4 inline-flex items-center gap-2"
              style={{ letterSpacing: "0.1rem" }}
            >
              View on Behance
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 155 157"
                className="w-3 h-3"
              >
                <path
                  stroke="currentColor"
                  strokeWidth="3"
                  d="M1.5 87.688v1.5h109.691l-48.798 48.797-1.064 1.064 1.068 1.061 13.046 12.954 1.06 1.054 1.058-1.057 73.5-73.5 1.06-1.061-1.06-1.06-73.5-73.5L76.5 2.878l-1.06 1.06-12.955 12.955-1.06 1.06 1.059 1.06 48.711 48.799H1.5v19.874Z"
                />
              </svg>
            </a>
          </div>

          {/* Right — big statement */}
          <div
            className="lg:w-[70%]"
            style={{
              opacity: entered && !exiting ? 1 : 0,
              transform:
                entered && !exiting ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.14, 1, 0.34, 1) 0.55s",
            }}
          >
            <p
              className="text-ink font-bold leading-[1.15]"
              style={{
                fontSize: "clamp(1.5rem, 3.5vw, 3rem)",
                letterSpacing: "-0.02em",
              }}
            >
              {project.details.statement}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="mt-16 sm:mt-24 h-[1px] w-full"
          style={{ background: "var(--outline-variant)", opacity: 0.3 }}
        />

        {/* Tags row */}
        <div className="mt-10 flex flex-wrap gap-3">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-ink-secondary text-[0.6875rem] font-semibold uppercase"
              style={{
                letterSpacing: "0.1rem",
                fontFamily: "var(--font-space)",
                border: "1px solid var(--outline-variant)",
                borderRadius: "999px",
                padding: "0.4rem 1rem",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
