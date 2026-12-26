
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { Mail } from "lucide-react";

const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/dipti-mestry-03b2042a9",
    icon: FaLinkedin,
    color: "text-blue-500",
  },
  {
    name: "GitHub",
    url: "https://github.com/mestrydipti94",
    icon: FaGithub,
    color: "text-white",
  },
  {
    name: "Email",
    url: "mailto:mestrydipti94@gmail.com",
    icon: Mail,
    color: "text-red-500",
  },
];

const SocialLinks = () => {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-7">
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.name}
            href={social.url}
            target={social.name === "Email" ? undefined : "_blank"}
            rel={social.name === "Email" ? undefined : "noopener noreferrer"}
            className={`inline-flex items-center gap-1 text-sm transition hover:-translate-y-1 ${social.color}`}
          >
            {social.name}
            <Icon size={18} />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
