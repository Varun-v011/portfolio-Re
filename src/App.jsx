import { useEffect, useState } from 'react';
import { person, work, projects, skills, education } from './data';

const NAV = [
  ['about', 'About'],
  ['work', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
];

const Tags = ({ items }) => (
  <ul className="tags">
    {items.map((t) => <li key={t}>{t}</li>)}
  </ul>
);

export default function App() {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' }
    );
    NAV.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="layout">
      <header className="side">
        <div>
          <img
            className="portrait"
            src={person.photo}
            alt={`Portrait of ${person.name}`}
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <h1>{person.name}</h1>
          <p className="role">{person.role}</p>
          <p className="intro">{person.intro}</p>
          <nav aria-label="Sections" className="nav">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>
                <span className="dash" />{label}
              </a>
            ))}
          </nav>
        </div>
        <p className="socials">
          <a href={person.github}>GitHub</a>
          <a href={person.linkedin}>LinkedIn</a>
          <a href={`mailto:${person.email}`}>Email</a>
          <a href={person.resume} download>Résumé</a>
        </p>
      </header>

      <main className="main">
        <section id="about">
          <h2>About</h2>
          {person.about.map((t) => <p key={t}>{t}</p>)}
        </section>

        <section id="work">
          <h2>Experience</h2>
          <article className="item">
            <h3>{work.title} · {work.company}</h3>
            {work.period && <p className="meta">{work.period}</p>}
            <ul className="points">
              {work.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </article>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="list">
            {projects.map((p) => (
              <article className={`item proj${p.image ? '' : ' noimg'}`} key={p.name}>
                {p.image && <img src={p.image} alt="" loading="lazy" />}
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.blurb}</p>
                  <Tags items={p.stack} />
                  <p className="links">
                    {p.github && <a href={p.github}>Code</a>}
                    {p.live && <a href={p.live}>Live</a>}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>Skills and education</h2>
          <dl className="skills">
            {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <h3 className="sub">{education.degree}, {education.school}</h3>
          <p className="meta">{education.detail}</p>
          <ul className="certs">
            {education.certificates.map((c) => (
              <li key={c.title}><a href={c.url}>{c.title}</a></li>
            ))}
          </ul>
        </section>

        <footer className="foot">
          <p>Open to full-stack and backend roles. Write to <a href={`mailto:${person.email}`}>{person.email}</a>.</p>
        </footer>
      </main>
    </div>
  );
}
