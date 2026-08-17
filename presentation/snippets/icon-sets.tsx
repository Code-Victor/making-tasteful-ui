"use client";

import {
  Bell as PhBell,
  Calendar as PhCalendar,
  GearSix as PhGear,
  MagnifyingGlass as PhSearch,
  Wallet as PhWallet,
} from "@phosphor-icons/react";
import {
  IconBell,
  IconCalendar,
  IconSearch,
  IconSettings,
  IconWallet,
} from "@tabler/icons-react";
import {
  Calendar01Icon,
  Notification01Icon,
  Search01Icon,
  Settings01Icon,
  Wallet01Icon,
} from "hugeicons-react";
import {
  Calendar as SaxCalendar,
  Notification as SaxNotification,
  SearchNormal1 as SaxSearch,
  Setting2 as SaxSetting,
  Wallet as SaxWallet,
} from "iconsax-reactjs";
import {
  Bell,
  Calendar,
  ChevronRight,
  Search,
  Settings,
  Wallet,
} from "lucide-react";

/**
 * Five rows out of trackdd's settings screen.
 *
 * Five is the number that matters. One icon proves nothing. A set only shows
 * its character once you can see whether the bell, the wallet and the gear
 * were drawn by the same hand on the same day.
 *
 * Separate from patterns/icons.tsx, which is about making one icon move. This
 * file is about which icons you were moving in the first place.
 */
type SettingId = "limits" | "alerts" | "summary" | "saved" | "prefs";

type Setting = {
  id: SettingId;
  title: string;
  note: string;
  /** The emoji somebody reached for first. */
  emoji: string;
};

const SETTINGS: Setting[] = [
  {
    id: "limits",
    title: "Spending limits",
    note: "Warn me past 200,000 RWF",
    emoji: "💰",
  },
  {
    id: "alerts",
    title: "Alerts",
    note: "Every transaction over 20,000",
    emoji: "🔔",
  },
  {
    id: "summary",
    title: "Monthly summary",
    note: "First of the month, 08:00",
    emoji: "📅",
  },
  { id: "saved", title: "Saved searches", note: "Three saved", emoji: "🔍" },
  {
    id: "prefs",
    title: "Preferences",
    note: "Currency, locale, theme",
    emoji: "⚙️",
  },
];

/*
  One size and one stroke for the whole screen.

  Sets disagree about defaults. Tabler and Lucide ship at stroke 2, Hugeicons
  at 1.5, Iconsax carries a variant axis instead. Left alone, swapping a set
  changes the weight of every row at once, which is why an icon swap so often
  reads as "the app got heavier" rather than "the icons changed".

  So the weight is stated once, here, and every set is asked to meet it. The
  differences that survive that are the ones actually worth choosing between:
  corner treatment, terminal shape, how much air sits inside the glyph.
*/
const SIZE = 20;
const STROKE = 1.6;

type IconSet = {
  id: string;
  /** Shown as the stage note under the demo. */
  note: string;
  render: (id: SettingId) => React.ReactNode;
};

// #region icon-sets-before
const emoji: IconSet = {
  id: "emoji",
  note: "whatever the reader's device decides",
  render: (id) => (
    <span className="text-[17px] leading-none">
      {SETTINGS.find((s) => s.id === id)?.emoji}
    </span>
  ),
};
// #endregion icon-sets-before

const LUCIDE = {
  limits: Wallet,
  alerts: Bell,
  summary: Calendar,
  saved: Search,
  prefs: Settings,
};

// #region icon-sets-after
const lucide: IconSet = {
  id: "lucide",
  note: "the shadcn default, so it is already everywhere",
  render: (id) => {
    const Icon = LUCIDE[id];
    return <Icon size={SIZE} strokeWidth={STROKE} />;
  },
};
// #endregion icon-sets-after

const tabler: IconSet = {
  id: "tabler",
  note: "squarer corners, longer terminals",
  render: (id) => {
    const Icon = {
      limits: IconWallet,
      alerts: IconBell,
      summary: IconCalendar,
      saved: IconSearch,
      prefs: IconSettings,
    }[id];
    return <Icon size={SIZE} stroke={STROKE} />;
  },
};

const hugeicons: IconSet = {
  id: "hugeicons",
  note: "rounder, more air inside the glyph",
  render: (id) => {
    const Icon = {
      limits: Wallet01Icon,
      alerts: Notification01Icon,
      summary: Calendar01Icon,
      saved: Search01Icon,
      prefs: Settings01Icon,
    }[id];
    return <Icon color="currentColor" size={SIZE} strokeWidth={STROKE} />;
  },
};

const iconsax: IconSet = {
  id: "iconsax",
  note: "six variants per icon, filled among them",
  render: (id) => {
    const Icon = {
      limits: SaxWallet,
      alerts: SaxNotification,
      summary: SaxCalendar,
      saved: SaxSearch,
      prefs: SaxSetting,
    }[id];
    return <Icon color="currentColor" size={SIZE} variant="Outline" />;
  },
};

const phosphor: IconSet = {
  id: "phosphor",
  note: "six weights, thin through fill",
  render: (id) => {
    const Icon = {
      limits: PhWallet,
      alerts: PhBell,
      summary: PhCalendar,
      saved: PhSearch,
      prefs: PhGear,
    }[id];
    return <Icon size={SIZE} weight="regular" />;
  },
};

/** Stage order. Emoji first, because it is the one people ship by accident. */
export const ICON_SETS: IconSet[] = [
  emoji,
  lucide,
  tabler,
  hugeicons,
  iconsax,
  phosphor,
];

export function IconSetPane({ set }: { set: IconSet }) {
  return (
    <div className="flex flex-col p-1">
      {SETTINGS.map((item) => (
        <div
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-accent/50"
          key={item.id}
        >
          {/* One 20px box, whatever goes in it. The emoji is the only thing
              that refuses to sit in the middle of it, and it brings a colour
              nobody in this palette chose. That is the tell. */}
          <span className="flex size-5 shrink-0 items-center justify-center text-muted-foreground">
            {set.render(item.id)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-sm">{item.title}</p>
            <p className="truncate text-muted-foreground text-xs">
              {item.note}
            </p>
          </div>
          <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
        </div>
      ))}
    </div>
  );
}
