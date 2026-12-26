import { useState } from 'react'
import { profile } from '../profile.js'

// JEYARAM drawn the way a board is routed: 45-degree corners, a pad at every end.
// x is the letter's offset; coordinates inside a letter start at 0,0.
const LETTERS = [
  { x: 0, d: ['M60 0V94L42 112H18L0 94V80'], pads: [[60, 0], [0, 80]] },
  { x: 94, d: ['M64 0H16L0 16V96L16 112H64', 'M0 56H48'], pads: [[64, 0], [64, 112], [48, 56]] },
  { x: 192, d: ['M0 0V26L34 60L68 26V0', 'M34 60V112'], pads: [[0, 0], [68, 0], [34, 112]] },
  { x: 294, d: ['M0 112V34L34 0L68 34V112', 'M0 74H68'], pads: [[0, 112], [68, 112]] },
  { x: 396, d: ['M0 112V0H48L66 18V40L48 58H0', 'M30 58L66 94V112'], pads: [[0, 112], [66, 112]] },
  { x: 496, d: ['M0 112V34L34 0L68 34V112', 'M0 74H68'], pads: [[0, 112], [68, 112]] },
  { x: 598, d: ['M0 112V0L40 40L80 0V112'], pads: [[0, 112], [80, 112]] },
]

// Nine letter feet, nine pins along the top of an 18-pin package.
const FEET = [226, 294, 362, 396, 462, 496, 564, 598, 678]
const PIN_X = FEET.map((_, i) => 380 + i * 22)
const FAN_END = 280
const fan = FEET.map((x, i) => {
  const start = FAN_END - Math.abs(PIN_X[i] - x)
  return `M${x} 112V${start}L${PIN_X[i]} ${FAN_END}V296`
})
const VIAS = [22, 34, 46, 34, 22, 34, 46, 34, 22]

export default function Hero() {
  const [on, setOn] = useState(true)

  return (
    <section className={`hero wrap ${on ? 'is-on' : 'is-off'}`}>
      <h1 className="sr-only">Jeyaram</h1>
      <svg className="board" viewBox="-12 -14 704 424" aria-hidden="true">
        <g className="fan">
          {fan.map((d) => <path key={d} d={d} pathLength="100" />)}
          {PIN_X.map((x, i) => <path key={x} d={`M${x} 356v${VIAS[i]}`} pathLength="100" />)}
        </g>
        <g className="fan-pulse">
          {fan.map((d, i) => (
            <path key={d} d={d} pathLength="100" style={{ animationDelay: `${(i * 5) % 9 * 0.31}s` }} />
          ))}
        </g>

        {PIN_X.map((x, i) => (
          <g key={x}>
            <circle className="via" cx={x} cy={360 + VIAS[i]} r="4.5" />
            <rect className="pin" x={x - 4} y="290" width="8" height="66" />
          </g>
        ))}
        <rect className="chip" x="366" y="299" width="204" height="48" rx="2" />
        <path className="chip-notch" d="M366 315a8 8 0 0 1 0 16z" />
        <text className="chip-text" x="468" y="332" textAnchor="middle">ECE</text>

        {LETTERS.map((l, i) => (
          <g key={l.x} transform={`translate(${l.x} 0)`}>
            {l.d.map((d) => (
              <path key={d} className="copper" d={d} pathLength="100" style={{ animationDelay: `${i * 0.12}s` }} />
            ))}
            {l.d.map((d) => (
              <path key={`p${d}`} className="pulse" d={d} pathLength="100" style={{ animationDelay: `${1.6 + i * 0.27}s` }} />
            ))}
            {l.pads.map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <circle className="pad" cx={x} cy={y} r="11" />
                <circle className="hole" cx={x} cy={y} r="4.5" />
              </g>
            ))}
          </g>
        ))}
      </svg>

      <div className="intro">
        <p>
          ECE student, first year.
          <br />
          C programmer.
          <br />
          {profile.college}, {profile.city}.
        </p>
        <button type="button" role="switch" aria-checked={on} className="power" onClick={() => setOn(!on)}>
          <span className="slot"><span className="knob" /></span>
          <span className="led" />
          Signal {on ? 'on' : 'off'}
        </button>
      </div>
    </section>
  )
}
