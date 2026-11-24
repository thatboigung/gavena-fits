import React, { useState } from 'react'
import { posts } from '../journal-data.js'
import { features } from '../journal-features.js'
import { moreFeatures } from '../journal-more-features.js'
import { journalStories } from '../journal-stories.js'
import { journalExtensions } from '../journal-extensions.js'
import { Footer, Header, Icon } from '../ui.jsx'
import { JournalPhoto, StoryCard } from './JournalCard.jsx'

const categories = ['All stories', 'Mindset', 'Culture', 'Wardrobe', 'Styling']

export default function Journal({ slug }) {
  const [category, setCategory] = useState(categories[0])
  const post = posts.find(entry => entry.slug === slug)
  const [opening, ...chapters] = (features[slug] ?? moreFeatures[slug] ?? []).slice(0, 4)
  const story = journalStories[slug]
  const extension = journalExtensions[slug]
  const [featured] = posts
  const visible = category === categories[0] ? posts.slice(1) : posts.filter(entry => entry.category === category)
  return <>
    <Header links={[[ '#/', 'Home'], ['#/shop', 'Shop']]} />
    {slug ? <main className="wrap journal-page journal-article">
      <a className="back" href="#/journal"><Icon name="back" size={18} /> Back to the Journal</a>
      {post ? <article>
        <header>
          <p className="journal-category">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="lead">{post.intro}</p>
        </header>
        <figure>
          <JournalPhoto post={post} eager />
        </figure>
        <div className="journal-copy">
          <p className="journal-opening">{opening}</p>
          <section className="journal-chapter">
            <h2>{story[0]}</h2>
            <p className="fine">An imagined scene</p>
            <p>{story[1]}</p>
            <p>{story[2]}</p>
          </section>
          <p>{post.context}</p>
          {chapters.map(([title, paragraph]) => <section className="journal-chapter" key={title}>
            <h2>{title}</h2>
            <p>{paragraph}</p>
          </section>)}
          <section className="journal-chapter">
            <h2>{extension[0]}</h2>
            {extension.slice(1).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <p>{post.takeaway}</p>
          {post.research && <p className="fine"><a href={post.research[1]} target="_blank" rel="noreferrer">{post.research[0]}</a></p>}
          <a className="btn btn-small" href="#/journal">Read more stories</a>
        </div>
      </article> : <h1>Story not found</h1>}
    </main> : <main className="wrap journal-page">
      <section className="journal-hero" aria-labelledby="journal-title">
        <div>
          <h1 id="journal-title">Gavena Journal</h1>
          <p className="lead">Stories about what we wear, how it feels and what it says. Explore personal style, wardrobe habits and the culture around getting dressed.</p>
          <a className="btn" href={'#/journal/' + featured.slug}>Read {featured.title.toLowerCase()}</a>
        </div>
        <JournalPhoto post={featured} eager />
      </section>
      <div className="journal-filters" role="group" aria-label="Filter journal stories">
        {categories.map(label => <button type="button" key={label} className={'chip' + (category === label ? ' on' : '')}
          aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>)}
      </div>
      <div className="journal-grid">
        {visible.map(entry => <StoryCard key={entry.slug} post={entry} />)}
      </div>
    </main>}
    <Footer />
  </>
}
