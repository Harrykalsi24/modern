const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetUrl(src?: string | null): string {
  if (!src) return "";
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("data:")) {
    return src;
  }
  if (BASE_PATH && src.startsWith("/") && !src.startsWith(BASE_PATH + "/")) {
    return `${BASE_PATH}${src}`;
  }
  return src;
}
