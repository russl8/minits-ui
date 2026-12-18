import { AUTHOR_URL } from "./lib/links";

export default function Footer() {
  return (
    <footer className="px-4 py-2 border-t border-line text-xs text-muted">
      by{" "}
      <a
        href={AUTHOR_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-foreground"
      >
        @russl8
      </a>
    </footer>
  );
}
