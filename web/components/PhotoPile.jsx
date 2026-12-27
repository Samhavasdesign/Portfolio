import Image from "next/image";
import styles from "./PhotoPile.module.css";

/** `x` and `y` say which part of the photo to keep in view, and `zoom` how far to move in on it. */
const PHOTOS = [
  {
    src: "/images/about/skiing.jpg",
    alt: "Sam laughing on a snowy mountaintop, holding skis, with wind in their hair",
    focus: { x: "31%", y: "62%", zoom: 2.5 },
  },
  {
    src: "/images/about/hiking.jpg",
    alt: "Sam standing on a boulder with a hiking pole, looking out over a green valley",
    focus: { x: "63%", y: "71%", zoom: 1.4 },
  },
  {
    src: "/images/about/long-lunch.jpg",
    alt: "Sam in sunglasses, arms open wide behind a huge board of bread, cheese and olives",
    focus: { x: "50%", y: "40%", zoom: 1 },
  },
];

/** Three loose prints that sit beside the tarot deck. */
export default function PhotoPile() {
  return (
    <div className={styles.pile}>
      {PHOTOS.map(({ src, alt, focus }) => (
        <div
          key={src}
          className={styles.photo}
          style={{ "--x": focus.x, "--y": focus.y, "--zoom": focus.zoom }}
        >
          {/* Sized for the zoomed-in photo, so it stays sharp */}
          <Image src={src} alt={alt} fill sizes="550px" />
        </div>
      ))}
    </div>
  );
}
