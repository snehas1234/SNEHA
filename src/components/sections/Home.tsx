import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Download } from 'lucide-react'
import portrait from '../../assets/portrait.jpg'
import { Typewriter } from '../common/Typewriter'
import { Button } from '../ui/Button'
import { SocialLinks } from '../ui/SocialLinks'
import { personal, socialLinks } from '../../data/personal'

export function Home() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10 xl:gap-16">
          <div>
            <motion.h1
              id="hero-title"
              className="hero-title display-heading mt-5"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              Hello, I&apos;m <em>Sneha.</em>
            </motion.h1>

            <motion.div
              className="mt-5 flex items-center gap-3"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <Typewriter
                roles={personal.roles}
                className="text-[0.92rem] font-medium tracking-[0.16em] text-accent uppercase"
              />
            </motion.div>

            <motion.p
              className="mt-6 max-w-[34rem] text-[0.95rem] leading-[1.9] text-muted"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              I&apos;m a web developer and MSc Computer Science graduate specialising in Artificial
              Intelligence. I enjoy building thoughtful, useful digital experiences and
              exploring the space where the web meets machine learning.
            </motion.p>

            <motion.div
              className="mt-8"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.27, ease: [0.22, 1, 0.36, 1] }}
            >
              <SocialLinks links={socialLinks} label="Sneha's social links" />
            </motion.div>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.33, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button
                href="#projects"
                icon={<ArrowUpRight size={16} aria-hidden="true" />}
                iconPosition="right"
              >
                Explore My Work
              </Button>
              <Button
                href={personal.resumeUrl}
                variant="secondary"
                download
                icon={<Download size={16} aria-hidden="true" />}
                iconPosition="left"
              >
                Download CV
              </Button>
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-portrait-wrap">
              <div className="hero-aureole" aria-hidden="true" />
              <div className="hero-orbit hero-orbit--outer" aria-hidden="true" />
              <div className="hero-orbit hero-orbit--inner" aria-hidden="true" />
              <motion.div
                className="hero-portrait-frame"
                animate={{
                  y: [0, -14, 0],
                }}
                transition={{
                  repeat: Infinity,
                  ease: 'easeInOut',
                  duration: 6,
                }}
              >
                <img
                  src={portrait}
                  alt="Portrait of Sneha S."
                  className="hero-portrait"
                  width={900}
                  height={1599}
                  fetchPriority="high"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
