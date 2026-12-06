"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AtSign, Heart, ListPlus, MessageCircle, User, UserPlus, Users } from "lucide-react";

import { APP_NAME } from "@/lib/brand";

import { markNotificationRead, markAllNotificationsRead, type NotificationItem } from "@/lib/notifications/actions";
import { formatRelativeDate } from "@/lib/drink-logs/format";

/**
 * One sentence fragment per notification type, all four handled in
 * one place rather than scattered inline ternaries. targetAvailable
 * false always collapses to the same generic "no longer available"
 * copy regardless of type — the specific drink/comment content is
 * already nulled server-side by then, this just keeps the wording
 * consistent with that.
 */
function notificationText(item: NotificationItem): string {
  if (!item.targetAvailable) {
    switch (item.type) {
      case "like":
        return "liked a post that's no longer available";
      case "comment_like":
        return "liked a comment that's no longer available";
      case "comment_reply":
        return "replied to a comment that's no longer available";
      case "mention":
        return "mentioned you on a post that's no longer available";
      case "tag":
        return "sipped with you on a post that's no longer available";
      case "comment":
        return "commented on a post that's no longer available";
      default:
        break; // friend accepts and lists don't point at a post
    }
  }

  switch (item.type) {
    case "like":
      return `liked your ${item.drinkName}`;
    case "comment_like":
      return "liked your comment";
    case "comment_reply":
      return item.drinkName ? `replied to your comment on ${item.drinkName}` : "replied to your comment";
    case "friend_accept":
      return "accepted your friend request";
    case "mention":
      return item.commentBody
        ? "mentioned you in a comment"
        : `mentioned you in their sip${item.drinkName ? ` · ${item.drinkName}` : ""}`;
    case "tag":
      return `sipped with you${item.drinkName ? ` · ${item.drinkName}` : ""}`;
    case "list_invite":
      return `invited you to ${item.listName ? `“${item.listName}”` : "a shared list"} · open ${APP_NAME} on your phone to join`;
    case "list_join":
      return `joined ${item.listName ? `“${item.listName}”` : "your shared list"}`;
    case "comment":
      return `commented on your ${item.drinkName}`;
    default:
      return "sent you something new";
  }
}

function NotificationIcon({ type }: { type: NotificationItem["type"] }) {
  const className = "h-4 w-4";
  switch (type) {
    case "like":
    case "comment_like":
      return <Heart className={className} aria-hidden="true" />;
    case "friend_accept":
      return <UserPlus className={className} aria-hidden="true" />;
    case "mention":
      return <AtSign className={className} aria-hidden="true" />;
    case "tag":
      return <Users className={className} aria-hidden="true" />;
    case "list_invite":
    case "list_join":
      return <ListPlus className={className} aria-hidden="true" />;
    default:
      return <MessageCircle className={className} aria-hidden="true" />;
  }
}

/** Where a row opens: the post, or (friend accepts) their profile. */
function notificationHref(item: NotificationItem): string | null {
  if (item.type === "friend_accept") {
    return item.actorUsername ? `/users/${encodeURIComponent(item.actorUsername)}` : null;
  }
  if (item.type === "list_invite" || item.type === "list_join") return null; // lists are app-only for now
  return item.targetAvailable && item.drinkLogId ? `/logs/${item.drinkLogId}` : null;
}

interface ActivityListProps {
  initialItems: NotificationItem[];
}

/**
 * Newest first, compact rows, one unified list for both event types
 * rather than separate Like/Comment sections — matching "design ONE
 * unified notification/activity system", not two parallel ones.
 *
 * Tapping a row marks it read and, when the target is still available,
 * navigates to /logs/[id] — for a Comment notification specifically,
 * this lands on the post detail page where the comment thread is right
 * there, effectively "opening comments" without a separate deep link
 * scheme. When the target isn't available (source log deleted or gone
 * private), the row still marks read on tap but never navigates
 * anywhere — there's nothing left to show.
 */
export function ActivityList({ initialItems }: ActivityListProps) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);

  useEffect(() => {
    if (!initialItems.some((item) => item.readAt === null)) return;

    const readAt = new Date().toISOString();
    setItems((current) => current.map((item) => (item.readAt === null ? { ...item, readAt } : item)));

    void markAllNotificationsRead()
      .then(() => router.refresh())
      .catch(() => setItems(initialItems));
  }, [initialItems, router]);

  async function handleRowClick(item: NotificationItem) {
    if (item.readAt === null) {
      setItems((prev) =>
        prev.map((i) => (i.notificationId === item.notificationId ? { ...i, readAt: new Date().toISOString() } : i))
      );
      try {
        await markNotificationRead(item.notificationId);
      } catch {
        // Not critical enough to roll back a read-state flip over — a
        // failed mark-read just means it may show as unread again on
        // next load, not a broken experience worth reverting for.
      }
    }
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-white/60 p-8 text-center">
        <p className="text-sm text-charcoal/60">
          Nothing here yet. Likes, comments, tags and friend news will show up here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
        <div className="divide-y divide-border/60">
          {items.map((item) => {
            const actorName = item.actorFirstName || item.actorUsername || "Someone";
            const isUnread = item.readAt === null;
            const href = notificationHref(item);

            const content = (
              <div className={`flex min-w-0 items-start gap-3 px-4 py-3.5 ${isUnread ? "bg-sage/5" : ""}`}>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-latte/30">
                  {item.actorAvatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.actorAvatarUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-4 w-4 text-espresso/40" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm text-charcoal">
                    <span className="font-medium">{actorName}</span> {notificationText(item)}
                  </p>
                  {item.targetAvailable &&
                    (item.type === "comment" || item.type === "comment_reply" || item.type === "mention") &&
                    item.commentBody && (
                      <p className="mt-0.5 truncate text-sm text-charcoal/60">&quot;{item.commentBody}&quot;</p>
                    )}
                  <p className="mt-1 text-xs text-charcoal/40">{formatRelativeDate(item.createdAt)}</p>
                </div>

                <div className="mt-0.5 shrink-0 text-charcoal/30">
                  <NotificationIcon type={item.type} />
                </div>

                {isUnread && (
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sage" aria-hidden="true" />
                )}
              </div>
            );

            return href ? (
              <Link
                key={item.notificationId}
                href={href}
                onClick={() => handleRowClick(item)}
                className="block transition-colors hover:bg-crema/60"
              >
                {content}
              </Link>
            ) : (
              <button
                key={item.notificationId}
                type="button"
                onClick={() => handleRowClick(item)}
                className="block w-full text-left transition-colors hover:bg-crema/60"
              >
                {content}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
