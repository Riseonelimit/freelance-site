import type { Service } from '../content'
import { makePrint, PRINT_HEIGHT as H, PRINT_WIDTH as W } from './specimenPrint'

interface Point {
  x: number
  y: number
  z: number
}
interface Pose {
  yaw: number
  pitch: number
  roll: number
  x: number
  y: number
  scale: number
}
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n))

function project(x: number, y: number, z: number, pose: Pose): Point {
  const horizontal = x * Math.cos(pose.yaw) + z * Math.sin(pose.yaw)
  const depth = -x * Math.sin(pose.yaw) + z * Math.cos(pose.yaw)
  const vertical = y * Math.cos(pose.pitch) - depth * Math.sin(pose.pitch)
  return {
    x: pose.x + pose.scale * (horizontal * Math.cos(pose.roll) - vertical * Math.sin(pose.roll)),
    y: pose.y + pose.scale * (horizontal * Math.sin(pose.roll) + vertical * Math.cos(pose.roll)),
    z: y * Math.sin(pose.pitch) + depth * Math.cos(pose.pitch),
  }
}

function polygon(context: CanvasRenderingContext2D, points: Point[]) {
  context.beginPath()
  points.forEach((p, i) => (i ? context.lineTo(p.x, p.y) : context.moveTo(p.x, p.y)))
  context.closePath()
}

function backing(context: CanvasRenderingContext2D, pose: Pose, color: string, dark: boolean) {
  const points = [
    [-0.48, -0.48],
    [0.48, -0.48],
    [0.48, 0.48],
    [-0.48, 0.48],
  ].map(([x, y]) => project(x * W, y * H, 0, pose))
  context.save()
  polygon(context, points)
  context.shadowColor = 'rgba(34,35,50,.18)'
  context.shadowBlur = dark ? 15 : 8
  context.shadowOffsetY = dark ? 8 : 4
  context.fillStyle = color
  context.fill()
  context.shadowColor = 'transparent'
  context.strokeStyle = dark ? '#3c3e3c' : '#b2b6ce'
  context.lineWidth = 0.8
  context.stroke()
  context.restore()
}

function foldedPrint(
  ctx: CanvasRenderingContext2D,
  texture: HTMLCanvasElement,
  pose: Pose,
  fold: number,
  reverse: boolean,
) {
  const leaves = 4,
    sw = W / leaves
  const ridges = Array.from({ length: leaves + 1 }, (_, i) => {
    const x = (i - leaves / 2) * sw * Math.cos(fold)
    const z = ((i % 2) - 0.5) * sw * Math.sin(fold)
    return [project(x, -H / 2, z, pose), project(x, H / 2, z, pose)]
  })
  const order = Array.from({ length: leaves }, (_, i) => i).sort(
    (a, b) => ridges[a][0].z + ridges[a + 1][0].z - (ridges[b][0].z + ridges[b + 1][0].z),
  )
  ctx.save()
  polygon(ctx, [
    ...ridges.map((r) => r[0]),
    ...ridges
      .slice()
      .reverse()
      .map((r) => r[1]),
  ])
  ctx.fillStyle = '#8e92a6'
  ctx.shadowColor = 'rgba(25,30,69,.22)'
  ctx.shadowBlur = 12
  ctx.shadowOffsetY = 7
  ctx.fill()
  ctx.restore()
  for (const panel of order) {
    const a = reverse ? panel + 1 : panel
    const b = reverse ? panel : panel + 1
    const [tl, bl] = ridges[a],
      [tr] = ridges[b]
    ctx.save()
    ctx.transform(
      (tr.x - tl.x) / sw,
      (tr.y - tl.y) / sw,
      (bl.x - tl.x) / H,
      (bl.y - tl.y) / H,
      tl.x,
      tl.y,
    )
    const sourceX = (reverse ? leaves - 1 - panel : panel) * sw
    ctx.drawImage(texture, sourceX, 0, sw, H, 0, 0, sw + 0.4, H)
    const shade = Math.sin(fold) * (panel % 2 ? 0.3 : 0.105)
    ctx.fillStyle = panel % 2 ? 'rgba(8,13,55,' + shade + ')' : 'rgba(255,255,248,' + shade + ')'
    ctx.fillRect(0, 0, sw, H)
    const crease = ctx.createLinearGradient(0, 0, sw, 0)
    const reflected = Math.min(0.18, 0.04 + Math.sin(fold) * 0.13)
    crease.addColorStop(0, 'rgba(255,255,245,' + reflected + ')')
    crease.addColorStop(0.11, 'rgba(255,255,245,.006)')
    crease.addColorStop(0.72, 'rgba(20,20,45,0)')
    crease.addColorStop(1, 'rgba(20,20,45,' + reflected * 0.7 + ')')
    ctx.fillStyle = crease
    ctx.fillRect(0, 0, sw, H)
    ctx.fillStyle = 'rgba(255,255,246,.36)'
    ctx.fillRect(0, 0, 1.45, H)
    ctx.restore()
  }
}

/** The four print faces are orthographic parallelograms, so the artwork remains
 * continuous across the creases at every fold angle and device pixel ratio. */
export function attachPaper(canvas: HTMLCanvasElement, initial: Service) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const context = ctx
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const textures = new Map<string, HTMLCanvasElement>()
  let current = initial,
    requested = initial,
    changeStart: number | null = null
  let turn = 0,
    desiredFace = 0,
    px = 0,
    py = 0,
    desiredX = 0,
    desiredY = 0,
    scroll = 0,
    desiredScroll = 0
  let width = 1,
    height = 1,
    dpr = 1,
    frame = 0,
    live = true,
    visible = true,
    previous = performance.now()
  const start = performance.now()

  function wake() {
    if (live && visible && !frame) frame = requestAnimationFrame(draw)
  }
  function draw(time: number) {
    frame = 0
    const reduced = motion.matches
    const dt = clamp((time - previous) / 1000, 0, 0.06)
    previous = time
    const ease = reduced ? 1 : 1 - Math.exp(-dt * 11)
    px += (desiredX - px) * ease
    py += (desiredY - py) * ease
    const turnStep = dt / 0.58
    turn = reduced ? desiredFace : turn + clamp(desiredFace - turn, -turnStep, turnStep)
    const face = turn * turn * (3 - 2 * turn)
    scroll += (desiredScroll - scroll) * ease
    let squeeze = 0
    if (changeStart !== null) {
      const t = reduced ? 1 : clamp((time - changeStart) / 460, 0, 1)
      if (t >= 0.48) current = requested
      squeeze = Math.sin(Math.PI * t)
      if (t === 1) changeStart = null
    }
    const intro = reduced ? 1 : clamp((time - start) / 820, 0, 1)
    const entry = (1 - intro) ** 3
    const scale = Math.min(width / 1195, height / 868)
    const pose: Pose = {
      x: width * 0.51,
      y: height * 0.495 + scale * (entry * 55 + scroll * 17),
      scale,
      yaw: face * Math.PI + (1 - face) * (-0.11 + px * 0.16 + scroll * 0.07),
      pitch: -0.32 + py * 0.1 - scroll * 0.13,
      roll: -0.12 + px * 0.024 + face * 0.09 - squeeze * 0.04 - scroll * 0.07,
    }
    const fold = clamp(
      0.4 + entry * 0.72 + squeeze * 0.79 + scroll * 0.61 + px * 0.12 - py * 0.06 - face * 0.29,
      0.06,
      1.23,
    )
    context.setTransform(dpr, 0, 0, dpr, 0, 0)
    context.imageSmoothingQuality = 'high'
    context.clearRect(0, 0, width, height)
    const base = { ...pose, yaw: -0.1 + px * 0.065, pitch: -0.34 + py * 0.045 }
    backing(
      context,
      {
        ...base,
        x: base.x - scale * 6,
        y: base.y + scale * 28,
        roll: 0.075 + scroll * 0.02,
        scale: scale * 0.964,
      },
      '#292c2b',
      true,
    )
    backing(
      context,
      {
        ...base,
        x: base.x + scale * 12,
        y: base.y + scale * 10,
        roll: -0.205 + px * 0.017,
        scale: scale * 0.976,
      },
      '#cbd0f5',
      false,
    )
    const reverse = Math.cos(pose.yaw) < 0
    const key = current.id + (reverse ? '-back' : '')
    let texture = textures.get(key)
    if (!texture) {
      texture = makePrint(current, reverse)
      textures.set(key, texture)
    }
    foldedPrint(context, texture, pose, fold, reverse)
    const unsettled =
      Math.abs(px - desiredX) +
      Math.abs(py - desiredY) +
      Math.abs(turn - desiredFace) +
      Math.abs(scroll - desiredScroll)
    if (changeStart !== null || intro < 1 || unsettled > 0.0009) wake()
  }
  function readScroll() {
    if (!visible || motion.matches) return
    const box = canvas.getBoundingClientRect()
    desiredScroll = clamp(
      (innerHeight * 0.43 - box.top - box.height * 0.5) / Math.max(innerHeight, 1),
      -0.55,
      0.95,
    )
    wake()
  }
  function resize() {
    const box = canvas.getBoundingClientRect()
    width = box.width
    height = box.height
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.max(1, Math.round(width * dpr))
    canvas.height = Math.max(1, Math.round(height * dpr))
    readScroll()
    wake()
  }
  function onMotionChange() {
    desiredX = 0
    desiredY = 0
    desiredScroll = 0
    wake()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) {
      readScroll()
      wake()
    } else if (frame) {
      cancelAnimationFrame(frame)
      frame = 0
    }
  })
  visibility.observe(canvas)
  window.addEventListener('scroll', readScroll, { passive: true })
  motion.addEventListener('change', onMotionChange)
  void document.fonts.ready.then(() => {
    if (live) {
      textures.clear()
      wake()
    }
  })
  resize()
  return {
    update(service: Service, back: boolean) {
      if (requested.id !== service.id) {
        requested = service
        changeStart = performance.now()
      }
      desiredFace = back ? 1 : 0
      wake()
    },
    tilt(x: number, y: number) {
      if (motion.matches) return
      desiredX = clamp(x, -1, 1)
      desiredY = clamp(y, -1, 1)
      wake()
    },
    dispose() {
      live = false
      if (frame) cancelAnimationFrame(frame)
      observer.disconnect()
      visibility.disconnect()
      textures.clear()
      window.removeEventListener('scroll', readScroll)
      motion.removeEventListener('change', onMotionChange)
    },
  }
}
