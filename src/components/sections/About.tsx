import { motion } from 'motion/react'
import { GraduationCap, MapPin, User } from 'lucide-react'
import myphoto from '../../assets/myphoto.png'
import { personal } from '../../data/personal'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'

const glanceDetails = [
  { label: 'Name', value: personal.name, icon: User },
  { label: 'Location', value: personal.location, icon: MapPin },
  { label: 'Education', value: personal.education, icon: GraduationCap },
]

export function About() {
  return (
    <section id="about" className="section" aria-label="About Me">
      <div className="container-page">
        <Reveal>
          <SectionHeading title="About Me" />
        </Reveal>

        <div className="mt-16 grid items-start gap-12 sm:gap-16 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 xl:gap-24">
          <Reveal className="lg:sticky lg:top-28">
            <motion.div className="about-portrait mx-auto mb-6" animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, ease: 'easeInOut', duration: 5 }}>
              <img
                src={myphoto}
                alt="Portrait of Sneha S."
                width={738}
                height={853}
                loading="lazy"
              />
            </motion.div>
            <div className="mt-8 space-y-4">
              {glanceDetails.map((detail) => {
                const Icon = detail.icon
                return (
                  <div className="detail-row flex items-center gap-3 px-3 py-2" key={detail.label}>
                    <span className="detail-icon">
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="detail-label">{detail.label}</p>
                      <p className="detail-value">{detail.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="about-copy">
              I&apos;m Sneha, an <strong>MSc Computer Science graduate</strong> specialising in{' '}
              <strong>Artificial Intelligence</strong>, currently working as a{' '}
              <strong>Full Stack Developer Intern</strong>. I enjoy bridging computer science
              with practical product thinking — turning ideas into working software that people
              actually find useful.
            </p>
            <p className="about-copy">
              My interests sit across <strong>web development, AI, and machine learning</strong>,
              from shaping responsive interfaces to exploring how intelligent systems can solve
              real-world problems. I care about clean code, thoughtful design, and experiences
              that are accessible and genuinely helpful.
            </p>
            <p className="about-copy">
              I&apos;m always learning something new — whether that&apos;s a new framework, an ML
              technique, or a better way to structure an application. I&apos;m passionate about
              building user-friendly digital products and growing as a full stack developer.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
