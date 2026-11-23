function secureCatalogueLink(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : null
  } catch {
    return null
  }
}

export function matchingSellers(catalogue, pieceId) {
  return catalogue.flatMap(seller => {
    const link = secureCatalogueLink(seller.catalogueUrl)
    const items = seller.items.filter(item => item.pieceId === pieceId && item.available === true)
    return link && items.length ? [{ ...seller, link, items }] : []
  })
}
