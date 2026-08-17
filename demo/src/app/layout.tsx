import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import localFont from "next/font/local";
import { AgentationLayer } from "@/components/agentation-layer";
import { AppShell } from "@/components/app-shell";
import { DevPanel } from "@/components/dev-panel";
import { StageProvider } from "@/context/stage-context";
import { cn } from "@/lib/utils";
import { metadata as siteMetadata } from "@/patterns/og";
import "./globals.css";
import "dialkit/styles.css";

// coss reads --font-sans / --font-mono. The variable names must match exactly;
// the create-next-app default (--font-geist-sans) is silently ignored by coss.
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// Excalidraw's handwriting face. Used only for annotation: the before and
// after labels that sit behind the demo, like marker on top of a screenshot.
// Never for UI copy, or the demo stops looking like a real product.
const hand = localFont({
  src: "./fonts/Excalifont-Regular.woff2",
  variable: "--font-hand",
  display: "swap",
});

// The deck's own display face, at the two weights the deck actually ships.
// It exists here for one reason: /type's pairing switcher offers "this deck's
// own pair" and used to name Cabinet Grotesk while falling back to Georgia,
// which put a serif on screen under a label claiming otherwise. Everything
// else in the demo stays on Inter.
const display = localFont({
  src: [
    { path: "./fonts/cabinet-grotesk-500.woff2", weight: "500" },
    { path: "./fonts/cabinet-grotesk-800.woff2", weight: "800" },
  ],
  variable: "--font-display",
  display: "swap",
});

// --font-heading stays aliased to --font-sans in globals.css. Breaking that
// alias is the one-line change for the font-pairing section of the talk.

// Stated in patterns/og.tsx so the deck can quote it, and so the before and
// after that /craft/og renders are the same two objects this app ships.
export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        sans.variable,
        mono.variable,
        hand.variable,
        display.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <StageProvider>
          <AppShell>{children}</AppShell>
        </StageProvider>
        {/* SIBLING of the app tree, never a wrapper. See dev-panel.tsx. */}
        <DevPanel />
        {/* Same rule, same reason. See agentation-layer.tsx. Dev only. */}
        <AgentationLayer />
      </body>
    </html>
  );
}
