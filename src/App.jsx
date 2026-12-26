import Hero from './components/Hero.jsx'
import TraceRun from './components/TraceRun.jsx'
import SevenSegment from './components/SevenSegment.jsx'
import Register from './components/Register.jsx'
import Resistor from './components/Resistor.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import { profile } from './profile.js'

export default function App() {
  return (
    <>
      <header className="bar wrap">
        <a href="#top">Jeyaram</a>
        <nav aria-label="Sections">
          <a href="#about">About</a>
          <a href="#c">C programs</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <Hero />
        <TraceRun from={0.72} to={0.06} />

        <section id="about" className="wrap about">
          <h2>Where hardware meets code</h2>
          <div>
            <p className="big">
              I'm in the first year of Electronics and Communication Engineering at{' '}
              {profile.college}, {profile.city}. C is the language I work in.
            </p>
            <p>
              C suits this branch. A pin goes high because one bit in one register changed, and C
              lets you write exactly that. The three programs below are small enough to read in a
              minute, and you can operate each one.
            </p>
          </div>
        </section>

        <TraceRun from={0.06} to={0.8} />

        <div id="c">
          <SevenSegment />
          <Register />
          <Resistor />
        </div>
        <Projects />
      </main>
      <Contact />
    </>
  )
}
