// Original artwork for the three identity studies. The exported canvases have
// transparent lettering masters and separate, fully composed print applications.
// Load Archivo and Manrope from the portfolio before rendering.
const coffee = { pine: '#193e33', oat: '#f7ebc9', sun: '#efac4f' }
const music = { plum: '#382137', coral: '#ff917a', cream: '#ffedcf' }
const cycle = { ink: '#19313b', lime: '#dcf47a', steel: '#b2c9ce' }

function path(c, d, colour) {
  c.fillStyle = colour
  c.fill(new Path2D(d))
}

function line(c, d, colour, width) {
  c.strokeStyle = colour
  c.lineWidth = width
  c.stroke(new Path2D(d))
}

function disc(c, x, y, r, colour) {
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.fillStyle = colour
  c.fill()
}

function letters(c, text, x, y, font, ink, spacing = 0, align = 'left') {
  c.font = font
  c.textAlign = align
  c.textBaseline = 'alphabetic'
  c.letterSpacing = spacing + 'px'
  c.fillStyle = ink
  c.fillText(text, x, y)
}

function fittedWord(c, text, x, y, width, font, ink, spacing, shear = 0) {
  c.save()
  c.font = font
  c.letterSpacing = spacing + 'px'
  c.translate(x, y)
  c.transform(width / c.measureText(text).width, 0, shear, 1, 0, 0)
  letters(c, text, 0, 0, font, ink, spacing)
  c.restore()
}

function wash(c, x, y, x2, y2, stops) {
  const g = c.createLinearGradient(x, y, x2, y2)
  for (const [stop, colour] of stops) g.addColorStop(stop, colour)
  return g
}

function cutShadow(c, shape, ink, blur, x, y) {
  c.save()
  c.shadowColor = ink
  c.shadowBlur = blur
  c.shadowOffsetX = x
  c.shadowOffsetY = y
  c.fillStyle = ink
  c.fill(shape)
  c.restore()
}

function paperGrain(c, width, height, opacity) {
  const tile = document.createElement('canvas')
  tile.width = tile.height = 192
  const tc = tile.getContext('2d')
  const pixels = tc.createImageData(tile.width, tile.height)
  let seed = 63517
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (seed * 16807) % 2147483647
    const grey = Math.floor((seed / 2147483647) * 256)
    pixels.data.set([grey, grey, grey, 255], i)
  }
  tc.putImageData(pixels, 0, 0)
  c.save()
  c.globalAlpha = opacity
  c.globalCompositeOperation = 'soft-light'
  c.fillStyle = c.createPattern(tile, 'repeat')
  c.fillRect(0, 0, width, height)
  c.restore()
}

function terrace(c, ink, sun) {
  c.save()
  c.beginPath()
  c.ellipse(62, 50, 56, 44, 0, 0, Math.PI * 2)
  c.clip()
  const ridge =
    'M-6 58 C18 61 31 50 43 34 C54 19 65 18 78 32 C94 48 109 53 134 45 L134 54 C107 65 87 58 70 43 C60 34 56 35 48 45 C31 66 14 73 -6 70 Z'
  for (const y of [0, 18, 36, 54]) {
    c.save()
    c.translate(0, y)
    path(c, ridge, ink)
    c.restore()
  }
  c.restore()
  disc(c, 87, 18, 9, sun)
}

function grooves(c, ink) {
  c.save()
  c.lineCap = 'butt'
  for (const radius of [48, 35, 22]) {
    c.beginPath()
    c.arc(54, 54, radius, -0.43, Math.PI * 2 - 1.17)
    c.strokeStyle = ink
    c.lineWidth = 7.5
    c.stroke()
  }
  c.lineJoin = 'round'
  line(c, 'M53 55 L83 22 L103 22', ink, 7.5)
  disc(c, 54, 54, 6.5, ink)
  c.globalCompositeOperation = 'destination-out'
  disc(c, 54, 54, 2.4, '#000')
  c.restore()
}

function chain(c, ink) {
  c.save()
  c.lineCap = 'round'
  c.lineJoin = 'round'
  line(
    c,
    'M86 16 H58 Q51 16 45 22 L29 38 Q23 45 33 45 H65 Q76 45 69 53 L53 69 Q47 76 39 76 H13',
    ink,
    18,
  )
  c.globalCompositeOperation = 'destination-out'
  disc(c, 86, 16, 3.8, '#000')
  disc(c, 13, 76, 3.8, '#000')
  c.restore()
}

// Both the gallery and the material samples use the same 480 × 228 lockup.
function lockup(id, primary, accent, density = 3) {
  const out = document.createElement('canvas')
  out.width = 480 * density
  out.height = 228 * density
  const c = out.getContext('2d')
  c.scale(density, density)
  if (id === 'ghatline') {
    c.save()
    c.translate(172, -1)
    c.scale(1.1, 1.1)
    terrace(c, primary, accent)
    c.restore()
    fittedWord(c, 'Ghatline', 47, 177, 386, 'bold 94px Georgia, serif', primary, -4.6)
    letters(c, 'COFFEE ROASTERS', 242, 214, '650 15px Manrope, sans-serif', primary, 4.5, 'center')
  } else if (id === 'needle-hour') {
    c.save()
    c.translate(8, 50)
    c.scale(1.27, 1.27)
    grooves(c, primary)
    c.restore()
    fittedWord(c, 'NEEDLE', 166, 112, 296, '880 91px Archivo, sans-serif', primary, -4.6)
    fittedWord(c, 'HOUR', 166, 180, 222, '880 91px Archivo, sans-serif', primary, -4)
    letters(c, 'LISTENING CLUB', 170, 209, '630 13px Manrope, sans-serif', primary, 3.25)
  } else if (id === 'spurloop') {
    c.save()
    c.translate(5, 52)
    c.scale(1.3, 1.3)
    chain(c, primary)
    c.restore()
    fittedWord(c, 'Spurloop', 135, 138, 323, '810 88px Archivo, sans-serif', primary, -4.2, -0.17)
    letters(c, 'CYCLE WORKSHOP', 142, 178, '720 15px Archivo, sans-serif', primary, 3.55)
  } else {
    throw new Error('Unknown branding study: ' + id)
  }
  return out
}

export function renderLogo(id) {
  if (id === 'ghatline') return lockup(id, coffee.oat, coffee.sun)
  if (id === 'needle-hour') return lockup(id, music.plum, music.cream)
  return lockup(id, cycle.ink, cycle.lime)
}

function coffeeBag(c) {
  c.fillStyle = wash(c, 0, 0, 940, 720, [
    [0, '#f1d299'],
    [0.62, '#d9af71'],
    [1, '#c29560'],
  ])
  c.fillRect(0, 0, 960, 720)
  c.save()
  c.translate(477, 357)
  c.rotate(-0.09)
  const bag = new Path2D(
    'M-169 -273 Q-171 -280 -163 -281 L145 -280 Q154 -281 154 -273 L149 -222 Q168 -156 165 -60 L170 117 L182 239 L151 267 Q12 279 -146 264 L-173 235 L-158 138 L-163 -75 Q-168 -156 -157 -222 Z',
  )
  cutShadow(c, bag, 'rgba(75,45,19,.34)', 42, 26, 30)
  cutShadow(c, bag, 'rgba(62,44,18,.27)', 10, 5, 6)
  c.save()
  c.clip(bag)
  c.fillStyle = wash(c, -177, 0, 177, 0, [
    [0, '#244a3d'],
    [0.09, '#385b47'],
    [0.28, '#204837'],
    [0.66, '#224a3b'],
    [0.88, '#153c30'],
    [1, '#102f28'],
  ])
  c.fillRect(-185, -288, 375, 570)
  c.save()
  c.beginPath()
  c.rect(-166, 134, 338, 146)
  c.clip()
  for (let i = 0; i < 6; i++) {
    c.save()
    c.translate(-190, 143 + i * 21)
    line(
      c,
      'M-20 41 C73 77 106 44 156 6 C207 -31 223 13 284 12 C333 13 369 -11 425 -26',
      '#40634c',
      3,
    )
    c.restore()
  }
  c.restore()
  // The stock band wraps into the darker right-hand gusset.
  c.fillStyle = coffee.oat
  c.fillRect(-181, -139, 373, 267)
  c.drawImage(lockup('ghatline', coffee.pine, '#aa5e26'), -135, -122, 265, 126)
  line(c, 'M-129 22H121', '#6a795f', 1.25)
  letters(c, 'Estate Blend', -129, 66, 'bold 38px Georgia, serif', coffee.pine, -1.4)
  letters(
    c,
    'Whole bean  /  Medium roast',
    -127,
    97,
    '580 13px Manrope, sans-serif',
    coffee.pine,
    0.1,
  )
  path(
    c,
    'M129 -225 L155 -216 L166 -66 L172 124 L183 238 L149 264 L132 192 L142 119 L132 37 Z',
    'rgba(11,37,25,.20)',
  )
  line(c, 'M129 -220 Q157 -110 139 1 L143 123 L132 192 L147 243', 'rgba(255,246,203,.23)', 1.6)
  path(c, 'M-166 232 L-132 208 L-145 261 L-164 257 Z', 'rgba(9,34,25,.31)')
  path(c, 'M-163 -220 L-122 -199 L-151 -144 Z', 'rgba(207,219,178,.11)')
  path(c, 'M138 -216 L102 -185 L137 -169 Z', 'rgba(234,228,190,.09)')
  c.fillStyle = wash(c, 0, -281, 0, -219, [
    [0, '#52705a'],
    [0.16, '#294c3b'],
    [0.62, '#44614c'],
    [0.77, '#204234'],
    [1, '#153c2f'],
  ])
  c.fillRect(-174, -283, 348, 65)
  for (let y = -274; y < -238; y += 5)
    line(c, 'M-167 ' + y + ' Q-4 ' + (y + 3) + ' 153 ' + y, 'rgba(235,229,188,.22)', 1)
  line(c, 'M-156 -218 Q-11 -211 149 -220', 'rgba(235,229,188,.33)', 1.6)
  c.fillStyle = wash(c, -165, 0, 169, 0, [
    [0, 'rgba(253,246,216,.13)'],
    [0.13, 'rgba(255,255,255,0)'],
    [0.72, 'rgba(23,42,26,0)'],
    [1, 'rgba(20,34,25,.16)'],
  ])
  c.fillRect(-183, -285, 367, 570)
  c.restore()
  c.restore()
  paperGrain(c, 960, 720, 0.115)
}

function recordSleeve(c) {
  c.fillStyle = wash(c, 0, 0, 980, 760, [
    [0, '#edc3c2'],
    [0.58, '#dba5a9'],
    [1, '#c28f97'],
  ])
  c.fillRect(0, 0, 960, 720)
  c.save()
  c.translate(395, 375)
  c.rotate(-0.098)
  c.save()
  c.translate(233, -41)
  const lp = new Path2D()
  lp.arc(0, 0, 221, 0, Math.PI * 2)
  cutShadow(c, lp, 'rgba(57,29,49,.38)', 17, 6, 12)
  const sheen = c.createConicGradient(-0.63, 0, 0)
  const highlights = [
    [0, '#25222a'],
    [0.12, '#4f4956'],
    [0.19, '#35303a'],
    [0.3, '#1c1b21'],
    [0.52, '#262129'],
    [0.64, '#514954'],
    [0.73, '#353039'],
    [0.9, '#19191d'],
    [1, '#25222a'],
  ]
  for (const [stop, colour] of highlights) sheen.addColorStop(stop, colour)
  c.fillStyle = sheen
  c.fill(lp)
  for (let r = 76; r < 219; r += 2.3) {
    c.beginPath()
    c.arc(0, 0, r, 0, Math.PI * 2)
    c.strokeStyle = Math.round(r) % 5 === 0 ? 'rgba(212,199,213,.26)' : 'rgba(205,197,210,.10)'
    c.lineWidth = 0.75
    c.stroke()
  }
  disc(c, 0, 0, 66, music.coral)
  disc(c, 0, 0, 52, music.cream)
  letters(c, 'SIDE A', 0, -23, '750 11px Archivo, sans-serif', music.plum, 1.6, 'center')
  letters(c, 'Needle Hour', 0, 29, '720 12px Archivo, sans-serif', music.plum, -0.2, 'center')
  disc(c, 0, 0, 5.6, '#a87e88')
  disc(c, -0.5, -0.5, 3.8, '#d9a4a8')
  c.restore()
  const cover = new Path2D('M-236 -238 H236 V-20 Q227 -11 227 0 Q227 11 236 20 V236 H-236 Z')
  cutShadow(c, cover, 'rgba(65,37,55,.34)', 21, 6, 13)
  c.save()
  c.clip(cover)
  c.fillStyle = music.coral
  c.fillRect(-238, -238, 476, 476)
  c.drawImage(lockup('needle-hour', music.plum, music.cream), -216, -226, 327, 155)
  line(c, 'M-211 -65 H209', music.plum, 1.7)
  c.save()
  c.beginPath()
  c.rect(-235, -61, 471, 242)
  c.clip()
  for (const r of [50, 77, 104, 131, 158, 185, 212, 239, 266, 293, 320, 347]) {
    c.beginPath()
    c.arc(69, 194, r, -Math.PI, -0.09)
    c.strokeStyle = music.plum
    c.lineWidth = 15
    c.stroke()
  }
  line(c, 'M42 183 L198 22 L257 22', music.cream, 14)
  c.restore()
  letters(c, 'Listening sessions', -211, 212, '610 19px Archivo, sans-serif', music.plum, -0.35)
  letters(c, 'Evening mix', 210, 211, '550 13px Manrope, sans-serif', music.plum, 0.1, 'right')
  line(c, 'M-231 -234 V234', 'rgba(255,227,207,.72)', 2)
  line(c, 'M-235 233 H237', 'rgba(59,31,50,.2)', 2)
  c.restore()
  c.restore()
  paperGrain(c, 960, 720, 0.105)
}

function shopSign(c) {
  c.fillStyle = wash(c, 0, 0, 960, 720, [
    [0, '#8fa6ab'],
    [0.54, '#c0cfd0'],
    [1, '#d6dcd4'],
  ])
  c.fillRect(0, 0, 960, 720)
  // A slight rake to the horizontal joints makes the wall recede away from the sign.
  for (let row = -1; row < 7; row++) {
    const y = row * 132 + 35
    line(c, 'M0 ' + y + ' L960 ' + (y + 55), 'rgba(64,89,91,.2)', 2.2)
    line(c, 'M0 ' + (y + 2.4) + ' L960 ' + (y + 57.4), 'rgba(244,248,231,.48)', 2)
    for (let x = row % 2 === 0 ? 108 : 311; x < 960; x += 412) {
      const top = y + (x * 55) / 960
      line(c, 'M' + x + ' ' + top + 'v132', 'rgba(68,92,94,.15)', 1.7)
    }
  }
  c.fillStyle = wash(c, 115, 0, 160, 0, [
    [0, 'rgba(36,58,56,.22)'],
    [1, 'rgba(36,58,56,0)'],
  ])
  c.fillRect(115, 0, 46, 720)
  c.fillStyle = wash(c, 0, 0, 114, 0, [
    [0, '#a2b3b3'],
    [1, '#c1cdca'],
  ])
  c.fillRect(0, 0, 114, 720)
  const bracket = new Path2D(
    'M92 135 H118 V153 H740 V171 H388 L118 271 V292 H92 Z M118 172 V248 L326 172 Z',
  )
  cutShadow(c, bracket, 'rgba(34,56,53,.35)', 12, 14, 18)
  c.fillStyle = '#344b50'
  c.fill(bracket, 'evenodd')
  line(c, 'M114 151 H740', '#758487', 3)
  for (const y of [149, 277]) disc(c, 105, y, 3, '#b4c6c3')
  for (const x of [266, 702]) {
    line(c, 'M' + x + ' 170 v62', '#32464c', 8)
    line(c, 'M' + (x - 1.7) + ' 170 v61', '#90a1a0', 1.4)
  }
  c.save()
  c.transform(1, 0.035, -0.017, 1, 189, 211)
  const plate = new Path2D('M22 0 H550 L576 26 V286 L553 308 H22 L0 286 V22 Z')
  cutShadow(c, plate, 'rgba(38,63,64,.32)', 24, 23, 25)
  c.save()
  c.translate(5, 6)
  c.fillStyle = '#4e686b'
  c.fill(plate)
  c.restore()
  c.fillStyle = wash(c, 0, 0, 500, 350, [
    [0, '#294550'],
    [0.55, cycle.ink],
    [1, '#142c33'],
  ])
  c.fill(plate)
  line(c, 'M26 10 H547 L565 29 V282 L549 298 H27 L10 281 V27 Z', cycle.lime, 1.8)
  c.drawImage(lockup('spurloop', cycle.lime, cycle.ink), 34, 18, 504, 239)
  line(c, 'M44 228 H530', '#77918a', 1.2)
  letters(
    c,
    'Repairs  /  Wheel builds',
    288,
    267,
    '610 19px Archivo, sans-serif',
    cycle.lime,
    1.1,
    'center',
  )
  for (const x of [78, 514]) {
    disc(c, x, 11, 5.2, '#1a292b')
    disc(c, x, 10.4, 3.5, '#b7c2b4')
    line(c, 'M' + (x - 2.3) + ' 11 l4.4 -1.5', '#5c6764', 1)
  }
  c.restore()
  paperGrain(c, 960, 720, 0.16)
}

export function renderApplication(id) {
  const out = document.createElement('canvas')
  out.width = 1440
  out.height = 1080
  const c = out.getContext('2d')
  c.scale(1.5, 1.5)
  if (id === 'ghatline') coffeeBag(c)
  else if (id === 'needle-hour') recordSleeve(c)
  else if (id === 'spurloop') shopSign(c)
  else throw new Error('Unknown branding study: ' + id)
  return out
}
