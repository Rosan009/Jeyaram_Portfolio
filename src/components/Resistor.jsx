import { useState } from 'react'

const COLOURS = [
  ['Black', '#17181b'], ['Brown', '#6f3f1f'], ['Red', '#d0271d'], ['Orange', '#ee7a14'],
  ['Yellow', '#f4d020'], ['Green', '#1f8a43'], ['Blue', '#1f56c9'], ['Violet', '#7a3fa8'],
  ['Grey', '#85898f'], ['White', '#ffffff'],
]
const BANDS = [
  { label: 'First digit', x: 172, y: 18, h: 124, min: 1, max: 9 },
  { label: 'Second digit', x: 234, y: 30, h: 100, min: 0, max: 9 },
  { label: 'Zeros', x: 298, y: 30, h: 100, min: 0, max: 6 },
]

function ohms(a, b, zeros) {
  let r = 10 * a + b
  while (zeros--) r *= 10
  return r
}

function readable(r) {
  if (r >= 1e6) return `${r / 1e6} MΩ`
  if (r >= 1e3) return `${r / 1e3} kΩ`
  return `${r} Ω`
}

export default function Resistor() {
  const [bands, setBands] = useState([4, 7, 2])
  const r = ohms(...bands)

  const step = (i, by) => {
    const { min, max } = BANDS[i]
    const span = max - min + 1
    setBands(bands.map((v, k) => (k === i ? ((v - min + by + span) % span) + min : v)))
  }

  return (
    <section className="demo resistor">
      <div className="wrap">
        <div className="demo-head">
          <h2>Reading a resistor</h2>
          <p>Two digits, then a count of zeros. Change the bands and the loop does the rest.</p>
        </div>

        <svg className="resistor-svg" viewBox="0 0 560 160" role="img" aria-label={`Resistor: ${bands.map((b) => COLOURS[b][0]).join(', ')}, gold`}>
          <path className="lead" d="M0 80H560" />
          <path className="body" d="M150 14h54q14 0 22 12h108q8-12 22-12h54q20 0 20 20v92q0 20-20 20h-54q-14 0-22-12H226q-8 12-22 12h-54q-20 0-20-20V34q0-20 20-20z" />
          {BANDS.map((b, i) => (
            <rect key={b.label} className="band" x={b.x} y={b.y - 4} width="26" height={b.h + 8} style={{ fill: COLOURS[bands[i]][1] }} />
          ))}
          <rect x="376" y="14" width="26" height="132" fill="#c79a35" />
        </svg>

        <div className="resistor-foot">
          <div className="steppers">
            {BANDS.map((b, i) => (
              <div key={b.label} className="stepper">
                <span>{b.label}</span>
                <div>
                  <button type="button" aria-label={`${b.label}: previous colour`} onClick={() => step(i, -1)}>−</button>
                  <b><em style={{ background: COLOURS[bands[i]][1] }} />{COLOURS[bands[i]][0]}</b>
                  <button type="button" aria-label={`${b.label}: next colour`} onClick={() => step(i, 1)}>+</button>
                </div>
              </div>
            ))}
            <p className="ohms" aria-live="polite">{readable(r)} <small>±5%</small></p>
          </div>

          <pre className="code" tabIndex="0"><code>
            {'long ohms(int a, int b, int zeros)\n{\n    long r = 10 * a + b;\n\n    while (zeros--)\n        r *= 10;\n\n    return r;\n}\n\n'}
            <span className="hot">{`ohms(${bands.join(', ')});`}</span>
            <i>{`  /* returns ${r} */`}</i>
          </code></pre>
        </div>
      </div>
    </section>
  )
}
