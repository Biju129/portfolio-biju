import { createFileRoute, Link } from "@tanstack/react-router";
import { projects } from "@/lib/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Studio Portfolio — Creative Director" },
      {
        name: "description",
        content:
          "Multi-disciplinary Creative Director building premium visual identities and high-performance digital experiences for elite global brands.",
      },
      { property: "og:title", content: "Studio Portfolio — Creative Director" },
      {
        property: "og:description",
        content: "Crafting digital excellence through minimalist design.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
  }),
  component: Index,
});

const disciplines = [
  { title: "Art Direction", desc: "Global Campaigns & Identity" },
  { title: "UX Strategy", desc: "Complex Systems & Interfaces" },
  { title: "Interaction", desc: "Motion & Digital Products" },
  { title: "Consulting", desc: "Brand Positioning & Growth" },
];

function Index() {
  return (
    <div className="overflow-x-hidden">
      {/* Top Nav */}
      <header className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-8 flex items-center justify-between">
        <a href="#home" className="font-display text-2xl font-extrabold text-primary tracking-tight">
          Studio<span className="text-on-surface-variant">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 font-label-bold uppercase text-primary">
          <a href="#work" className="hover:opacity-60 transition-opacity">Work</a>
          <a href="#about" className="hover:opacity-60 transition-opacity">About</a>
          <a href="#contact" className="hover:opacity-60 transition-opacity">Contact</a>
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-flex font-label-bold uppercase border-b border-primary text-primary"
        >
          Get in touch
        </a>
      </header>

      <main>
        {/* Hero */}
        <section
          id="home"
          className="relative min-h-[819px] flex flex-col justify-center max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-20 overflow-hidden"
        >
          <div className="hero-mesh" />
          <div className="max-w-4xl space-y-8 relative">
            <div className="inline-flex items-center gap-3 text-primary font-label-bold uppercase text-caption">
              <span className="w-8 h-px bg-primary" />
              Available for Work
            </div>
            <h1 className="font-display-xl-mobile md:font-display-xl text-primary max-w-5xl">
              Crafting digital{" "}
              <span className="text-on-surface-variant">excellence</span> through
              minimalist design.
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl">
              A multi-disciplinary Creative Director focused on building premium visual
              identities and high-performance digital experiences for elite global brands.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#work"
                className="inline-flex items-center justify-center font-label-bold uppercase bg-midnight-gradient text-on-primary px-10 py-5 transition-transform active:scale-95"
              >
                View Portfolio
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center font-label-bold uppercase border border-primary text-primary px-10 py-5 hover:bg-primary hover:text-on-primary transition-all active:scale-95"
              >
                Start a Project
              </a>
            </div>
          </div>
        </section>

        {/* Work */}
        <section
          id="work"
          className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-section-gap"
        >
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4">
              <p className="font-label-bold uppercase text-primary">Selected Works</p>
              <h2 className="font-headline-lg text-primary">Featured Case Studies</h2>
            </div>
            <a
              href="#work"
              className="font-label-bold uppercase text-primary border-b border-primary"
            >
              View all projects ({projects.length})
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {projects.map((p) => (
              <Link
                key={p.num}
                to="/work/$slug"
                params={{ slug: p.slug }}
                className={`${p.span} ${p.offset} group cursor-pointer block`}
              >
                <div className="overflow-hidden border border-outline mb-6">
                  <div
                    className={`${p.height} w-full transform group-hover:scale-105 transition-transform duration-700 bg-cover bg-center`}
                    style={{ backgroundImage: `url('${p.img}')` }}
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <span className="font-caption uppercase text-on-surface-variant">
                      {p.num} — {p.tag}
                    </span>
                    <h3 className="font-headline-md text-primary">{p.title}</h3>
                  </div>
                  <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-surface-container-low py-section-gap">
          <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-5 relative order-2 lg:order-1">
              <div className="border border-primary p-4">
                <img
                  className="w-full grayscale h-[600px] object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXx7g8q5dxplQ_XIaIH4E8jX1akorjFXSBdve61D4zqfin3cSRvBr-W-gFMgnUEtq6YdO2utW0O3Jy5GIyT3yGGTduT33WypwMPE2uM3NTEnhXK0ROTuMWBTFHnOSIy92mqVh0qzMhltI3DsSk0NzBVxlGZZHbSYX2e2u7Z1tWYlqM1ZhIo3HeR3xetaPmE1i5hNVc6Of-ufrPXd1SiRLBC1GoJVplKP704EviJ1Zt2KWWmkP4FfMm2aDJt0colkeXyyEDHM9myBse"
                  alt="Creative Director portrait"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-midnight-gradient p-8 flex items-center justify-center text-center">
                <span className="font-headline-md text-on-primary">
                  10+
                  <br />
                  <span className="font-caption uppercase">Years of Impact</span>
                </span>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 space-y-10 order-1 lg:order-2">
              <div className="space-y-4">
                <p className="font-label-bold uppercase text-primary">About Me</p>
                <h2 className="font-headline-lg text-primary">
                  Elevating brands through strategic simplicity.
                </h2>
              </div>
              <div className="space-y-6 font-body-lg text-on-surface-variant">
                <p>
                  I specialize in creating visual narratives that bridge the gap between
                  human emotion and digital precision. My approach is rooted in the
                  philosophy that "less is more," ensuring that every pixel serves a
                  purpose.
                </p>
                <p>
                  With a decade of experience across London, New York, and Tokyo, I've
                  partnered with venture-backed startups and Fortune 500 companies to
                  redefine their digital presence through meticulous craftsmanship and
                  intellectual design.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8 pt-6">
                {disciplines.map((d) => (
                  <div key={d.title} className="space-y-2 border-t border-outline-variant pt-4">
                    <h4 className="font-label-bold uppercase text-primary">{d.title}</h4>
                    <p className="font-caption text-on-surface-variant">{d.desc}</p>
                  </div>
                ))}
              </div>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-3 font-label-bold uppercase bg-midnight-gradient text-on-primary px-8 py-4 transition-transform active:scale-95"
              >
                <span className="material-symbols-outlined text-base">download</span>
                Download Resume
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-section-gap"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="font-label-bold uppercase text-primary">Connect</p>
                <h2 className="font-headline-lg text-primary">
                  Let's build something <span className="text-on-surface-variant">remarkable</span>.
                </h2>
              </div>
              <p className="font-body-lg text-on-surface-variant max-w-md">
                Whether you're starting a new venture or revitalizing an existing brand,
                I'm here to bring your vision to life with clarity and impact.
              </p>
              <div className="space-y-6 pt-4">
                {[
                  { icon: "mail", label: "hello@studio-portfolio.com" },
                  { icon: "call", label: "+1 234 567 8900" },
                ].map((c) => (
                  <div key={c.icon} className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 flex items-center justify-center border border-outline text-primary group-hover:bg-primary group-hover:text-on-primary transition-all">
                      <span className="material-symbols-outlined">{c.icon}</span>
                    </div>
                    <span className="font-label-bold uppercase text-primary border-b border-transparent group-hover:border-primary transition-all">
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="bg-white border border-primary p-10 md:p-12"
              style={{ boxShadow: "12px 12px 0px 0px rgba(0,0,0,1)" }}
            >
              <form
                className="space-y-8"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                {[
                  { label: "FULL NAME", type: "text", ph: "John Doe" },
                  { label: "EMAIL ADDRESS", type: "email", ph: "john@example.com" },
                ].map((f) => (
                  <div key={f.label} className="space-y-2">
                    <label className="font-label-bold uppercase text-primary block">
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      placeholder={f.ph}
                      className="w-full border-0 border-b border-outline-variant focus:border-primary focus:outline-none px-0 py-3 bg-transparent"
                    />
                  </div>
                ))}
                <div className="space-y-2">
                  <label className="font-label-bold uppercase text-primary block">
                    MESSAGE
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full border-0 border-b border-outline-variant focus:border-primary focus:outline-none px-0 py-3 bg-transparent resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-midnight-gradient text-on-primary font-label-bold uppercase py-5 hover:tracking-[0.15em] transition-all active:scale-95"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline-variant mt-section-gap bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-16 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          <div className="space-y-4">
            <span className="font-display text-2xl font-extrabold text-primary">
              Studio<span className="text-on-surface-variant">.</span>
            </span>
            <p className="font-body-md text-on-surface-variant max-w-xs">
              Available for select engagements worldwide.
            </p>
          </div>
          <div className="space-y-4">
            <p className="font-label-bold uppercase text-primary">Resume</p>
            <p className="font-body-md text-on-surface-variant">
              A concise overview of my experience, capabilities, and selected clients.
            </p>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 font-label-bold uppercase text-primary border-b border-primary"
            >
              <span className="material-symbols-outlined text-base">download</span>
              Download CV (PDF)
            </a>
          </div>
          <div className="space-y-4 md:text-right">
            <p className="font-label-bold uppercase text-primary">Contact</p>
            <a
              href="mailto:hello@studio-portfolio.com"
              className="block font-body-md text-on-surface-variant hover:text-primary transition-colors"
            >
              hello@studio-portfolio.com
            </a>
            <a
              href="tel:+12345678900"
              className="block font-body-md text-on-surface-variant hover:text-primary transition-colors"
            >
              +1 234 567 8900
            </a>
          </div>
        </div>
        <div className="border-t border-outline-variant">
          <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-6 flex justify-between items-center">
            <span className="font-caption uppercase text-on-surface-variant">
              © {new Date().getFullYear()} Studio Portfolio
            </span>
            <span className="font-caption uppercase text-on-surface-variant">
              Crafted with intention.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
