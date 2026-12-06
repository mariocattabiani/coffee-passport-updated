import { APP_NAME } from '@/lib/brand';
import Link from "next/link";
import { Camera, User } from "lucide-react";

import { DrinkPhotoImg } from "@/components/logs/drink-photo-img";
import { StarDisplay } from "@/components/logs/star-display";
import { formatRelativeDate } from "@/lib/drink-logs/format";

export interface ShopActivityItem {
  logId: string;
  loggedAt: string;
  /** When this record was actually created/submitted — what "posted X
   *  ago" here means. loggedAt is the coffee's VISIT time, a genuinely
   *  different concept. */
  createdAt: string;
  drinkRating: number;
  caption: string | null;
  temperature: "hot" | "iced" | null;
  photoUrl: string | null;
  photoPositionX: number | null;
  photoPositionY: number | null;
  drinkName: string;
  category: "coffee" | "tea";
  username: string | null;
  firstName: string | null;
  avatarUrl: string | null;
}

interface WhatPeopleAreDrinkingProps {
  items: ShopActivityItem[];
  shopId: string;
}

/**
 * Complementary to "What should I order?", not a replacement: that
 * section answers "what's best here", this answers "what does it
 * actually look like". Public logs only, the RPC behind this already
 * filters that. A compact horizontal-scroll strip rather than full
 * masonry, since this is a secondary section on an already-composed
 * page, not the main event the way Discover is.
 */
export function WhatPeopleAreDrinking({ items, shopId }: WhatPeopleAreDrinkingProps) {
  if (items.length === 0) {
    return (
      <section>
        <h2 className="mb-4 font-heading text-xl font-semibold text-espresso">From the community</h2>
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-white/60 px-6 py-8 text-center">
          <Camera className="h-5 w-5 text-charcoal/30" aria-hidden="true" />
          <p className="text-sm font-medium text-charcoal/70">No photos yet</p>
          <p className="text-sm text-charcoal/50">Be the first to show what this café looks like.</p>
          <Link
            href={`/log?shopId=${shopId}`}
            className="mt-1 text-sm font-medium text-espresso underline-offset-2 hover:underline"
          >
            Log with photo
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-4">
        <h2 className="font-heading text-xl font-semibold text-espresso">From the community</h2>
        <p className="text-sm text-charcoal/60">Recent public logs from the {APP_NAME} community</p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {items.map((item) => {
          const displayName = item.firstName || item.username || "Someone";
          return (
            <div
              key={item.logId}
              className="w-44 shrink-0 overflow-hidden rounded-xl border border-border bg-white shadow-soft sm:w-52"
            >
              {item.photoUrl ? (
                <div className="relative aspect-square w-full bg-charcoal/5">
                  <DrinkPhotoImg
                    src={item.photoUrl}
                    alt={`${item.drinkName}, logged by ${displayName}`}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: `${item.photoPositionX ?? 50}% ${item.photoPositionY ?? 50}%` }}
                  />
                </div>
              ) : (
                <div className="flex aspect-square w-full items-center justify-center bg-espresso/5">
                  <p className="px-4 text-center text-sm font-medium text-espresso/50">{item.drinkName}</p>
                </div>
              )}
              <div className="p-3">
                <div className="flex items-center gap-1.5">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-full bg-latte/30">
                    {item.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.avatarUrl} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <User className="h-2.5 w-2.5 text-espresso/40" />
                    )}
                  </div>
                  <p className="truncate text-xs font-medium text-charcoal">{displayName}</p>
                  <p className="ml-auto shrink-0 text-[10px] text-charcoal/40">
                    {formatRelativeDate(item.createdAt)}
                  </p>
                </div>
                {item.photoUrl && (
                  <p className="mt-1.5 truncate text-sm font-medium text-charcoal">{item.drinkName}</p>
                )}
                <div className="mt-1">
                  <StarDisplay rating={item.drinkRating} size="h-3 w-3" showValue />
                </div>
                {item.caption && <p className="mt-1.5 line-clamp-2 text-xs text-charcoal/60">{item.caption}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
