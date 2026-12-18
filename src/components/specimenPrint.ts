import type { Service } from '../content'

export const PRINT_WIDTH = 1080
export const PRINT_HEIGHT = 720
const blue = '#263be2'
const cream = '#f8f7e9'
const ink = '#22251f'
const lilac = '#c9cffd'

function path(context: CanvasRenderingContext2D, points: number[][], fill: string) {
  context.beginPath()
  points.forEach(([x, y], i) => (i === 0 ? context.moveTo(x, y) : context.lineTo(x, y)))
  context.closePath()
  context.fillStyle = fill
  context.fill()
}

function globe(context: CanvasRenderingContext2D) {
  const cx = 478,
    cy = 352,
    radius = 286
  const tilt = -0.36,
    inclination = 0.23
  function position(longitude: number, latitude: number) {
    const x = Math.cos(latitude) * Math.sin(longitude)
    const y = Math.sin(latitude)
    const z = Math.cos(latitude) * Math.cos(longitude)
    const vertical = y * Math.cos(inclination) - z * Math.sin(inclination)
    return {
      x: cx + radius * (x * Math.cos(tilt) - vertical * Math.sin(tilt)),
      y: cy + radius * (x * Math.sin(tilt) + vertical * Math.cos(tilt)),
      visible: y * Math.sin(inclination) + z * Math.cos(inclination) >= -0.002,
    }
  }
  function line(point: (t: number) => ReturnType<typeof position>) {
    let penDown = false
    context.beginPath()
    for (let i = 0; i <= 180; i++) {
      const p = point(i / 180)
      if (p.visible) {
        if (penDown) context.lineTo(p.x, p.y)
        else context.moveTo(p.x, p.y)
      }
      penDown = p.visible
    }
    context.stroke()
  }
  context.strokeStyle = cream
  context.lineWidth = 2.9
  for (let i = 0; i < 30; i++) {
    const longitude = (i * Math.PI) / 15 + 0.06
    line((t) => position(longitude, (t - 0.5) * Math.PI))
  }
  for (let i = -7; i <= 7; i++) {
    line((t) => position((t - 0.5) * Math.PI * 2, (i * Math.PI) / 16))
  }
  context.lineWidth = 4
  context.beginPath()
  context.arc(cx, cy, radius, 0, Math.PI * 2)
  context.stroke()

  // A stepped pointer makes the web print legible even at phone size.
  context.save()
  context.translate(659, 372)
  context.rotate(-0.12)
  const pointer = [
    [0, 0],
    [30, 0],
    [30, 26],
    [60, 26],
    [60, 52],
    [90, 52],
    [90, 78],
    [120, 78],
    [120, 104],
    [150, 104],
    [150, 129],
    [91, 129],
    [121, 191],
    [87, 207],
    [54, 141],
    [0, 189],
  ]
  context.translate(11, 12)
  path(context, pointer, ink)
  context.translate(-11, -12)
  path(context, pointer, cream)
  context.strokeStyle = blue
  context.lineWidth = 5
  context.stroke()
  context.restore()
}

function identity(context: CanvasRenderingContext2D) {
  context.save()
  context.translate(520, 354)
  // Each folded ribbon shares a corner. Their negative space forms the mark.
  for (let i = 0; i < 4; i++) {
    context.save()
    context.rotate((i * Math.PI) / 2 + Math.PI / 8)
    path(
      context,
      [
        [-8, -15],
        [-86, -108],
        [-44, -269],
        [77, -280],
        [35, -120],
        [109, -35],
        [88, 36],
      ],
      blue,
    )
    path(
      context,
      [
        [-44, -269],
        [77, -280],
        [35, -120],
        [-13, -164],
      ],
      '#6174f7',
    )
    context.restore()
  }
  context.restore()
}

function content(context: CanvasRenderingContext2D) {
  context.save()
  context.translate(52, -12)
  context.fillStyle = cream
  context.font = 'italic bold 770px Georgia, serif'
  context.textBaseline = 'alphabetic'
  context.fillText('“', -7, 715)
  context.translate(455, 160)
  context.strokeStyle = cream
  context.lineWidth = 2.4
  for (let i = 0; i < 17; i++) {
    context.beginPath()
    context.moveTo(0, i * 20)
    context.bezierCurveTo(155, -143 + i * 25, 179, 298 + i * 10, 455, 71 + i * 18)
    context.stroke()
  }
  context.restore()
}

function toolsPrint(context: CanvasRenderingContext2D) {
  const project = (x: number, y: number, z: number) => [
    515 + (x - y) * 0.89,
    326 + (x + y) * 0.44 - z,
  ]
  const tile = (x: number, y: number, w: number, h: number, tall: number, top: string) => {
    const a = project(x, y, tall),
      b = project(x + w, y, tall),
      c = project(x + w, y + h, tall),
      d = project(x, y + h, tall)
    path(context, [d, c, project(x + w, y + h, 0), project(x, y + h, 0)], '#6473d4')
    path(context, [b, c, project(x + w, y + h, 0), project(x + w, y, 0)], '#3746a0')
    path(context, [a, b, c, d], top)
  }
  context.strokeStyle = '#adb9f1'
  context.lineWidth = 3
  for (let i = -3; i <= 3; i++) {
    const pts = [
      project(-285, i * 19 - 55, 0),
      project(-45, i * 19 - 55, 0),
      project(-45, i * 19 + 120, 0),
      project(270, i * 19 + 120, 0),
    ]
    context.beginPath()
    pts.forEach(([x, y], j) => (j ? context.lineTo(x, y) : context.moveTo(x, y)))
    context.stroke()
  }
  tile(-280, -155, 146, 146, 52, lilac)
  tile(-35, -205, 164, 164, 98, cream)
  tile(135, 64, 144, 144, 69, lilac)
  tile(-281, -154, 78, 78, 77, '#faf9ee')
  tile(-15, -185, 64, 64, 115, blue)
}

function back(context: CanvasRenderingContext2D, service: Service) {
  context.fillStyle = cream
  context.fillRect(0, 0, PRINT_WIDTH, PRINT_HEIGHT)
  context.fillStyle = blue
  context.font = '600 38px Archivo, Arial, sans-serif'
  context.fillText(service.title, 73, 110)
  context.fillStyle = ink
  context.font = '650 80px Archivo, Arial, sans-serif'
  service.outputs.forEach((label, i) => {
    const y = 260 + i * 145
    context.fillRect(76, y - 82, 921, 2)
    context.fillText(label, 72, y + 6, 928)
  })
}

export function makePrint(service: Service, reverse: boolean) {
  const sheet = document.createElement('canvas')
  sheet.width = PRINT_WIDTH
  sheet.height = PRINT_HEIGHT
  const context = sheet.getContext('2d')
  if (!context) return sheet
  const stock = { web: blue, brand: lilac, content: '#2733bc', apps: ink }
  context.fillStyle = stock[service.id]
  context.fillRect(0, 0, PRINT_WIDTH, PRINT_HEIGHT)
  if (reverse) back(context, service)
  else {
    const designs = { web: globe, brand: identity, content, apps: toolsPrint }
    designs[service.id](context)
    context.save()
    context.strokeStyle = service.id === 'brand' ? '#7280ca' : 'rgba(245,244,232,.48)'
    context.lineWidth = 1.5
    context.setLineDash([4, 7])
    context.beginPath()
    context.moveTo(1011, 0)
    context.lineTo(1011, PRINT_HEIGHT)
    context.stroke()
    context.restore()
  }

  // Printed stock has a fixed texture, including while the sheet is moving.
  let seed = 19
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  context.fillStyle = 'rgba(25,26,32,.10)'
  for (let i = 0; i < 11500; i++)
    context.fillRect(random() * PRINT_WIDTH, random() * PRINT_HEIGHT, 1.1, 1.1)
  context.fillStyle = 'rgba(255,255,245,.10)'
  for (let i = 0; i < 6500; i++)
    context.fillRect(random() * PRINT_WIDTH, random() * PRINT_HEIGHT, 1.2, 1)
  return sheet
}
