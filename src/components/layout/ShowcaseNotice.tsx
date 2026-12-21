import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";
import { showcaseNotice } from "@/data/showcase-notice";

/**
 * Says what this site is, just below the fixed header. It sits in the top
 * padding every page hero already leaves for the header, so no layout moves,
 * and it scrolls away with the page.
 */
export function ShowcaseNotice() {
  return (
    <aside aria-label="About this website" className="absolute inset-x-0 top-[4.25rem] z-10">
      <div className="container-page">
        <p className="flex items-center justify-center gap-2 border-b border-line py-2 text-center text-xs text-fg-2">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brass-soft px-2 py-0.5 font-semibold text-brass-text">
            <Eye aria-hidden className="size-3" />
            {showcaseNotice.label}
          </span>
          <span className="hidden lg:inline">{showcaseNotice.short}</span>
          <span className="lg:hidden">{showcaseNotice.compact}</span>
          <Link href="/modules" className="hidden shrink-0 items-center gap-1 font-semibold text-brass-text underline-offset-4 hover:underline sm:inline-flex">
            See the modules
            <ArrowRight aria-hidden className="size-3.5" />
          </Link>
        </p>
      </div>
    </aside>
  );
}
