import { useEffect, useRef } from 'react'

/** Three small, two-ink drawings printed on the outward faces of the leaflet. */
export function FoldIllustration({ stage }: { stage: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current
    const context = el?.getContext('2d')
    if (!el || !context) return
    const g = context
    const style = getComputedStyle(el)
    const ink = style.color
    const paper = style.getPropertyValue('--leaf-paper').trim()
    const tile = document.createElement('canvas')
    tile.width = tile.height = 7
    const hatch = tile.getContext('2d')
    if (!hatch) return
    hatch.strokeStyle = ink
    hatch.lineWidth = 1.8
    hatch.beginPath()
    hatch.moveTo(-1, 1)
    hatch.lineTo(1, -1)
    hatch.moveTo(-1, 8)
    hatch.lineTo(8, -1)
    hatch.moveTo(6, 8)
    hatch.lineTo(8, 6)
    hatch.stroke()
    const stripes = g.createPattern(tile, 'repeat') || ink
    g.setTransform(2, 0, 0, 2, 0, 0)
    g.clearRect(0, 0, 320, 168)
    g.lineCap = 'round'
    g.lineJoin = 'round'
    g.strokeStyle = ink
    function print(d: string, fill?: string | CanvasPattern, weight = 2.6) {
      const path = new Path2D(d)
      if (fill) {
        g.fillStyle = fill
        g.fill(path)
      }
      g.lineWidth = weight
      g.stroke(path)
    }
    if (stage === 0) {
      // A folded brief with the question circled in ink.
      print('M68 47L199 22 247 116 112 150Z', stripes)
      print('M70 36L195 15 222 30 235 107 95 132Z', paper)
      print('M195 15L198 37 222 30Z', stripes)
      print('M98 52L165 40 M101 64L182 50 M104 76L156 67 M110 102L194 87', undefined, 2.8)
      print(
        'M102 83C117 72 161 62 180 65S197 79 169 85C128 97 101 97 100 89C99 85 103 82 111 78',
        undefined,
        2,
      )
      print('M50 70L32 62 M54 58L42 43 M48 82L30 84', undefined, 2)
    } else if (stage === 1) {
      // A working layout, its previous proof and the cursor testing it.
      print('M60 46L187 24 208 113 82 137Z', stripes)
      print('M72 33L209 18 221 111 84 128Z', paper)
      print('M87 43L195 31 197 43 89 55Z', ink)
      print('M94 66L125 62 129 91 98 96Z', stripes)
      print('M139 63L190 57 M141 76L182 71 M102 107L157 100', undefined, 2.7)
      print('M189 75L239 103 222 107 236 131 222 139 208 113 197 126Z', ink)
      print('M186 70L236 98 219 102 233 126 219 134 205 109 194 122Z', paper)
      print('M245 74L259 66 M240 65L246 52', undefined, 2)
    } else {
      // The finished files tucked into a document wallet.
      print('M60 66L109 52 121 65 225 40 242 121 79 149Z', stripes)
      print('M59 59L112 46 125 59 222 35 234 113 75 142Z', ink)
      print('M91 49L175 19 201 97 115 124Z', paper)
      print('M118 37L197 21 214 98 133 117Z', paper)
      print('M134 49L182 39 M138 62L190 50 M140 72L168 67', undefined, 2.5)
      print('M64 81L124 70 137 78 235 55 233 117 77 142Z', paper)
      print('M78 130L231 105 233 117 77 142Z', stripes, 1.6)
      print('M103 100L142 92 M104 106L130 101', undefined, 2)
    }
  }, [stage])
  return <canvas className="leaf-print" ref={canvas} width={640} height={336} aria-hidden="true" />
}
