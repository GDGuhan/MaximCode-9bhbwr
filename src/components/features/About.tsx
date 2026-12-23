import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useCounter } from "@/hooks/useCounter";
import { STATS } from "@/constants";
import { Target, Eye, Rocket, GraduationCap } from "lucide-react";

function CounterStat({ value, suffix, label, isActive }: { value: number; suffix: string; label: string; isActive: boolean }) {
  const count = useCounter(value, 2000, isActive);

  return (
    <div className="text-center glass-card p-6">
      <div className="text-4xl lg:text-5xl font-black gradient-text-cyan mb-1">
        {count}{suffix}
      </div>
      <div className="text-white/50 text-sm font-medium">{label}</div>
    </div>
  );
}

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00f5ff]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#8b5cf6]/5 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag mx-auto inline-flex">
            <span className="neon-dot" />
            About Maxim Code
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Empowering the Next Generation<br />
            <span className="gradient-text">of Tech Talent</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            We are a student-first tech company dedicated to bridging the gap between education and industry through real-world internships and mentorship.
          </p>
        </div>

        {/* Mission/Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: Target,
              color: "cyan",
              title: "Our Mission",
              text: "To provide hands-on, industry-relevant training that prepares students for real tech careers through live project experience.",
            },
            {
              icon: Eye,
              color: "purple",
              title: "Our Vision",
              text: "To become the most trusted internship platform, producing skilled developers and digital marketers ready to lead the industry.",
            },
            {
              icon: Rocket,
              color: "cyan",
              title: "Career Growth",
              text: "We support every student with mentorship, portfolio building, LinkedIn optimization, and job referrals after program completion.",
            },
            {
              icon: GraduationCap,
              color: "purple",
              title: "Student Power",
              text: "We believe every student has potential. Our beginner-friendly programs make tech education accessible to everyone, regardless of background.",
            },
          ].map(({ icon: Icon, color, title, text }, idx) => (
            <div
              key={title}
              className={`${color === "cyan" ? "glass-card" : "glass-card-purple"} p-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                color === "cyan"
                  ? "bg-[#00f5ff]/10 shadow-[0_0_15px_rgba(0,245,255,0.2)]"
                  : "bg-[#8b5cf6]/10 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
              }`}>
                <Icon className={`w-6 h-6 ${color === "cyan" ? "text-[#00f5ff]" : "text-[#8b5cf6]"}`} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* Animated Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(({ value, suffix, label }) => (
            <CounterStat key={label} value={value} suffix={suffix} label={label} isActive={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
