import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  archiveProjects,
  categories,
  certifications,
  disciplines,
  education,
  experience,
  profile,
  projects,
  skills,
} from "@/data/projects";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const visibleProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="overflow-x-hidden">
      <Header />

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
              Available for Work · {profile.location}
            </div>
            <h1 className="font-display-xl-mobile md:font-display-xl text-primary max-w-5xl">
              Crafting Digital{" "}
              <span className="text-on-surface-variant">Excellence</span> Through
              Development &amp; Design.
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl">
              Computer Science Engineer building full-stack web applications, data
              analytics dashboards, IoT systems, and clean visual identities.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#work"
                className="inline-flex items-center justify-center font-label-bold uppercase bg-midnight-gradient text-on-primary px-10 py-5 transition-transform active:scale-95"
              >
                View Portfolio
              </a>
              <a
                href="https://rms-frontend-xumo.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-label-bold uppercase border border-primary text-primary px-10 py-5 hover:bg-primary hover:text-on-primary transition-all active:scale-95"
              >
                Current Build: RMS
                <span className="material-symbols-outlined text-base">arrow_outward</span>
              </a>
            </div>
          </div>
        </section>

        {/* Featured Work */}
        <section
          id="work"
          className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-section-gap"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-8">
            <div className="space-y-4">
              <p className="font-label-bold uppercase text-primary">Selected Works</p>
              <h2 className="font-headline-lg text-primary">Featured Works</h2>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label-bold uppercase text-primary border-b border-primary hover:opacity-60 transition-opacity"
            >
              All projects ({projects.length + archiveProjects.length})
              <span className="material-symbols-outlined text-base">arrow_outward</span>
            </a>
          </div>

          {/* Minimal monochrome filter tabs */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-outline-variant pb-4 mb-16">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length;
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`font-label-bold uppercase pb-1 transition-all cursor-pointer border-b-2 ${
                    active
                      ? "text-primary border-primary"
                      : "text-on-surface-variant border-transparent hover:text-primary"
                  }`}
                >
                  {cat} <span className="font-caption opacity-70">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {visibleProjects.map((p) => {
              const spanClass = activeCategory === "All" ? p.span : "md:col-span-6";
              const offsetClass = activeCategory === "All" ? p.offset : "";
              const heightClass =
                activeCategory === "All" ? p.height : "h-[460px]";

              return (
                <Link
                  key={p.slug}
                  to={`/work/${p.slug}`}
                  className={`${spanClass} ${offsetClass} group cursor-pointer block`}
                >
                  <div className="relative overflow-hidden border border-outline mb-6">
                    <div
                      className={`${heightClass} w-full transform group-hover:scale-105 transition-transform duration-700 bg-cover bg-center`}
                      style={{ backgroundImage: `url('${p.img}')` }}
                    />
                    {p.status && (
                      <span className="absolute top-4 left-4 bg-midnight-gradient text-on-primary font-caption uppercase px-3 py-1.5 tracking-widest">
                        {p.status}
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-2">
                      <span className="font-caption uppercase text-on-surface-variant block">
                        {p.num} — {p.tag}
                      </span>
                      <h3 className="font-headline-md text-primary">{p.title}</h3>
                    </div>
                    <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform shrink-0 mt-1">
                      arrow_forward
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Engineering & Analytics Archive */}
          <div className="mt-28">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
              <div className="space-y-3">
                <p className="font-label-bold uppercase text-primary">
                  Open Source &amp; Experiments
                </p>
                <h3 className="font-headline-md md:font-headline-lg text-primary">
                  More Projects
                </h3>
              </div>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label-bold uppercase text-primary border-b border-primary hover:opacity-60 transition-opacity inline-flex items-center gap-2"
              >
                github.com/Biju129
                <span className="material-symbols-outlined text-base">arrow_outward</span>
              </a>
            </div>

            <div className="border-t border-outline-variant">
              {archiveProjects.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-b border-outline-variant py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-surface-container-low transition-colors px-2 -mx-2"
                >
                  <div className="md:col-span-4 space-y-1">
                    <span className="font-caption uppercase text-on-surface-variant">
                      {item.category} · {item.year}
                    </span>
                    <h4 className="font-headline-md text-xl md:text-2xl text-primary">
                      {item.title}
                    </h4>
                  </div>
                  <p className="md:col-span-5 font-body-md text-on-surface-variant">
                    {item.desc}
                  </p>
                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                    <span className="font-caption uppercase text-on-surface-variant">
                      {item.stack}
                    </span>
                    <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform shrink-0">
                      arrow_outward
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-surface-container-low py-section-gap">
          <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            <div className="lg:col-span-5 relative order-2 lg:order-1">
              <div className="border border-primary p-4">
                <img
                  className="w-full grayscale h-[560px] md:h-[720px] object-cover object-top"
                  src="/images/image 1.png"
                  alt="Biju K portrait"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 md:-right-8 w-44 h-44 bg-midnight-gradient p-6 flex items-center justify-center text-center">
                <span className="font-headline-md text-on-primary">
                  1,000+
                  <br />
                  <span className="font-caption uppercase">Students Trained</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 space-y-10 order-1 lg:order-2">
              <div className="space-y-4">
                <p className="font-label-bold uppercase text-primary">About Me</p>
                <h2 className="font-headline-lg text-primary">
                  Engineering clarity across code, data, and design.
                </h2>
              </div>

              <div className="space-y-5 font-body-lg text-on-surface-variant">
                <p>
                  I'm {profile.name}, a Computer Science Engineering graduate
                  ({education.grade}) from {education.school}. I build end-to-end
                  digital products — from React interfaces and Java/SQL backends to
                  Power BI dashboards, IoT prototypes, and brand identities.
                </p>
                <p>
                  My approach combines engineering discipline with the belief that
                  less is more: reliable systems, data-backed decisions, and clean
                  visual presentation where every element serves a purpose.
                </p>
              </div>

              {/* Capabilities */}
              <div className="grid grid-cols-2 gap-8 pt-2">
                {disciplines.map((d) => (
                  <div
                    key={d.title}
                    className="space-y-2 border-t border-outline-variant pt-4"
                  >
                    <h4 className="font-label-bold uppercase text-primary">{d.title}</h4>
                    <p className="font-caption text-on-surface-variant">{d.desc}</p>
                  </div>
                ))}
              </div>

              {/* Experience */}
              <div className="space-y-6 pt-4">
                <p className="font-label-bold uppercase text-primary">Experience</p>
                <div className="border-t border-outline-variant">
                  {experience.map((exp) => (
                    <div
                      key={exp.org}
                      className="border-b border-outline-variant py-4 space-y-1"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <h4 className="font-body-md font-semibold text-primary">
                          {exp.role} — {exp.org}
                        </h4>
                        <span className="font-caption uppercase text-on-surface-variant shrink-0">
                          {exp.period}
                        </span>
                      </div>
                      <p className="font-caption text-on-surface-variant leading-relaxed">
                        {exp.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills & Certs */}
              <div className="space-y-4">
                <p className="font-label-bold uppercase text-primary">Stack &amp; Tools</p>
                <div className="space-y-3">
                  {skills.map((s) => (
                    <div
                      key={s.group}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 font-caption"
                    >
                      <span className="sm:col-span-4 uppercase font-semibold text-primary">
                        {s.group}
                      </span>
                      <span className="sm:col-span-8 text-on-surface-variant">
                        {s.items}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 font-caption text-on-surface-variant">
                  <span className="uppercase font-semibold text-primary mr-2">
                    Certifications:
                  </span>
                  {certifications.join(" · ")}
                </div>
              </div>

              <a
                href={profile.resume}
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
                  Let's build something{" "}
                  <span className="text-on-surface-variant">remarkable</span>.
                </h2>
              </div>
              <p className="font-body-lg text-on-surface-variant max-w-md">
                Open to full-stack engineering roles, data analytics collaborations,
                and freelance product or brand design projects.
              </p>
              <div className="space-y-6 pt-4">
                {[
                  {
                    icon: "mail",
                    label: profile.email,
                    href: `mailto:${profile.email}`,
                  },
                  {
                    icon: "call",
                    label: profile.phone,
                    href: `tel:${profile.phoneHref}`,
                  },
                  {
                    icon: "code",
                    label: "github.com/Biju129",
                    href: profile.github,
                    external: true,
                  },
                  {
                    icon: "work",
                    label: "linkedin.com/in/biju-krish",
                    href: profile.linkedin,
                    external: true,
                  },
                ].map((c) => (
                  <a
                    key={c.icon}
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    <div className="w-12 h-12 flex items-center justify-center border border-outline text-primary group-hover:bg-primary group-hover:text-on-primary transition-all">
                      <span className="material-symbols-outlined">{c.icon}</span>
                    </div>
                    <span className="font-label-bold uppercase text-primary border-b border-transparent group-hover:border-primary transition-all">
                      {c.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div
              className="bg-white border border-primary p-10 md:p-12"
              style={{ boxShadow: "12px 12px 0px 0px rgba(0,0,0,1)" }}
            >
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="font-label-bold uppercase text-primary block"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="w-full border-0 border-b border-outline-variant focus:border-primary focus:outline-none px-0 py-3 bg-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="font-label-bold uppercase text-primary block"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full border-0 border-b border-outline-variant focus:border-primary focus:outline-none px-0 py-3 bg-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="font-label-bold uppercase text-primary block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full border-0 border-b border-outline-variant focus:border-primary focus:outline-none px-0 py-3 bg-transparent resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-midnight-gradient text-on-primary font-label-bold uppercase py-5 hover:tracking-[0.15em] transition-all active:scale-95 cursor-pointer"
                >
                  Send Message
                </button>
                {submitted && (
                  <p className="font-caption text-on-surface-variant text-center">
                    Opening your email client to send this message to {profile.email}.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
