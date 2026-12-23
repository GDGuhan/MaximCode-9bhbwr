import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { INTERNSHIPS, CONTACT } from "@/constants";
import { Code2, Globe, Smartphone, TrendingUp, Clock, BarChart2, CheckCircle2, ExternalLink } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Code2, Globe, Smartphone, TrendingUp,
};

export default function Internships() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="internships" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#00f5ff]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8b5cf6]/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag mx-auto inline-flex">
            <span className="neon-dot" />
            Internship Programs
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Launch Your Career with<br />
            <span className="gradient-text">Real-World Experience</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Beginner-friendly to intermediate programs. Learn, build, and earn a certificate that employers recognize.
          </p>
        </div>

        {/* Internship Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {INTERNSHIPS.map(({ title, duration, skills, level, color, icon, description }, idx) => {
            const Icon = iconMap[icon] || Code2;
            return (
              <div
                key={title}
                className={`${color === "cyan" ? "glass-card" : "glass-card-purple"} p-8 group transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${idx * 120}ms` }}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                    color === "cyan"
                      ? "bg-[#00f5ff]/10 shadow-[0_0_20px_rgba(0,245,255,0.2)]"
                      : "bg-[#8b5cf6]/10 shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                  }`}>
                    <Icon className={`w-7 h-7 ${color === "cyan" ? "text-[#00f5ff]" : "text-[#a78bfa]"}`} />
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className={`flex items-center gap-1.5 text-xs font-semibold ${color === "cyan" ? "text-[#00f5ff]" : "text-[#a78bfa]"}`}>
                      <Clock className="w-3.5 h-3.5" />
                      {duration}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-white/40">
                      <BarChart2 className="w-3.5 h-3.5" />
                      {level}
                    </div>
                  </div>
                </div>

                <h3 className="text-white font-black text-2xl mb-3">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{description}</p>

                {/* Skills */}
                <div className="mb-6">
                  <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Skills Covered</p>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          color === "cyan"
                            ? "bg-[#00f5ff]/10 text-[#00f5ff] border border-[#00f5ff]/20"
                            : "bg-[#8b5cf6]/10 text-[#a78bfa] border border-[#8b5cf6]/20"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Includes */}
                <div className="flex flex-wrap gap-4 mb-6">
                  {["Live Projects", "Certificate", "Mentorship"].map((item) => (
                    <div key={item} className="flex items-center gap-1.5 text-xs text-white/50">
                      <CheckCircle2 className={`w-3.5 h-3.5 ${color === "cyan" ? "text-[#00f5ff]" : "text-[#a78bfa]"}`} />
                      {item}
                    </div>
                  ))}
                </div>

                <a
                  href={CONTACT.internshipForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={color === "cyan" ? "btn-primary w-full justify-center" : "btn-secondary w-full justify-center"}
                  style={color === "purple" ? { borderColor: "rgba(139,92,246,0.5)", color: "#a78bfa" } : {}}
                >
                  Apply for This Program
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Certificate Preview Banner */}
        <div className={`relative overflow-hidden glass-card p-8 text-center transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-[#00f5ff]/5 via-[#8b5cf6]/5 to-[#00f5ff]/5" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-[#00f5ff]/10 border border-[#00f5ff]/20 rounded-full px-4 py-2 text-xs font-semibold text-[#00f5ff] mb-4">
              🏆 Certificate Preview
            </div>
            <div className="max-w-md mx-auto border-2 border-[#00f5ff]/30 rounded-2xl p-6 bg-gradient-to-br from-[#020817] to-[#0a1628] shadow-[0_0_40px_rgba(0,245,255,0.1)]">
              <div className="text-xs uppercase tracking-widest text-[#00f5ff]/60 mb-2">Certificate of Completion</div>
              <div className="w-16 h-1 bg-gradient-to-r from-[#00f5ff] to-[#8b5cf6] mx-auto rounded mb-4" />
              <div className="text-white font-black text-xl mb-1">Maxim Code</div>
              <div className="text-white/40 text-xs mb-3">Hereby certifies that</div>
              <div className="text-[#00f5ff] font-bold text-lg mb-1 italic">Your Name Here</div>
              <div className="text-white/40 text-xs mb-3">has successfully completed the</div>
              <div className="text-white font-bold text-sm mb-4">Full Stack Development Internship</div>
              <div className="flex justify-between text-xs text-white/30">
                <span>ID: MC-2024-001</span>
                <span>Verified ✓</span>
              </div>
            </div>
            <p className="text-white/40 text-sm mt-4">Shareable on LinkedIn · Recognized by employers · Unique verification ID</p>
          </div>
        </div>
      </div>
    </section>
  );
}
