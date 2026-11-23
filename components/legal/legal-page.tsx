import Link from "next/link";
import type { ReactNode } from "react";

import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { LEGAL } from "@/lib/legal";

export type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

/** Shared layout for Terms, Privacy and Support: title, contents, sections. */
export function LegalPage({
  title,
  intro,
  sections,
  showUpdated = true,
}: {
  title: string;
  intro?: ReactNode;
  sections: LegalSection[];
  showUpdated?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-crema">
      <SiteHeader />
      <main className="container flex-1 py-10 sm:py-14">
        <article className="mx-auto max-w-3xl">
          <h1 className="font-heading text-3xl font-bold text-espresso sm:text-4xl">{title}</h1>
          {showUpdated ? (
            <p className="mt-2 text-sm text-charcoal/60">Last updated: {LEGAL.lastUpdated}</p>
          ) : null}
          {intro ? <div className="mt-6 space-y-4 text-[15px] leading-7 text-charcoal/80">{intro}</div> : null}

          {sections.length > 3 ? (
            <nav
              aria-label="Contents"
              className="mt-8 rounded-2xl border border-border/70 bg-white p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">Contents</p>
              <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="text-espresso hover:underline">
                      {index + 1}. {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="mt-10 space-y-10">
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-heading text-xl font-semibold text-espresso">
                  {sections.length > 3 ? `${index + 1}. ` : ""}
                  {section.title}
                </h2>
                <div className="mt-3 space-y-4 text-[15px] leading-7 text-charcoal/80">{section.body}</div>
              </section>
            ))}
          </div>

          <p className="mt-14 border-t border-border/70 pt-6 text-sm text-charcoal/60">
            Questions? Email{" "}
            <a href={`mailto:${LEGAL.supportEmail}`} className="text-espresso underline">
              {LEGAL.supportEmail}
            </a>{" "}
            or visit{" "}
            <Link href="/support" className="text-espresso underline">
              Support
            </Link>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6 marker:text-latte">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

/** For the all-caps clauses (disclaimers, liability) that must be conspicuous. */
export function Conspicuous({ children }: { children: ReactNode }) {
  return <p className="font-semibold uppercase tracking-wide text-charcoal">{children}</p>;
}
