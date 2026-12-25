import { Link, useParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getProject, projects } from "@/data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 bg-background">
        <h1 className="font-headline-lg text-primary">Project not found</h1>
        <Link
          to="/"
          className="font-label-bold uppercase border-b border-primary text-primary"
        >
          Back to portfolio
        </Link>
      </div>
    );
  }

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="overflow-x-hidden">
      <Header />

      <main className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-16">
        <div className="space-y-6 max-w-4xl mb-16">
          <div className="flex flex-wrap items-center gap-4">
            <p className="font-label-bold uppercase text-on-surface-variant">
              {project.num} — {project.tag}
            </p>
            {project.status && (
              <span className="bg-midnight-gradient text-on-primary font-caption uppercase px-3 py-1 tracking-widest">
                {project.status}
              </span>
            )}
          </div>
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
              { label: "Category", value: project.category },
              { label: "Client / Context", value: project.client },
              { label: "Year", value: project.year },
              { label: "Role", value: project.role },
            ].map((m) => (
              <div
                key={m.label}
                className="border-t border-outline-variant pt-4 space-y-2"
              >
                <p className="font-label-bold uppercase text-on-surface-variant">
                  {m.label}
                </p>
                <p className="font-body-md text-primary">{m.value}</p>
              </div>
            ))}

            {project.tech?.length > 0 && (
              <div className="border-t border-outline-variant pt-4 space-y-3">
                <p className="font-label-bold uppercase text-on-surface-variant">
                  Tech &amp; Tools
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-outline px-3 py-1 font-caption uppercase text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-6 pt-4">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label-bold uppercase bg-midnight-gradient text-on-primary px-6 py-3 transition-transform active:scale-95"
                >
                  Visit Live Project
                  <span className="material-symbols-outlined text-base">
                    arrow_outward
                  </span>
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label-bold uppercase border-b border-primary text-primary py-2 hover:opacity-60 transition-opacity"
                >
                  Source on GitHub
                  <span className="material-symbols-outlined text-base">
                    arrow_outward
                  </span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 space-y-10">
            <div className="space-y-4">
              <h2 className="font-headline-md text-primary">About the project</h2>
              <p className="font-body-lg text-on-surface-variant">{project.details}</p>
            </div>

            {project.highlights?.length > 0 && (
              <div className="space-y-4 border-t border-outline-variant pt-8">
                <h3 className="font-label-bold uppercase text-primary">Key Highlights</h3>
                <ul className="space-y-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-body-md text-on-surface-variant"
                    >
                      <span className="w-4 h-px bg-primary mt-3 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.gallery?.length > 0 && (
              <div className="space-y-6 pt-4">
                {project.gallery.map((src, i) => (
                  <div key={src} className="border border-outline overflow-hidden">
                    <img
                      src={src}
                      alt={`${project.title} preview ${i + 2}`}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-outline-variant pt-12 flex justify-between items-center gap-4">
          <Link
            to="/#work"
            className="font-label-bold uppercase text-primary inline-flex items-center gap-2 hover:opacity-60 transition-opacity"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            All Work
          </Link>
          <Link
            to={`/work/${next.slug}`}
            className="font-label-bold uppercase text-primary inline-flex items-center gap-2 group text-right"
          >
            Next: {next.title}
            <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
