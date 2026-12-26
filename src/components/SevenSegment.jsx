import { useEffect, useRef, useState } from 'react'

const DIGIT = [
  0x3f, 0x06, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 0x07,
  0x7f, 0x6f, 0x77, 0x7c, 0x39, 0x5e, 0x79, 0x71,
]
const hex = (n) => `0x${n.toString(16).toUpperCase().padStart(2, '0')}`

// Segments a to g, in bit order.
const H = (x, y) => `${x},${y} ${x + 8},${y - 8} ${x + 60},${y - 8} ${x + 68},${y} ${x + 60},${y + 8} ${x + 8},${y + 8}`
const V = (x, y) => `${x},${y} ${x + 8},${y + 8} ${x + 8},${y + 60} ${x},${y + 68} ${x - 8},${y + 60} ${x - 8},${y + 8}`
const SEGMENTS = [H(22, 18), V(93, 21), V(93, 95), H(22, 166), V(19, 95), V(19, 21), H(22, 92)]

export default function SevenSegment() {
  const [n, setN] = useState(0)
  const [auto, setAuto] = useState(true)
  const root = useRef(null)

  // Counts by itself while on screen, until someone presses a key.
  useEffect(() => {
    if (!auto || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer)
      if (entry.isIntersecting) timer = setInterval(() => setN((v) => (v + 1) % 16), 900)
    })
    io.observe(root.current)
    return () => {
      io.disconnect()
      clearInterval(timer)
    }
  }, [auto])

  const press = (v) => {
    setAuto(false)
    setN(v)
  }

  return (
    <section ref={root} className="wrap demo seven">
      <div className="demo-head">
        <h2>A lookup table drives a display</h2>
        <p>
          Seven segments, seven bits. Each number is stored as the pattern of segments it needs, so
          showing it takes one array read. Press a key.
        </p>
      </div>

      <div className="seven-hw">
        <svg className="display" viewBox="-14 -10 146 204" role="img" aria-label={`Display showing ${n.toString(16).toUpperCase()}`}>
          <rect className="display-body" x="-14" y="-10" width="146" height="204" rx="3" />
          <g transform="skewX(-5) translate(8 0)">
            {SEGMENTS.map((points, i) => (
              <polygon key={points} points={points} className={(DIGIT[n] >> i) & 1 ? 'seg lit' : 'seg'} />
            ))}
          </g>
        </svg>
        <div className="keys">
          {DIGIT.map((_, i) => (
            <button key={i} type="button" className="key" aria-pressed={i === n} onClick={() => press(i)}>
              {i.toString(16).toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <pre className="code" tabIndex="0"><code>
        <i>{'/* bit 0 = a ... bit 6 = g */\n'}</i>
        {'const unsigned char digit[16] = {\n'}
        {[0, 4, 8, 12].map((row) => (
          <span key={row}>
            {'    '}
            {DIGIT.slice(row, row + 4).map((v, k) => (
              <span key={k}>
                <span className={row + k === n ? 'hot' : undefined}>{hex(v)}</span>
                {row + k < 15 ? (k < 3 ? ', ' : ',') : ''}
              </span>
            ))}
            {'\n'}
          </span>
        ))}
        {'};\n\nint segment_on(int n, int seg)\n{\n    return (digit[n] >> seg) & 1;\n}\n\n'}
        <i>{'/* '}</i>
        <span className="hot">{`digit[${n}] = ${hex(DIGIT[n])}`}</span>
        <i>{` = 0b${DIGIT[n].toString(2).padStart(7, '0')} */`}</i>
      </code></pre>
    </section>
  )
}
