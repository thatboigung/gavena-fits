import React from 'react'
import { LoadingImage } from '../loading.jsx'

export default function EditorialGallery({ photos, showCaptions = true }) {
  return <div className="editorial-masonry">
    {photos.map(({ src, alt, caption, link }) => {
      const photo = <LoadingImage src={src} alt={alt} loading="lazy" />
      return <figure key={src}>
        {!showCaptions && link ? <a href={link} aria-label={'Shop the look. ' + alt}>{photo}</a> : photo}
        {showCaptions && caption && <figcaption>{caption}{link && <> · <a href={link}>Shop the piece</a></>}</figcaption>}
      </figure>
    })}
  </div>
}
