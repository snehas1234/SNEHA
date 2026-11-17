import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Briefcase, GraduationCap } from 'lucide-react'
import { useState } from 'react'
import { education } from '../../data/education'
import { publishedExperience } from '../../data/experience'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'

type JourneyTab = 'education' | 'experience'

const tabs = [
  { id: 'education' as const, label: 'Education', icon: GraduationCap },
  { id: 'experience' as const, label: 'Experience', icon: Briefcase },
]

export function Journey() {
  const [activeTab, setActiveTab] = useState<JourneyTab>('education')
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="journey" className="section" aria-label="Education and Experience">
      <div className="container-page">
        <Reveal>
          <SectionHeading title="My Journey" />
        </Reveal>

        <Reveal delay={0.06} className="mt-14 flex justify-center">
          <div className="journey-tabs" role="tablist" aria-label="Education and experience">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id

              return (
                <button
                  key={tab.id}
                  id={`journey-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  className="journey-tab"
                  data-active={isActive}
                  aria-selected={isActive}
                  aria-controls={`journey-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {isActive ? (
                    shouldReduceMotion ? (
                      <span className="journey-tab-active" aria-hidden="true" />
                    ) : (
                      <motion.span
                        className="journey-tab-active"
                        layoutId="journey-active-tab"
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        aria-hidden="true"
                      />
                    )
                  ) : null}
                  <Icon size={15} aria-hidden="true" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-12 sm:mt-14">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              id={`journey-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`journey-tab-${activeTab}`}
              tabIndex={0}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === 'education' ? <EducationTimeline /> : <ExperienceTimeline />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function EducationTimeline() {
  return (
    <div className="timeline">
      {education.map((entry) => (
        <div className="timeline-item" key={entry.id}>
          <div className="timeline-marker" aria-hidden="true">
            <span className="timeline-dot" />
          </div>
          <div className="timeline-content">
            <article className="timeline-card">
              <span className="timeline-period">{entry.period}</span>
              <h3 className="timeline-degree">{entry.degree}</h3>
              <p className="timeline-place">{entry.institution}</p>
              <p className="timeline-score">
                <strong>{entry.score}</strong>
              </p>
            </article>
          </div>
        </div>
      ))}
    </div>
  )
}

function ExperienceTimeline() {
  if (publishedExperience.length === 0) {
    return (
      <p className="mx-auto max-w-md text-center text-sm leading-7 text-muted">
        Experience details are being updated. Check back soon.
      </p>
    )
  }

  return (
    <div className="exp-timeline">
      {publishedExperience.map((entry) => (
        <div className="exp-item" key={entry.id}>
          <article className="timeline-card">
            <span className="timeline-period">{entry.period}</span>
            <h3 className="timeline-degree">{entry.role}</h3>
            <p className="timeline-place">
              {entry.company}
              {entry.location ? ` · ${entry.location}` : ''}
            </p>
            <ul className="mt-4">
              {entry.responsibilities.map((responsibility) => (
                <li className="responsibility" key={responsibility}>
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      ))}
    </div>
  )
}
