import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", id: "hero" },
    { name: "Benefits", id: "benefits" },
    { name: "Services", id: "services" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <img
          src="https://images03.nicepagecdn.com/c461c07a441a5d220e8feb1a/5efce3688b475c0cbd90a8c8/bc8c8a15-0879-45b1-9fbf-9949c41fc17e.png"
          className="h-10"
        />

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 font-semibold">
          {links.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="hover:text-blue-600"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow">
          {links.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="block px-6 py-4 border-b"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
