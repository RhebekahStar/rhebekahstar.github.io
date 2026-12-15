/*
 * Which picture a phone shows when this site is saved to its home screen. One word swaps it: the phone icon in
 * every page's head and the pictures the web app manifest gives Android.
 *
 *   "constellation-night"     option 1, live since 15 December 2026 (Christopher's favourite of the three)
 *   "constellation-daybreak"  option 2, the same nine stars in the Daybreak colours, on paper
 *   "lamp-star-night"         option 3, a closer window round the brightest star
 *
 * All three are drawn by a helper from the constellation of the Night banner, an offer. None claims anything:
 * each is a draft until Rhebe says yes, and Rhebe may choose another or none.
 */
export const PHONE_ICON: "constellation-night" | "constellation-daybreak" | "lamp-star-night" = "constellation-night";

/* The ground each picture is drawn on, for the manifest's colours. */
export const PHONE_GROUND = {
  "constellation-night": "#0a0f1b",
  "constellation-daybreak": "#f4eee3",
  "lamp-star-night": "#0a0f1b",
} as const;
