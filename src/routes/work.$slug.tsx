import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getProject, projects } from "@/lib/projects";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Project not found" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const p = loaderData.project;
    return {
      meta: [
        { title: `${p.title} — Studio Portfolio` },
        { name: "description", content: p.description },
        { property: "og:title", content: `${p.title} — Studio Portfolio` },
        { property: "og:description", content: p.description },
        { property: "og:type", content: "article" },
        { property: "og:image", content: p.img },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: p.img },
      ],
      links: [
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined",
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6">
      <h1 className="font-headline-lg text-primary">Project not found</h1>
      <Link to="/" className="font-label-bold uppercase border-b border-primary text-primary">
        Back to portfolio
      </Link>
    </div>
  ),
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="overflow-x-hidden">
      <header className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-8 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl text-primary tracking-tight">
          Studio<span className="italic">.</span>
        </Link>
        <Link
          to="/"
          className="font-label-bold uppercase border-b border-primary text-primary inline-flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          All Work
        </Link>
      </header>

      <main className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-16">
        <div className="space-y-6 max-w-4xl mb-16">
          <p className="font-label-bold uppercase text-on-surface-variant">
            {project.num} — {project.tag}
          </p>
          <h1 className="font-display-xl-mobile md:font-display-xl text-primary">
            {project.title}
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl">
            {project.description}
          </p>
        </div>

        <div className="border border-outline overflow-hidden mb-20">
          <img
            src={project.img}
            alt={project.title}
            className="w-full h-[300px] md:h-[600px] object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-20">
          <div className="lg:col-span-4 space-y-8">
            {[
              { label: "Client", value: project.client },
              { label: "Year", value: project.year },
              { label: "Role", value: project.role },
            ].map((m) => (
              <div key={m.label} className="border-t border-outline-variant pt-4 space-y-2">
                <p className="font-label-bold uppercase text-on-surface-variant">{m.label}</p>
                <p className="font-body-md text-primary">{m.value}</p>
              </div>
            ))}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label-bold uppercase border-b border-primary text-primary pt-4"
            >
              Visit Live Project
              <span className="material-symbols-outlined text-base">arrow_outward</span>
            </a>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 space-y-6">
            <h2 className="font-headline-md text-primary">About the project</h2>
            <p className="font-body-lg text-on-surface-variant">{project.details}</p>
            <p className="font-body-lg text-on-surface-variant">
              {project.description}
            </p>
          </div>
        </div>

        <div className="border-t border-outline-variant pt-12 flex justify-between items-center">
          <Link
            to="/"
            className="font-label-bold uppercase text-primary inline-flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            Back
          </Link>
          <Link
            to="/work/$slug"
            params={{ slug: next.slug }}
            className="font-label-bold uppercase text-primary inline-flex items-center gap-2 group"
          >
            Next: {next.title}
            <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
        </div>
      </main>

      <footer className="border-t border-outline-variant mt-16">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-display text-xl text-primary">
            Studio<span className="italic">.</span>
          </span>
          <a
            href="/resume.pdf"
            download
            className="font-label-bold uppercase text-primary border-b border-primary inline-flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">download</span>
            Download Resume
          </a>
          <span className="font-caption uppercase text-on-surface-variant">
            © {new Date().getFullYear()} — Crafted with intention.
          </span>
        </div>
      </footer>
    </div>
  );
}
