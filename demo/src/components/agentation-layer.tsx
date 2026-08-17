"use client";

import { Agentation } from "agentation";
import { useSearchParam } from "@/lib/use-search-param";

/**
 * Agentation, mounted once as a SIBLING of the app tree, same as DevPanel.
 *
 * What it is: you click an element on the page, type what is wrong with it,
 * and it hands your agent a selector, a file path and the computed styles
 * instead of your description of them. "Visual feedback. For agents."
 * benjitaylor/agentation, MIT-adjacent under PolyForm Shield.
 *
 * Why it is in this app at all: the skills section argues that taste written
 * down in advance is only half of it. A skill can only contain what you
 * already knew. This is the other half, the thing you noticed ten seconds ago
 * going to the agent with a selector attached, and it is worth showing rather
 * than describing.
 *
 * Dev only, explicitly. The package is a devDependency and has no
 * productionEnabled escape hatch of its own, so the gate is here. A build of
 * this app must not ship an annotation toolbar to anyone.
 *
 * ?chrome=off strips it, matching DevPanel, so a slide iframe still shows only
 * the pattern.
 *
 * No `endpoint` by default. With one it syncs to an agentation server and the
 * agent reads annotations over MCP with no copy paste. Without one it is
 * localStorage plus the copy button, which needs nothing running and cannot
 * fail in front of a room. Set NEXT_PUBLIC_AGENTATION_ENDPOINT to opt into the
 * synced path, after rehearsing it.
 */
export function AgentationLayer() {
  const chromeless = useSearchParam("chrome") === "off";

  if (process.env.NODE_ENV === "production") return null;
  if (chromeless) return null;

  return (
    <Agentation
      className="agentation-lifted"
      endpoint={process.env.NEXT_PUBLIC_AGENTATION_ENDPOINT}
    />
  );
}
