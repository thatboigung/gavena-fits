const photos = import.meta.glob('../cutouts/**/*.webp', {
  eager: true, query: '?url', import: 'default'
})
const originalPhotos = import.meta.glob('../photos/**/*.webp', {
  eager: true, query: '?url', import: 'default'
})

export function getAssetUrl(path: string): string {
  return photos['../cutouts/' + path.replace(/^\/?photos\//, '') + '.webp'] as string ?? ''
}

export const collectionPhotos = Object.entries(photos).map(([path, url]) => ({
  name: path.split('/').slice(2, -1).join(' / '),
  url: url as string
}))

export function getOriginalPhoto(path: string): string {
  return originalPhotos['../photos/' + path.replace(/^\/?photos\//, '') + '.webp'] as string ?? ''
}

export const originalPhotoArchive = Object.entries(originalPhotos).map(([path, url]) => ({
  name: path.split('/').slice(2, -1).join(' / '),
  url: url as string
}))
