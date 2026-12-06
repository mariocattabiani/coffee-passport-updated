import { Bell, CreditCard, Menu, MapPin, Plus, Trophy, Users } from "lucide-react";

import { Wordmark } from "@/components/brand/wordmark";
import { cn } from "@/lib/utils";

/**
 * A modern iPhone frame for the homepage, drawn in HTML so the screens
 * inside are real, crisp UI recreated from the Sipp’d app (not
 * screenshots). Shows the app header (wordmark + icons) and the
 * floating pill tab bar unless turned off.
 */
export function Phone({
  children,
  className,
  activeTab = "cafes",
  chrome = true,
}: {
  children: React.ReactNode;
  className?: string;
  activeTab?: "cafes" | "discover" | "leaderboard" | "passport" | null;
  /** Show the app header + tab bar. */
  chrome?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative w-[290px] rounded-[3rem] bg-[#1E1410] p-[9px] shadow-lift ring-1 ring-black/10",
        className
      )}
    >
      <div className="relative h-[600px] overflow-hidden rounded-[2.5rem] bg-crema">
        {/* Dynamic Island */}
        <div className="absolute left-1/2 top-2.5 z-30 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-[#1E1410]" />
        {/* Status bar */}
        <div className="relative z-20 flex items-center justify-between px-7 pt-3.5 text-[12px] font-semibold text-charcoal">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="flex items-end gap-[2px]">
              {[4, 6, 8, 10].map((h) => (
                <span key={h} className="w-[3px] rounded-[1px] bg-charcoal" style={{ height: h }} />
              ))}
            </span>
            <span className="ml-1 h-[11px] w-[22px] rounded-[3px] border border-charcoal/50 p-[1.5px]">
              <span className="block h-full w-[70%] rounded-[1.5px] bg-charcoal" />
            </span>
          </span>
        </div>

        {chrome ? (
          <div className="flex items-center justify-between border-b border-[#EDE5DD] px-4 pb-2.5 pt-4">
            <Wordmark className="text-[21px]" />
            <div className="flex items-center gap-3 text-charcoal/70">
              <Users className="h-[17px] w-[17px]" strokeWidth={1.8} />
              <Bell className="h-[17px] w-[17px]" strokeWidth={1.8} />
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </div>
          </div>
        ) : null}

        <div className={cn("relative overflow-hidden", chrome ? "h-[calc(100%-82px)]" : "h-[calc(100%-34px)]")}>
          {children}
        </div>

        {chrome && activeTab ? <TabBar active={activeTab} /> : null}

        {/* Home indicator */}
        <div className="absolute bottom-1.5 left-1/2 z-30 h-[4px] w-[110px] -translate-x-1/2 rounded-full bg-charcoal/80" />
      </div>
    </div>
  );
}

function TabBar({ active }: { active: "cafes" | "discover" | "leaderboard" | "passport" }) {
  const tab = (key: typeof active, Icon: typeof MapPin) => (
    <span
      className={cn(
        "flex h-[38px] w-[38px] items-center justify-center rounded-full",
        active === key ? "bg-espresso text-white" : "text-espresso"
      )}
    >
      <Icon className="h-[17px] w-[17px]" strokeWidth={2} />
    </span>
  );
  return (
    <div className="absolute inset-x-3 bottom-4 z-20 flex h-[52px] items-center justify-around rounded-full border border-white/80 bg-white/90 px-1 shadow-[0_8px_24px_rgba(91,58,41,0.18)] backdrop-blur">
      {tab("cafes", MapPin)}
      {tab("discover", Users)}
      <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-latte text-espresso">
        <Plus className="h-5 w-5" strokeWidth={2.2} />
      </span>
      {tab("leaderboard", Trophy)}
      {tab("passport", CreditCard)}
    </div>
  );
}
