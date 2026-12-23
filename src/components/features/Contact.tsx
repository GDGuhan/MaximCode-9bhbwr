import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { CONTACT } from "@/constants";
import { Mail, MessageCircle, Send, ExternalLink, Phone, MapPin, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({ name: "", email: "", program: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => setSubmitted(true), 600);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#00f5ff]/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8b5cf6]/6 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="section-tag mx-auto inline-flex">
            <span className="neon-dot" />
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Ready to Start Your<br />
            <span className="gradient-text">Tech Journey?</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Reach out to us, apply for a program, or join our WhatsApp community — we're here to guide you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className={`lg:col-span-2 space-y-5 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            {/* Quick Contact Cards */}
            <a href={`mailto:${CONTACT.email}`} className="glass-card p-5 flex items-center gap-4 group block">
              <div className="w-12 h-12 rounded-xl bg-[#00f5ff]/10 flex items-center justify-center shadow-[0_0_15px_rgba(0,245,255,0.2)] group-hover:shadow-[0_0_25px_rgba(0,245,255,0.3)] transition-all">
                <Mail className="w-6 h-6 text-[#00f5ff]" />
              </div>
              <div>
                <div className="text-white/40 text-xs uppercase tracking-wider mb-0.5">Email Us</div>
                <div className="text-white font-semibold text-sm">{CONTACT.email}</div>
              </div>
              <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-[#00f5ff] ml-auto transition-colors" />
            </a>

            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="glass-card p-5 flex items-center gap-4 group block">
              <div className="w-12 h-12 rounded-xl bg-[#25d366]/10 flex items-center justify-center shadow-[0_0_15px_rgba(37,211,102,0.2)] group-hover:shadow-[0_0_25px_rgba(37,211,102,0.3)] transition-all">
                <MessageCircle className="w-6 h-6 text-[#25d366]" />
              </div>
              <div>
                <div className="text-white/40 text-xs uppercase tracking-wider mb-0.5">WhatsApp Community</div>
                <div className="text-white font-semibold text-sm">Join Our Group</div>
              </div>
              <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-[#25d366] ml-auto transition-colors" />
            </a>

            <a href={CONTACT.internshipForm} target="_blank" rel="noopener noreferrer" className="glass-card p-5 flex items-center gap-4 group block">
              <div className="w-12 h-12 rounded-xl bg-[#8b5cf6]/10 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.2)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.3)] transition-all">
                <Send className="w-6 h-6 text-[#a78bfa]" />
              </div>
              <div>
                <div className="text-white/40 text-xs uppercase tracking-wider mb-0.5">Internship Form</div>
                <div className="text-white font-semibold text-sm">Register via Google Form</div>
              </div>
              <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-[#a78bfa] ml-auto transition-colors" />
            </a>

            {/* Info */}
            <div className="glass-card-purple p-5 space-y-3">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider text-[#a78bfa]/80">Program Info</h4>
              {[
                { icon: Phone, text: "Mentorship sessions online" },
                { icon: MapPin, text: "Remote — Join from anywhere" },
                { icon: CheckCircle2, text: "Beginner-friendly programs" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-white/50">
                  <Icon className="w-4 h-4 text-[#a78bfa] flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full justify-center py-4 text-base block text-center"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Join WhatsApp Group Now
            </a>
          </div>

          {/* Contact Form */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <div className="glass-card p-8">
              <h3 className="text-white font-bold text-xl mb-6">Send Us a Message</h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#00f5ff]/15 flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(0,245,255,0.2)]">
                    <CheckCircle2 className="w-8 h-8 text-[#00f5ff]" />
                  </div>
                  <h4 className="text-white font-bold text-xl mb-2">Message Sent!</h4>
                  <p className="text-white/50 text-sm mb-6">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                  <a
                    href={CONTACT.internshipForm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex"
                  >
                    Also Fill the Internship Form <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">Your Name</label>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">Email Address</label>
                      <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="input-field"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">Interested Program</label>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      <option value="" style={{ background: "#0a1628" }}>Select a program...</option>
                      <option value="fullstack" style={{ background: "#0a1628" }}>Full Stack Development Internship</option>
                      <option value="web" style={{ background: "#0a1628" }}>Web Development Internship</option>
                      <option value="app" style={{ background: "#0a1628" }}>App Development Internship</option>
                      <option value="marketing" style={{ background: "#0a1628" }}>Digital Marketing Internship</option>
                      <option value="portfolio" style={{ background: "#0a1628" }}>Portfolio Development</option>
                      <option value="other" style={{ background: "#0a1628" }}>Other / General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">Your Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about yourself, your background, and what you hope to achieve..."
                      rows={4}
                      className="input-field resize-none"
                      required
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button type="submit" className="btn-primary flex-1 justify-center py-3.5">
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                    <a
                      href={CONTACT.internshipForm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex-1 justify-center py-3.5 text-center"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Apply via Google Form
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
