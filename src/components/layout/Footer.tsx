import { Code2, Mail, MessageCircle, ExternalLink, Heart } from "lucide-react";
import { CONTACT, NAV_LINKS } from "@/constants";

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#020817] border-t border-[#00f5ff]/10 pt-16 pb-8">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[#00f5ff]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00f5ff] to-[#0080ff] flex items-center justify-center shadow-[0_0_20px_rgba(0,245,255,0.4)]">
                <Code2 className="w-5 h-5 text-[#020817]" strokeWidth={2.5} />
              </div>
              <div>
                <span className="text-xl font-black gradient-text-cyan">Maxim</span>
                <span className="text-xl font-black text-white"> Code</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-sm">
              Building future developers and digital innovators through world-class internship programs, mentorship, and hands-on project experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 text-sm text-white/60 hover:text-[#00f5ff] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#00f5ff]" />
                {CONTACT.email}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-700 font-bold mb-4 text-sm uppercase tracking-widest text-[#00f5ff]/80">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-white/50 hover:text-[#00f5ff] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00f5ff]/30 group-hover:bg-[#00f5ff] transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest text-[#8b5cf6]/80">Programs</h4>
            <ul className="space-y-3">
              {["Full Stack Internship", "Web Development", "App Development", "Digital Marketing", "Portfolio Building", "Certification"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-white/50 flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]/30" />
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="glow-divider mb-6" />

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm flex items-center gap-1.5">
            © 2024 Maxim Code. Made with <Heart className="w-3.5 h-3.5 text-[#00f5ff] fill-[#00f5ff]" /> for future developers.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/40 hover:text-[#25d366] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Community
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
