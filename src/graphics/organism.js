import { packLogos } from './body'
import { skills } from '../data/skills'

const marks = packLogos(skills.map((s) => s.name))
const clamp = (x) => Math.max(0, Math.min(1, x))
// Both renderers follow the actual distance between section anchors.
export function portraitProgress(about, exploration, top) {
  return clamp(1 - top / Math.max(1, exploration.offsetTop - about.offsetTop))
}
function smooth(x) {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}

// Give every patch of the portrait a destination logo. The shader uses
// the same anchor, launch time and sideways drift as the canvas.
export function bindPortrait(face) {
  const launches = new Float32Array(face.length)
  const patches = new Map()
  for (let i = 0; i < face.length; i += 4) {
    const x = face[i],
      y = face[i + 1]
    const id = Math.floor(x * 24) + 32 * Math.floor(y * 24)
    if (!patches.has(id)) patches.set(id, { x, y })
  }
  const anchors = [...patches.values()].sort((a, b) => a.y - b.y)
  marks.forEach((m, i) => {
    const p = anchors[(i * 173) % anchors.length]
    m.ax = p.x
    m.ay = p.y
    m.start = 0.05 + 0.19 * m.delay + 0.07 * (p.y + 0.5)
    p.mark = m
  })
  // A patch without its own mark joins the closest occupied patch.
  const occupied = anchors.filter((p) => p.mark)
  for (const p of anchors)
    if (!p.mark) {
      const dist = (q) => (p.x - q.x) ** 2 + (p.y - q.y) ** 2
      p.mark = occupied.reduce((best, q) => (dist(q) < dist(best) ? q : best)).mark
    }
  for (let i = 0; i < face.length; i += 4) {
    const m = patches.get(Math.floor(face[i] * 24) + 32 * Math.floor(face[i + 1] * 24)).mark
    launches[i] = m.ax
    launches[i + 1] = m.ay
    launches[i + 2] = m.drift
    launches[i + 3] = m.start
  }
  return launches
}

// Rasterize each vector once. Repeated marks share the same cached sprite.
async function sprite(node) {
  const image = new Image()
  const svg = node.querySelector('svg')
  if (svg) {
    const copy = svg.cloneNode(true)
    copy.setAttribute('width', '144')
    copy.setAttribute('height', '144')
    image.src =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(new XMLSerializer().serializeToString(copy))
  } else image.src = node.querySelector('img').src
  await image.decode()
  const c = document.createElement('canvas')
  c.width = c.height = 144
  const ctx = c.getContext('2d')
  const h = (144 * image.naturalHeight) / image.naturalWidth
  ctx.drawImage(image, 0, (144 - h) / 2, 144, h)
  if (!node.querySelector('.mmf-mark')) {
    ctx.globalCompositeOperation = 'source-in'
    const gradient = ctx.createLinearGradient(0, 0, 100, 144)
    gradient.addColorStop(0, '#eefff5')
    gradient.addColorStop(0.5, '#85ffcf')
    gradient.addColorStop(1, '#31ce96')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 144, 144)
  }
  const sizes = [c]
  for (const d of [72, 36, 18, 9]) {
    const tile = document.createElement('canvas')
    tile.width = tile.height = d
    tile.getContext('2d').drawImage(sizes.at(-1), 0, 0, d, d)
    sizes.push(tile)
  }
  return sizes
}

// Both canvases follow the same moving center as the figure unravels.
// On narrow screens the text scrolls through the middle. Route the
// strands down the outer edge until the next illustration slot arrives.
export function edgeFlow(progress) {
  return innerWidth > 800 ? 0 : smooth(progress / 0.28) * smooth((1 - progress) / 0.26)
}
export function workBridge(box, career, chapter) {
  const travel = clamp(1 - chapter.bottom / Math.min(innerHeight, chapter.height))
  const t = smooth(travel)
  const edge = edgeFlow(travel)
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2 + travel * Math.min(innerHeight, chapter.height)
  return {
    travel,
    x: x + (career.left + career.width / 2 - x) * t + edge * innerWidth * 0.435,
    y: y + (career.top + career.height / 2 - chapter.bottom - y) * t,
    width: (box.height * (1 - t) + career.width * t) * (1 - 0.56 * edge),
  }
}

export function createOrganism(root, choose) {
  const canvas = document.querySelector('.logo-body')
  const ctx = canvas.getContext('2d')
  const about = document.getElementById('about')
  const bio = about.querySelector('.bio')
  const exploration = root.closest('section')
  const career = document.querySelector('.career-art')
  const heading = exploration.querySelector('.chapter')
  const tag = root.querySelector('.skill-tip')
  const buttons = new Map([...root.querySelectorAll('button')].map((b) => [b.dataset.name, b]))
  const images = new Map()
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const points = marks.map((m) => ({ ...m, source: m, zoom: 0 }))
  let frame,
    last = 0,
    time = 0,
    selected,
    focus,
    hover,
    pointer,
    turn = 0,
    aim = 0,
    visible = false,
    disposed = false
  function schedule() {
    if (!frame && !disposed) frame = requestAnimationFrame(draw)
  }
  Promise.all([...buttons].map(async ([name, b]) => images.set(name, await sprite(b)))).then(
    schedule,
  )
  function resize() {
    const ratio = Math.min(devicePixelRatio, 1.75)
    canvas.width = innerWidth * ratio
    canvas.height = innerHeight * ratio
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    schedule()
  }
  function nearest(x, y) {
    let hit,
      dist = Infinity
    for (const p of points) {
      const r = (p.xp - x) ** 2 + (p.yp - y) ** 2
      if (r < dist && r < Math.max(14, p.size * 0.75) ** 2) {
        dist = r
        hit = p
      }
    }
    return hit
  }
  function draw(now) {
    frame = 0
    const box = root.getBoundingClientRect()
    const chapter = exploration.getBoundingClientRect()
    const enter = portraitProgress(about, exploration, chapter.top)
    const small = innerWidth <= 650
    // Hold the bio below the face until the last line has entered on short screens.
    if (small && !reduced.matches && enter > 0 && chapter.top >= 0) {
      const travel = Math.max(
        0,
        Math.min(innerHeight, about.offsetHeight) - (1 - enter) * about.offsetHeight,
      )
      const fade = smooth((travel / innerHeight - 0.055) / 0.21)
      bio.style.transform =
        'translateY(' +
        (travel + enter * (exploration.offsetTop - about.offsetTop - about.offsetHeight)) +
        'px)'
      bio.style.opacity = 1 - fade
      bio.style.pointerEvents = fade > 0.95 ? 'none' : ''
      heading.style.opacity = smooth((enter - 0.72) / 0.2)
    } else if (bio.style.transform) {
      bio.style.transform = bio.style.opacity = bio.style.pointerEvents = heading.style.opacity = ''
    }
    const bridge = workBridge(box, career.getBoundingClientRect(), chapter)
    const out = reduced.matches ? 0 : bridge.travel
    const edge = edgeFlow(out)
    if (enter === 0 || bridge.travel >= 0.94 || (reduced.matches && box.bottom < 0)) {
      if (visible) ctx.clearRect(0, 0, innerWidth, innerHeight)
      visible = false
      return
    }
    visible = true
    const still = reduced.matches
    const dt = Math.min(0.06, (now - last) / 1000)
    last = now
    if (!still) {
      time += dt
      schedule()
    }
    const ease = still ? 1 : 1 - Math.exp(-dt * 6)
    turn += (aim - turn) * ease
    const breath = still ? 0 : Math.sin(time * 1.58)
    const yaw = still ? 0 : 0.16 * Math.sin(time * 0.86) + 0.32 * turn
    // Keep the flight in view even while the extra scroll space is below us.
    const bodyTop = box.top - Math.max(0, chapter.top) + (1 - enter) * innerHeight * 0.32
    const scale = box.height / 1000
    const cx = box.left + box.width / 2
    const width = about.clientWidth - 2 * bio.offsetLeft
    const height = Math.min(innerHeight * (small ? 0.4 : 0.74), innerWidth * (small ? 1.18 : 0.64))
    const ox = innerWidth / 2 + (small ? 0 : 0.26 * width)
    const oy = innerHeight * (small ? 0.3 : 0.535)
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    for (const p of points) {
      const m = p.source
      const a = still ? 1 : smooth((enter - (m.start ?? 0) - 0.14) / 0.49)
      const release = still ? 1 : smooth((enter - (m.start ?? 0) - 0.07) / 0.17)
      p.alpha = release
      if (!release) continue
      const sway = still ? 0 : Math.sin(time * 1.27 + 0.004 * p.y)
      const angle = yaw * (1.2 - (0.7 * p.y) / 1000)
      const co = Math.cos(angle),
        si = Math.sin(angle)
      const side = Math.sign(p.x)
      const x = p.x * (1 + 0.035 * breath * p.chest) + side * p.arm * 14 * sway
      const y = p.y - 7 * breath * p.chest - 6 * sway * p.arm - 4 * breath
      const z = p.z + 9 * breath * p.chest + 16 * sway * p.arm
      p.depth = z * co - x * si
      const perspective = still ? 1 : 1550 / (1550 - p.depth)
      const tx = cx + scale * ((x * co + z * si) * perspective + 8 * sway)
      const ty = bodyTop + scale * (500 + (y - 500) * perspective)
      const travel = smooth((enter - (m.start ?? 0)) / 0.28)
      const sx = ox + height * ((m.ax ?? 0) + p.drift * 0.38 * travel)
      const sy = oy + height * ((m.ay ?? 0) - 0.13 * travel)
      p.xp =
        tx * a + sx * (1 - a) + Math.sin(a * Math.PI) * p.drift * height * (small ? 0.19 : 0.41)
      p.yp = ty * a + sy * (1 - a)
      p.size = scale * p.d * perspective * (0.1 + 0.9 * release)
      if (out > 0) {
        const peel = smooth((out - 0.04 - 0.22 * m.delay) / 0.62)
        const spin = 7.5 * (m.y / 1000 - 0.5) + Math.floor(m.delay * 3) * 2.094 + peel * 2
        const radius = bridge.width * (0.19 + 0.18 * Math.sin(peel * Math.PI))
        p.xp += (bridge.x + radius * Math.cos(spin) - p.xp) * peel
        p.yp += (bridge.y + bridge.width * (m.y / 1000 - 0.5) * 0.84 - p.yp) * peel
        p.yp += (1 - peel) * (Math.min(innerHeight, chapter.height) * out * (1 - edge))
        p.xp += (1 - peel) * edge * (bridge.x - p.xp) * 0.92
        p.alpha *= 1 - 0.7 * edge
        p.size *= 1 - 0.9 * peel
        p.alpha *= 1 - smooth((peel - 0.43) / 0.56)
      }
      p.light = clamp(
        0.28 + 0.58 * (p.nz * co - p.nx * si) - 0.22 * (p.nx * co + p.nz * si) + p.depth * 0.0015,
      )
    }
    hover =
      out > 0.06
        ? null
        : focus
          ? points.find((p) => p.name === focus)
          : pointer && enter > 0.9
            ? nearest(pointer.x, pointer.y)
            : null
    points.sort((a, b) => a.depth - b.depth)
    function paint(p) {
      const tiles = images.get(p.name)
      if (!tiles || !p.alpha) return
      p.zoom += ((p === hover ? 1 : 0) - p.zoom) * (still ? 1 : 1 - Math.exp(-dt * 18))
      const d = p.size + Math.min(78, p.size * 3) * p.zoom
      const active = p.name === selected || p === hover
      ctx.globalAlpha = p.alpha * (active ? 1 : Math.max(0.19, p.light))
      if (active && d > 10) {
        ctx.shadowColor = '#50ffa9'
        ctx.shadowBlur = 12
      }
      const px = (d * canvas.width) / innerWidth
      const img = tiles[px > 72 ? 0 : px > 36 ? 1 : px > 18 ? 2 : px > 9 ? 3 : 4]
      ctx.drawImage(img, p.xp - d / 2, p.yp - d / 2, d, d)
      ctx.shadowBlur = 0
    }
    for (const p of points) if (p !== hover) paint(p)
    tag.hidden = !hover
    if (hover) {
      paint(hover)
      if (tag.textContent !== hover.name) tag.textContent = hover.name
      tag.style.left = Math.min(box.width - 60, Math.max(60, hover.xp - box.left)) + 'px'
      tag.style.top = hover.yp - box.top + (hover.yp - box.top < 100 ? 85 : -85) + 'px'
    }
  }
  const events = new AbortController()
  const options = { signal: events.signal }
  window.addEventListener('resize', resize, options)
  window.addEventListener(
    'scroll',
    () => {
      pointer = null
      schedule()
    },
    options,
  )
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!visible) return
      aim = (e.clientX / innerWidth) * 2 - 1
      if (e.target === root) focus = null
      pointer = e.target === root ? { x: e.clientX, y: e.clientY } : null
      schedule()
    },
    options,
  )
  root.addEventListener(
    'pointerleave',
    () => {
      pointer = null
      schedule()
    },
    options,
  )
  root.addEventListener(
    'click',
    (e) => {
      if (e.target !== root) return
      const hit = nearest(e.clientX, e.clientY)
      if (hit) choose(hit.name)
    },
    options,
  )
  reduced.addEventListener('change', schedule, options)
  resize()
  return {
    select(name) {
      selected = name
      schedule()
    },
    focus(name) {
      focus = name
      schedule()
    },
    dispose() {
      bio.style.transform = bio.style.opacity = bio.style.pointerEvents = heading.style.opacity = ''
      disposed = true
      events.abort()
      cancelAnimationFrame(frame)
    },
  }
}
