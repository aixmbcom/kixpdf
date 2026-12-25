/**
 * Utility to handle basePath for subpath deployments.
 * Next.js handles basePath for Link and Image, but manual fetch calls need this.
 */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * Version for non-hashed public assets. The production server sends
 * `Cache-Control: public, max-age=31536000, immutable` for every .js/.css
 * file, so an updated worker/editor script at the same URL would never
 * reach returning visitors. Bump this on every deploy that changes files
 * under public/ (workers, viewers, editors, wasm glue).
 */
export const PUBLIC_ASSET_VERSION = '20261225d';

const VERSIONED_PREFIXES = [
  '/workers/',
  '/pdfjs-viewer/',
  '/pdfjs-annotation-viewer/',
  '/direct-pdf-editor/',
  '/libreoffice-wasm/',
  '/pymupdf-wasm/',
  '/fonts/',
];
const VERSIONED_FILES = ['/qpdf.js', '/qpdf.wasm', '/coherentpdf.browser.min.js', '/coi-serviceworker.js'];

function addAssetVersion(path: string): string {
  const [pathname, query] = path.split('?', 2);
  // Directory prefixes (cMapUrl, standardFontDataUrl, wasm base) are
  // concatenated with filenames later; never version those.
  if (pathname.endsWith('/')) return path;
  if (!/\.(js|mjs|css|wasm|html|ttf|otf|woff2?)$/.test(pathname)) return path;
  const versioned =
    VERSIONED_FILES.includes(pathname) ||
    VERSIONED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  if (!versioned) return path;
  if (query && /(^|&)v=/.test(query)) return path;
  return `${path}${query ? '&' : '?'}v=${PUBLIC_ASSET_VERSION}`;
}

/**
 * Prepends the basePath to a given path if it's not already absolute,
 * and versions non-hashed public assets (see PUBLIC_ASSET_VERSION).
 */
export function withBasePath(path: string): string {
  if (path.startsWith('http') || path.startsWith('//')) return path;

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const versionedPath = addAssetVersion(normalizedPath);
  if (!basePath) return versionedPath;

  const cleanBasePath = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
  return `${cleanBasePath}${versionedPath}`;
}

export function getBasePath(): string {
  return basePath;
}
