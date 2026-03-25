import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";

interface HeaderProps {
  onMenuOpen: () => void;
}

export default function Header({ onMenuOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-18 flex items-center justify-between">
        <Link
          to="/"
          className={`font-display text-xl font-semibold transition-colors duration-300 ${
            scrolled ? "text-heading" : "text-heading"
          }`}
        >
          Põlevkivi
        </Link>
        <button
          onClick={onMenuOpen}
          aria-label="Ava menüü"
          className="p-2 -mr-2 rounded-lg text-heading hover:text-amber-accent hover:bg-amber-glow transition-all duration-200"
        >
          <Menu size={22} strokeWidth={1.8} />
        </button>
      </div>
    </header>
  );
}
