// ---------------------------------------------------------------------------
// Scroll-linked image-sequence configuration + narrative data
// ---------------------------------------------------------------------------

/** Number of frames extracted from the source film (frame_0001 … frame_0331). */
export const TOTAL_FRAMES = 331;

/** Height of the pinned scroll stage, in viewport heights. More = slower scrub. */
export const SCENE_VH = 780;

/** Resolve a 0-based frame index to its public path. */
export const framePath = (i: number) =>
  `/frames/frame_${String(i + 1).padStart(4, "0")}.jpg`;

/**
 * Master scrub map. Maps scroll progress (0→1) to a frame index (0→330).
 * Flat segments (equal frame values) are the deliberate PAUSES — the film
 * holds still while the viewer reads a chapter and admires the moment.
 */
export const SCRUB = {
  scroll: [0, 0.1, 0.16, 0.27, 0.33, 0.44, 0.5, 0.61, 0.67, 0.78, 0.84, 0.95, 1],
  frame: [0, 44, 44, 100, 100, 165, 165, 228, 228, 290, 290, 330, 330],
};

export interface Chapter {
  numeral: string;
  kicker: string;
  title: string;
  body: string;
  align: "left" | "right" | "center";
  /** opacity 0→1→1→0 across these four scroll-progress stops */
  window: [number, number, number, number];
  /** scroll progress at the centre of this chapter's pause (for the rail) */
  center: number;
  rail: string;
}

export const CHAPTERS: Chapter[] = [
  {
    numeral: "I",
    kicker: "Dawn · The Field of Muster",
    title: "An Army Holds Its Breath",
    body: "Before the first horn, ten thousand stand waiting in the fog. Spears rise like a winter forest; banners hang heavy with dew. They wait — for one rider.",
    align: "left",
    window: [0.095, 0.12, 0.15, 0.175],
    center: 0.13,
    rail: "The Muster",
  },
  {
    numeral: "II",
    kicker: "The Vanguard",
    title: "He Rides to the Front",
    body: "Crowned in steel, marked by the crimson plume. He does not command from the rear. He takes the first place on the line — where the danger is greatest, and the men can see him.",
    align: "right",
    window: [0.265, 0.29, 0.32, 0.345],
    center: 0.3,
    rail: "The Commander",
  },
  {
    numeral: "III",
    kicker: "The Signal",
    title: "The Cloak of War Unfurls",
    body: "The black destrier rears. The red cloak takes the wind. Every eye on the field finds him — and courage runs down the line like fire through dry grass.",
    align: "left",
    window: [0.435, 0.46, 0.49, 0.515],
    center: 0.47,
    rail: "The Advance",
  },
  {
    numeral: "IV",
    kicker: "Full Gallop",
    title: "Thunder of a Thousand Hooves",
    body: "He does not send them in. He leads them in. The standard forward, the earth trembling, the enemy line rushing up to meet a wall of iron and will.",
    align: "right",
    window: [0.605, 0.63, 0.66, 0.685],
    center: 0.64,
    rail: "The Charge",
  },
  {
    numeral: "V",
    kicker: "The Breaking Point",
    title: "Where the Line Bends, He Holds",
    body: "Smoke, iron, and fire. In the chaos he is the still point — the banner that will not fall, the voice that turns a retreat back into a charge.",
    align: "center",
    window: [0.775, 0.8, 0.83, 0.855],
    center: 0.81,
    rail: "The Clash",
  },
  {
    numeral: "VI",
    kicker: "Victory · Last Light",
    title: "Sword to the Sky",
    body: "The field is won. He lifts the blade and the host answers as one voice. Not a king by birth — a commander by deed.",
    align: "center",
    window: [0.93, 0.955, 1.01, 1.02],
    center: 0.98,
    rail: "The Triumph",
  },
];
