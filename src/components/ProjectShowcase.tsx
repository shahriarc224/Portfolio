import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import type { PortfolioProject } from '../data/portfolio'

const emptyProjectSlots: PortfolioProject[] = Array.from({ length: 5 }, (_, index) => ({
  title: `Project ${String(index + 1).padStart(2, '0')}`,
  category: 'PROJECT SLOT',
  description: 'A space for a short introduction to your project and the problem it solves.',
}))

type ProjectCardProps = {
  project: PortfolioProject
  index: number
  total: number
  progress: MotionValue<number>
  active: boolean
  reduceMotion: boolean
}

function ProjectMedia({
  videoUrl,
  screenshot,
  title,
  label,
  active,
  reduceMotion,
  className = '',
}: {
  videoUrl?: string
  screenshot?: string
  title: string
  label: string
  active: boolean
  reduceMotion: boolean
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (active && !reduceMotion) {
      void video.play().catch(() => undefined)
    } else {
      video.pause()
    }
  }, [active, reduceMotion, videoUrl])

  return <div className={`project-media ${className}`}>
    {videoUrl ? <video ref={videoRef} src={active && !reduceMotion ? videoUrl : undefined} muted loop playsInline preload="none" aria-label={`${title} project motion preview`} />
      : screenshot ? <img src={screenshot} alt={`${title} ${label.toLowerCase()} preview`} loading="lazy" />
        : <div className="project-media-empty"><span className="project-media-empty-icon">+</span><span>ADD {label}</span></div>}
    <span className="project-media-label">{label}</span>
  </div>
}

function ProjectCard({ project, index, total, progress, active, reduceMotion }: ProjectCardProps) {
  const start = Math.max(0, (index - 0.5) / total)
  const peak = (index + 0.2) / total
  const end = Math.min(1, (index + 1) / total)
  const scale = useTransform(progress, [start, peak, end], [0.94, 1, 0.93])
  const opacity = useTransform(progress, [start, peak, end], [0.66, 1, 0.48])
  const y = useTransform(progress, [start, peak, end], [26, 0, -18])
  const screenshots = project.screenshots ?? []

  return <motion.article
    className={`showcase-card ${active ? 'is-active' : ''}`}
    style={{ scale: reduceMotion ? 1 : scale, opacity: reduceMotion ? 1 : opacity, y: reduceMotion ? 0 : y, zIndex: index + 1, top: `calc(var(--showcase-sticky-top) + ${index * 13}px)` }}
    aria-label={`${String(index + 1).padStart(2, '0')} ${project.title}`}
  >
    <div className="showcase-card-header">
      <div className="showcase-project-copy">
        <div className="showcase-project-meta"><span>{String(index + 1).padStart(2, '0')}</span><i /><span>{project.category}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
      <div className="showcase-project-links">
        {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer">Live site <FiArrowUpRight /></a> : <span className="showcase-link-placeholder">Live site <FiArrowUpRight /></span>}
        {project.sourceUrl && <a className="showcase-source-link" href={project.sourceUrl} target="_blank" rel="noreferrer">Source <FiArrowUpRight /></a>}
      </div>
    </div>

    <div className="project-visual-showcase">
      <ProjectMedia videoUrl={project.videoUrl} title={project.title} label="MOTION" active={active} reduceMotion={reduceMotion} className="project-media-motion" />
      <ProjectMedia screenshot={screenshots[0]} title={project.title} label="MAIN PREVIEW" active={active} reduceMotion={reduceMotion} className="project-media-main" />
      <ProjectMedia screenshot={screenshots[1]} title={project.title} label="DETAIL PREVIEW" active={active} reduceMotion={reduceMotion} className="project-media-detail" />
    </div>

    <div className="showcase-card-footer">
      <div className="showcase-tech-list" aria-label="Project technologies">
        {project.technologies?.length ? project.technologies.map((technology) => <span key={technology}>{technology}</span>) : <span>TECHNOLOGY</span>}
      </div>
      <span className="showcase-card-index">{String(index + 1).padStart(2, '0')} <i>/</i> {String(total).padStart(2, '0')}</span>
    </div>
  </motion.article>
}

export default function ProjectShowcase({ projects }: { projects: PortfolioProject[] }) {
  const projectList = projects.length ? projects : emptyProjectSlots
  const stackRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIndex = Math.min(projectList.length - 1, Math.floor(latest * projectList.length))
    setActiveIndex((current) => current === nextIndex ? current : nextIndex)
  })

  return <section id="work" className="work-section section-anchor">
    <div className="showcase-section-heading">
      <div className="showcase-label"><i /> <span>SELECTED WORK</span></div>
      <span className="showcase-count">{String(projectList.length).padStart(2, '0')} {projects.length ? 'FEATURED BUILDS' : 'PROJECT SLOTS'}</span>
    </div>
    <div className="project-stack" ref={stackRef}>
      {projectList.map((project, index) => <ProjectCard key={`${project.title}-${index}`} project={project} index={index} total={projectList.length} progress={scrollYProgress} active={index === activeIndex} reduceMotion={Boolean(reduceMotion)} />)}
    </div>
    <div className="showcase-scroll-cue"><span>SCROLL TO EXPLORE</span><i /></div>
    <div className="section-foot showcase-section-foot"><span>03 — SELECTED WORK</span><span>{projects.length ? 'PROJECTS & EXPERIMENTS' : 'READY FOR YOUR PROJECTS'} <i /></span></div>
  </section>
}
