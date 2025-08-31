import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { PROJECTS } from "@/content/projects";

export default function Page() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10 space-y-14 text-neutral-200">
      {/* Hero */}
      <section className="space-y-6">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Mario Velichkov</h1>
        <p className="text-neutral-300 max-w-2xl">
          Turning data into intelligent solutions through AI, machine learning, and analytics.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium bg-neutral-200 text-neutral-900 hover:bg-white transition" href="https://github.com/your" target="_blank">GitHub</Link>
          <Link className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium bg-neutral-200 text-neutral-900 hover:bg-white transition" href="https://www.linkedin.com/in/your" target="_blank">LinkedIn</Link>
          <Link className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium bg-neutral-200 text-neutral-900 hover:bg-white transition" href="/Mario_Velichkov_CV.pdf" prefetch={false}>
            Download CV (Coming soon)
          </Link>
        </div>
      </section>

      {/* Projects */}
      <section className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-semibold">Projects</h2>
        <div className="space-y-6">
          {PROJECTS.map((p, i) => <ProjectCard key={i} project={p} />)}
        </div>
      </section>

      {/* Contact */}
      <section className="space-y-3">
        <h2 className="text-2xl md:text-3xl font-semibold">Contact</h2>
        <p className="text-neutral-300">
          Email: <a className="underline underline-offset-4 decoration-neutral-500 hover:decoration-neutral-300" href="mailto:mario@example.com">mario@example.com</a>
        </p>
      </section>

      <footer className="pt-6 text-sm text-neutral-600">
        © {new Date().getFullYear()} Mario Velichkov. All rights reserved.
      </footer>
    </main>
  );
}
