import { ArrowUpRight } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { projects } from '../../data/projects'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'
import { ProjectArtwork } from '../ui/ProjectArtwork'

export function Projects() {
  return (
    <section id="projects" className="section" aria-label="Projects">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Things I've Built"
            description="Academic and applied projects spanning IoT, machine learning, and full-stack web development — each one a chance to turn an idea into something usable."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 0.07, 0.24)} amount={0.08}>
              <article className="project-card">
                <ProjectArtwork visual={project.visual} index={index} />
                <div className="project-body">
                  <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <ul className="project-tags" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((technology) => (
                      <li className="project-tag" key={technology}>
                        {technology}
                      </li>
                    ))}
                  </ul>

                  {project.githubUrl || project.liveUrl ? (
                    <div className="project-links">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          className="project-link"
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={`${project.title} on GitHub`}
                        >
                          <FiGithub size={12} aria-hidden="true" />
                          Code
                        </a>
                      ) : null}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          className="project-link"
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={`${project.title} live demo`}
                        >
                          <ArrowUpRight size={12} aria-hidden="true" />
                          Live
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
