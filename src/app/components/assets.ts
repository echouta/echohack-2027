// for right now im gonna have all the assets as placeholders using the website i sourced the faq "app store" idea from
export const USE_LOCAL_ASSETS = false;
export const ASSET_EXT: "png" | "svg" = "png";

const PLACEHOLDERS = ["a", "b", "c", "d", "e", "f", "g", "h"];

export function assetSrc(folder: string, name: string, fallbackIndex = 0) {
  if (!USE_LOCAL_ASSETS) {
    return `https://examples.motion.dev/photos/app-store/${
      PLACEHOLDERS[fallbackIndex % PLACEHOLDERS.length]
    }.jpg`;
  }
  return new URL(
    `../../assets/images/${folder}/${name}.${ASSET_EXT}`,
    import.meta.url,
  ).href;
}