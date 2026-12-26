import { Link } from "react-router-dom";
import { ArrowUpRight, Download } from "lucide-react";

const Button = ({
  children,
  href,
  to,
  onClick,
  variant = "primary",
  icon,
  download,
  target,
  className = "",
  type = "button",
}) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full  font-medium transition-all duration-300 active:scale-95";

  const variants = {
    primary:
      "bg-[#F69A11] text-black hover:bg-[#F69A11] px-7 py-3",

    secondary:
      "border border-[#F69A11] text-white hover:bg-[#F69A11]/10 hover:text-[#F69A11] px-7 py-3",

    outline:
      "border border-[#F69A11] text-black bg-[#F69A11] hover:border-[#F69A11] hover:text-[#F69A11]",

    card:
      "border border-gold/60 bg-black/70 px-4 py-2 text-xs text-gold backdrop-blur-md hover:bg-gold hover:text-black",
  };

  const buttonClass = `${baseStyles} ${variants[variant]} ${className}`;

  const iconElement =
    icon === "download" ? (
      <Download size={18} />
    ) : icon === "arrow" ? (
      <ArrowUpRight size={18} />
    ) : null;

  const content = (
    <>
      {children}
      {iconElement}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={buttonClass}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={buttonClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={buttonClass}>
      {content}
    </button>
  );
};

export default Button;