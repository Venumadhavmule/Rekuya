const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Resolves static `/images/...` paths identically across local dev/Node server
 * (`BASE_PATH === ""`) and GitHub Pages subpath static export (`BASE_PATH === "/Rekuya"`).
 */
export function assetUrl(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith(`${BASE_PATH}/`)) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}
