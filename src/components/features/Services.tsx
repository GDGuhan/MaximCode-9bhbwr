import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { SERVICES } from "@/constants";
import { Code2, Globe, Smartphone, TrendingUp, FolderCode, Award, ArrowRight } from "lucide-react";
import { CONTACT } from "@/constants";

const iconMap: Record<string, React.ElementType> = {
  Code2, Globe, Smartphone, TrendingUp, FolderCode, Award,
};

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#8b5cf6]/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag-purple mx-auto inline-flex">
            <span className="neon-dot-purple" />
            What We Offer
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Services That<br />
            <span className="gradient-text-purple">Drive Your Growth</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            From beginner-friendly programs to advanced tech stacks — we have everything you need to build a world-class developer career.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ icon, title, description, color, badge }, idx) => {
            const Icon = iconMap[icon] || Code2;
            return (
              <div
                key={title}
                className={`${color === "cyan" ? "glass-card" : "glass-card-purple"} p-7 relative shine-effect group transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                {badge && (
                  <div className={`absolute top-4 right-4 ${color === "cyan" ? "badge" : "badge-purple"}`}>
                    {badge}
                  </div>
                )}

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${
                  color === "cyan"
                    ? "bg-gradient-to-br from-[#00f5ff]/20 to-[#0080ff]/10 shadow-[0_0_20px_rgba(0,245,255,0.2)]"
                    : "bg-gradient-to-br from-[#8b5cf6]/20 to-[#f0abfc]/10 shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                }`}>
                  <Icon className={`w-7 h-7 ${color === "cyan" ? "text-[#00f5ff]" : "text-[#a78bfa]"}`} />
                </div>

                <h3 className="text-white font-bold text-xl mb-3">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5">{description}</p>

                <div className={`flex items-center gap-2 text-sm font-semibold ${color === "cyan" ? "text-[#00f5ff]" : "text-[#a78bfa]"} opacity-0 group-hover:opacity-100 transition-opacity`}>
                  Learn More <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className={`mt-12 glass-card p-8 flex flex-col sm:flex-row items-center justify-between gap-6 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <h3 className="text-white font-bold text-xl mb-1">Ready to start your journey?</h3>
            <p className="text-white/50 text-sm">Join hundreds of students who already launched their tech career with Maxim Code.</p>
          </div>
          <a
            href={CONTACT.internshipForm}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary whitespace-nowrap"
          >
            Apply Now <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
