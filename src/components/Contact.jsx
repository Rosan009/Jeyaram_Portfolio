import { profile } from '../profile.js'

export default function Contact() {
  const links = [
    profile.email && ['Email', `mailto:${profile.email}`, profile.email],
    profile.phone && ['Phone', `tel:${profile.phone.replace(/\s/g, '')}`, profile.phone],
    profile.github && ['GitHub', profile.github, profile.github.replace(/^https?:\/\/(www\.)?/, '')],
    profile.linkedin && ['LinkedIn', profile.linkedin, profile.linkedin.replace(/^https?:\/\/(www\.)?/, '')],
    profile.resume && ['Résumé', profile.resume, 'Open PDF'],
  ].filter(Boolean)

  return (
    <footer id="contact">
      <div className="wrap contact">
        <h2>Building something with a microcontroller in it? Let's talk.</h2>
        <div>
          <p>
            Jeyaram
            <br />
            Electronics and Communication Engineering
            <br />
            {profile.college}, {profile.city}
          </p>
          {links.length > 0 && (
            <dl>
              {links.map(([name, href, text]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd><a href={href}>{text}</a></dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
      <div className="fingers" aria-hidden="true" />
    </footer>
  )
}
