import Link from "next/link"
import { Code2, ExternalLink } from "lucide-react"

interface ProjectLinksProps {
  githubUrl?: string
  demoUrl?: string
}

const linkClass =
  "inline-flex items-center gap-2 text-sm font-medium text-primary-strong transition-colors hover:text-primary-strong hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-strong focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"

export function ProjectLinks({ githubUrl, demoUrl }: ProjectLinksProps) {
  return (
    <div className="hover-reveal flex flex-wrap items-center gap-4">
      {githubUrl && (
        <Link href={githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <Code2 className="size-4" aria-hidden="true" />
          Repositorio
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </Link>
      )}

      {demoUrl && (
        <Link href={demoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Demo
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
