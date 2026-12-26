
import { Mail, Code2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import logo from "../assets/images/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className=" bg-dark px-[7%] py-4 text-white">
      <div className="mx-auto max-w-350">

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <a href="#hero" className="inline-flex items-center gap-3">
              <img
                src={logo}
                alt="Dipti Mestry Logo"
                className="h-10 w-10 object-contain"
              />

              <span className="text-xl font-bold">
                Dipti Mestry
              </span>
            </a>

            <p className="mt-3 max-w-sm text-sm leading-7 text-gray-400">
              Aspiring Frontend Developer passionate about building
              responsive and user-friendly web experiences.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/dipti-mestry-03b2042a9"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-accent hover:text-accent"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="https://github.com/mestrydipti94"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-accent hover:text-accent"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="mailto:mestrydipti94@gmail.com"
              aria-label="Email"
              className="rounded-full border border-white/10 p-3 text-gray-400 transition hover:border-accent hover:text-accent"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-4 text-center sm:flex-row">

          <p className="text-sm text-gray-500">
            © {currentYear} Dipti Mestry. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-sm text-gray-500">
            Built with
            <Code2 size={16} className="text-accent" />
            React & Tailwind CSS
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
