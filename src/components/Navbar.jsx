
import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import Button from "../components/Button";
import logo from "../assets/images/logo.png";

const navLinks = [
  { name: "Home", id: "hero" },
  { name: "About", id: "about" },
  { name: "Projects", id: "project" },
  { name: "Skills", id: "skills" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) =>
        document.getElementById(link.id)
      );

      let currentSection = "hero";

      sections.forEach((section) => {
        if (section && window.scrollY >= section.offsetTop - 150) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavigation = (id) => {
    setActiveSection(id);
    setMenuOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav className="fixed left-0 top-0 z-50 w-full bg-black/70 px-[7%] backdrop-blur-xl">

      <div className="relative mx-auto flex h-16 max-w-375 items-center justify-between">

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="text-white md:hidden"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

        <Button
  href="/resume.pdf"
  download="Dipti-Mestry-Resume.pdf"
  variant="outline"
          icon="download"
className="px-8 py-2 text-sm">
  Resume
</Button>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 lg:gap-14 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavigation(link.id)}
              className={`relative py-2 text-sm font-medium transition ${
                activeSection === link.id
                  ? "text-accent"
                  : "text-gray-300 hover:text-accent"
              }`}
            >
              {link.name}

              {activeSection === link.id && (
                <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-accent" />
              )}
            </button>
          ))}
        </div>

       <a
          href="#hero"
          onClick={(event) => {
            event.preventDefault();
            handleNavigation("hero");
          }}
          className="ml-auto flex items-center"
        >
          <img
            src={logo}
            alt="Dipti Mestry Logo"
            className="h-12 w-12 object-contain"
          />
        </a>

      </div>

      {menuOpen && (
        <div className="border-t border-white/10 py-5 md:hidden">
          <div className="flex flex-col gap-2">

            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavigation(link.id)}
                className={`rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                  activeSection === link.id
                    ? "bg-accent/10 text-accent"
                    : "text-gray-300 hover:bg-white/5"
                }`}
              >
                {link.name}
              </button>
            ))}

            <a
              href="/resume.pdf"
              download
              onClick={() => setMenuOpen(false)}
              className="mx-4 mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-gold px-5 py-3 text-sm font-medium text-gold transition hover:bg-gold hover:text-black"
            >
              <Download size={17} />
              Download Resume
            </a>

          </div>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
