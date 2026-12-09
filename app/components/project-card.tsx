import { cn } from '@/lib/utils'
import type { Project } from '@/app/data/projects'

const TYPE_LABEL: Record<Project['type'], string> = {
  commercial: 'Commercial project',
  personal: 'Personal project',
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className={cn(
        'group bg-card border rounded-xl flex flex-col gap-3 transition-colors duration-200 h-full',
        project.highlight
          ? 'p-7 border-clay-500/35 bg-clay-50 hover:border-clay-500/55'
          : 'p-6 border-border hover:border-clay-500/30'
      )}
    >
      <div
        className={cn(
          'w-full overflow-hidden rounded-lg border border-clay-100 bg-clay-50',
          project.highlight ? 'aspect-[21/9]' : 'aspect-[3/2]'
        )}
      >
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full flex items-center justify-center text-xs font-mono text-clay-600/60"
          >
            screenshot coming soon
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5 min-w-0">
          <span className="text-xs font-mono uppercase tracking-wide text-muted-foreground">
            {TYPE_LABEL[project.type]}{project.role && ` · ${project.role}`}{project.client && ` · ${project.client}`}
          </span>
          <h3 className={cn(
            'font-display font-medium text-foreground leading-snug',
            project.highlight ? 'text-base' : 'text-sm'
          )}>
            {project.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {project.highlight && (
            <span className="text-xs font-mono bg-clay-100 text-clay-700 border border-clay-200 px-2 py-0.5 rounded-full">
              featured
            </span>
          )}
          {project.caseStudySlug && (
            <a
              href={`/CaseStudies/${project.caseStudySlug}`}
              data-umami-event="Project: Case Study"
              data-umami-event-project={project.title}
              className={cn(
                'text-xs transition-colors',
                project.highlight
                  ? 'text-clay-600/80 hover:text-clay-600'
                  : 'text-foreground/55 group-hover:text-foreground/75 hover:!text-clay-600'
              )}
            >
              case study →
            </a>
          )}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="Project: Live Link"
              data-umami-event-project={project.title}
              className={cn(
                'text-xs transition-colors',
                project.highlight
                  ? 'text-clay-600/80 hover:text-clay-600'
                  : 'text-foreground/40 group-hover:text-foreground/65 hover:!text-clay-600'
              )}
            >
              live ↗
            </a>
          )}
        </div>
      </div>

      <p className={cn(
        'text-sm leading-relaxed flex-1',
        project.highlight ? 'text-foreground/75' : 'text-foreground/65'
      )}>
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 pt-1">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono text-muted-foreground bg-clay-50 border border-clay-100 px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
