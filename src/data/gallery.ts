/*
 * The list of pictures. While it is empty, the gallery does not appear.
 *
 * A picture is a file in the folder public/gallery/ of this repository. Put the
 * file there first, then add an entry here. Pictures are never loaded from
 * another website. To add an entry, copy the example, take away the two slashes
 * at the start of each of its lines, and change the words between the quote marks.
 */

export interface GalleryItem {
  /** A short name with no spaces, different for each picture. */
  id: string;
  /** The file, written from the public folder: "/gallery/the-file-name.jpg". */
  src: string;
  title: string;
  /** Optional: a sentence shown under the picture when it is opened. */
  caption?: string;
  /** What the picture shows, for someone who cannot see it. */
  alt: string;
}

export const gallery: GalleryItem[] = [
  // {
  //   id: "an-example",
  //   src: "/gallery/an-example.jpg",
  //   title: "The name of the picture",
  //   caption: "A sentence about it.",
  //   alt: "What the picture shows, said plainly.",
  // },
];
