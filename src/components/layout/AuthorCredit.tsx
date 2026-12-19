import type { ReactElement } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import { author, authorCreditSentence, authorLinkLabel, authorLinkRel, getAuthorProfile } from "@/config/author";
import { siteConfig } from "@/config/site";
import { AuthorProfileKind } from "@/data/types";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";

function ProfileGlyph({ kind, className }: { kind: AuthorProfileKind; className?: string }): ReactElement {
  switch (kind) {
    case AuthorProfileKind.GitHub:
      return <GitHubIcon className={className} />;
    case AuthorProfileKind.LinkedIn:
      return <LinkedInIcon className={className} />;
    case AuthorProfileKind.Portfolio:
      return <Globe aria-hidden className={className} />;
  }
}

/** Compact credit for the footer: name plus icon links. */
export function AuthorCredit({ className }: { className?: string }) {
  const portfolio = getAuthorProfile(AuthorProfileKind.Portfolio);
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-3 ${className ?? ""}`}>
      <p>
        Designed &amp; engineered by{" "}
        <a href={portfolio.href} target="_blank" rel={authorLinkRel(portfolio.kind)} className="link-underline font-medium text-fg-2 hover:text-brass-text">
          {author.name}
        </a>
      </p>
      <ul className="flex items-center gap-2" aria-label={`${author.name} online`}>
        {author.profiles.map((profile) => (
          <li key={profile.kind}>
            <a
              href={profile.href}
              target="_blank"
              rel={authorLinkRel(profile.kind)}
              aria-label={authorLinkLabel(profile)}
              title={profile.label}
              className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-brass-text"
            >
              <ProfileGlyph kind={profile.kind} className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Full credit section for the About page. */
export function AuthorSpotlight() {
  return (
    <section className="section" aria-labelledby="built-by-title">
      <div className="container-page">
        <Reveal className="card relative overflow-hidden p-8 sm:p-10">
          <div aria-hidden className="absolute inset-0" style={{ background: "var(--glow)" }} />
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow">Designed &amp; engineered by</p>
              <h2 id="built-by-title" className="display-md mt-4">
                {author.name}
              </h2>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-brass-text">{author.role}</p>
              <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-fg-2">
                {authorCreditSentence(`${siteConfig.name} — the product and this website —`)}
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {author.profiles.map((profile) => (
                <li key={profile.kind}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel={authorLinkRel(profile.kind)}
                    aria-label={authorLinkLabel(profile)}
                    className="group flex items-center gap-3.5 rounded-2xl border border-line bg-bg/60 px-4 py-3.5 transition-colors hover:border-line-strong"
                  >
                    <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-brass-soft text-brass-text">
                      <ProfileGlyph kind={profile.kind} className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-fg">{profile.label}</span>
                      <span className="block truncate text-xs text-muted">{profile.handle}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="ml-auto size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass-text"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
