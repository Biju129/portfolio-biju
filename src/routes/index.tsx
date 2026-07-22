import { createFileRoute } from "@tanstack/react-router";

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
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined",
      },
    ],
  }),
  component: Index,
});

const projects = [
  {
    span: "md:col-span-7",
    offset: "",
    height: "h-[500px]",
    num: "01",
    tag: "Web Design / Brand Identity",
    title: "Lumina Architecture",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBf48h9aLYGDMCir7i-DRGTF6M8opkkhhPuAe97pQFUPockrZ00VioJ1d0-4lLQmjXajDvLsGEWlI9iej3Z1wuWjfnf9TxLzzfGwIUxmS6EvyrseEoh1Fi3jeLbCrktbGb61wrnlernVjWS6r9Lo1zA-ABhyClodbe_gapSPgACGKlbOuUw4t0ZQSqg0mLdDDbs3y2Gunfz0PI9eb6V1i5qRpRlAaC1OXbP2HH71ph7n5E0xfM4jZwXjZibXlet0ruMSomK8n9SDi7_",
  },
  {
    span: "md:col-span-5",
    offset: "md:mt-24",
    height: "h-[400px]",
    num: "02",
    tag: "Packaging / Visual Identity",
    title: "Onyx Skincare",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeoMZnVSRmonY8nAZ90t58lSr_xgMRuw7sH30BIpr0tH8rgPrSVUQoeviESp2M-9hB-pmmph2M8K7nW0iwI4ezAg-GgKP689PODCv3Nle0-h2_ibH_SbyB8wRr82HF6QJk9IQLo8pTRq0NcVS3qgZOm3ubZhdmhxWs6GwcBc8Hd2uzkb6mDEHhUWknpShMn0JFwoWSvrmQ2TcIjT_MqAqnyx5Hd9Nrh1sU-KUadyff6HsyrxwgZFssKlLwMI1oq4RzlNLatu8oJFlM",
  },
  {
    span: "md:col-span-5",
    offset: "",
    height: "h-[400px]",
    num: "03",
    tag: "UI/UX / Product Design",
    title: "Quantum Dash",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpTWTdppQaeGNtvINRfGfrenxduoXo7nHtjXzTemNHx8KC1y_2-pnVJsGUqb9KisilwOwj0Yqtqb3PofVZeGdr9U0hglBnsW-roeZ47zNsoWaS4IfCKyClyzD2axSTUiNtWtwX3OTP5lAHZldvsFoVZ88Tyx_VHM_qEG_k2lmRdHHhwrKmPNJglDY-pjKaVxrMWYyw5H-wlSzfkP5X649dY6DeCVBthozS41HLXVvYz5heqHJBiMEhI3OFovm15UR1kTRA2EBaoX3l",
  },
  {
    span: "md:col-span-7",
    offset: "",
    height: "h-[500px]",
    num: "04",
    tag: "Art Direction / Experimental",
    title: "Fluid Motion",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCO_tZg96T1aVX9k25ZGSKf10x2sOOg4jDYebHmm0d65eIDAA5SK7Dq0TL-kC5xYzSi3z29jSK18Daxul9qbx3Ajryzij81DkA5btgYp_pcP3wtJErpon_-KlP4b0uRWyOeO6ldpSgsyNv4SI8uClru6bJvrz6zq63-S3jbA7Ls4hd0FXks6rCcrNetGZFgqX_luq7lxnpCFgMRfswCw-69kXVN2N_PYlFVZbnx2b1TIoZVDbRr3FMA8N6iMmBpXmYCyRnOsmvXimI0",
  },
];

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
        <a href="#home" className="font-display text-2xl text-primary tracking-tight">
          Studio<span className="italic">.</span>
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
              <span className="text-on-surface-variant italic">excellence</span> through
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
              View all projects (12)
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {projects.map((p) => (
              <div key={p.num} className={`${p.span} ${p.offset} group cursor-pointer`}>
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
              </div>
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
                  Let's build something <span className="italic">remarkable</span>.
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

      <footer className="border-t border-outline-variant mt-section-gap">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-display text-xl text-primary">Studio<span className="italic">.</span></span>
          <span className="font-caption uppercase text-on-surface-variant">
            © {new Date().getFullYear()} — Crafted with intention.
          </span>
        </div>
      </footer>
    </div>
  );
}
