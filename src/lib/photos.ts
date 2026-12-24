// Any image dropped into src/assets/images is picked up by its base name, whatever its format.
const files = import.meta.glob<string>(
  "../assets/images/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const photos = new Map(
  Object.entries(files).map(([path, url]) => {
    const file = path.slice(path.lastIndexOf("/") + 1);
    return [file.slice(0, file.lastIndexOf(".")).toLowerCase(), url];
  }),
);

export function findPhoto(name: string): string | undefined {
  return photos.get(name);
}
