import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The indicator sits bottom-left by default, directly on top of the
  // Previous button. Presenting from dev, so it is off rather than moved:
  // no corner is free once the demo bar owns the bottom edge and DialKit
  // owns the top right.
  devIndicators: false,
};

export default nextConfig;
