import { APP_NAME, BRAND } from '@/lib/brand';
import Link from "next/link";

import { Wordmark } from "@/components/brand/wordmark";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-crema">
      <div className="container flex flex-col items-center gap-4 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
          <Wordmark className="text-2xl" />
          <span className="text-sm text-charcoal/60">
            {APP_NAME} is a product of {BRAND.companyName}. &copy; {new Date().getFullYear()}
          </span>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-charcoal/60">
          <Link href="/login" className="hover:text-espresso">
            Log in
          </Link>
          <Link href="/signup" className="hover:text-espresso">
            Sign up
          </Link>
          <Link href="/terms" className="hover:text-espresso">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-espresso">
            Privacy
          </Link>
          <Link href="/support" className="hover:text-espresso">
            Support
          </Link>
        </nav>
      </div>
    </footer>
  );
}
