/** Responsive derivatives of the homepage portrait. The original file stays in place. */
export const portraitImage = {
  src: "/images/Heros/mephoto-headshot-1280.webp",
  srcSet:
    "/images/Heros/mephoto-headshot-800.webp 800w, /images/Heros/mephoto-headshot-1280.webp 1280w",
  width: 4766,
  height: 4090,
  alt: "Tarus D. Stills",
} as const;

export const portraitSizes = {
  home: "(max-width: 960px) min(28rem, calc(100vw - 32px)), 32rem",
  about: "22rem",
} as const;
