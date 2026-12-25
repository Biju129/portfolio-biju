import { profile } from "@/data/projects";

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant mt-section-gap bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-16 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        <div className="space-y-4">
          <span className="font-display text-2xl font-extrabold text-primary">
            {profile.brand}
            <span className="text-on-surface-variant">.</span>
          </span>
          <p className="font-body-md text-on-surface-variant max-w-xs">
            Full-stack developer, data analyst, and designer based in {profile.location}.
          </p>
          <div className="flex items-center gap-6 pt-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label-bold uppercase text-primary border-b border-transparent hover:border-primary transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label-bold uppercase text-primary border-b border-transparent hover:border-primary transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <p className="font-label-bold uppercase text-primary">Resume</p>
          <p className="font-body-md text-on-surface-variant">
            A concise overview of my experience, technical skills, education, and projects.
          </p>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 font-label-bold uppercase text-primary border-b border-primary hover:opacity-60 transition-opacity"
          >
            <span className="material-symbols-outlined text-base">download</span>
            Download CV (PDF)
          </a>
        </div>

        <div className="space-y-4 md:text-right">
          <p className="font-label-bold uppercase text-primary">Contact</p>
          <a
            href={`mailto:${profile.email}`}
            className="block font-body-md text-on-surface-variant hover:text-primary transition-colors"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phoneHref}`}
            className="block font-body-md text-on-surface-variant hover:text-primary transition-colors"
          >
            {profile.phone}
          </a>
        </div>
      </div>

      <div className="border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-6 flex flex-col sm:flex-row gap-2 justify-between items-center">
          <span className="font-caption uppercase text-on-surface-variant">
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="font-caption uppercase text-on-surface-variant">
            Built with React &amp; Tailwind CSS.
          </span>
        </div>
      </div>
    </footer>
  );
}
