import { readdirSync } from "node:fs";
import path from "node:path";

export type Photo = { src: string; alt: string; caption: string | null };

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
// Names cameras and phones give files, which make poor captions.
const CAMERA_NAME = /^(img|dsc|dscn|dscf|pxl|mvimg|image|photo|picture|screenshot|whatsapp|signal)\b/i;

/** "2-study-night.jpg" becomes "Study night". Camera names get no caption. */
function captionFrom(file: string) {
  const words = path
    .parse(file)
    .name.replace(/[-_\s]+/g, " ")
    .replace(/^\d+\s+/, "")
    .trim();
  if (CAMERA_NAME.test(words) || !/[a-z]{2}/i.test(words) || /\d{4}/.test(words)) return null;
  return words[0].toUpperCase() + words.slice(1);
}

/** Every picture in /public/album/<album>, subfolders included, ordered by file name. */
export function getPhotos(album: "home" | "about"): Photo[] {
  const dir = path.join(process.cwd(), "public", "album", album);
  let files: string[];
  try {
    files = readdirSync(dir, { recursive: true, encoding: "utf8" });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  const heic = files.filter((file) => /\.hei[cf]$/i.test(file));
  if (heic.length > 0) {
    console.warn(`Skipped in public/album/${album} (browsers can't show HEIC, export as JPG): ${heic.join(", ")}`);
  }

  return files
    .filter((file) => IMAGE.test(file) && !path.basename(file).startsWith("."))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((file) => {
      const caption = captionFrom(file);
      return {
        src: `/album/${album}/${file.split(path.sep).map(encodeURIComponent).join("/")}`,
        alt: caption ?? "Students together",
        caption,
      };
    });
}
