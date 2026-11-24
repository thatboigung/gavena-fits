import React from 'react'
import { LoadingImage } from '../loading.jsx'

export function JournalPhoto({ post, eager = false }) {
  return <LoadingImage className="journal-photo" src={post.image} alt={post.alt} loading={eager ? 'eager' : 'lazy'} />
}

export function StoryCard({ post, heading: Heading = 'h2' }) {
  return <article className="journal-card">
    <a href={'#/journal/' + post.slug}>
      <JournalPhoto post={post} />
      <div><p className="journal-category">{post.category}</p><Heading>{post.title}</Heading><p>{post.intro}</p></div>
    </a>
  </article>
}
