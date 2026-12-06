import Link from "next/link";
import { LogOut } from "lucide-react";

import { Wordmark } from "@/components/brand/wordmark";

import { Button } from "@/components/ui/button";
import { LogoutButton } from "@/components/dashboard/logout-button";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/auth/actions";

export async function SiteHeader() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#EDE5DD] bg-crema/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="Home">
          {/* The Sipp’d wordmark, same as the app (compact enough for 375px). */}
          <Wordmark className="text-[26px] sm:text-[28px]" />
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {user ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link href="/passport">Passport</Link>
              </Button>
              {/* Mobile: icon-only logout with an accessible label.
                  Desktop/tablet: the full text+icon LogoutButton,
                  unchanged. */}
              <form action={signOut} className="sm:hidden">
                <button
                  type="submit"
                  aria-label="Log out"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-espresso/70 transition-colors hover:bg-espresso/5 hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </form>
              <div className="hidden sm:block">
                <LogoutButton />
              </div>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm" className="rounded-full">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild size="sm" className="rounded-full px-5">
                <Link href="/signup">Get started</Link>
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
