import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { sections } from "../sections";

interface PageNavProps {
  currentPath: string;
}

export default function PageNav({ currentPath }: PageNavProps) {
  const currentIndex = sections.findIndex((s) => s.path === currentPath);
  const prev = currentIndex > 0 ? sections[currentIndex - 1] : null;
  const next =
    currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null;

  return (
    <nav className="mt-20 grid grid-cols-1 sm:grid-cols-2 gap-4">
      {prev ? (
        <Link
          to={prev.path}
          className="lift group flex items-center gap-4 p-5 rounded-2xl border border-border bg-white hover:border-amber-accent/30 hover:shadow-lg hover:shadow-amber-accent/5"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface group-hover:bg-amber-light transition-colors duration-300">
            <ArrowLeft
              size={18}
              className="text-muted group-hover:text-amber-accent transition-all duration-300 group-hover:-translate-x-0.5"
            />
          </div>
          <div>
            <span className="text-xs text-muted block">Eelmine</span>
            <span className="font-display font-semibold text-heading group-hover:text-amber-accent transition-colors">
              {prev.title}
            </span>
          </div>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          to={next.path}
          className="lift group flex items-center justify-end gap-4 p-5 rounded-2xl border border-border bg-white hover:border-amber-accent/30 hover:shadow-lg hover:shadow-amber-accent/5 text-right"
        >
          <div>
            <span className="text-xs text-muted block">Järgmine</span>
            <span className="font-display font-semibold text-heading group-hover:text-amber-accent transition-colors">
              {next.title}
            </span>
          </div>
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface group-hover:bg-amber-light transition-colors duration-300">
            <ArrowRight
              size={18}
              className="arrow-nudge text-muted group-hover:text-amber-accent transition-colors"
            />
          </div>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
