
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Button from "../components/Button";

import {
  Mail,
  MapPin,
  Download,
  ArrowUpRight,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    label: "Email Address",
    value: "mestrydipti94@gmail.com",
    link: "mailto:mestrydipti94@gmail.com",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Connect with me",
    link: "https://www.linkedin.com/in/dipti-mestry-03b2042a9",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "View my projects",
    link: "https://github.com/mestrydipti94",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Maharashtra, India",
    link: null,
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-linear-to-br from-project/70 to-[#111]/80 px-[7%] py-14 text-white"
    >
      <div className="mx-auto grid max-w-350 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <p className="mb-2 text-sm font-semibold tracking-[0.3em] text-accent">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            LET'S WORK
            <br />
            <span className="text-accent">TOGETHER.</span>
          </h2>

          <p className="mt-3 max-w-xl leading-8 text-gray-400">
            Have an opportunity or a project in mind? I'd love to
            connect and discuss how we can work together.
          </p>

          <div className="mt-4">

            <h3 className="mb-4 text-2xl font-bold sm:text-3xl">
              Let's start a conversation.
            </h3>

            <p className="mb-5 max-w-xl leading-8 text-gray-400">
              I'm currently looking for frontend developer
              internships and opportunities where I can learn,
              contribute, and grow as a developer.
            </p>

            <Button
  href="mailto:your-email@gmail.com"
  variant="primary"
>
  Say Hello
</Button>

            <div className="mt-8 border-t border-white/10 pt-7">

              <p className="mb-3 text-sm text-gray-400">
                Current Availability
              </p>

              <div className="flex flex-wrap items-center gap-3">

                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />
                </span>

                <span className="font-medium text-green-400">
                  Open to Frontend Developer Internships
                </span>

              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full rounded-2xl border border-white/10 bg-[#101010] p-6 shadow-xl sm:p-8"
        >

          <div className="mb-6">

            <p className="mb-3 text-[10px] font-semibold tracking-[0.3em] text-gold">
              LET'S CONNECT
            </p>

            <h3 className="font-serif text-2xl font-bold text-white">
              Contact Details.
            </h3>

          </div>

          <div className="space-y-1">

            {contactDetails.map((item) => {
              const Icon = item.icon;

              const content = (
                <div className="flex items-center gap-4 py-4 transition">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/5 bg-[#171717] text-gold transition group-hover:border-gold/30 group-hover:bg-gold/10">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="mb-1 text-xs font-semibold text-gray-200">
                      {item.label}
                    </p>

                    <p className="break-all text-xs text-gray-400 transition group-hover:text-gold">
                      {item.value}
                    </p>

                  </div>

                  {item.link && (
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-gray-600 transition group-hover:text-gold"
                    />
                  )}

                </div>
              );

              return (
                <div
                  key={item.label}
                  className="group border-b border-white/5 last:border-0"
                >
                  {item.link ? (
                    <a
                      href={item.link}
                      target={
                        item.link.startsWith("mailto:")
                          ? undefined
                          : "_blank"
                      }
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </div>
              );
            })}

          </div>

          <a
            href="/resume.pdf"
            download
            className="mt-5 flex items-center justify-between rounded-xl border border-gold/30 bg-gold/5 p-4 transition hover:border-gold hover:bg-gold/10"
          >

            <div className="flex items-center gap-3">

              <Download size={19} className="text-gold" />

              <div>
                <p className="text-sm font-semibold text-white">
                  Download Resume
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  View my professional profile
                </p>
              </div>

            </div>

            <ArrowUpRight size={19} className="text-gold" />

          </a>

        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
