import { useEffect, useRef, useState } from 'react'

const HEIGHT = 230
const COUNT = 6

// A bundle of parallel traces that routes itself across the page as you scroll.
// from / to are fractions of the page width.
export default function TraceRun({ from, to }) {
  const svg = useRef(null)
  const lines = useRef(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(svg.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const draw = () => {
      if (!lines.current) return
      const { top } = svg.current.getBoundingClientRect()
      const p = still ? 1 : (innerHeight * 0.92 - top) / (innerHeight * 0.55)
      lines.current.style.strokeDashoffset = 1 - Math.min(1, Math.max(0, p))
    }
    draw()
    addEventListener('scroll', draw, { passive: true })
    addEventListener('resize', draw)
    return () => {
      removeEventListener('scroll', draw)
      removeEventListener('resize', draw)
    }
  }, [width])

  const gap = width < 700 ? 9 : 14
  const bundle = (COUNT - 1) * gap
  const right = to > from
  const mirror = (x) => (right ? x : width - x)
  const a = right ? from * width : (1 - from) * width - bundle
  const b = right ? to * width : (1 - to) * width - bundle
  const c = 26
  const s = right ? 1 : -1

  const routes = Array.from({ length: COUNT }, (_, i) => {
    const xa = a + i * gap
    const xb = b + i * gap
    const y = HEIGHT / 2 + ((COUNT - 1) / 2 - i) * gap
    return {
      d: `M${mirror(xa)} 8V${y - c}l${s * c} ${c}H${mirror(xb - c)}l${s * c} ${c}V${HEIGHT - 8}`,
      ends: [[mirror(xa), 8], [mirror(xb), HEIGHT - 8]],
    }
  })

  return (
    <svg ref={svg} className="run" height={HEIGHT} aria-hidden="true">
      {width > 0 && (
        <>
          <g ref={lines}>
            {routes.map((r) => <path key={r.d} d={r.d} pathLength="1" />)}
          </g>
          {routes.flatMap((r) => r.ends).map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={gap * 0.3} />
          ))}
        </>
      )}
    </svg>
  )
}
