import { projects } from '../profile.js'

export default function Projects() {
  if (!projects.length) return null
  return (
    <section id="projects" className="wrap projects">
      <h2>Projects</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.name}>
            <h3>{p.link ? <a href={p.link}>{p.name}</a> : p.name}</h3>
            <p>{p.text}</p>
            <span>{p.year}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
