const media = matchMedia('(prefers-reduced-motion: reduce)')
if (!media.matches && 'IntersectionObserver' in window) {
  const chapters = document.querySelectorAll('[data-chapter]')
  const links = [...document.querySelectorAll('.index a')]
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('in-view')
      for (const link of links) {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      }
    }
  }, {threshold: 0.35})
  for (const chapter of chapters) observer.observe(chapter)
}

const sellerPiece = document.querySelector('#seller-piece')
const sellerPreview = document.querySelector('#seller-preview')
if (sellerPiece && sellerPreview) {
  sellerPiece.addEventListener('change', () => {
    const { image, name } = sellerPiece.selectedOptions[0].dataset
    sellerPreview.hidden = !image
    if (!image) return
    const previewImage = sellerPreview.querySelector('img')
    previewImage.src = image
    previewImage.alt = name
    sellerPreview.querySelector('figcaption').textContent = 'Style reference · ' + name
  })
}
