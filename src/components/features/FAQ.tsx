import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { FAQS, CONTACT } from "@/constants";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const { ref, isVisible } = useScrollAnimation();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#00f5ff]/4 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag mx-auto inline-flex">
            <span className="neon-dot" />
            FAQs
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Got Questions?<br />
            <span className="gradient-text">We Have Answers</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Everything you need to know about our internship programs and how to get started.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {FAQS.map(({ question, answer }, idx) => (
            <div
              key={idx}
              className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex items-start gap-4 ${
                  openIdx === idx
                    ? "bg-[#00f5ff]/5 border-[#00f5ff]/30 shadow-[0_0_20px_rgba(0,245,255,0.08)]"
                    : "bg-white/[0.025] border-white/[0.07] hover:bg-white/[0.04] hover:border-white/[0.12]"
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                  openIdx === idx ? "bg-[#00f5ff]/15 text-[#00f5ff]" : "bg-white/5 text-white/40"
                }`}>
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className={`font-semibold text-base transition-colors ${openIdx === idx ? "text-white" : "text-white/80"}`}>
                    {question}
                  </div>
                  {openIdx === idx && (
                    <div className="mt-3 text-white/55 text-sm leading-relaxed animate-fade-in">
                      {answer}
                    </div>
                  )}
                </div>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 mt-0.5 transition-all duration-300 ${
                    openIdx === idx ? "rotate-180 text-[#00f5ff]" : "text-white/30"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        {/* Still have questions? */}
        <div className={`mt-10 glass-card p-6 text-center transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-white/60 text-sm mb-3">Still have questions? We're happy to help!</p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="btn-secondary inline-flex text-sm py-2.5 px-6"
          >
            Email Us at {CONTACT.email}
          </a>
        </div>
      </div>
    </section>
  );
}
