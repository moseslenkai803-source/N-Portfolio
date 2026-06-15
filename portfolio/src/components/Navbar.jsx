import { useEffect, useState } from "react";

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sectionIds = ["home", "about", "projects", "skills", "contact"];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const currentSection = sectionIds.findLast((sectionId) => {
        const section = document.getElementById(sectionId);
        return section && section.getBoundingClientRect().top <= 130;
      });

      setActiveSection(currentSection || "home");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#home", label: "Home", id: "home" },
    { href: "#about", label: "About", id: "about" },
    { href: "#projects", label: "Projects", id: "projects" },
    { href: "#skills", label: "Skills", id: "skills" },
    { href: "#contact", label: "Contact", id: "contact" },
  ];

  return (
    <nav className={`navbar${isScrolled ? " navbar-scrolled" : ""}`}>
      <a className="logo" href="#home">Moses.dev</a>
      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              className={activeSection === item.id ? "active" : ""}
              href={item.href}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
