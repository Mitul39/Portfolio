"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, ArrowUpRight, Send } from "lucide-react";
import Reveal from "./Reveal";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 lg:py-28 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="flex items-end gap-5 pb-8 mb-14 border-b border-border">
          <span className="section-numeral">05</span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium mb-1">
              Contact
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-fg">
              Get in Touch
            </h2>
          </div>
        </Reveal>

        <Reveal className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-between">
            <div>
              <p className="font-heading text-xl sm:text-2xl font-semibold tracking-tight text-fg mb-4">
                Seeking Software Development roles to build scalable, impactful
                applications.
              </p>
              <p className="text-sm text-fg-muted leading-[1.7] mb-8">
                Available for software engineering internships, full-time roles,
                and technical collaborations. Reach out directly via email or
                phone.
              </p>

              <div className="border-t border-border divide-y divide-border">
                <a
                  href="mailto:mistry.mitul1@gmail.com"
                  className="py-4 flex items-center gap-3.5 group"
                >
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                      Email
                    </p>
                    <p className="text-sm font-medium text-fg group-hover:text-accent transition-colors">
                      mistry.mitul1@gmail.com
                    </p>
                  </div>
                </a>

                <div className="py-4 flex items-center gap-3.5">
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-fg">
                      +91 7984734745
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-center gap-3.5">
                  <MapPin className="w-4 h-4 text-accent shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                      Location
                    </p>
                    <p className="text-sm font-medium text-fg">
                      Nadiad, Gujarat, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 mt-2 border-t border-border flex items-center gap-5">
              <a
                href="https://github.com/Mitul39"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono font-medium text-fg hover:text-accent transition-colors group"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/mitul-mistry-560598284/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono font-medium text-fg hover:text-accent transition-colors group"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 min-w-0">
            <form
              onSubmit={handleSubmit}
              className="editorial-card p-6 sm:p-8 space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-fg-muted mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, name: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-md bg-canvas border border-border text-sm text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent transition-colors"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-fg-muted mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, email: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-md bg-canvas border border-border text-sm text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-wider text-fg-muted mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Software engineering opportunity"
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState((p) => ({ ...p, subject: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-md bg-canvas border border-border text-sm text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent transition-colors"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-fg-muted mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  placeholder="Write your message..."
                  rows={4}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((p) => ({ ...p, message: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-md bg-canvas border border-border text-sm text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent transition-colors resize-none"
                  required
                />
              </div>

              <button type="submit" className="btn-editorial-primary w-full">
                {sent ? (
                  <span>Message recorded</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
