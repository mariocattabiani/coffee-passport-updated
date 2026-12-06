import Image from "next/image";
import {
  Bookmark,
  Check,
  ChevronLeft,
  Heart,
  Laptop,
  MapPin,
  MessageCircle,
  Navigation,
  Plug,
  Plus,
  Share,
  Sparkles,
  UserPlus,
  Wifi,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { PEOPLE, type HomePerson } from "./people";

/*
 * App screens recreated in HTML for the homepage phones, matching the
 * Sipp’d app as it looks now: serif titles, white soft-shadow cards on
 * crema, espresso hero cards, pill chips. Content is sample content.
 */

const SERIF = "font-brand";

function Photo({ src, alt, className, position }: { src: string; alt: string; className?: string; position?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-foam", className)}>
      <Image src={src} alt={alt} fill sizes="300px" className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}

export function Avatar({ person, className }: { person: HomePerson; className?: string }) {
  return (
    <span
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full font-bold text-espresso ring-2 ring-latte/70",
        person.tint,
        className
      )}
    >
      {person.src ? <Image src={person.src} alt="" fill sizes="48px" className="object-cover" /> : person.name.charAt(0)}
    </span>
  );
}

function Faces({ size = "h-6 w-6", ring = "ring-white" }: { size?: string; ring?: string }) {
  const people: HomePerson[] = [PEOPLE.alex, PEOPLE.mario, PEOPLE.steph];
  return (
    <span className="flex">
      {people.map((p, i) => (
        <span
          key={i}
          className={cn(
            "relative flex items-center justify-center overflow-hidden rounded-full text-[10px] font-bold text-espresso ring-2",
            size,
            ring,
            p.tint,
            i > 0 && "-ml-2"
          )}
        >
          {p.src ? <Image src={p.src} alt="" fill sizes="28px" className="object-cover" /> : p.name.charAt(0)}
        </span>
      ))}
    </span>
  );
}

function StarText({ value, className }: { value: string; className?: string }) {
  return (
    <span className={cn("font-bold text-charcoal", className)}>
      <span className="text-[#D4A017]">★</span> {value}
    </span>
  );
}

// --- Discover ------------------------------------------------------------------

export function DiscoverScreen() {
  return (
    <div className="h-full px-4 pt-3">
      <p className={cn(SERIF, "text-[26px] font-bold leading-tight text-espresso")}>Discover</p>
      <div className="mt-2.5 flex rounded-full bg-[#F1E9E0] p-1 text-[12px] font-bold">
        <span className="flex-1 rounded-full bg-white py-1.5 text-center text-espresso shadow-app">Friends</span>
        <span className="flex-1 py-1.5 text-center text-charcoal/50">Everyone</span>
      </div>

      <div className="mt-3.5 flex items-center gap-2.5">
        <Avatar person={PEOPLE.alex} className="h-8 w-8" />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-[13px] font-bold text-charcoal">Alex</p>
          <p className="text-[11px] text-charcoal/50">@alex · 2h</p>
        </div>
      </div>

      <div className="relative mt-2.5">
        <Photo src="/images/sips/four-drinks.jpg" alt="Four friends holding iced coffees and a matcha" className="h-[190px] rounded-[20px]" position="50% 55%" />
        <span className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-espresso shadow-app">
          <MapPin className="h-3 w-3" /> Fern &amp; Bloom
        </span>
        <span className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] shadow-app">
          <StarText value="4.8" />
        </span>
      </div>

      <div className="mt-2.5 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={cn(SERIF, "text-[19px] font-bold leading-tight text-espresso")}>Iced Matcha Latte</p>
          <p className="mt-0.5 flex items-center gap-1 text-[11.5px] text-charcoal/55">
            with
            <span className="flex">
              {[PEOPLE.mario, PEOPLE.steph].map((p, i) => (
                <Avatar key={p.name} person={p} className={cn("h-4 w-4 ring-1 ring-white", i > 0 && "-ml-1")} />
              ))}
            </span>
            <span className="font-bold text-charcoal">Mario, Steph</span> +1
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2.5 pt-1 text-espresso">
          <Heart className="h-[18px] w-[18px] fill-[#E0533D] text-[#E0533D]" />
          <MessageCircle className="h-[18px] w-[18px]" />
          <Bookmark className="h-[18px] w-[18px]" />
        </div>
      </div>
      <p className="mt-1.5 text-[12px] leading-snug text-charcoal/75">
        Saturday coffee run, round two. <span className="font-bold text-espresso">@steph</span> the matcha won.
      </p>
    </div>
  );
}

// --- Someone's profile (hero, back phone) ---------------------------------------

export function ProfileScreen() {
  const sips = [
    { src: "/images/sips/dolomites-tea.jpg", alt: "Tea with a view of the Dolomites", position: "50% 40%" },
    { src: "/images/sips/pittsburgh-walk.jpg", alt: "Coffee on a sunny campus walk", position: "40% 50%" },
    { src: "/images/sips/linden-pair.jpg", alt: "Two iced lattes with cinnamon foam", position: "50% 40%" },
  ];
  return (
    <div className="h-full px-4 pt-3">
      <div className="rounded-[22px] bg-espresso p-3.5 text-crema shadow-app">
        <div className="flex items-center gap-3">
          <Avatar person={PEOPLE.alex} className="h-14 w-14 ring-[3px] ring-latte" />
          <div className="min-w-0 leading-tight">
            <p className={cn(SERIF, "text-[22px] font-bold text-white")}>Alex</p>
            <p className="text-[11px] text-crema/70">@alex · Austin, TX</p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 rounded-2xl bg-white/10 py-2 text-center">
          {[
            ["128", "Sips"],
            ["41", "Cafés"],
            ["6", "Cities"],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="text-[16px] font-extrabold leading-tight text-white">{n}</p>
              <p className="text-[10px] text-crema/70">{l}</p>
            </div>
          ))}
        </div>
      </div>
      <p className={cn(SERIF, "mt-3 text-[17px] font-bold text-espresso")}>Recent sips</p>
      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
        {sips.map((sip) => (
          <Photo key={sip.src} src={sip.src} alt={sip.alt} className="aspect-[3/4] rounded-xl" position={sip.position} />
        ))}
      </div>
      <p className={cn(SERIF, "mt-3 text-[17px] font-bold text-espresso")}>Sips with</p>
      <div className="mt-1.5 flex gap-2">
        {[PEOPLE.mario, PEOPLE.steph, PEOPLE.jillian, PEOPLE.mike].map((p) => (
          <div key={p.name} className="flex flex-col items-center gap-1">
            <Avatar person={p} className="h-9 w-9" />
            <span className="text-[10px] font-semibold text-charcoal/60">{p.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Café page with "Picked for you" ---------------------------------------------

export function CafeScreen() {
  const picks = [
    { name: "Iced Honey Oat Latte", why: "You love honey + iced", rating: "4.8", match: "96%" },
    { name: "Lavender Cold Brew", why: "Iced, a little sweet", rating: "4.6", match: "88%" },
    { name: "Matcha Latte", why: "You often order matcha", rating: "4.5", match: "81%" },
  ];
  return (
    <div className="h-full px-4 pt-2.5">
      <div className="flex items-center justify-between text-charcoal">
        <ChevronLeft className="-ml-1 h-6 w-6" />
        <Share className="h-[17px] w-[17px] text-espresso" />
      </div>
      <Photo src="/images/sips/buzz-counter.jpg" alt="A bright café counter with a gold BUZZ sign" className="mt-1.5 h-[88px] rounded-[18px]" position="50% 38%" />
      <p className={cn(SERIF, "mt-2.5 text-[23px] font-bold leading-tight text-espresso")}>Buzz Coffee Bar</p>
      <p className="mt-0.5 text-[11.5px] text-charcoal/55">
        Austin, TX · <StarText value="4.7" className="text-[11.5px]" /> (128 ratings)
      </p>

      <div className="mt-2.5 flex gap-1.5">
        <span className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-espresso py-2 text-[11.5px] font-bold text-crema">
          <Plus className="h-3.5 w-3.5" /> Log a drink
        </span>
        <span className="flex items-center gap-1 rounded-xl bg-white px-2.5 py-2 text-[11.5px] font-bold text-espresso shadow-app">
          <Navigation className="h-3 w-3" /> Go
        </span>
        <span className="flex items-center gap-1 rounded-xl bg-white px-2.5 py-2 text-[11.5px] font-bold text-espresso shadow-app">
          <Bookmark className="h-3 w-3" /> List
        </span>
      </div>

      <div className="mt-3 rounded-[20px] bg-white p-3 shadow-app">
        <p className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-caramel">
          <Sparkles className="h-3.5 w-3.5" /> Picked for you
        </p>
        <div className="mt-1 divide-y divide-[#EDE5DD]">
          {picks.map((pick) => (
            <div key={pick.name} className="flex items-center gap-2 py-2">
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-bold leading-tight text-charcoal">{pick.name}</p>
                <p className="mt-0.5 text-[10.5px] text-charcoal/50">
                  {pick.why} · <StarText value={pick.rating} className="text-[10.5px]" />
                </p>
              </div>
              <span className="rounded-full bg-[#E5EDE4] px-2 py-0.5 text-[10px] font-extrabold text-sage">{pick.match}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// --- City passport -------------------------------------------------------------------

export function CityScreen() {
  const cafes = [
    { name: "Fern & Bloom", rating: "4.9", count: "86", img: "/images/discover-espresso-bar.jpg", tip: "Try the Iced Honey Oat Latte", medal: "bg-[#D4A017]" },
    { name: "Little Owl Coffee", rating: "4.7", count: "54", img: "/images/passport-cafe-interior.jpg", tip: "Try the Cinnamon Cold Foam Latte", medal: "bg-[#A7A7A7]" },
    { name: "Juniper Tea Bar", rating: "4.6", count: "31", img: "/images/texture-machine-detail.jpg", tip: "Try the Earl Grey", medal: "bg-[#B7794A]" },
  ];
  return (
    <div className="h-full px-4 pt-3">
      <div className="rounded-[22px] bg-espresso p-3.5 text-crema shadow-app">
        <div className="flex items-center gap-2.5">
          <ChevronLeft className="-ml-1 h-5 w-5 text-white" />
          <div>
            <p className="text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-latte">City passport</p>
            <p className={cn(SERIF, "text-[24px] font-bold leading-none text-white")}>Austin</p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 rounded-2xl bg-white/10 py-2 text-center">
          {[
            ["41", "Cafés"],
            ["36", "Rated"],
            ["1.2k", "Sips"],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="text-[16px] font-extrabold leading-tight text-white">{n}</p>
              <p className="text-[10px] text-crema/70">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-[22%] rounded-full bg-latte" />
        </div>
        <p className="mt-1.5 text-[11px] font-semibold text-white">You’ve been to 9 of 41 cafés</p>
      </div>

      <div className="mt-2.5 flex gap-1.5 overflow-hidden">
        {[
          [Wifi, "Wi-Fi"],
          [Plug, "Outlets"],
          [Laptop, "Laptop-friendly"],
        ].map(([Icon, label]) => {
          const I = Icon as typeof Wifi;
          return (
            <span key={label as string} className="flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-bold text-espresso shadow-app">
              <I className="h-3 w-3" /> {label as string}
            </span>
          );
        })}
      </div>

      <p className={cn(SERIF, "mt-3 text-[17px] font-bold text-espresso")}>Top rated</p>
      <div className="mt-1.5 space-y-2">
        {cafes.map((cafe, i) => (
          <div key={cafe.name} className="flex items-center gap-2.5 rounded-[18px] bg-white p-2 shadow-app">
            <span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold text-white", cafe.medal)}>
              {i + 1}
            </span>
            <Photo src={cafe.img} alt="" className="h-11 w-11 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1 leading-tight">
              <p className={cn(SERIF, "truncate text-[13.5px] font-bold text-espresso")}>{cafe.name}</p>
              <p className="text-[10.5px] text-charcoal/55">
                <StarText value={cafe.rating} className="text-[10.5px]" /> · {cafe.count} ratings
              </p>
              <p className="truncate text-[10px] text-charcoal/50">{cafe.tip}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Shared list ---------------------------------------------------------------------

export function SharedListScreen() {
  const items = [
    { name: "Fern & Bloom", place: "Austin, TX", by: "Mario", img: "/images/texture-reading-corner.jpg", rating: "4.9", been: true },
    { name: "Little Owl Coffee", place: "Austin, TX", by: "Jillian", img: "/images/texture-roastery-shelf.jpg", rating: "4.7", been: false },
    { name: "Juniper Tea Bar", place: "Austin, TX", by: "Karen", img: "/images/log-latte-art.jpg", rating: "4.6", been: false },
  ];
  return (
    <div className="h-full px-4 pt-3">
      <div className="flex items-start gap-1.5">
        <ChevronLeft className="-ml-1.5 mt-3 h-6 w-6 text-charcoal" />
        <div>
          <p className="text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-charcoal/45">Shared list</p>
          <p className={cn(SERIF, "text-[24px] font-bold leading-tight text-espresso")}>Austin weekend</p>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <Faces />
        <p className="flex-1 text-[11px] font-semibold text-charcoal/55">6 cafés · 3 people</p>
        <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-espresso shadow-app">
          <UserPlus className="h-3 w-3" /> Invite
        </span>
      </div>
      <div className="mt-2.5 space-y-1 rounded-2xl bg-foam px-3 py-2 text-[11px] font-semibold text-charcoal">
        <p>
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-latte align-middle" />
          Mario added Fern &amp; Bloom <span className="font-normal text-charcoal/50">· 2h</span>
        </p>
        <p>
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-latte align-middle" />
          Steph joined <span className="font-normal text-charcoal/50">· 1d</span>
        </p>
      </div>
      <div className="mt-2.5 space-y-2">
        {items.map((item) => (
          <div key={item.name} className="flex gap-2.5 rounded-[18px] bg-white p-2 shadow-app">
            <Photo src={item.img} alt="" className="h-[52px] w-[52px] shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1 leading-tight">
              <p className={cn(SERIF, "truncate text-[13.5px] font-bold text-espresso")}>{item.name}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-charcoal/55">
                <StarText value={item.rating} className="text-[10.5px]" />
                {item.been ? (
                  <span className="flex items-center gap-0.5 rounded-full bg-sage px-1.5 text-[9px] font-extrabold text-white">
                    <Check className="h-2.5 w-2.5" /> Been
                  </span>
                ) : null}
              </p>
              <p className="mt-1 text-[10px] font-semibold text-charcoal/45">Added by {item.by}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Small cards used around the phones ---------------------------------------------------

/** Sip Style bubbles (the everyday-words taste profile). */
export function SipStyleBubbles({ className }: { className?: string }) {
  const on = ["Iced", "Oat milk", "Honey", "Latte", "Matcha", "Vanilla"];
  const off = ["Cold brew", "Chai", "Caramel", "Hot", "Lavender", "Seasonal", "Black coffee", "Almond milk"];
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {on.map((label) => (
        <span key={label} className="flex items-center gap-1 rounded-full bg-espresso px-3.5 py-1.5 text-sm font-semibold text-crema">
          <Check className="h-3.5 w-3.5" /> {label}
        </span>
      ))}
      {off.map((label) => (
        <span key={label} className="rounded-full border border-[#EADBCB] bg-white px-3.5 py-1.5 text-sm font-semibold text-espresso">
          {label}
        </span>
      ))}
    </div>
  );
}

/** A notification-style card ("Mario sipped with you"). */
export function NotifyCard({
  title,
  body,
  className,
  icon,
  person,
}: {
  title: React.ReactNode;
  body: string;
  className?: string;
  icon?: React.ReactNode;
  person?: HomePerson;
}) {
  return (
    <div className={cn("flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 shadow-lift backdrop-blur", className)}>
      {icon ?? <Avatar person={person ?? PEOPLE.mario} className="h-9 w-9 text-sm" />}
      <div className="min-w-0 leading-tight">
        <p className="text-[13px] text-charcoal">{title}</p>
        <p className="mt-0.5 text-[11.5px] text-charcoal/50">{body}</p>
      </div>
    </div>
  );
}
