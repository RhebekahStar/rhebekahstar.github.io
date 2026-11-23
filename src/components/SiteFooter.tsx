import { site } from "@/data/site";

/** One line, the same on every page. */
export default function SiteFooter() {
  return (
    <footer className="frame">
      <p className="border-t border-rule py-6 text-sm text-ink-soft">{site.footer}</p>
    </footer>
  );
}
