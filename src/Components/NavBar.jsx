import { useState } from "react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Main navigation" className="bg-gray-900/95 text-white fixed w-full top-0 left-0 border-b border-gray-800 z-50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="text-xl font-bold text-blue-400" onClick={() => setIsOpen(false)}>Jasbir Singh</a>
        <ul className="hidden md:flex gap-8">
          {links.map(([label, href]) => <li key={href}><a href={href} className="hover:text-blue-400">{label}</a></li>)}
        </ul>
        <button type="button" onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-xl" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-menu">
          <i className={isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"} aria-hidden="true" />
        </button>
      </div>
      {isOpen && (
        <ul id="mobile-menu" className="md:hidden bg-gray-800 px-6 py-4 space-y-3">
          {links.map(([label, href]) => <li key={href}><a href={href} onClick={() => setIsOpen(false)} className="block py-1 hover:text-blue-400">{label}</a></li>)}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
