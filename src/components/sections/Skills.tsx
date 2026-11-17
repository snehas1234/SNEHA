import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { useRef, useState } from 'react'
import { orbitSkills } from '../../data/skills'
import type { OrbitSkill } from '../../types'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'

const SKILL_COUNT = orbitSkills.length
const ARC_START = 180 // left end of the upper arc
const APEX = 270 // top of the upper arc
const STEP = 360 / SKILL_COUNT
const ROTATION_SPEED = 0.007 // degrees per millisecond (~51s per full revolution)

// Shared geometry of the half-wheel: a circle whose centre sits on the open
// diameter. Values are expressed in the 100 x 74 viewBox used by the arc line.
const ARC_CENTER_Y = 56
const ARC_RADIUS = 42
const ARC_VIEW_HEIGHT = 74

const radians = (degrees: number) => (degrees * Math.PI) / 180

const nodeLeft = (angle: number) => `${50 + ARC_RADIUS * Math.cos(radians(angle))}%`
const nodeTop = (angle: number) =>
  `${((ARC_CENTER_Y + ARC_RADIUS * Math.sin(radians(angle))) / ARC_VIEW_HEIGHT) * 100}%`

// Logos fade out as they reach the open ends so the lower half stays empty.
const nodeOpacity = (angle: number) => {
  const height = Math.sin(radians(angle))
  return height >= -0.02 ? 0 : Math.min(1, -height / 0.22)
}

const initialActive = Math.floor(((APEX - ARC_START) / STEP + SKILL_COUNT) % SKILL_COUNT)

type OrbitNodeProps = {
  skill: OrbitSkill
  index: number
  rotation: MotionValue<number>
  isActive: boolean
  onSelect: (index: number) => void
}

function OrbitNode({ skill, index, rotation, isActive, onSelect }: OrbitNodeProps) {
  const baseAngle = ARC_START + index * STEP
  const left = useTransform(rotation, (value) => nodeLeft(baseAngle + value))
  const top = useTransform(rotation, (value) => nodeTop(baseAngle + value))
  const opacity = useTransform(rotation, (value) => nodeOpacity(baseAngle + value))
  const scale = useTransform(opacity, [0, 1], [0.82, 1])
  const pointerEvents = useTransform(opacity, (value) => (value > 0.45 ? 'auto' : 'none'))
  const counterRotation = useTransform(rotation, (value) => -value)

  return (
    <motion.div
      className="skill-arc-node"
      style={{ left, top, opacity, scale, x: '-50%', y: '-50%', pointerEvents }}
    >
      <motion.button
        type="button"
        className="skill-arc-logo"
        data-active={isActive}
        style={{ rotate: counterRotation }}
        whileHover={{ scale: 1.12 }}
        onClick={() => onSelect(index)}
        aria-label={`Learn more about ${skill.name}`}
        aria-pressed={isActive}
        title={skill.name}
      >
        <img src={skill.logo} alt="" aria-hidden="true" />
      </motion.button>
    </motion.div>
  )
}

export function Skills() {
  const shouldReduceMotion = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(initialActive)
  const animatingRef = useRef(false)
  const animationRef = useRef<{ stop: () => void } | null>(null)
  const rotation = useMotionValue(0)

  useAnimationFrame((_, delta) => {
    if (paused || shouldReduceMotion || animatingRef.current) return

    const next = rotation.get() - delta * ROTATION_SPEED
    rotation.set(next)

    // Whichever logo sits closest to the top of the arc becomes the selected one.
    let closest = 0
    let shortest = Number.POSITIVE_INFINITY
    for (let index = 0; index < SKILL_COUNT; index += 1) {
      const angle = (((ARC_START + index * STEP + next) % 360) + 360) % 360
      const distance = Math.abs(((angle - APEX + 540) % 360) - 180)
      if (distance < shortest) {
        shortest = distance
        closest = index
      }
    }
    setActiveIndex((previous) => (previous === closest ? previous : closest))
  })

  const focusSkill = (index: number) => {
    setActiveIndex(index)
    const desired = 90 - index * STEP
    if (shouldReduceMotion) {
      rotation.set(desired)
      return
    }

    const current = rotation.get()
    const offset = (((desired - current + 180) % 360) + 360) % 360 - 180
    animationRef.current?.stop()
    animatingRef.current = true
    animationRef.current = animate(rotation, current + offset, {
      type: 'spring',
      stiffness: 55,
      damping: 18,
      onComplete: () => {
        animatingRef.current = false
      },
    })
  }

  const activeSkill = orbitSkills[activeIndex] ?? orbitSkills[0]

  return (
    <section id="skills" className="section" aria-label="Technical Skills">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            title="Skills and Tools"
            description="A few of the technologies I work with — click any logo to explore it."
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-16 sm:mt-20">
          <div className="skill-orbit-layout">
            <div
              className="skill-arc-stage"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              <div className="skill-arc-glow" aria-hidden="true" />
              <svg
                className="skill-arc-line"
                viewBox={`0 0 100 ${ARC_VIEW_HEIGHT}`}
                aria-hidden="true"
              >
                <path
                  d={`M ${50 - ARC_RADIUS} ${ARC_CENTER_Y} A ${ARC_RADIUS} ${ARC_RADIUS} 0 0 1 ${50 + ARC_RADIUS} ${ARC_CENTER_Y}`}
                  fill="none"
                />
              </svg>

              {orbitSkills.map((skill, index) => (
                <OrbitNode
                  key={skill.id}
                  skill={skill}
                  index={index}
                  rotation={rotation}
                  isActive={index === activeIndex}
                  onSelect={focusSkill}
                />
              ))}

              <div className="skill-arc-hub">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activeSkill.id}
                    src={activeSkill.logo}
                    alt=""
                    aria-hidden="true"
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
              </div>
            </div>

            <div className="skill-arc-info">
              <p className="eyebrow">Currently exploring</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeSkill.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="skill-arc-name">{activeSkill.name}</h3>
                  <p className="skill-arc-description" aria-live="polite">
                    {activeSkill.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
