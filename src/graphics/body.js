// Each cross section gives height, lateral offset and radius in thousandths of figure height.
const head = [
  [32, 0, 2],
  [37, 0, 23],
  [52, 0, 39],
  [78, 0, 45],
  [101, 0, 42],
  [124, 0, 36],
  [146, 0, 24],
  [156, 0, 8],
]
const torso = [
  [122, 0, 28],
  [164, 0, 35],
  [181, 0, 73],
  [197, 0, 113],
  [219, 0, 112],
  [246, 0, 106],
  [294, 0, 88],
  [354, 0, 70],
  [399, 0, 78],
  [441, 0, 90],
  [468, 0, 84],
  [501, 0, 30],
]
const arm = [
  [191, 92, 7],
  [203, 106, 30],
  [230, 122, 35],
  [257, 131, 28],
  [290, 147, 29],
  [339, 166, 20],
  [364, 183, 24],
  [404, 213, 19],
  [442, 245, 13],
  [462, 264, 21],
  [480, 278, 17],
]
const leg = [
  [424, 46, 34],
  [476, 50, 48],
  [535, 55, 45],
  [590, 56, 35],
  [656, 59, 26],
  [682, 61, 27],
  [739, 65, 32],
  [784, 67, 26],
  [864, 70, 16],
  [895, 71, 17],
  [925, 78, 20],
  [951, 88, 20],
  [961, 90, 4],
]
const fingers = Array.from({ length: 5 }, (_, i) => [
  [i === 4 ? 452 : 466, 253 + i * 7, 5],
  [i === 4 ? 465 : 483, 259 + i * 10, 5],
  [i === 4 ? 474 : 514 - 4 * Math.abs(i - 1), 268 + i * 13, 2],
])
function profile(rows, y, k, i) {
  const a = rows[i],
    b = rows[i + 1],
    prev = rows[i - 1] || a,
    next = rows[i + 2] || b
  const h = b[0] - a[0],
    t = (y - a[0]) / h
  const left = (h * (b[k] - prev[k])) / (b[0] - prev[0]),
    right = (h * (next[k] - a[k])) / (next[0] - a[0])
  return a[k] + (b[k] - a[k]) * t * t * (3 - 2 * t) + t * (1 - t) * (left * (1 - t) - right * t)
}
// Pack large marks first, then let progressively smaller ones fill the gaps.
export function packLogos(names) {
  let seed = 41
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const marks = []
  function add(x, y, d, name, depth = 1) {
    marks.push({ x, y, d, name, depth, delay: rand(), drift: rand() - 0.5 })
  }
  add(0, 78, 56, 'Codex')
  add(0, 132, 35, 'ChatGPT')
  add(0, 218, 76, 'Mental Model First')
  add(0, 288, 68, 'Go')
  add(-85, 225, 55, 'React')
  add(85, 225, 55, 'Python')
  add(-42, 357, 49, 'GitHub')
  add(42, 357, 49, 'Docker')
  add(0, 423, 62, 'PostgreSQL')
  const rest = names.filter((n) => !marks.some((m) => m.name === n))
  const sections = [head, torso, arm, leg, ...fingers]
  const slices = sections.map((rows) =>
    Array.from({ length: rows.at(-1)[0] - rows[0][0] }, (_, j) => {
      const y = rows[0][0] + j
      let i = 0
      while (y > rows[i + 1][0]) i++
      return [y, profile(rows, y, 1, i), profile(rows, y, 2, i)]
    }),
  )
  let index = 0
  for (const d of [41, 34, 28, 23, 18, 14, 11, 8, 6]) {
    for (let trial = 0; trial < 3600; trial++) {
      const strip = slices[Math.floor(rand() * (d > 11 ? 4 : 9))]
      const [y, center, r] = strip[Math.floor(rand() * strip.length)]
      if (r < d * 0.6) continue
      const f = (rand() * 2 - 1) * (1 - (0.24 * d) / r)
      const x = (center + r * f) * (rand() < 0.5 ? -1 : 1)
      if (marks.some((m) => (m.x - x) ** 2 + (m.y - y) ** 2 < ((m.d + d) * 0.475) ** 2)) continue
      add(x, y, d, rest[index++] || names[Math.floor(rand() * names.length)], Math.sqrt(1 - f * f))
    }
  }
  // Tiny repeats at the extremities preserve the wrists and fingertips.
  for (const strip of slices) {
    for (const [y, center, r] of strip) {
      if (y % 6) continue
      for (const dir of [-1, 1]) {
        for (const edge of [-1, 1]) {
          const x = dir * (center + edge * (r - 2))
          if (!marks.some((m) => (m.x - x) ** 2 + (m.y - y) ** 2 < ((m.d + 6) * 0.46) ** 2))
            add(x, y, 6, names[Math.floor(rand() * names.length)], 0.72)
        }
      }
    }
  }
  // Lift the packing onto rounded cross-sections, with the palms slightly forward.
  for (const m of marks) {
    const x = Math.abs(m.x)
    const part = m.y < 153 ? 0 : x > 105 && m.y > 196 && m.y < 520 ? 2 : m.y > 473 ? 3 : 1
    const strip = slices[part]
    const [, center, r] = strip[Math.max(0, Math.min(strip.length - 1, m.y - strip[0][0]))]
    const normal = Math.max(-0.99, Math.min(0.99, (x - center) / r)) * Math.sign(m.x)
    m.nx = normal
    m.nz = Math.sqrt(1 - normal * normal)
    m.arm = part === 2 ? Math.min(1, (m.y - 196) / 285) : 0
    m.z = m.nz * r * (part === 1 ? 0.65 : 1.1) + m.arm * m.arm * 52
    m.chest = Math.exp(-(((m.y - 238) / 108) ** 2))
  }
  return marks
}
