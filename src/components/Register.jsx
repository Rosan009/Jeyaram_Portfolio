import { useState } from 'react'

const BITS = [7, 6, 5, 4, 3, 2, 1, 0]
const OPS = [
  ['Shift left', 'port <<= 1;', (v) => (v << 1) & 0xff],
  ['Shift right', 'port >>= 1;', (v) => v >> 1],
  ['Invert', 'port = ~port;', (v) => ~v & 0xff],
  ['Clear', 'port = 0;', () => 0],
]

export default function Register() {
  const [{ port, line }, set] = useState({ port: 0xa5, line: 'unsigned char port = 0xA5;' })

  return (
    <section className="demo register">
      <div className="wrap">
        <div className="demo-head">
          <h2>One byte, eight LEDs</h2>
          <p>Click an LED to flip its bit. The line underneath is the C that did it.</p>
        </div>

        <div className="leds">
          {BITS.map((b) => {
            const lit = (port >> b) & 1
            return (
              <button
                key={b}
                type="button"
                className="bit"
                aria-pressed={Boolean(lit)}
                aria-label={`Bit ${b}`}
                onClick={() => set({ port: port ^ (1 << b), line: `port ^= (1 << ${b});` })}
              >
                <span className="bulb" />
                <span className="leg" />
                <span className="bit-n">{lit}</span>
              </button>
            )
          })}
        </div>

        <p className="statement" aria-live="polite">{line}</p>

        <div className="register-foot">
          <div className="ops">
            {OPS.map(([name, code, fn]) => (
              <button key={name} type="button" className="op" onClick={() => set({ port: fn(port), line: code })}>
                {name}
              </button>
            ))}
          </div>
          <p className="value">
            0x{port.toString(16).toUpperCase().padStart(2, '0')} in hex, {port} in decimal
          </p>
        </div>
      </div>
    </section>
  )
}
