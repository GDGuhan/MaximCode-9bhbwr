import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { SKILLS } from "@/constants";
import { FileCode, Palette, Zap, Atom, Server, Database, Search, TrendingUp } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  FileCode, Palette, Zap, Atom, Server, Database, Search, TrendingUp,
};

function SkillBar({ name, level, color, icon, isVisible, delay }: {
  name: string; level: number; color: string; icon: string; isVisible: boolean; delay: number;
}) {
  const Icon = iconMap[icon] || FileCode;
  return (
    <div
      className={`glass-card p-5 transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: color + "20" }}>
            <Icon className="w-5 h-5" style={{ color }} />
          </div>
          <span className="text-white font-semibold text-sm">{name}</span>
        </div>
        <span className="text-xs font-bold" style={{ color }}>{level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1500 ease-out"
          style={{
            width: isVisible ? `${level}%` : "0%",
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            boxShadow: `0 0 8px ${color}66`,
            transitionDelay: `${delay + 200}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();

  const techStack = [
    { label: "HTML5", color: "#e34f26" },
    { label: "CSS3", color: "#264de4" },
    { label: "JavaScript", color: "#f7df1e" },
    { label: "React.js", color: "#61dafb" },
    { label: "Node.js", color: "#339933" },
    { label: "Express.js", color: "#ffffff" },
    { label: "MongoDB", color: "#47a248" },
    { label: "Firebase", color: "#ffca28" },
    { label: "REST APIs", color: "#00f5ff" },
    { label: "Git & GitHub", color: "#f05032" },
    { label: "Tailwind CSS", color: "#38bdf8" },
    { label: "React Native", color: "#61dafb" },
    { label: "SEO", color: "#8b5cf6" },
    { label: "Affiliate Marketing", color: "#f0abfc" },
    { label: "Google Analytics", color: "#e57373" },
    { label: "Figma / UI Design", color: "#a259ff" },
  ];

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#00f5ff]/4 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag-purple mx-auto inline-flex">
            <span className="neon-dot-purple" />
            Skills Covered
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Master the Tools<br />
            <span className="gradient-text-purple">That Industry Uses</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Our curriculum covers the complete modern tech stack — from front-end to back-end, mobile to marketing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Skill Bars */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="neon-dot" />
              Proficiency Levels
            </h3>
            {SKILLS.map(({ name, level, color, icon }, idx) => (
              <SkillBar
                key={name}
                name={name}
                level={level}
                color={color}
                icon={icon}
                isVisible={isVisible}
                delay={idx * 80}
              />
            ))}
          </div>

          {/* Tech Stack Cloud */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="neon-dot-purple" />
              Full Tech Stack
            </h3>
            <div
              className={`glass-card-purple p-8 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
            >
              <div className="flex flex-wrap gap-3">
                {techStack.map(({ label, color }) => (
                  <span
                    key={label}
                    className="px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-300 hover:scale-105 cursor-default"
                    style={{
                      backgroundColor: color + "12",
                      borderColor: color + "30",
                      color: color === "#ffffff" ? "#e2e8f0" : color,
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Learning Path */}
            <div className={`mt-6 glass-card p-6 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider text-[#00f5ff]/80">Learning Path</h4>
              <div className="space-y-3">
                {[
                  { step: "01", label: "HTML & CSS Fundamentals", color: "#00f5ff" },
                  { step: "02", label: "JavaScript & DOM", color: "#0080ff" },
                  { step: "03", label: "React Frontend", color: "#61dafb" },
                  { step: "04", label: "Node.js + MongoDB Backend", color: "#339933" },
                  { step: "05", label: "Deploy & Portfolio Building", color: "#8b5cf6" },
                ].map(({ step, label, color }) => (
                  <div key={step} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0" style={{ backgroundColor: color + "20", color }}>
                      {step}
                    </div>
                    <span className="text-white/70 text-sm">{label}</span>
                    <div className="flex-1 h-px bg-white/10" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
