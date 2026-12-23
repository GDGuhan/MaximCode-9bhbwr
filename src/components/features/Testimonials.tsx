import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { TESTIMONIALS } from "@/constants";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="testimonials" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00f5ff]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#8b5cf6]/5 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag-purple mx-auto inline-flex">
            <span className="neon-dot-purple" />
            Student Success Stories
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Hear from Our<br />
            <span className="gradient-text-purple">Community</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Real students, real results. See how Maxim Code helped them land jobs and build their dream tech career.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map(({ name, role, avatar, rating, text }, idx) => (
            <div
              key={name}
              className={`glass-card p-8 relative transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${idx * 120}ms` }}
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-[#00f5ff]/10">
                <Quote className="w-12 h-12 fill-current" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#00f5ff] fill-[#00f5ff]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/70 text-base leading-relaxed mb-6 relative z-10">
                "{text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={avatar}
                  alt={name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#00f5ff]/30 shadow-[0_0_15px_rgba(0,245,255,0.2)]"
                />
                <div>
                  <div className="text-white font-bold text-sm">{name}</div>
                  <div className="text-[#00f5ff] text-xs font-medium">{role} — Maxim Code</div>
                </div>
                <div className="ml-auto">
                  <div className="badge text-xs">Verified</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-12 text-center transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="glass-card-purple inline-block px-8 py-4 rounded-2xl">
            <p className="text-white/70 text-sm">
              Join <span className="text-[#a78bfa] font-bold">500+ students</span> who already transformed their careers with Maxim Code
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
