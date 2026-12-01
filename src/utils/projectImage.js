/**
 * Resolve an approved project image path against the app's deployment base.
 * Only local paths inside `images/` are accepted.
 */
export function getProjectImageSrc(image) {
  if (typeof image !== 'string' || !image.trim()) {
    return null;
  }

  const imagePath = image.trim().replace(/^\/+/, '');
  if (!imagePath.startsWith('images/') || imagePath.split('/').includes('..')) {
    return null;
  }

  return `${import.meta.env.BASE_URL}${imagePath}`;
}
