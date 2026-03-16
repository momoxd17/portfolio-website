import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { socials } from "@/data/socials";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { SECTION_IDS } from "@/lib/sections";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { useState } from "react";

const iconMap: Record<string, JSX.Element> = {
  github: <Github className="h-4 w-4" />,
  linkedin: <Linkedin className="h-4 w-4" />,
  email: <Mail className="h-4 w-4" />,
  phone: <Phone className="h-4 w-4" />
};

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setError(null);
    setStatus("sending");

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
    if (!accessKey) {
      setError("Missing Web3Forms key. Add VITE_WEB3FORMS_KEY to your .env file.");
      setStatus("error");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", accessKey);
    formData.append("subject", "New message from portfolio");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = (await res.json()) as { success?: boolean; message?: string };

      if (res.ok && data?.success) {
        setStatus("sent");
        form.reset();
      } else {
        setError(data?.message ?? "Message failed to send. Please try again.");
        setStatus("error");
      }
    } catch {
      setError("Network error. Please try again.");
      setStatus("error");
    }
  };

  return (
    <section id={SECTION_IDS.contact} className="py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Contact"
          title="Let’s build something exceptional."
          subtitle="Tell me a little about your project, your product, or the experience you want to create."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="grid gap-10 lg:grid-cols-[minmax(0,7fr),minmax(0,5fr)]"
        >
          <motion.form
            variants={fadeInUp}
            onSubmit={handleSubmit}
            className="glass-soft relative overflow-hidden rounded-2xl p-6 md:p-7 space-y-5"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-fuchsia-500/10" />
            <div className="relative z-10 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1.5 text-sm">
                  <label className="text-xs text-slate-300" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500/70"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-1.5 text-sm">
                  <label className="text-xs text-slate-300" htmlFor="email" >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500/70"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="text-xs text-slate-300" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500/70 resize-none"
                  placeholder="Tell me about your project, timeline, and goals."
                />
              </div>
              <div className="flex items-center justify-between pt-2">
                <Button
                  type="submit"
                  size="lg"
                  data-cursor="interactive"
                  disabled={status === "sending"}
                >
                  {status === "idle" && "Send Message"}
                  {status === "sending" && "Sending…"}
                  {status === "sent" && "Sent ✓"}
                  {status === "error" && "Try Again"}
                </Button>
              </div>
              {status === "error" && error && (
                <p className="text-xs text-rose-300">{error}</p>
              )}
              {status === "sent" && (
                <p className="text-xs text-emerald-300">
                  Message sent successfully. I’ll get back to you soon.
                </p>
              )}
            </div>
          </motion.form>

          <motion.div
            variants={fadeInUp}
            className="space-y-4 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6 md:p-7"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-slate-300">
              Social
            </p>
            <p className="text-sm text-slate-300">
              Prefer a quick DM or email? You can also reach me directly through these
              links:
            </p>
            <div className="space-y-3">
              {socials.map((social) => (
                <button
                  key={social.id}
                  onClick={() => window.open(social.url, "_blank")}
                  data-cursor="interactive"
                  className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-sm text-slate-200 transition-colors hover:border-sky-400/80 hover:bg-slate-900"
                >
                  <span className="flex items-center gap-2">
                    <span className="h-7 w-7 rounded-full bg-slate-800/70 flex items-center justify-center text-slate-100">
                      {iconMap[social.id]}
                    </span>
                    {social.label}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Open
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

