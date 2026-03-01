export function HexagonBackground() {
  // Generate a grid of hexagon outlines as SVG
  const hexSize = 80
  const hexWidth = hexSize * 2
  const hexHeight = Math.sqrt(3) * hexSize
  const cols = 12
  const rows = 10

  const hexagons: { cx: number; cy: number }[] = []

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * hexWidth * 0.75
      const y = row * hexHeight + (col % 2 === 1 ? hexHeight / 2 : 0)
      hexagons.push({ cx: x, cy: y })
    }
  }

  const hexPoints = (cx: number, cy: number) => {
    const points = []
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 6
      points.push(`${cx + hexSize * Math.cos(angle)},${cy + hexSize * Math.sin(angle)}`)
    }
    return points.join(" ")
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.07]" aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${cols * hexWidth * 0.75 + hexSize} ${rows * hexHeight + hexHeight}`}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {hexagons.map((hex, i) => (
          <polygon
            key={i}
            points={hexPoints(hex.cx, hex.cy)}
            fill="none"
            stroke="#1a6b3c"
            strokeWidth="1.5"
          />
        ))}
      </svg>
    </div>
  )
}
