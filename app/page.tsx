import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";

import { Wordmark } from "@/components/brand/wordmark";
import { PEOPLE, PEOPLE_ROW } from "@/components/home/people";
import { Phone } from "@/components/home/phone";
import { Avatar, CafeScreen, CityScreen, DiscoverScreen, NotifyCard, ProfileScreen, SharedListScreen, SipStyleBubbles } from "@/components/home/screens";
import { Reveal } from "@/components/marketing/reveal";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { StampBadge } from "@/components/marketing/stamp-badge";
import { APP_NAME } from "@/lib/brand";
import { cn } from "@/lib/utils";

/*
 * Homepage (Dec 6, v2): one continuous page instead of stacked blocks.
 * - No full-width colored bands; soft warm glows drift down the page.
 * - A moving strip of real sips (photos from the app, used with
 *   permission) links the hero to the features.
 * - Features read as a numbered story along a dotted line on desktop,
 *   each phone framed by a real photo so the page has no empty columns.
 * - The page wrapper clips sideways overflow with `overflow-x-clip`
 *   (not `hidden`), which keeps the header sticky on phones.
 */

type Sip = { src: string; drink: string; cafe: string; rating: string; position?: string };

/** The moving strip under the hero (each photo used once on the page). */
const STRIP: Sip[] = [
  { src: "/images/sips/two-iced-lattes.jpg", drink: "Iced Honey Oat Latte", cafe: "Fern & Bloom", rating: "4.8", position: "50% 70%" },
  { src: "/images/sips/street-iced-latte.jpg", drink: "Iced Oat Latte", cafe: "Common Ground", rating: "4.8", position: "50% 35%" },
  { src: "/images/sips/tea-and-iced.jpg", drink: "Earl Grey + Iced Americano", cafe: "Juniper", rating: "4.6", position: "50% 45%" },
  { src: "/images/sips/bagel-caramel-latte.jpg", drink: "Iced Caramel Latte", cafe: "Little Owl", rating: "4.7" },
  { src: "/images/sips/geaux-vols-lobby.jpg", drink: "Game-day hot chai", cafe: "Knoxville, TN", rating: "4.7", position: "50% 60%" },
  { src: "/images/sips/surf-cafe.jpg", drink: "Saturday corner seat", cafe: "Swell Coffee", rating: "4.9" },
];

/** Photos tucked behind the phones in the story chapters. */
const CHAPTER_PHOTOS: Record<"one" | "two" | "three", Sip> = {
  one: { src: "/images/sips/good-ground-iced-tea.jpg", drink: "Iced peach tea", cafe: "Good Ground", rating: "4.6", position: "40% 75%" },
  two: { src: "/images/sips/bagel-sandwiches.jpg", drink: "Bagels + iced latte", cafe: "Buffalo & Bergen", rating: "4.8", position: "50% 55%" },
  three: { src: "/images/hero-iced-coffee.jpg", drink: "Iced Oat Cortado", cafe: "Fern & Bloom", rating: "4.8" },
};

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

/** A real photo in a white frame, like a printed snapshot. */
function Snapshot({
  sip,
  className,
  caption = true,
  sizes = "260px",
}: {
  sip: Sip;
  className?: string;
  caption?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={cn("rounded-[22px] bg-white p-2 shadow-lift", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-foam">
        <Image src={sip.src} alt={sip.drink} fill sizes={sizes} className="object-cover" style={{ objectPosition: sip.position }} />
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-charcoal shadow-app">
          <span className="text-[#D4A017]">★</span> {sip.rating}
        </span>
      </div>
      {caption ? (
        <figcaption className="px-1.5 pb-1 pt-2 leading-tight">
          <span className="block truncate font-brand text-[15px] font-bold text-espresso">{sip.drink}</span>
          <span className="mt-0.5 flex items-center gap-1 text-[11px] text-charcoal/55">
            <MapPin className="h-3 w-3" /> {sip.cafe}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}

/** One chapter of the story: number on the dotted line, text, framed phone. */
function Chapter({
  number,
  eyebrow,
  title,
  body,
  points,
  phone,
  photo,
  flip = false,
}: {
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  points: string[];
  phone: React.ReactNode;
  photo: Sip;
  flip?: boolean;
}) {
  return (
    <div className="relative grid items-center gap-12 py-14 lg:grid-cols-2 lg:gap-16 lg:py-16">
      {/* Number dot on the dotted line (desktop) */}
      <span className="absolute left-1/2 top-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-espresso font-brand text-sm font-bold text-crema shadow-app ring-[6px] ring-crema lg:flex">
        {number}
      </span>

      <Reveal className={cn("max-w-[30rem]", flip ? "lg:order-2 lg:pl-10" : "lg:justify-self-end lg:pr-10")}>
        <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-caramel">
          <span className="lg:hidden">{number} · </span>
          {eyebrow}
        </p>
        <h2 className="mt-3 font-brand text-[2.25rem] font-bold leading-[1.06] tracking-[-0.01em] text-espresso sm:text-[3.1rem]">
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

      <Reveal delayMs={120} className={cn("relative flex justify-center", flip ? "lg:order-1 lg:justify-end lg:pr-10" : "lg:justify-start lg:pl-10")}>
        {/* A real photo tucked behind the phone fills the column and adds depth */}
        <Snapshot
          sip={photo}
          caption={false}
          className={cn(
            "absolute top-10 hidden w-[200px] sm:block",
            flip ? "-rotate-[8deg] sm:left-[4%] lg:left-auto lg:right-[230px]" : "rotate-[8deg] sm:right-[4%] lg:left-[230px] lg:right-auto"
          )}
        />
        <div className="relative z-[1]">{phone}</div>
      </Reveal>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="relative flex min-h-dvh w-full max-w-full flex-col overflow-x-clip bg-crema">
      <SiteHeader />

      <main className="relative flex-1">
        {/* Warm glows drifting down the page: color flows instead of hard bands */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
          <div className="absolute right-[-12%] top-[-6%] h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(200,159,122,0.30),rgba(250,248,244,0)_65%)]" />
          <div className="absolute left-[-18%] top-[22%] h-[760px] w-[760px] rounded-full bg-[radial-gradient(circle,rgba(184,116,63,0.14),rgba(250,248,244,0)_65%)]" />
          <div className="absolute right-[-16%] top-[46%] h-[760px] w-[760px] rounded-full bg-[radial-gradient(circle,rgba(143,170,145,0.16),rgba(250,248,244,0)_65%)]" />
          <div className="absolute left-[-14%] top-[70%] h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(200,159,122,0.22),rgba(250,248,244,0)_65%)]" />
        </div>

        {/* ---------------- HERO ---------------- */}
        <section className="relative">
          <div className="container relative grid items-center gap-14 pb-10 pt-10 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-14">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-espresso shadow-app">
                <span className="h-2 w-2 rounded-full bg-caramel" />
                Coffee &amp; tea, better with friends
              </span>
              <h1 className="mt-6 font-brand text-[3.4rem] font-extrabold leading-[0.98] tracking-[-0.025em] text-espresso sm:text-7xl lg:text-[5.75rem]">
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

              {/* Real people from the app (Alex first) */}
              <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                <span className="flex">
                  {PEOPLE_ROW.map((person, i) => (
                    <Avatar
                      key={person.name}
                      person={person}
                      className={cn("h-11 w-11 ring-[3px] ring-crema", i > 0 && "-ml-3")}
                    />
                  ))}
                </span>
                <p className="text-sm leading-snug text-charcoal/60">
                  <span className="font-bold text-espresso">Real people, real sips.</span>
                  <br />
                  Coffee and tea lovers keeping their passports full.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={150} className="relative mx-auto h-[640px] w-full max-w-[540px]">
              <Phone className="absolute left-0 top-10 hidden origin-bottom-left -rotate-[7deg] scale-[0.86] opacity-95 sm:block" activeTab="passport">
                <ProfileScreen />
              </Phone>
              <Phone className="absolute left-1/2 top-0 -translate-x-1/2 sm:left-auto sm:right-2 sm:translate-x-0" activeTab="discover">
                <DiscoverScreen />
              </Phone>
              <NotifyCard
                className="absolute bottom-2 left-1/2 z-10 w-[260px] -translate-x-1/2 animate-float sm:bottom-14 sm:left-6 sm:translate-x-0"
                person={PEOPLE.mario}
                title={
                  <>
                    <span className="font-bold">{PEOPLE.mario.name}</span> sipped with you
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

        {/* ---------------- REAL SIPS STRIP (moving) ---------------- */}
        {/* Moving strip: 4 copies of the photos so the loop never runs out,
            even on very wide or zoomed-out windows; clipped to the page width. */}
        <section aria-label="Recent sips" className="relative w-full max-w-full overflow-hidden py-8 [contain:paint] sm:py-10">
          <div className="flex w-max animate-marquee-long gap-5 pl-5 hover:[animation-play-state:paused]">
            {[...STRIP, ...STRIP, ...STRIP, ...STRIP].map((sip, i) => (
              <Snapshot
                key={`${sip.src}-${i}`}
                sip={sip}
                sizes="260px"
                className={cn("w-[200px] shrink-0 sm:w-[250px]", i % 2 === 0 ? "-rotate-2" : "rotate-2 translate-y-3")}
              />
            ))}
          </div>
        </section>

        {/* ---------------- THE STORY: numbered chapters on a dotted line ---------------- */}
        <section className="relative pt-6">
          <div className="container relative">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-caramel">How {APP_NAME} works</p>
              <h2 className="mt-3 font-brand text-[2.25rem] font-bold leading-[1.08] tracking-[-0.01em] text-espresso sm:text-5xl">
                From “where should we go?” to your next favorite cup.
              </h2>
            </Reveal>

            <div className="relative mt-6">
              {/* the dotted line that ties the chapters together (desktop) */}
              <div aria-hidden="true" className="absolute bottom-16 left-1/2 top-16 hidden -translate-x-1/2 border-l-2 border-dashed border-latte/60 lg:block" />

              <Chapter
                number="01"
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
                photo={CHAPTER_PHOTOS.one}
                phone={
                  <Phone activeTab="cafes">
                    <CafeScreen />
                  </Phone>
                }
              />

              <Chapter
                flip
                number="02"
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
                photo={CHAPTER_PHOTOS.two}
                phone={
                  <Phone activeTab="cafes">
                    <CityScreen />
                  </Phone>
                }
              />

              <Chapter
                number="03"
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
                photo={CHAPTER_PHOTOS.three}
                phone={
                  <Phone activeTab="passport">
                    <SharedListScreen />
                  </Phone>
                }
              />
            </div>
          </div>
        </section>

        {/* ---------------- BENTO ---------------- */}
        <section className="relative pb-20 pt-14 sm:pb-24 sm:pt-20">
          <div className="container">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-caramel">Made for how you drink</p>
              <h2 className="mt-3 font-brand text-[2.25rem] font-bold leading-[1.08] tracking-[-0.01em] text-espresso sm:text-5xl">
                Small things that make every sip count.
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              <Reveal className="rounded-[28px] bg-white/90 p-7 shadow-app lg:col-span-2">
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

              <Reveal delayMs={40} className="rounded-[28px] bg-white/90 p-7 shadow-app">
                <p className="font-brand text-2xl font-bold text-espresso">Sipped with</p>
                <p className="mt-2 text-charcoal/65">Tag the friends you were with, and @mention people in captions and comments.</p>
                <div className="mt-6 space-y-3">
                  <NotifyCard
                    className="shadow-app"
                    person={PEOPLE.mario}
                    title={
                      <>
                        <span className="font-bold">{PEOPLE.mario.name}</span> sipped with you
                      </>
                    }
                    body="Iced Honey Oat Latte · Fern & Bloom"
                  />
                  <NotifyCard
                    className="shadow-app"
                    person={PEOPLE.steph}
                    title={
                      <>
                        <span className="font-bold">{PEOPLE.steph.name}</span> mentioned you
                      </>
                    }
                    body="“@you we have to go back”"
                  />
                </div>
              </Reveal>

              <Reveal delayMs={80} className="rounded-[28px] bg-white/90 p-7 shadow-app">
                <p className="font-brand text-2xl font-bold text-espresso">Coffee and tea</p>
                <p className="mt-2 text-charcoal/65">Lattes, cold brew, matcha, chai, Earl Grey. Every drink counts the same.</p>
                <div className="relative mt-6 h-48 overflow-hidden rounded-2xl">
                  <Image
                    src="/images/sips/tea-shop.jpg"
                    alt="A green tea in a busy tea shop with a chalkboard menu"
                    fill
                    sizes="400px"
                    className="object-cover"
                    style={{ objectPosition: "50% 30%" }}
                  />
                </div>
              </Reveal>

              <Reveal delayMs={120} className="rounded-[28px] bg-white/90 p-7 shadow-app">
                <p className="font-brand text-2xl font-bold text-espresso">Friendly leaderboards</p>
                <p className="mt-2 text-charcoal/65">See who’s exploring the most this month, with friends or everyone.</p>
                <div className="mt-6 space-y-2">
                  {[
                    { rank: "1", person: PEOPLE.jillian, sips: "42 sips", color: "bg-[#D4A017]", you: false },
                    { rank: "2", person: PEOPLE.alex, sips: "37 sips", color: "bg-[#A7A7A7]", you: true },
                    { rank: "3", person: PEOPLE.mike, sips: "31 sips", color: "bg-[#B7794A]", you: false },
                  ].map((row) => (
                    <div
                      key={row.rank}
                      className={cn("flex items-center gap-3 rounded-2xl px-3 py-2", row.you ? "bg-foam ring-1 ring-latte/60" : "bg-crema")}
                    >
                      <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-xs font-extrabold text-white", row.color)}>
                        {row.rank}
                      </span>
                      <span
                        className={cn(
                          "relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full text-xs font-bold text-espresso",
                          row.person.tint
                        )}
                      >
                        {row.person.src ? (
                          <Image src={row.person.src} alt="" fill sizes="28px" className="object-cover" />
                        ) : (
                          row.person.name.charAt(0)
                        )}
                      </span>
                      <span className="flex-1 text-sm font-bold text-charcoal">{row.you ? "You" : row.person.name}</span>
                      <span className="text-sm text-charcoal/55">{row.sips}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------------- FINAL CTA ---------------- */}
        <section className="relative pb-24">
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
