import sharp from 'sharp';
import { MEDIA } from './media';

/**
 * Re-saves an uploaded photo as WebP, longest side 1600px. Applies the camera's rotation first,
 * then writes no metadata at all: no EXIF, no GPS location, no camera model, no XMP.
 */
export async function cleanPhoto(raw: Uint8Array) {
  const { data, info } = await sharp(raw, { limitInputPixels: 50_000_000 })
    .rotate()
    .resize(MEDIA.photoEdge, MEDIA.photoEdge, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}
