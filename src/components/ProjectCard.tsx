import VideoPlaceholder from "@/components/VideoPlaceholder";

type Project = {
  title: string;
  summary: string;
  bullets: string[];
  stack: string[];
  links: { github?: string; demo?: string };
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 md:p-6 shadow-lg shadow-black/20">
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <VideoPlaceholder />
        <div className="space-y-4">
          <header>
            <h3 className="text-xl md:text-2xl font-semibold">{project.title}</h3>
            <p className="mt-2 text-neutral-400">{project.summary}</p>
          </header>

          <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-300">
            {project.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((t, i) => (
              <span key={i} className="text-xs rounded-lg bg-neutral-800 px-2 py-1 text-neutral-300">
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            {project.links.github && (
              <a
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium bg-neutral-200 text-neutral-900 hover:bg-white transition"
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            )}
            {project.links.demo && (
              <a
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium bg-neutral-200 text-neutral-900 hover:bg-white transition"
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
