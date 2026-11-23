import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { QrCode, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { LEGAL } from "@/lib/legal";
import { createClient } from "@/lib/supabase/server";

// Where QR codes and invite links point: /u/<username>.
// Signed in → their profile. Signed out → an invite page.

const USERNAME = /^[A-Za-z0-9_.]{3,20}$/;

type Props = { params: Promise<{ username: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const safe = USERNAME.test(username) ? username : "a friend";
  return {
    title: `Add @${safe} on ${LEGAL.appName}`,
    description: `@${safe} invited you to ${LEGAL.appName}: log your coffees, find great cafés and see what friends are drinking.`,
    robots: { index: false, follow: false },
  };
}

export default async function InvitePage({ params }: Props) {
  const { username: raw } = await params;
  let username: string;
  try {
    username = decodeURIComponent(raw);
  } catch {
    notFound();
  }
  if (!USERNAME.test(username)) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect(`/users/${encodeURIComponent(username)}`);
  }

  return (
    <div className="flex min-h-screen flex-col bg-crema">
      <SiteHeader />
      <main className="container flex flex-1 items-center justify-center py-14">
        <div className="w-full max-w-md rounded-3xl border border-border/70 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-espresso/10">
            <QrCode className="h-7 w-7 text-espresso" />
          </div>
          <h1 className="mt-5 font-heading text-2xl font-bold text-espresso">
            @{username} invited you to {LEGAL.appName}
          </h1>
          <p className="mt-3 text-[15px] leading-6 text-charcoal/70">
            Log every coffee, find great cafés, and see what your friends are drinking. Create an account,
            then add @{username} as a friend.
          </p>

          <div className="mt-7 space-y-3">
            <Button asChild className="w-full">
              <Link href="/signup">Create a free account</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/login">I already have an account</Link>
            </Button>
          </div>

          <div className="mt-7 rounded-2xl bg-crema p-4 text-left">
            <div className="flex items-start gap-3">
              <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-espresso/70" />
              <p className="text-sm leading-6 text-charcoal/70">
                Have the iPhone app?{" "}
                <a href={`coffeepassportmobile://u/${encodeURIComponent(username)}`} className="font-medium text-espresso underline">
                  Open @{username} in the app
                </a>
                . The app is coming soon to the App Store.
              </p>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
