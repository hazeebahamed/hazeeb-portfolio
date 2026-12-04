
'use client';

import { useState, type FormEvent } from 'react';
import { motion, MotionConfig } from 'motion/react';

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Code2,
  Menu,
  X,
  Terminal,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  Layers,
  ChevronDown,
  BookOpen,
  Smartphone,
  MessageSquare,
} from 'lucide-react';

import Image from 'next/image';

import { profile, skills, projects } from './data';

const nav = [
  'About',
  'Skills',
  'Projects',
  'Experience',
  'Research',
  'Contact',
];

function Reveal({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}

function Heading({
  n,
  title,
}: {
  n: string;
  title: string;
}) {
  return (
    <div className="mb-8">
      <span className="eyebrow">{n}</span>

      <h2 className="mt-2 text-3xl font-bold md:text-5xl">
        {title}
      </h2>
    </div>
  );
}

export default function Portfolio() {
  const [menu, setMenu] = useState(false);

  const [cmd, setCmd] = useState('');

  const [output, setOutput] = useState([
    'Welcome. Type help to explore.',
  ]);

  function run(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const c = cmd.trim().toLowerCase();

    const answers: Record<string, string> = {
      help: 'Available: about, skills, projects, contact, clear',

      about:
        'Fourth-year IT undergraduate, University of Vavuniya.',

      skills: skills.map((s) => s[1]).join(' | '),

      projects: projects.map((p) => p.name).join(' | '),

      contact: profile.email,
    };

    if (c === 'clear') {
      setOutput([]);
    } else if (c) {
      setOutput((o) => [
        ...o.slice(-9),
        `$ ${c}`,
        answers[c] || 'Unknown command. Type help.',
      ]);
    }

    setCmd('');
  }

  return (
    <MotionConfig reducedMotion="user">

      <a className="skip" href="#main">
        Skip to content
      </a>

      {/* ================= HEADER ================= */}

      <header className="header">

        <div className="shell flex items-center justify-between">

          <a
            href="#home"
            className="text-2xl font-black tracking-tight text-violet-300"
          >
            HA<span className="text-cyan-300">.</span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden gap-6 md:flex"
          >
            {nav.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
              >
                {n}
              </a>
            ))}
          </nav>

          <button
            aria-label={
              menu ? 'Close menu' : 'Open menu'
            }
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
            className="md:hidden"
          >
            {menu ? <X /> : <Menu />}
          </button>

          <a
            className="button hidden md:inline-flex"
            href={`mailto:${profile.email}`}
          >
            Let’s talk
            <ArrowUpRight size={15} />
          </a>

        </div>

        {menu && (
          <nav className="shell flex flex-col gap-4 pb-5 md:hidden">

            {nav.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
                onClick={() => setMenu(false)}
              >
                {n}
              </a>
            ))}

          </nav>
        )}

      </header>

      <main id="main" className="shell">

        {/* ================= HERO ================= */}

        <section
          id="home"
          className="hero grid items-center gap-10 md:grid-cols-[1.25fr_1fr]"
        >

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            <div className="status">
              <span />
              Open to internship opportunities
            </div>

            <p className="eyebrow mt-8">
              HELLO WORLD / I AM
            </p>

            <h1 className="mt-3 text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">
              Hazeeb
              <br />
              <span className="gradient">
                Ahamed.
              </span>
            </h1>

            <h2 className="mt-5 text-xl font-medium text-slate-200 md:text-2xl">
              Turning ideas into intelligent digital solutions.
            </h2>

            <p className="mt-4 max-w-xl text-slate-400">
              Fourth-year IT undergraduate building
              full-stack mobile and web applications,
              REST APIs, intelligent systems and
              cloud-deployed digital solutions.
              Based in Sri Lanka.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <a
                className="button primary"
                href="#projects"
              >
                Explore my work
                <ArrowUpRight size={18} />
              </a>

              <a
                className="button"
                href="/CV - Mr. M. M. L. Hazeeb Ahamed.pdf"
                download="CV - Mr. M. M. L. Hazeeb Ahamed.pdf"
              >
                Download CV
                <ChevronDown size={18} />
              </a>

            </div>

            <div className="mt-7 flex gap-5 text-slate-400">

              <a
                aria-label="GitHub"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github />
              </a>

              <a
                aria-label="LinkedIn"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin />
              </a>

              <a
                aria-label="Email"
                href={`mailto:${profile.email}`}
              >
                <Mail />
              </a>

            </div>

          </motion.div>

          <div
            className="orb-wrap"
            aria-hidden="true"
          >

            <div className="orb">

              <div className="ring r1" />
              <div className="ring r2" />
              <div className="ring r3" />

              <div className="profile-photo">

                <Image
                  src="/profile.jpg"
                  alt="Hazeeb Ahamed"
                  width={280}
                  height={280}
                  priority
                  className="profile-image"
                />

              </div>

              <span className="sat s1" />
              <span className="sat s2" />

            </div>

            <span className="orbit-label top">
              SYSTEM / ONLINE
            </span>

            <span className="orbit-label bottom">
              BUILD · LEARN · ITERATE
            </span>

          </div>

        </section>

        {/* ================= STATISTICS ================= */}

        <div className="stats grid grid-cols-3 gap-3">

          {[
            ['05', 'Software agents'],
            ['20', 'Passed tests'],
            [
              String(projects.length).padStart(2, '0'),
              'Featured projects',
            ],
          ].map(([a, b]) => (
            <div key={b}>
              <strong>{a}</strong>
              <span>{b}</span>
            </div>
          ))}

        </div>

        {/* ================= ABOUT ================= */}

        <section id="about">

          <Reveal>

            <Heading
              n="01 / PROFILE"
              title="About me"
            />

            <div className="grid gap-4 md:grid-cols-2">

              <div className="panel">

                <Code2 className="mb-4 text-violet-300" />

                <h3>Building with purpose.</h3>

                <p>
                  I am a fourth-year BSc (Hons) in
                  Information Technology undergraduate
                  with practical experience in software
                  development, full-stack mobile and
                  web development, REST APIs, database
                  management and cloud deployment.
                  I enjoy solving problems and learning
                  new technologies.
                </p>

              </div>

              <div className="panel">

                <GraduationCap className="mb-4 text-cyan-300" />

                <h3>University of Vavuniya</h3>

                <p>
                  BSc (Hons) in Information Technology
                </p>

                <p>
                  2023 – Present · Fourth year
                </p>

                <p>
                  Seeking an internship to contribute
                  to real-world projects and strengthen
                  my technical skills.
                </p>

              </div>

            </div>

          </Reveal>

        </section>

        {/* ================= SKILLS ================= */}

        <section id="skills">

          <Reveal>

            <Heading
              n="02 / TOOLKIT"
              title="Technical skills"
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {skills.map(([name, items]) => (

                <div
                  className="panel"
                  key={name}
                >

                  <h3>{name}</h3>

                  <div className="mt-4 flex flex-wrap gap-2">

                    {items.split(', ').map((s) => (
                      <span
                        className="chip"
                        key={s}
                      >
                        {s}
                      </span>
                    ))}

                  </div>

                </div>

              ))}

            </div>

          </Reveal>

        </section>

        {/* ================= PROJECTS ================= */}

        <section id="projects">

          <Reveal>

            <Heading
              n="03 / SELECTED WORK"
              title="Featured projects"
            />

            <div className="grid gap-5 md:grid-cols-2">

              {projects.map((p) => {

                const ProjectIcon =
                  p.theme === 'bookworm'
                    ? BookOpen
                    : p.theme === 'grievance'
                      ? MessageSquare
                      : Layers;

                return (

                  <motion.article
                    whileHover={{ y: -5 }}
                    className="panel project"
                    key={p.name}
                  >

                    <div
                      className={`project-art art-${p.theme}`}
                    >

                      <ProjectIcon size={64} />

                      <span>
                        {p.artwork}
                      </span>

                    </div>

                    <div className="eyebrow mt-5">
                      {p.type}
                    </div>

                    <h3 className="mt-2">
                      {p.name}
                    </h3>

                    <p>
                      {p.description}
                    </p>

                    <p className="project-metric">
                      {p.metric}
                    </p>

                    <div className="my-5 flex flex-wrap gap-2">

                      {p.stack.map((s) => (

                        <span
                          key={s}
                          className="chip"
                        >
                          {s}
                        </span>

                      ))}

                    </div>

                    <div className="project-actions">

                      <a
                        className="button"
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github size={16} />
                        Source code
                      </a>

                      {p.demo && (

                        <a
                          className="button primary"
                          href={p.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {p.demoLabel || 'Live demo'}

                          <ArrowUpRight size={16} />
                        </a>

                      )}

                      {p.apk && (

                        <a
                          className="button apk-button"
                          href={p.apk}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Smartphone size={16} />
                          Download APK
                        </a>

                      )}

                    </div>

                  </motion.article>

                );

              })}

            </div>

          </Reveal>

        </section>

        {/* ================= EXPERIENCE ================= */}

        <section id="experience">

          <Reveal>

            <Heading
              n="04 / EXPERIENCE"
              title="Beyond the classroom"
            />

            <div className="panel">

              <Briefcase className="mb-4 text-violet-300" />

              <span className="eyebrow">
                FEB 2026 – MAY 2026
              </span>

              <h3 className="mt-2">
                Digital Data Collector
              </h3>

              <p>
                International Institute for Development
                Transformation (IIDT) · World Vision Lanka
                – Together We Rise Project
              </p>

              <p>
                Collected baseline research data using
                KoboToolbox, conducted digital interviews,
                verified records and maintained data
                confidentiality across the Northern
                and Eastern Provinces.
              </p>

            </div>

          </Reveal>

        </section>

        {/* ================= RESEARCH ================= */}

        <section id="research">

          <Reveal>

            <Heading
              n="05 / RESEARCH"
              title="Exploring secure systems"
            />

            <div className="panel">

              <ShieldCheck className="mb-4 text-cyan-300" />

              <span className="eyebrow">
                UNDERGRADUATE RESEARCH / ONGOING
              </span>

              <h3 className="mt-3">
                A Comparative Performance Analysis of
                Lightweight Algorithms for Client-Side
                Cloud File Encryption on
                Resource-Constrained Devices
              </h3>

              <p>
                Exploring performance trade-offs in
                client-side cloud file encryption.
                Research is ongoing; results are
                not yet claimed.
              </p>

            </div>

          </Reveal>

        </section>

        {/* ================= INTERACTIVE TERMINAL ================= */}

        <section>

          <Reveal>

            <Heading
              n="06 / INTERACTIVE"
              title="Explore my terminal"
            />

            <div className="terminal">

              <div className="flex items-center gap-2 border-b border-slate-700 p-4">

                <Terminal size={17} />

                <span>
                  hazeeb@portfolio:~
                </span>

              </div>

              <div
                className="p-5"
                aria-live="polite"
              >

                {output.map((o, i) => (

                  <p
                    key={i}
                    className="break-words text-sm text-emerald-300"
                  >
                    {o}
                  </p>

                ))}

                <form
                  onSubmit={run}
                  className="mt-3 flex gap-2"
                >

                  <label htmlFor="command">
                    $
                  </label>

                  <input
                    id="command"
                    className="min-w-0 flex-1 bg-transparent text-white outline-none"
                    value={cmd}
                    onChange={(e) =>
                      setCmd(e.target.value)
                    }
                    placeholder="Type help"
                    autoComplete="off"
                  />

                  <button
                    className="text-cyan-300"
                    type="submit"
                  >
                    Run
                  </button>

                </form>

              </div>

            </div>

          </Reveal>

        </section>

        {/* ================= CONTACT ================= */}

        <section id="contact">

          <Reveal>

            <Heading
              n="07 / CONTACT"
              title="Let's build something."
            />

            <div className="panel">

              <p>
                I am open to internship opportunities
                and collaborations.
                Feel free to get in touch.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">

                <a
                  className="button primary"
                  href={`mailto:${profile.email}`}
                >
                  <Mail size={17} />
                  Email me
                </a>

                <a
                  className="button"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={17} />
                  LinkedIn
                </a>

                <a
                  className="button"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={17} />
                  GitHub
                </a>

              </div>

            </div>

          </Reveal>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="shell border-t border-slate-800 py-7 text-sm text-slate-400">

        © {new Date().getFullYear()} Hazeeb Ahamed ·
        Built with Next.js

      </footer>

    </MotionConfig>
  );
}
