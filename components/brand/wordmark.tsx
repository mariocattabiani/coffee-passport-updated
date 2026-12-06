import { APP_NAME } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** The caramel drop used as the apostrophe (same as the app). */
export const BRAND_CARAMEL = "#B8743F";

/**
 * The Sipp’d wordmark, matching the app and the app icon: lowercase
 * "sipp", a caramel coffee drop as the apostrophe, then "d", in Fraunces
 * ExtraBold. Size it with a text-size class (text-2xl, text-6xl…).
 * Screen readers hear the app name.
 */
export function Wordmark({
  className,
  tone = "dark",
}: {
  className?: string;
  /** "dark" = espresso letters (light backgrounds); "light" = crema letters. */
  tone?: "dark" | "light";
}) {
  return (
    <span
      role="img"
      aria-label={APP_NAME}
      className={cn(
        "inline-flex items-start font-brand font-extrabold leading-[1.05] tracking-[-0.02em]",
        tone === "light" ? "text-crema" : "text-espresso",
        className
      )}
    >
      <span aria-hidden="true">sipp</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 30"
        className="mx-[0.03em] mt-[0.12em] h-[0.46em] w-[0.31em] shrink-0"
      >
        <path d="M10 1c0 0-9 11-9 17.5a9 9 0 0 0 18 0C19 12 10 1 10 1z" fill={BRAND_CARAMEL} />
      </svg>
      <span aria-hidden="true">d</span>
    </span>
  );
}
