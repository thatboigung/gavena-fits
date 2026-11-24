import React from 'react'

function clearPlaceholder(event) {
  event.currentTarget.removeAttribute('data-image-loading')
}

function checkCachedImage(image) {
  if (image?.complete) image.removeAttribute('data-image-loading')
}

export function LoadingImage({ src, decoding = 'async', ...props }) {
  return <img key={src} {...props} src={src} decoding={decoding} ref={checkCachedImage}
    data-image-loading={src ? '' : undefined} onLoad={clearPlaceholder} onError={clearPlaceholder} />
}

export function PageSkeleton() {
  return <div className="page-skeleton" role="status" aria-label="Loading page">
    <div className="skeleton-nav" aria-hidden="true"><span /><span /></div>
    <div className="skeleton-layout" aria-hidden="true">
      <div className="skeleton-copy"><span /><span /><span /></div>
      <span className="skeleton-feature" />
    </div>
  </div>
}
