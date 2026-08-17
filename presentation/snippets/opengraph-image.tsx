import { ImageResponse } from "next/og";
import { OgCard } from "@/patterns/og";

/*
  Alt text lives next to the picture, which is the reason to use the file
  convention rather than a url in the metadata object. There is exactly one
  place to change the image and exactly one place to change what it says.

  No fonts option, so satori falls back to its bundled face. Every font in
  this app is woff2 and satori reads ttf, otf and woff only, so shipping the
  app's own type here means shipping a second copy of it in a second format.
  That is a real cost and it buys a face nobody sees at 1200px in a chat
  thumbnail. The card leans on scale and contrast instead.
*/

// #region og-route
export const alt = "trackdd. Know where the money went.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<OgCard />, { ...size });
}
// #endregion og-route
