/**
 * Cover images live in `public/cities` and are served from the site root.
 * A path like `/cities/amsterdam.jpeg` matches `public/cities/amsterdam.jpeg`.
 */
export const GALLERY_ALBUMS = [
  { id: "amsterdam", place: "Amsterdam", year: "2024", src: "/cities/amsterdam.jpeg" },
  { id: "berlin", place: "Berlin", year: "2024", src: "/cities/berlin.jpeg" },
  { id: "brazil", place: "Brazil", year: "2024", src: "/cities/brazil.jpeg" },
  { id: "china", place: "China", year: "2024", src: "/cities/china.jpeg" },
  { id: "dubai", place: "Dubai", year: "2024", src: "/cities/dubai.jpeg" },
  { id: "egypt", place: "Egypt", year: "2024", src: "/cities/egypt.jpeg" },
  { id: "europe", place: "Europe", year: "2024", src: "/cities/europe.jpeg" },
  { id: "georgia", place: "Georgia", year: "2024", src: "/cities/georgia.jpeg" },
  { id: "ibiza", place: "Ibiza", year: "2024", src: "/cities/ibiza.jpeg" },
  { id: "istanbul", place: "Istanbul", year: "2024", src: "/cities/istanbul.jpeg" },
  { id: "london", place: "London", year: "2024", src: "/cities/london.jpeg" },
  { id: "rome", place: "Rome", year: "2024", src: "/cities/rome.jpeg" },
  { id: "paris", place: "Paris", year: "2024", src: "/cities/paris.jpeg" },
  { id: "prague", place: "Prague", year: "2024", src: "/cities/prague.jpeg" },
  { id: "lisbon", place: "Lisbon", year: "2024", src: "/cities/lisbon.jpeg" },
  { id: "porto", place: "Porto", year: "2024", src: "/cities/porto.jpeg" },
  { id: "barcelona", place: "Barcelona", year: "2024", src: "/cities/barcelona.jpeg" },
  { id: "madrid", place: "Madrid", year: "2024", src: "/cities/madrid.jpeg" },
  { id: "malaga", place: "Malaga", year: "2024", src: "/cities/malaga.jpeg" },
  { id: "budapest", place: "Budapest", year: "2024", src: "/cities/budapest.jpeg" },
  { id: "vienna", place: "Vienna", year: "2024", src: "/cities/vienna.jpeg" },
  { id: "valencia", place: "Valencia", year: "2024", src: "/cities/valencia.jpeg" },
] as const;

export function galleryAlbumById(id: string | null) {
  if (!id) return null;
  return GALLERY_ALBUMS.find((item) => item.id === id) ?? null;
}
