import { useId } from 'react'
import type { ProjectVisual } from '../../types'
import sensorImage from '../../assets/esp.jpeg'
import booksImage from '../../assets/bookflix_1.webp'
import visionImage from '../../assets/visual.png'
import careImage from '../../assets/care.png'

const projectImages: Partial<Record<ProjectVisual, string>> = {
  sensor: sensorImage,
  vision: visionImage,
  books: booksImage,
  care: careImage,
}

interface ProjectArtworkProps {
  visual: ProjectVisual
  index: number
}

export function ProjectArtwork({ visual, index }: ProjectArtworkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const image = projectImages[visual]

  if (image) {
    return (
      <div className="project-art" aria-hidden="true">
        <img src={image} alt="" />
      </div>
    )
  }

  const backgroundId = `art-bg-${uid}`
  const glowId = `art-glow-${uid}`
  const dotsId = `art-dots-${uid}`

  return (
    <div className="project-art" aria-hidden="true">
      <svg viewBox="0 0 400 300" role="presentation" focusable="false">
        <defs>
          <linearGradient id={backgroundId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#260c22" />
            <stop offset="55%" stopColor="#35112f" />
            <stop offset="100%" stopColor="#501640" />
          </linearGradient>
          <radialGradient id={glowId} cx="72%" cy="18%" r="65%">
            <stop offset="0%" stopColor="#b9789d" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#b9789d" stopOpacity="0" />
          </radialGradient>
          <pattern id={dotsId} width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1.2" cy="1.2" r="1.2" fill="#d9b4ca" opacity="0.24" />
          </pattern>
        </defs>

        <rect width="400" height="300" fill={`url(#${backgroundId})`} />
        <rect width="400" height="300" fill={`url(#${dotsId})`} opacity="0.55" />
        <rect width="400" height="300" fill={`url(#${glowId})`} />

        {visual === 'sensor' ? <SensorArtwork /> : null}
        {visual === 'vision' ? <VisionArtwork /> : null}
        {visual === 'books' ? <BooksArtwork /> : null}
        {visual === 'care' ? <CareArtwork /> : null}

        <text
          x="26"
          y="30"
          fill="#d9b4ca"
          fillOpacity="0.6"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          letterSpacing="2.6"
        >
          {String(index + 1).padStart(2, '0')} / 04
        </text>
      </svg>
    </div>
  )
}

function SensorArtwork() {
  return (
    <g>
      <g fill="none" stroke="#d9b4ca" strokeOpacity="0.32">
        <circle cx="100" cy="156" r="32" />
        <circle cx="100" cy="156" r="52" strokeOpacity="0.16" />
        <circle cx="100" cy="156" r="72" strokeOpacity="0.08" />
      </g>
      <circle cx="100" cy="156" r="5" fill="#d9b4ca" />
      <path
        d="M100 156h44"
        stroke="#d9b4ca"
        strokeOpacity="0.45"
        strokeDasharray="3 4"
      />

      <g transform="translate(150 118)">
        <rect
          width="104"
          height="70"
          rx="12"
          fill="#2a0e26"
          fillOpacity="0.82"
          stroke="#d9b4ca"
          strokeOpacity="0.5"
        />
        <g stroke="#d9b4ca" strokeOpacity="0.42">
          <path d="M18 0v-8M32 0v-8M46 0v-8M60 0v-8M74 0v-8M88 0v-8" />
          <path d="M18 70v8M32 70v8M46 70v8M60 70v8M74 70v8M88 70v8" />
        </g>
        <text
          x="18"
          y="31"
          fill="#f5edf3"
          fontFamily="Inter, sans-serif"
          fontSize="13"
          fontWeight="500"
          letterSpacing="1.6"
        >
          ESP32
        </text>
        <text
          x="18"
          y="46"
          fill="#d9b4ca"
          fillOpacity="0.62"
          fontFamily="Inter, sans-serif"
          fontSize="6.5"
          letterSpacing="1.8"
        >
          SENSOR NODE
        </text>
        <rect
          x="18"
          y="54"
          width="34"
          height="2"
          rx="1"
          fill="#b9789d"
          fillOpacity="0.8"
        />
      </g>

      <g stroke="#d9b4ca" strokeOpacity="0.36" fill="none">
        <path d="M286 132c14-10 30-10 44 0" />
        <path d="M292 142c10-7 22-7 32 0" />
        <path d="M298 152c6-4 14-4 20 0" />
      </g>

      <g fontFamily="Inter, sans-serif" fontSize="9" fill="#d9b4ca">
        <circle cx="292" cy="205" r="11" fill="#702653" fillOpacity="0.5" stroke="#d9b4ca" strokeOpacity="0.4" />
        <text x="289" y="208" fillOpacity="0.9">
          N
        </text>
        <circle cx="322" cy="205" r="11" fill="#702653" fillOpacity="0.5" stroke="#d9b4ca" strokeOpacity="0.4" />
        <text x="319" y="208" fillOpacity="0.9">
          P
        </text>
        <circle cx="352" cy="205" r="11" fill="#702653" fillOpacity="0.5" stroke="#d9b4ca" strokeOpacity="0.4" />
        <text x="349" y="208" fillOpacity="0.9">
          K
        </text>
      </g>

      <text
        x="26"
        y="272"
        fill="#d9b4ca"
        fillOpacity="0.52"
        fontFamily="Inter, sans-serif"
        fontSize="7.5"
        letterSpacing="2"
      >
        IOT / PRECISION FERTILISATION
      </text>
      <rect x="300" y="66" width="74" height="24" rx="12" fill="#702653" fillOpacity="0.4" stroke="#d9b4ca" strokeOpacity="0.28" />
      <text
        x="337"
        y="81"
        textAnchor="middle"
        fill="#f5edf3"
        fillOpacity="0.76"
        fontFamily="Inter, sans-serif"
        fontSize="7"
        letterSpacing="1.4"
      >
        BLYNK
      </text>
    </g>
  )
}

function VisionArtwork() {
  const activeCells = new Set([1, 4, 7, 9, 14, 16, 19, 22])

  return (
    <g>
      <rect
        x="62"
        y="66"
        width="216"
        height="156"
        rx="14"
        fill="#2a0e26"
        fillOpacity="0.52"
        stroke="#d9b4ca"
        strokeOpacity="0.24"
      />
      {Array.from({ length: 24 }, (_, cellIndex) => {
        const column = cellIndex % 6
        const row = Math.floor(cellIndex / 6)
        const active = activeCells.has(cellIndex)

        return (
          <rect
            key={cellIndex}
            x={72 + column * 34}
            y={78 + row * 34}
            width="26"
            height="26"
            rx="5"
            fill={active ? '#d9b4ca' : 'transparent'}
            fillOpacity={active ? (cellIndex % 3 === 0 ? 0.56 : 0.24) : 0}
            stroke="#d9b4ca"
            strokeOpacity={active ? 0.36 : 0.14}
          />
        )
      })}
      <rect x="72" y="144" width="196" height="1.5" rx="0.75" fill="#d9b4ca" fillOpacity="0.68" />
      <rect x="72" y="140" width="196" height="10" rx="5" fill="#b9789d" fillOpacity="0.08" />

      <g fill="none" stroke="#d9b4ca" strokeOpacity="0.5">
        <circle cx="316" cy="116" r="31" />
        <circle cx="316" cy="116" r="4" fill="#d9b4ca" fillOpacity="0.6" stroke="none" />
        <path d="M316 74v14M316 144v14M274 116h14M344 116h14" />
      </g>

      <g fontFamily="Inter, sans-serif" letterSpacing="1.8">
        <text x="286" y="178" fill="#d9b4ca" fillOpacity="0.66" fontSize="7.5">
          CLASSIFY
        </text>
        <text x="286" y="191" fill="#f5edf3" fillOpacity="0.42" fontSize="6.5">
          CROP + DISEASE
        </text>
      </g>

      <text
        x="26"
        y="272"
        fill="#d9b4ca"
        fillOpacity="0.52"
        fontFamily="Inter, sans-serif"
        fontSize="7.5"
        letterSpacing="2"
      >
        DEEP LEARNING / MULTI-STAGE
      </text>
    </g>
  )
}

function BooksArtwork() {
  const spines = [
    { x: 82, height: 96, width: 20, opacity: 0.34 },
    { x: 106, height: 112, width: 24, opacity: 0.5 },
    { x: 134, height: 88, width: 18, opacity: 0.26 },
    { x: 156, height: 104, width: 22, opacity: 0.42 },
    { x: 182, height: 78, width: 19, opacity: 0.2 },
  ]

  return (
    <g>
      <g transform="rotate(-6 160 220)">
        {spines.map((spine, spineIndex) => (
          <g key={spine.x}>
            <rect
              x={spine.x}
              y={230 - spine.height}
              width={spine.width}
              height={spine.height}
              rx="3"
              fill="#d9b4ca"
              fillOpacity={spine.opacity}
              stroke="#f5edf3"
              strokeOpacity="0.16"
            />
            <rect
              x={spine.x + 4}
              y={230 - spine.height + 14}
              width={spine.width - 8}
              height="1.5"
              fill="#35112f"
              fillOpacity="0.45"
            />
            <rect
              x={spine.x + 4}
              y={230 - spine.height + 21}
              width={Math.max(6, spine.width - 12 - spineIndex)}
              height="1.5"
              fill="#35112f"
              fillOpacity="0.3"
            />
          </g>
        ))}
        <path d="M64 232h170" stroke="#d9b4ca" strokeOpacity="0.42" />
      </g>

      <g fill="none" stroke="#d9b4ca">
        <circle cx="292" cy="112" r="42" strokeOpacity="0.62" />
        <circle cx="292" cy="112" r="32" strokeOpacity="0.18" />
        <path d="M322 142l22 22" strokeOpacity="0.62" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g fill="#d9b4ca">
        <circle cx="280" cy="103" r="2.4" fillOpacity="0.7" />
        <circle cx="280" cy="113" r="2.4" fillOpacity="0.4" />
        <circle cx="280" cy="123" r="2.4" fillOpacity="0.55" />
        <rect x="289" y="101" width="24" height="3" rx="1.5" fillOpacity="0.42" />
        <rect x="289" y="111" width="17" height="3" rx="1.5" fillOpacity="0.3" />
        <rect x="289" y="121" width="21" height="3" rx="1.5" fillOpacity="0.36" />
      </g>

      <text
        x="26"
        y="272"
        fill="#d9b4ca"
        fillOpacity="0.52"
        fontFamily="Inter, sans-serif"
        fontSize="7.5"
        letterSpacing="2"
      >
        RECOMMENDATION / GENRE + AUTHOR
      </text>
    </g>
  )
}

function CareArtwork() {
  const filledCells = new Set([2, 5, 9, 11, 16, 18, 22, 25])

  return (
    <g>
      <rect
        x="48"
        y="64"
        width="216"
        height="168"
        rx="16"
        fill="#2a0e26"
        fillOpacity="0.68"
        stroke="#d9b4ca"
        strokeOpacity="0.32"
      />
      <g fill="#d9b4ca" fillOpacity="0.45">
        <circle cx="66" cy="82" r="3" />
        <circle cx="78" cy="82" r="3" />
        <circle cx="90" cy="82" r="3" />
      </g>
      <path d="M48 98h216" stroke="#d9b4ca" strokeOpacity="0.18" />
      <rect x="64" y="79" width="62" height="5" rx="2.5" fill="#d9b4ca" fillOpacity="0.22" />

      {Array.from({ length: 28 }, (_, cellIndex) => {
        const column = cellIndex % 7
        const row = Math.floor(cellIndex / 7)
        const filled = filledCells.has(cellIndex)

        return (
          <rect
            key={cellIndex}
            x={64 + column * 27}
            y={114 + row * 26}
            width="20"
            height="18"
            rx="4"
            fill={filled ? '#d9b4ca' : 'transparent'}
            fillOpacity={filled ? 0.36 : 0}
            stroke="#d9b4ca"
            strokeOpacity={filled ? 0.32 : 0.12}
          />
        )
      })}

      <g stroke="#d9b4ca" strokeOpacity="0.42" fill="none">
        <path d="M264 126h28" />
        <path d="M264 158h28" />
        <path d="M264 190h28" />
      </g>
      <g>
        <circle cx="310" cy="126" r="16" fill="#702653" fillOpacity="0.42" stroke="#d9b4ca" strokeOpacity="0.4" />
        <circle cx="310" cy="158" r="16" fill="#702653" fillOpacity="0.42" stroke="#d9b4ca" strokeOpacity="0.4" />
        <circle cx="310" cy="190" r="16" fill="#702653" fillOpacity="0.42" stroke="#d9b4ca" strokeOpacity="0.4" />
        <path d="M305 126h10M310 121v10" stroke="#f5edf3" strokeOpacity="0.7" />
        <circle cx="310" cy="158" r="4" fill="none" stroke="#f5edf3" strokeOpacity="0.66" />
        <path d="M310 162v6" stroke="#f5edf3" strokeOpacity="0.55" />
        <path d="M304 190a6 6 0 0 1 12 0" stroke="#f5edf3" strokeOpacity="0.6" fill="none" />
        <circle cx="310" cy="186" r="3.2" fill="none" stroke="#f5edf3" strokeOpacity="0.6" />
      </g>

      <text
        x="26"
        y="272"
        fill="#d9b4ca"
        fillOpacity="0.52"
        fontFamily="Inter, sans-serif"
        fontSize="7.5"
        letterSpacing="2"
      >
        MULTI-ROLE / CARE PORTAL
      </text>
    </g>
  )
}
