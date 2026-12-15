/**
 * Temporary sample covers, parsed from the Vibebook gallery.
 * Replace `src` with Dumpchik photographs when they exist.
 */
export const GALLERY_ALBUMS = [
  { id: "amsterdam", place: "Amsterdam", year: "2024", src: "https://vibebook.faridasadli.com/covers/amsterdam.svg" },
  { id: "berlin", place: "Berlin", year: "2024", src: "https://vibebook.faridasadli.com/covers/berlin.svg" },
  { id: "brazil", place: "Brazil", year: "2024", src: "https://vibebook.faridasadli.com/covers/brazil.svg" },
  { id: "china", place: "China", year: "2024", src: "https://vibebook.faridasadli.com/covers/china.svg" },
  { id: "dagestan", place: "Dagestan", year: "2024", src: "https://vibebook.faridasadli.com/covers/dagestan.svg" },
  { id: "dominican", place: "Dominican", year: "2024", src: "https://vibebook.faridasadli.com/covers/dominican.svg" },
  { id: "dubai", place: "Dubai", year: "2024", src: "https://vibebook.faridasadli.com/covers/dubai.svg" },
  { id: "egypt", place: "Egypt", year: "2024", src: "https://vibebook.faridasadli.com/covers/egypt.svg" },
  { id: "europe", place: "Europe", year: "2024", src: "https://vibebook.faridasadli.com/covers/europe.svg" },
  { id: "georgia", place: "Georgia", year: "2024", src: "https://vibebook.faridasadli.com/covers/georgia.svg" },
  { id: "ibiza", place: "Ibiza", year: "2024", src: "https://vibebook.faridasadli.com/covers/ibiza.svg" },
  { id: "istanbul", place: "Istanbul", year: "2024", src: "https://vibebook.faridasadli.com/covers/istanbul.svg" },
  { id: "italy", place: "Italy", year: "2024", src: "https://vibebook.faridasadli.com/covers/italy.svg" },
  { id: "japan", place: "Japan", year: "2024", src: "https://vibebook.faridasadli.com/covers/japan.svg" },
  { id: "kazakhstan", place: "Kazakhstan", year: "2024", src: "https://vibebook.faridasadli.com/covers/kazakhstan.svg" },
  { id: "london", place: "London", year: "2024", src: "https://vibebook.faridasadli.com/covers/london.svg" },
  { id: "maldives", place: "Maldives", year: "2025", src: "https://vibebook.faridasadli.com/covers/maldives.svg" },
  { id: "mexico", place: "Mexico", year: "2024", src: "https://vibebook.faridasadli.com/covers/mexico.svg" },
  { id: "minsk", place: "Minsk", year: "2024", src: "https://vibebook.faridasadli.com/covers/minsk.svg" },
  { id: "moscow", place: "Moscow", year: "2024", src: "https://vibebook.faridasadli.com/covers/moscow.svg" },
  { id: "portugal", place: "Portugal", year: "2024", src: "https://vibebook.faridasadli.com/covers/portugal.svg" },
  { id: "prague", place: "Prague", year: "2024", src: "https://vibebook.faridasadli.com/covers/prague.svg" },
  { id: "rome", place: "Rome", year: "2024", src: "https://vibebook.faridasadli.com/covers/rome.svg" },
  { id: "saint-petersburg", place: "Saint Petersburg", year: "2024", src: "https://vibebook.faridasadli.com/covers/saint-petersburg.svg" },
  { id: "singapore", place: "Singapore", year: "2024", src: "https://vibebook.faridasadli.com/covers/singapore.svg" },
  { id: "south-africa", place: "South Africa", year: "2024", src: "https://vibebook.faridasadli.com/covers/south-africa.svg" },
] as const;

export function galleryAlbumById(id: string | null) {
  if (!id) return null;
  return GALLERY_ALBUMS.find((item) => item.id === id) ?? null;
}
