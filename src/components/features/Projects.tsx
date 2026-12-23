import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { PROJECTS } from "@/constants";
import { ExternalLink, User } from "lucide-react";

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#8b5cf6]/4 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag mx-auto inline-flex">
            <span className="neon-dot" />
            Student Projects
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Built by Our<br />
            <span className="gradient-text">Intern Community</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Real projects built during internships — these live in student portfolios and impress recruiters.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map(({ title, description, tags, color, image, student }, idx) => (
            <div
              key={title}
              className={`group overflow-hidden rounded-2xl border transition-all duration-700 hover:-translate-y-2 ${
                color === "cyan"
                  ? "border-[#00f5ff]/15 hover:border-[#00f5ff]/40 hover:shadow-[0_0_30px_rgba(0,245,255,0.12)]"
                  : "border-[#8b5cf6]/15 hover:border-[#8b5cf6]/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.12)]"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{
                background: "rgba(255,255,255,0.03)",
                transitionDelay: `${idx * 80}ms`,
              }}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/20 to-transparent" />
                <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2 py-0.5 rounded text-xs font-semibold ${
                        color === "cyan"
                          ? "bg-[#00f5ff]/20 text-[#00f5ff] border border-[#00f5ff]/30"
                          : "bg-[#8b5cf6]/20 text-[#a78bfa] border border-[#8b5cf6]/30"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#00f5ff] transition-colors">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">{description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-white/30">
                    <User className="w-3.5 h-3.5" />
                    {student}
                  </div>
                  <button className={`flex items-center gap-1 text-xs font-semibold ${color === "cyan" ? "text-[#00f5ff]" : "text-[#a78bfa]"} opacity-0 group-hover:opacity-100 transition-opacity`}>
                    View Project <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`mt-12 text-center transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-white/40 text-sm mb-4">Want to build projects like these? Join our internship program.</p>
          <a
            href="https://forms.gle/VCojoaBYYmQ9SnUj6"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex"
          >
            Start Building Today <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
