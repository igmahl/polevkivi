import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { sections } from "../sections";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const allLinks = [
    { title: "Esileht", path: "/" },
    ...sections.map((s) => ({ title: s.title, path: s.path })),
  ];

  return (
    <div
      className={`fixed inset-0 z-40 transition-all duration-500 ${
        isOpen
          ? "opacity-100 visible"
          : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <div className="absolute inset-0 bg-heading/95 backdrop-blur-xl" />

      <div className="relative max-w-5xl mx-auto px-6 h-18 flex items-center justify-end">
        <button
          onClick={onClose}
          aria-label="Sulge menüü"
          className="p-2 -mr-2 rounded-lg text-white/70 hover:text-white hover:rotate-90 transition-all duration-300"
        >
          <X size={22} strokeWidth={1.8} />
        </button>
      </div>

      <nav className="relative flex flex-col items-center justify-center h-[calc(100vh-5rem)]">
        <div className="space-y-1">
          {allLinks.map((link, i) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={onClose}
                className={`${
                  isOpen ? "menu-link-in" : ""
                } block px-6 py-3 rounded-xl text-center font-display text-2xl md:text-3xl transition-all duration-300 hover:scale-105 ${
                  isActive
                    ? "text-amber-accent"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
                style={{ animationDelay: `${100 + i * 60}ms` }}
              >
                {link.title}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
