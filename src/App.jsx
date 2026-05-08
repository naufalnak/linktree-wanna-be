import { useState } from "react";
import { motion } from "framer-motion";
import { profile, links, stack, projects } from "./data";
import "./App.css";

// ── icons map (tidak perlu diubah) ──────────────────────────
const iconMap = {
  github: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ffe94e"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77A5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  ),
  linkedin: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ffe94e"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  portfolio: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ffe94e"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  resume: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ffe94e"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  email: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ffe94e"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
};

// ── animation variants ───────────────────────────────────────
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

// ── sub-components ───────────────────────────────────────────
function LinkCard({ link }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  return (
    <motion.a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-card"
      style={{ background: link.bg }}
      variants={fadeUp}
      animate={{
        x: pressed ? 2 : hovered ? -3 : 0,
        y: pressed ? 2 : hovered ? -3 : 0,
        boxShadow: pressed
          ? "2px 2px 0 #0d0d0d"
          : hovered
            ? "8px 8px 0 #0d0d0d"
            : "5px 5px 0 #0d0d0d",
      }}
      transition={{ duration: 0.12, ease: "easeOut" }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => {
        setHovered(false);
        setPressed(false);
      }}
      onTapStart={() => setPressed(true)}
      onTap={() => setPressed(false)}>
      <div className="link-icon-box">{iconMap[link.id]}</div>
      <div className="link-text">
        <div className="link-title">{link.label}</div>
        <div className="link-sub">{link.sub}</div>
      </div>
      <motion.span
        className="link-arrow"
        animate={{ x: hovered ? 5 : 0 }}
        transition={{ duration: 0.15 }}>
        →
      </motion.span>
    </motion.a>
  );
}

function StackItem({ item }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      className="stack-item"
      variants={fadeUp}
      animate={{
        x: hovered ? -2 : 0,
        y: hovered ? -2 : 0,
        boxShadow: hovered ? "5px 5px 0 #0d0d0d" : "3px 3px 0 #0d0d0d",
      }}
      transition={{ duration: 0.12 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}>
      <div className="stack-badge" style={{ background: item.bg }}>
        {item.abbr}
      </div>
      <span className="stack-name">{item.label}</span>
    </motion.div>
  );
}

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  const Wrapper = project.href ? motion.a : motion.div;
  const wrapperProps = project.href
    ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <Wrapper
      {...wrapperProps}
      className="project-card"
      variants={fadeUp}
      animate={{
        x: hovered ? -3 : 0,
        y: hovered ? -3 : 0,
        boxShadow: hovered ? "8px 8px 0 #0d0d0d" : "5px 5px 0 #0d0d0d",
      }}
      transition={{ duration: 0.14 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}>
      <div className="project-header">
        <div className="project-title">{project.title}</div>
        <span className="project-tag" style={{ background: project.tagBg }}>
          {project.tag}
        </span>
      </div>
      <p className="project-desc">{project.desc}</p>
      <div className="project-stack">
        {project.chips.map((c) => (
          <span key={c} className="p-chip">
            {c}
          </span>
        ))}
      </div>
    </Wrapper>
  );
}

// ── main app ─────────────────────────────────────────────────
export default function App() {
  const visibleLinks = links.filter((l) => l.visible !== false);
  const visibleProjects = projects.filter((p) => p.visible !== false);

  return (
    <div className="page">
      <motion.div
        className="container"
        variants={stagger}
        initial="hidden"
        animate="show">
        {/* Header */}
        <motion.div className="header-block" variants={fadeUp}>
          <motion.div
            className="avatar"
            initial={{ scale: 0.5, rotate: -12, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18,
              delay: 0.1,
            }}>
            {profile.initials}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}>
            {profile.name}
          </motion.h1>
          <motion.div
            className="tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}>
            {profile.tagline}
          </motion.div>
        </motion.div>

        {/* Tech chips */}
        <motion.div
          className="chips"
          variants={stagger}
          initial="hidden"
          animate="show">
          {profile.techChips.map((t) => (
            <motion.span
              key={t}
              className="chip"
              variants={fadeUp}
              whileHover={{ y: -2, boxShadow: "4px 4px 0 #0d0d0d" }}>
              {t}
            </motion.span>
          ))}
        </motion.div>

        {/* Links */}
        <motion.div className="section-label" variants={fadeUp}>
          ▸ Links
        </motion.div>
        <motion.div
          className="links"
          variants={stagger}
          initial="hidden"
          animate="show">
          {visibleLinks.map((l) => (
            <LinkCard key={l.id} link={l} />
          ))}
        </motion.div>

        {/* Tech stack */}
        <motion.div className="section-label" variants={fadeUp}>
          ▸ Tech Stack
        </motion.div>
        <motion.div
          className="stack-grid"
          variants={stagger}
          initial="hidden"
          animate="show">
          {stack.map((s) => (
            <StackItem key={s.label} item={s} />
          ))}
        </motion.div>

        {/* Projects */}
        <motion.div className="section-label" variants={fadeUp}>
          ▸ Top Project of Me
        </motion.div>
        <motion.div
          className="projects"
          variants={stagger}
          initial="hidden"
          animate="show">
          {visibleProjects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div className="footer-bar" variants={fadeUp}>
          <span>Built with ♥ · © 2026</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
