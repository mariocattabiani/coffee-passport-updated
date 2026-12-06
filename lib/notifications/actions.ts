"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

/** Every kind the app can send (Dec 6: friend accepts, @mentions,
 *  "sipped with" tags and shared-list invites/joins added). */
export type NotificationType =
  | "like"
  | "comment"
  | "comment_reply"
  | "comment_like"
  | "friend_accept"
  | "mention"
  | "tag"
  | "list_invite"
  | "list_join";

export interface NotificationItem {
  notificationId: string;
  type: NotificationType;
  actorUserId: string;
  actorFirstName: string | null;
  actorUsername: string | null;
  actorAvatarUrl: string | null;
  drinkLogId: string | null;
  /** Null whenever targetAvailable is false — never rely on this for
   *  anything but display when targetAvailable is true. */
  drinkName: string | null;
  /** True only when the underlying log is public right now. False
   *  covers "log deleted" and "log went private" identically — no
   *  signal exists here to tell those two apart, by design. */
  targetAvailable: boolean;
  commentBody: string | null;
  createdAt: string;
  readAt: string | null;
  /** Shared-list invites/joins: the list's name (lists live in the app). */
  listName: string | null;
}

interface NotificationRow {
  notification_id: string;
  type: NotificationType;
  actor_user_id: string;
  actor_first_name: string | null;
  actor_username: string | null;
  actor_avatar_url: string | null;
  drink_log_id: string | null;
  drink_name: string | null;
  target_available: boolean;
  comment_body: string | null;
  created_at: string;
  read_at: string | null;
}

/** The Activity feed: the current user's own notifications, newest
 *  first. get_my_notifications is hardcoded to auth.uid() itself, no
 *  parameter here could ever ask for someone else's. */
export async function getMyNotifications(): Promise<NotificationItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_my_notifications", { page_size: 50 });

  if (error) {
    console.error("get_my_notifications failed:", error.message);
    throw new Error("Unable to load your activity.");
  }

  const rows = (data ?? []) as NotificationRow[];

  // The feed doesn't carry the shared list's name; look those up in one go.
  const listIds = rows
    .filter((r) => r.type === "list_invite" || r.type === "list_join")
    .map((r) => r.notification_id);
  const listNames = new Map<string, string>();
  if (listIds.length > 0) {
    const { data: lists, error: listError } = await supabase.rpc("get_my_list_notification_targets", {
      notification_ids: listIds,
    });
    if (listError) {
      console.error("get_my_list_notification_targets failed:", listError.message);
    } else {
      for (const row of (lists ?? []) as { notification_id: string; list_name: string }[]) {
        listNames.set(row.notification_id, row.list_name);
      }
    }
  }

  return rows.map((r) => ({
    notificationId: r.notification_id,
    type: r.type,
    actorUserId: r.actor_user_id,
    actorFirstName: r.actor_first_name,
    actorUsername: r.actor_username,
    actorAvatarUrl: r.actor_avatar_url,
    drinkLogId: r.drink_log_id,
    drinkName: r.drink_name,
    targetAvailable: r.target_available,
    commentBody: r.comment_body,
    createdAt: r.created_at,
    readAt: r.read_at,
    listName: listNames.get(r.notification_id) ?? null,
  }));
}

/**
 * Deliberately degrades to 0 on failure rather than throwing, the one
 * intentional exception to "errors must not masquerade as empty
 * states" in this whole sprint: this powers a small badge that renders
 * on every authenticated page via AuthenticatedHeader, and matches the
 * exact precedent already set by get_pending_request_count in that
 * same component, which does the same thing. A failing badge count
 * shouldn't take down every page in the app; the actual Activity page
 * (getMyNotifications above) still throws normally on a real failure.
 */
export async function getUnreadNotificationCount(): Promise<number> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_unread_notification_count");

  if (error) {
    console.error("get_unread_notification_count failed:", error.message);
    return 0;
  }

  return typeof data === "number" ? data : 0;
}

export async function markNotificationRead(notificationId: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.rpc("mark_notification_read", { target_notification_id: notificationId });

  if (error) {
    console.error("mark_notification_read failed:", error.message);
    throw new Error("Couldn't update that notification.");
  }
}

export async function markAllNotificationsRead(): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.rpc("mark_all_notifications_read");

  if (error) {
    console.error("mark_all_notifications_read failed:", error.message);
    throw new Error("Couldn't update your notifications.");
  }

  revalidatePath("/activity");
}
