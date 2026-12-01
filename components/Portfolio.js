"use client";

import {
  Award, Briefcase, ChartNoAxesColumnIncreasing, ChevronRight, Database, GraduationCap,
  Layers, Lightbulb, Mail, MapPin, Medal, Package, Send, Sheet, Star, Trophy, Utensils, Wallet,
} from "lucide-react";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import SoftwareSection from "./SoftwareSection";
import Timeline from "./Timeline";

const analyticsTools = [
  { name: "Microsoft Excel", focus: "Business reporting & analysis", Icon: Sheet, color: "green" },
  { name: "SQL", focus: "Database querying", Icon: Database, color: "blue" },
  { name: "Power BI", focus: "Business intelligence", Icon: ChartNoAxesColumnIncreasing, color: "gold" },
];

const software = [
  {
    id: "mealtrack",
    title: "MealTrack",
    tagline: "QR-based meal verification and member management for college dining.",
    description: "Built after observing a college food-access problem: people without meal access were coming in and eating meals.",
    logo: "/mealtrack-logo.svg",
    Icon: Utensils,
    tags: ["Customer App", "Partner/Staff App", "Admin Dashboard"],
  },
  {
    id: "ideafox",
    title: "IdeaFox",
    tagline: "A student ideas platform where selected entries earn rewards.",
    description: "Students respond to real-world challenges by submitting original ideas.",
    logo: "/ideafox-icon.svg",
    Icon: Lightbulb,
    tags: ["Gamified Challenges", "Leaderboard", "Wallet", "Admin Review"],
  },
  {
    id: "ringify",
    title: "Ringify",
    tagline: "Create a ringtone from any YouTube video",
    year: "2026",
    href: "https://ringify.himeshbhowmik.com/",
    logo: "/ringify_logo_yellow.webp",
    description:
      "Share a YouTube video to Ringify, pick a 30-second clip, and set it as your ringtone. The Android app uses yt-dlp-android-compat to extract the best available audio from YouTube URLs, then FFmpegKit processes, trims, and exports the ringtone-ready audio on-device.",
    designedFor: ["Android Users", "YouTube Listeners", "Custom Ringtones", "Privacy-First Audio"],
    features: ["YouTube Audio Extraction", "30-Second Clip Trimming", "Ringtone Setup", "On-Device Audio Processing"],
    stack: ["Android", "Kotlin", "yt-dlp-android-compat 2.0.2", "FFmpegKit 8.1.7", "ffmpeg-kit-free", "GitHub"],
  },
  {
    id: "outline-image",
    title: "Outline Image",
    tagline: "AI-powered Photoshop-quality outline generator",
    year: "2026",
    href: "https://outlineimage.himeshbhowmik.com/",
    logo: "/outline_image.webp",
    description:
      "AI-powered Photoshop-quality outline generator. Create professional outlines around any subject in seconds.",
    designedFor: ["Creators", "Designers", "DTF Printing", "Sticker Creation", "Social Media Graphics"],
    features: ["Image Outline", "Text Outline", "Background Removal", "AI Processing"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Replicate", "Polar", "Vercel"],
    youtube: "https://www.youtube.com/watch?v=La95MIYdW_M",
  },
];

const work = [
  {
    company: "Beyond Sphere",
    initials: "BS",
    role: "Founder",
    duration: "Mar 2025 - Present",
    description:
      "Produced 45+ short-form videos, reached 8.7K+ views, and used analytics, SEO, and AI-assisted workflows to grow efficiently.",
  },
  {
    company: "Galaxismart",
    initials: "GX",
    role: "Software Project Manager",
    duration: "2019 - 2022",
    description:
      "Led a student-driven software team across backend planning, UI/UX, hosting, domains, and delivery coordination.",
  },
  {
    company: "Entrepreneurship Cell, PW Institute of Innovation",
    initials: "EC",
    role: "Vice President",
  },
];

const education = [
  {
    company: "PW Institute of Innovation, Bengaluru",
    initials: "PW",
    role: "BBA in Technology Management & Entrepreneurship",
    duration: "2025 – 2028",
  },
  {
    company: "Don Bosco School, Udaipur Gomti",
    initials: "DB",
    role: "Class 12 / High School, Mathematics and Computer Science",
    duration: "2023 – 2025",
  },
];

const certifications = [
  { issuer: "KPMG India", title: "OJT Certificate, General Management", duration: "32 hrs · Dec 2025 – Jan 2026", result: "Issued 05/05/2026", tone: "amber" },
  { issuer: "KPMG India", title: "Industry Immersion Program, Digital Marketing", duration: "32 hrs · Aug 2026 – Sep 2026", result: "Issued 11/23/2026", tone: "amber" },
  { issuer: "Duolingo English Test", result: "Score: 120", tone: "green" },
  { issuer: "IELTS", result: "Overall Band: 6", tone: "rose" },
];

const highlights = [
  { Icon: Wallet, title: "Won ₹50,000+ in prize money", context: "across multiple hackathons" },
  { Icon: Medal, title: "1st place", context: "Inter-School Science Exhibition", detail: "Arduino Human-Following Robot (2023)" },
  { Icon: Medal, title: "1st place (school level)", context: "American Mathematics Competition (AMC)", detail: "December 2024" },
  { Icon: Star, title: "1st Division with Distinction", context: "Academy of Visual Arts of Agartala" },
];

const skills = [
  "Product Thinking", "React Native", "Next.js", "Node.js", "Supabase", "JavaScript",
  "Python", "Prompt Engineering", "Excel", "Google Sheets", "Data Visualization",
  "Pivot Tables", "Dashboard Creation",
];

const navigation = [
  ["about", "About"], ["projects", "Projects"], ["work", "Work"],
  ["education", "Education"], ["certifications", "Certifications"], ["awards", "Awards"],
];

const email = "mailto:himeshstark20@gmail.com";

function Section({ id, title, Icon, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-title">
        <Icon size={23} aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  );
}

function subscribeToHash(onChange) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getActiveSection() {
  const section = window.location.hash.slice(1);
  return section === "software" ? "projects" : section || "about";
}

export default function Portfolio() {
  const activeSection = useSyncExternalStore(subscribeToHash, getActiveSection, () => "about");

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#about">Himesh Bhowmik</a>
          <nav className="main-nav" aria-label="Section navigation">
            {navigation.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined}>{label}</a>
            ))}
          </nav>
          <a className="pill-button contact-button" href={email}><Send size={16} aria-hidden="true" /> Contact Me</a>
        </div>
      </header>

      <main className="shell site-shell">
        <section id="about" className="hero" aria-labelledby="hero-title">
          <Image src="/profile.jpeg" alt="Himesh Bhowmik" width={220} height={220} priority className="profile-image" />
          <div className="hero-content">
            <p className="eyebrow">Entrepreneurial product builder</p>
            <h1 id="hero-title">Himesh<br />Bhowmik</h1>
            <p className="hero-subtitle">Building AI-powered software that solves real-world problems.</p>
            <p className="intro">I’m an aspiring entrepreneur and independent developer building practical software, user-focused products, and early-stage startup ideas with AI-assisted workflows.</p>
            <div className="hero-meta">
              <span><MapPin size={16} aria-hidden="true" /> Bengaluru, Karnataka, India</span>
              <span className="availability">Available for projects</span>
            </div>
            <nav className="social-links" aria-label="Social links">
              <a className="pill-button" href="https://github.com/thehimez" target="_blank" rel="noreferrer">
                <Image src="/Github_logo.png" alt="" width={19} height={19} /> GitHub
              </a>
              <a className="pill-button" href="https://www.linkedin.com/in/thehimez" target="_blank" rel="noreferrer">
                <Image src="/LinkedIn_logo.png" alt="" width={19} height={19} /> LinkedIn
              </a>
              <a className="pill-button" href={email}><Mail size={19} aria-hidden="true" /> Email</a>
            </nav>
          </div>
        </section>

        <section id="data-analytics" className="section analytics-section" aria-labelledby="data-analytics-title">
          <p className="analytics-eyebrow">Business × Technology</p>
          <div className="analytics-heading">
            <h2 id="data-analytics-title" className="section-title">Data analytics</h2>
            <p>BBA · Current learning focus</p>
          </div>
          <p className="analytics-intro">Exploring how data can support better business decisions, reporting and product strategy.</p>
          <ul className="analytics-tools">
            {analyticsTools.map(({ name, focus, Icon, color }) => (
              <li key={name} className="analytics-card">
                <span className={`analytics-icon analytics-icon-${color}`}>
                  <Icon size={26} aria-hidden="true" />
                </span>
                <div>
                  <h3>{name}</h3>
                  <p>{focus}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Section id="projects" title="Featured Projects" Icon={Package}>
          <SoftwareSection software={software} />
        </Section>

        <div className="experience-grid">
          <Section id="work" title="Work & Experience" Icon={Briefcase}>
            <Timeline items={work} />
          </Section>
          <Section id="education" title="Education" Icon={GraduationCap}>
            <Timeline items={education} />
          </Section>
        </div>

        <Section id="certifications" title="Certifications & Test Scores" Icon={Award}>
          <div className="cert-grid">
            {certifications.map(({ issuer, title, duration, result, tone }) => {
              const card = (
                <>
                  <Award className="cert-icon" size={21} aria-hidden="true" />
                  <h3>{issuer}</h3>
                  {title && <p>{title}</p>}
                </>
              );
              return duration ? (
                <details className="cert-card" key={result}>
                  <summary className="cert-summary disclosure-summary">
                    {card}
                    <ChevronRight className="disclosure-chevron" size={17} aria-hidden="true" />
                  </summary>
                  <div className="cert-details">
                    <p className="meta">{duration}</p>
                    <span className={`result result-${tone}`}>{result}</span>
                  </div>
                </details>
              ) : (
                <article className="cert-card" key={result}>
                  {card}
                  <span className={`result result-${tone}`}>{result}</span>
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="awards" title="Awards & Highlights" Icon={Trophy}>
          <ul className="award-list">
            {highlights.map(({ Icon, title, context, detail }) => {
              const label = (
                <>
                  <span className="award-icon"><Icon size={17} aria-hidden="true" /></span>
                  <span><strong>{title}</strong> <span className="award-context">{context}</span></span>
                </>
              );
              return (
                <li key={context}>
                  {detail ? (
                    <details>
                      <summary className="award-label">{label}<ChevronRight className="award-chevron" size={17} aria-hidden="true" /></summary>
                      <p>{detail}</p>
                    </details>
                  ) : <div className="award-label">{label}</div>}
                </li>
              );
            })}
          </ul>
        </Section>

        <Section id="skills" title="Skills" Icon={Layers}>
          <ul className="skills-list">
            {skills.map((skill) => <li className="skill-pill" key={skill}>{skill}</li>)}
          </ul>
        </Section>
      </main>
    </>
  );
}
