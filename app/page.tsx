import Image from "next/image";
import Link from "next/link";
import { ArrowRight, AtSign, Check, Heart, MapPin, Sparkles, Trophy, Users } from "lucide-react";

import { Wordmark } from "@/components/brand/wordmark";
import { CafeScreen, CityScreen, DiscoverScreen, NotifyCard, SharedListScreen, SipStyleBubbles } from "@/components/home/screens";
import { Phone } from "@/components/home/phone";
import { Reveal } from "@/components/marketing/reveal";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { StampBadge } from "@/components/marketing/stamp-badge";
import { APP_NAME } from "@/lib/brand";
import { cn } from "@/lib/utils";

/*
 * Homepage, refreshed Dec 6 to match the Sipp’d app: Fraunces headlines,
 * crema + espresso, soft white cards, the caramel drop, and phones that
 * show the app as it looks today (Discover, café "Picked for you", city
 * passports, shared lists).
 */

function PrimaryCta({ children, href = "/signup", className }: { children: React.ReactNode; href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-espresso px-7 text-[15px] font-semibold text-crema shadow-app transition hover:bg-[#4A2F21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-crema",
        className
      )}
    >
      {children}
    </Link>
  );
}

function SecondaryCta({ children, href = "/login", className }: { children: React.ReactNode; href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-[15px] font-semibold text-espresso shadow-app transition hover:bg-foam focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-crema",
        className
      )}
    >
      {children}
    </Link>
  );
}

function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("text-[12px] font-extrabold uppercase tracking-[0.2em] text-caramel", className)}>{children}</p>
  );
}

function Feature({
  eyebrow,
  title,
  body,
  points,
  phone,
  flip = false,
  tint = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  points: string[];
  phone: React.ReactNode;
  flip?: boolean;
  tint?: boolean;
}) {
  return (
    <section className={cn("py-20 sm:py-28", tint && "bg-foam/60")}>
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className={cn("max-w-lg", flip && "lg:order-2 lg:justify-self-start")}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-3 font-brand text-[2.25rem] font-bold leading-[1.08] tracking-[-0.01em] text-espresso sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-charcoal/70">{body}</p>
          <ul className="mt-7 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px] text-charcoal/80">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E5EDE4] text-sage">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delayMs={120} className={cn("flex justify-center", flip && "lg:order-1")}>
          {phone}
        </Reveal>
      </div>
    </section>
  );
}

const FRESH = [
  { src: "/images/hero-iced-coffee.jpg", drink: "Iced Oat Cortado", cafe: "Fern & Bloom", rating: "4.8", who: "Alex" },
  { src: "/images/drink-pumpkin-pancake-cold-brew.jpg", drink: "Pumpkin Cold Brew", cafe: "Little Owl", rating: "4.6", who: "Mario" },
  { src: "/images/drink-green-tea.jpg", drink: "Jasmine Green Tea", cafe: "Juniper Tea Bar", rating: "4.7", who: "Allie" },
  { src: "/images/log-latte-art.jpg", drink: "Honey Lavender Latte", cafe: "Common Ground", rating: "5.0", who: "Sam" },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col overflow-x-hidden bg-crema">
      <SiteHeader />

      <main className="flex-1">
        {/* ---------------- HERO ---------------- */}
        <section className="relative">
          {/* soft warm glow behind the phones */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-10%] top-[-10%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(200,159,122,0.28),rgba(250,248,244,0)_65%)]"
          />
          <div className="container relative grid items-center gap-16 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-espresso shadow-app">
                <span className="h-2 w-2 rounded-full bg-caramel" />
                Coffee &amp; tea, better with friends
              </span>
              <h1 className="mt-6 font-brand text-[3.4rem] font-extrabold leading-[0.98] tracking-[-0.025em] text-espresso sm:text-7xl lg:text-[5.5rem]">
                Log the sip.
              </h1>
              <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-charcoal/70 sm:text-xl">
                Find cafés worth the trip, know exactly what to order, and keep every cup you love. {APP_NAME} is
                your coffee life, shared with the people you sip with.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta>
                  Get started, it’s free <ArrowRight className="h-4 w-4" />
                </PrimaryCta>
                <SecondaryCta>Log in</SecondaryCta>
              </div>
              <div className="mt-9 flex items-center gap-3 text-sm text-charcoal/60">
                <span className="flex">
                  {["/images/alex-avatar.jpg", "M", "A", "S"].map((p, i) => (
                    <span
                      key={p}
                      className={cn(
                        "relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full text-xs font-bold text-espresso ring-2 ring-crema",
                        i > 0 && "-ml-2.5",
                        ["bg-foam", "bg-[#E9D6C3]", "bg-[#D9E3D6]", "bg-[#EADBCB]"][i]
                      )}
                    >
                      {p.startsWith("/") ? <Image src={p} alt="" fill sizes="32px" className="object-cover" /> : p}
                    </span>
                  ))}
                </span>
                Coffee and tea lovers logging their sips
              </div>
            </Reveal>

            <Reveal delayMs={150} className="relative mx-auto h-[640px] w-full max-w-[520px]">
              <Phone className="absolute left-0 top-10 hidden origin-bottom-left -rotate-[7deg] scale-[0.86] opacity-95 sm:block" activeTab="cafes">
                <CafeScreen />
              </Phone>
              <Phone className="absolute left-1/2 top-0 -translate-x-1/2 sm:left-auto sm:right-2 sm:translate-x-0" activeTab="discover">
                <DiscoverScreen />
              </Phone>
              <NotifyCard
                className="absolute bottom-2 left-1/2 z-10 w-[260px] -translate-x-1/2 animate-float sm:bottom-14 sm:left-0 sm:translate-x-0"
                title={
                  <>
                    <span className="font-bold">Mario</span> sipped with you
                  </>
                }
                body="Iced Honey Oat Latte · just now"
              />
              <div className="absolute left-[18%] top-0 z-10 hidden items-center gap-2 rounded-2xl bg-white/95 px-3.5 py-2.5 shadow-lift animate-float-slow sm:flex">
                <span className="text-lg leading-none text-[#D4A017]">★</span>
                <span className="text-sm font-bold text-charcoal">4.8</span>
                <span className="text-xs text-charcoal/50">from 128 sips</span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- WHAT'S INSIDE ---------------- */}
        <section className="border-y border-[#EDE5DD] bg-white/70">
          <div className="container flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-6 text-[14px] font-semibold text-espresso/80">
            {[
              [MapPin, "Café pages with what to order"],
              [Sparkles, "Picks matched to your taste"],
              [Users, "Friends, tags and shared lists"],
              [Trophy, "Stamps, city passports and leaderboards"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof MapPin;
              return (
                <span key={label as string} className="flex items-center gap-2">
                  <I className="h-4 w-4 text-caramel" /> {label as string}
                </span>
              );
            })}
          </div>
        </section>

        {/* ---------------- FEATURES ---------------- */}
        <Feature
          eyebrow="Know what to order"
          title={
            <>
              Walk in knowing
              <br />
              your order.
            </>
          }
          body="Every café gets a page with the drinks people actually rate, plus picks matched to your own Sip Style. No more staring at the menu board."
          points={[
            "“Picked for you” at every café, with a plain reason why",
            "Good-to-know details: Wi-Fi, outlets, oat milk, laptop-friendly",
            "See which friends have been, and what they ordered",
          ]}
          phone={
            <Phone activeTab="cafes">
              <CafeScreen />
            </Phone>
          }
        />

        <Feature
          tint
          flip
          eyebrow="City passports"
          title={
            <>
              Every city,
              <br />
              best cafés first.
            </>
          }
          body="Search any city to see its cafés ranked by real ratings from people who were there. Then fill in your passport, one café at a time."
          points={[
            "Fair rankings: one lucky 5★ can’t top the list",
            "Filter by what matters to you",
            "Track it: “You’ve been to 9 of 41 cafés”",
          ]}
          phone={
            <Phone activeTab="cafes">
              <CityScreen />
            </Phone>
          }
        />

        {/* ---------------- BENTO ---------------- */}
        <section className="py-20 sm:py-28">
          <div className="container">
            <Reveal className="mx-auto max-w-2xl text-center">
              <Eyebrow>Made for how you drink</Eyebrow>
              <h2 className="mt-3 font-brand text-[2.25rem] font-bold leading-[1.08] tracking-[-0.01em] text-espresso sm:text-5xl">
                Small things that make every sip count.
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              <Reveal className="rounded-[28px] bg-white p-7 shadow-app lg:col-span-2">
                <p className="font-brand text-2xl font-bold text-espresso">Your Sip Style</p>
                <p className="mt-2 max-w-md text-charcoal/65">
                  Tap what you usually order, in everyday words. {APP_NAME} learns from every drink you log and keeps your
                  picks spot on.
                </p>
                <SipStyleBubbles className="mt-6" />
              </Reveal>

              <Reveal delayMs={80} className="flex flex-col rounded-[28px] bg-espresso p-7 text-crema shadow-app">
                <p className="font-brand text-2xl font-bold text-white">Stamps to collect</p>
                <p className="mt-2 text-crema/70">New cafés, new cities, streaks and firsts. Your passport fills up as you go.</p>
                <div className="mt-auto flex items-center justify-center gap-1 pt-6">
                  <StampBadge label="FIRST SIP" rotate={-8} color="#E6CFB6" className="h-24 w-24" />
                  <StampBadge label="5 CITIES" rotate={6} color="#C89F7A" className="-ml-3 h-24 w-24" />
                  <StampBadge label="MATCHA" rotate={-3} color="#A9C2AB" className="-ml-3 h-24 w-24" />
                </div>
              </Reveal>

              <Reveal delayMs={40} className="rounded-[28px] bg-white p-7 shadow-app">
                <p className="font-brand text-2xl font-bold text-espresso">Sipped with</p>
                <p className="mt-2 text-charcoal/65">Tag the friends you were with, and @mention people in captions and comments.</p>
                <div className="mt-6 space-y-3">
                  <NotifyCard
                    className="shadow-app"
                    title={
                      <>
                        <span className="font-bold">Mario</span> sipped with you
                      </>
                    }
                    body="Iced Honey Oat Latte · Fern & Bloom"
                  />
                  <NotifyCard
                    className="shadow-app"
                    icon={
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-foam text-espresso">
                        <AtSign className="h-4 w-4" />
                      </span>
                    }
                    title={
                      <>
                        <span className="font-bold">Allie</span> mentioned you
                      </>
                    }
                    body="“@you we have to go back”"
                  />
                </div>
              </Reveal>

              <Reveal delayMs={80} className="rounded-[28px] bg-white p-7 shadow-app">
                <p className="font-brand text-2xl font-bold text-espresso">Coffee and tea</p>
                <p className="mt-2 text-charcoal/65">Lattes, cold brew, matcha, chai, jasmine green. Every drink counts the same.</p>
                <div className="relative mt-6 h-40 overflow-hidden rounded-2xl">
                  <Image src="/images/drink-green-tea.jpg" alt="A cup of green tea" fill sizes="400px" className="object-cover" />
                </div>
              </Reveal>

              <Reveal delayMs={120} className="rounded-[28px] bg-white p-7 shadow-app">
                <p className="font-brand text-2xl font-bold text-espresso">Friendly leaderboards</p>
                <p className="mt-2 text-charcoal/65">See who’s exploring the most this month, with friends or everyone.</p>
                <div className="mt-6 space-y-2">
                  {[
                    ["1", "Allie", "42 sips", "bg-[#D4A017]"],
                    ["2", "You", "37 sips", "bg-[#A7A7A7]"],
                    ["3", "Mario", "31 sips", "bg-[#B7794A]"],
                  ].map(([rank, name, sips, color]) => (
                    <div
                      key={rank}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl px-3 py-2",
                        name === "You" ? "bg-foam ring-1 ring-latte/60" : "bg-crema"
                      )}
                    >
                      <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-xs font-extrabold text-white", color)}>
                        {rank}
                      </span>
                      <span className="flex-1 text-sm font-bold text-charcoal">{name}</span>
                      <span className="text-sm text-charcoal/55">{sips}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <Feature
          tint
          eyebrow="Shared lists"
          title={
            <>
              Plan the next
              <br />
              coffee run together.
            </>
          }
          body="Make a list for a trip, date spots or the office crawl, invite friends, and build it together. Everyone can add cafés, and you’ll see who added what."
          points={[
            "Invite friends; invites land in their notifications",
            "Add any café from its page in one tap",
            "See who’s been, ratings and the latest activity",
          ]}
          phone={
            <Phone activeTab="passport">
              <SharedListScreen />
            </Phone>
          }
        />

        {/* ---------------- FRESH ON DISCOVER ---------------- */}
        <section className="py-20 sm:py-28">
          <div className="container">
            <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow>Fresh on Discover</Eyebrow>
                <h2 className="mt-3 font-brand text-[2.25rem] font-bold leading-[1.08] tracking-[-0.01em] text-espresso sm:text-5xl">
                  What people are sipping.
                </h2>
              </div>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
              {FRESH.map((post, i) => (
                <Reveal key={post.src} delayMs={i * 70}>
                  <div className="group relative aspect-[3/4] overflow-hidden rounded-[24px] shadow-app">
                    <Image
                      src={post.src}
                      alt={post.drink}
                      fill
                      sizes="(min-width: 1024px) 280px, 45vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B1A12]/75 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-charcoal shadow-app">
                      <span className="text-[#D4A017]">★</span> {post.rating}
                    </span>
                    <div className="absolute inset-x-3 bottom-3 text-white">
                      <p className="font-brand text-lg font-bold leading-tight sm:text-xl">{post.drink}</p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-white/80">
                        <MapPin className="h-3 w-3" /> {post.cafe} · {post.who}
                      </p>
                    </div>
                    <Heart className="absolute right-3 top-3 h-5 w-5 fill-white/90 text-white/90 drop-shadow" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- FINAL CTA ---------------- */}
        <section className="pb-24">
          <div className="container">
            <Reveal className="relative overflow-hidden rounded-[36px] bg-espresso px-8 py-16 text-center shadow-lift sm:px-16 sm:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(200,159,122,0.35),rgba(91,58,41,0)_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(184,116,63,0.35),rgba(91,58,41,0)_70%)]"
              />
              <Wordmark tone="light" className="relative text-5xl sm:text-6xl" />
              <p className="relative mx-auto mt-5 max-w-md font-brand text-2xl font-semibold text-crema/90 sm:text-3xl">
                Your next favorite cup is waiting.
              </p>
              <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-crema px-7 text-[15px] font-semibold text-espresso transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crema focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
                >
                  Create your account <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-crema/30 px-7 text-[15px] font-semibold text-crema transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crema"
                >
                  Log in
                </Link>
              </div>
              <p className="relative mt-6 text-sm text-crema/55">iPhone app coming soon. Use {APP_NAME} on the web today.</p>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
