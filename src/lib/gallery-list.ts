/**
 * Gallery photo list. Used on /galeri (Gallery.astro).
 * During a CMS build, the list is written out as default JSON for PHP (see galleryListDefaults()).
 */
import type { GalleryPhoto } from './types';
import { img } from './img';

/** Default gallery list for the CMS. PHP reads it from the manifest (see cms/lib/cms.php). */
export function galleryListDefaults(photos: GalleryPhoto[]) {
  return {
    items: photos.map((p) => {
      const url = p.image?.url ?? '';
      return {
        image: url ? img(url, 600) : '',
        full: url ? img(url, 1600) : '',
        w: p.image?.width ?? 600,
        h: p.image?.height ?? 450,
        alt: (p.caption ?? p.image?.alt) || '',
        caption: p.caption ?? '',
      };
    }),
  };
}
