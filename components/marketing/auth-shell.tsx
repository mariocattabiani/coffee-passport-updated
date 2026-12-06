import { APP_NAME } from '@/lib/brand';
import Link from "next/link";

import { Wordmark } from "@/components/brand/wordmark";

import { PassportStamp } from "@/components/marketing/passport-stamp";

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="flex min-h-screen">
      {/* Brand panel — hidden on small screens to keep the form front and
          center on mobile, per the design system's mobile-first principle. */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-espresso p-12 lg:flex">
        <Link href="/" className="flex items-center" aria-label="Home">
          <Wordmark tone="light" className="text-[32px]" />
        </Link>

        <div className="flex flex-col items-start gap-6">
          <PassportStamp className="[&_svg_circle]:stroke-crema [&_svg_path]:stroke-crema [&_svg_text]:fill-crema" />
          <p className="max-w-sm font-brand text-4xl font-bold leading-snug text-crema">
            Log the sip.
          </p>
          <p className="max-w-sm text-sm text-crema/60">
            Every cup you log becomes part of your coffee journey, and helps
            the people around you order better too.
          </p>
        </div>

        <p className="text-xs text-crema/40">
          &copy; {new Date().getFullYear()} {APP_NAME}
        </p>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-col items-center justify-center px-6 py-16 lg:w-1/2">
        <div className="w-full max-w-sm">
          <Link href="/" className="mb-8 flex items-center lg:hidden" aria-label="Home">
            <Wordmark className="text-[30px]" />
          </Link>

          <h1 className="font-heading text-2xl font-semibold text-espresso">
            {title}
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">{subtitle}</p>

          <div className="mt-8">{children}</div>

          <div className="mt-6 text-center text-sm text-charcoal/60">
            {footer}
          </div>
        </div>
      </div>
    </div>
  );
}
