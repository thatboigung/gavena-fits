import React, { useEffect, useState } from 'react'
import { AddButton, Footer, Header, Icon, Modal, WhatsAppIcon } from '../ui.jsx'
import { plainLink } from '../cart.js'
import { naiaPieces, naiaPieceById } from '../naia/collection.js'
import { archiveEntries, studioEntries } from '../naia/data/archive.ts'
import { getAssetUrl, getOriginalPhoto, collectionPhotos, originalPhotoArchive } from '../naia/lib/assets.ts'
import EditorialGallery from './EditorialGallery.jsx'
import { LoadingImage } from '../loading.jsx'

const categories = ['All', ...new Set(naiaPieces.map(piece => piece.category))]
const heroPhotos = [
  ['Fairy Puke Twinset/IMG_0194.PNG', 'Fairy Puke Twinset styled on the studio steps'],
  ['granny sqare 2 piece/IMG_0244.PNG', 'Granny Square 2 Piece styled by a brick staircase'],
  ['two toned crochet tank top/IMG_0237.PNG', 'Two-toned crochet tank styled with loose trousers on a rooftop']
].map(([path, alt]) => [getOriginalPhoto(path), alt])
const wornPhotos = [
  ['Fairy Puke Twinset/IMG_0194.PNG', 'Fairy Puke Twinset styled on the studio steps', 'Fairy Puke Twinset', 1],
  ['FEMME/Dehanna/IMG_0254.PNG', 'Blue Dehanna crochet set in the studio', 'Dehanna', 6],
  ['FEMME/Jazz/IMG_0230.PNG', 'Green Jazz crochet set with a drawstring skirt', 'Jazz', 7],
  ['FEMME/Petunia/IMG_0257.PNG', 'Pink and black Petunia crochet styled with a long pink tie', 'Petunia', 5],
  ['granny sqare 2 piece/IMG_0244.PNG', 'Granny Square 2 Piece beside a brick staircase', 'Granny Square 2 Piece', 27],
  ['two toned crochet tank top/IMG_0237.PNG', 'Two-toned crochet tank with wide trousers on a rooftop', 'Two-toned crochet tank', 25],
  ['shrug-meshsleeves/mesh shrug/IMG_0223.PNG', 'Dark crochet mesh shrug layered over a white top', 'Mesh Shrug', 11],
  ['bag+top/Bow set(top+bag)/IMG_0250.PNG', 'Matching charcoal crochet top and bag with pink bows worn with denim', 'Bow Set', 9],
  ['Daisy/IMG_0233.JPG.jpeg', 'Lime Daisy crochet halter styled with a matching skirt', 'Daisy Top', 23]
].map(([path, alt, caption, id]) => ({
  src: getOriginalPhoto(path), alt, caption, link: '#/geraldin?piece=naia-' + id
}))
const workshops = ['Structural Crochet Foundations', 'Natural Dyeing Workshops', 'Zero-Waste Pattern Development']

function jump(id) {
  document.getElementById(id)?.scrollIntoView({ block: 'start' })
}

export default function Naia({ pieceId }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(null)
  const visible = naiaPieces.filter(piece =>
    (category === 'All' || piece.category === category) &&
    [piece.name, piece.category, piece.description].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  )

  useEffect(() => {
    setActive(pieceId ? naiaPieceById(pieceId.startsWith('naia-') ? pieceId : 'naia-' + pieceId) ?? null : null)
  }, [pieceId])

  return <>
    <Header links={[[ '#/', 'Home'], ['#/shop', 'Shop']]} />
    <main className="naia-page">
      <section className="section naia-hero">
        <div className="wrap naia-split">
          <div>
            <h1>Naia Crochet</h1>
            <p className="naia-byline">By Geraldin Knife</p>
            <p className="lead">Hand-looped crochet, designed for the ethereal and the everyday. Explore Naia’s sets, bralettes, shrugs and accessories as part of Gavena Fits.</p>
            <div className="editorial-actions">
              <button className="btn" onClick={() => jump('naia-collection')}>Explore the collection</button>
              <button className="link" onClick={() => jump('naia-custom')}>Request a custom piece</button>
            </div>
          </div>
          <div className="naia-collage">
            {heroPhotos.map(([photo, alt]) => <LoadingImage key={photo} src={photo} alt={alt} />)}
          </div>
        </div>
      </section>

      <section className="section wrap" id="naia-collection" aria-labelledby="naia-collection-heading">
        <h2 id="naia-collection-heading">The crochet collection</h2>
        <p className="muted">Product-only previews are recreated from Naia’s photos. Open a piece for more views where available.</p>
        <div className="naia-tools">
          <label className="search"><Icon name="search" size={18} /><input type="search" aria-label="Search Naia Crochet" placeholder="Search crochet pieces" value={query} onChange={event => setQuery(event.target.value)} /></label>
          <div className="mood-picker" role="group" aria-label="Crochet categories">
            {categories.map(name => <button key={name} className="mood-choice" aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>)}
          </div>
        </div>
        <div className="naia-product-grid">
          {visible.map(piece => <article className="naia-card" key={piece.id}>
            <button className="naia-photo-button" aria-label={'View ' + piece.name} aria-haspopup="dialog" onClick={() => setActive(piece)}>
              <LoadingImage src={getAssetUrl(piece.images[0])} alt={piece.name} loading="lazy" />
            </button>
            <div className="naia-card-details">
              <div><p className="muted">{piece.category}</p><h3>{piece.name}</h3><p>${piece.price}</p></div>
              <AddButton piece={piece} />
            </div>
          </article>)}
        </div>
        {!visible.length && <p>No pieces match your search.</p>}
      </section>

      <section className="section naia-worn" aria-labelledby="naia-worn-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="naia-worn-title">Naia, worn</h2>
            <p className="lead">Geraldin’s original photographs show the crochet on people, with the layers, accessories and settings she styled around it.</p>
          </div>
          <EditorialGallery photos={wornPhotos} />
          <details className="naia-details">
            <summary>View all original photographs</summary>
            <div className="naia-photo-grid naia-original-grid">
              {originalPhotoArchive.map(photo => <a key={photo.url} href={photo.url} target="_blank" rel="noreferrer">
                <LoadingImage src={photo.url} alt={photo.name} loading="lazy" />
              </a>)}
            </div>
          </details>
        </div>
      </section>

      <section className="section naia-story">
        <div className="wrap naia-split">
          <div><h2>Slowing down to the rhythm of the stitch</h2><p className="lead">Each piece is hand-looped with patience and intention.</p></div>
          <div className="naia-copy">
            <p>Geraldin Knife founded Naia Artistry on the belief that garments can carry the feeling of how they were made. Her studio works at the pace of the crochet hook, exploring the texture and shape that each fibre gives a finished piece.</p>
            <p>Naia’s original studio notes describe a practice centred on sustainable fibres and natural dyes. The shoreline and the lines of modern architecture influence Geraldin’s work. In the Fairy Puke series, unexpected colours and textures sit together in the same piece.</p>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="naia-archive">
        <h2 id="naia-archive">From Geraldin Knife</h2>
        <div className="journal-grid naia-archive-grid">
          {studioEntries.map(entry => <article key={entry.title}>
            <LoadingImage className="journal-photo" src={getAssetUrl(entry.image)} alt="" loading="lazy" />
            <p className="journal-category">{entry.date}</p><h3>{entry.title}</h3><p>{entry.excerpt}</p>
          </article>)}
        </div>
        <details className="journal-video naia-details">
          <summary>More studio notes and collection photography</summary>
          <div className="naia-copy">
            {archiveEntries.map(entry => <article key={entry.id}><p className="journal-category"><time dateTime={entry.date}>{entry.date}</time></p><h3>{entry.title}</h3><p>{entry.excerpt}</p></article>)}
          </div>
          <div className="naia-photo-grid">
            {collectionPhotos.map(photo => <a key={photo.url} href={photo.url} target="_blank" rel="noreferrer">
              <LoadingImage src={photo.url} alt={photo.name} loading="lazy" />
            </a>)}
          </div>
        </details>
      </section>

      <section className="section naia-requests" id="naia-custom" aria-label="Custom crochet and workshops">
        <div className="wrap naia-split">
          <NaiaForm />
          <NaiaForm workshop />
        </div>
      </section>
    </main>
    <Footer />
    <Modal open={Boolean(active)} onClose={() => setActive(null)} label={active?.name}>
      {active && <NaiaProduct key={active.id} piece={active} />}
    </Modal>
  </>
}

function NaiaProduct({ piece }) {
  const [image, setImage] = useState(0)
  return <div className="naia-product-detail">
    <div>
      <LoadingImage className="naia-detail-image" src={getAssetUrl(piece.images[image])} alt={piece.name + ', ' + (image === 0 ? 'product view' : 'photo ' + (image + 1))} />
      {piece.images.length > 1 && <div className="naia-thumbnails" aria-label="Product photos">
        {piece.images.map((photo, index) => <button className="naia-photo-button" key={photo} aria-pressed={image === index} aria-label={'View photo ' + (index + 1)} onClick={() => setImage(index)}>
          <LoadingImage src={getAssetUrl(photo)} alt="" />
        </button>)}
      </div>}
    </div>
    <div className="naia-product-info">
      <p className="muted">{piece.category}</p>
      <h2>{piece.name}</h2>
      <p>${piece.price}</p>
      <p>{piece.description}</p>
      {piece.options?.length > 0 && <p>Custom options: {piece.options.join(', ')}. Add your preferences to the order notes.</p>}
      {piece.customizable && !piece.options?.length && <p>Custom requests are welcome. Tell us your preferences in the order notes.</p>}
      <AddButton piece={piece} label="Add to bag" />
    </div>
  </div>
}

function NaiaForm({ workshop = false }) {
  const [draft, setDraft] = useState('')
  return <div>
    <h2>{workshop ? 'Learn the art of the loop' : 'Request a custom piece'}</h2>
    <p>{workshop ? 'Ask about Naia’s workshops, from foundational stitches to sculptural crochet.' : 'Tell us the shape, colours and mood of the crochet piece you have in mind.'}</p>
    {workshop && <ul>{workshops.map(name => <li key={name}>{name}</li>)}</ul>}
    <form className="seller-form" onChange={() => setDraft('')} onSubmit={event => {
      event.preventDefault()
      const fields = [...new FormData(event.currentTarget)].map(([name, value]) => name + ': ' + String(value).trim())
      setDraft(plainLink(['Hi Gavena Fits! ' + (workshop ? 'I’d like to ask about Naia’s workshops.' : 'I’d like to request a custom Naia crochet piece.'), ...fields].join('\n')))
    }}>
      <label>Your name<input name="Name" required maxLength={80} autoComplete="name" /></label>
      <label>Email address<input name="Email" required type="email" maxLength={120} autoComplete="email" /></label>
      {workshop ? <label>Experience level<select name="Experience level">
        <option>Beginner Loopist</option><option>Intermediate Weaver</option><option>Advanced Sculptor</option>
      </select></label> : <label>Your idea<textarea name="Idea" rows={4} required maxLength={1000} /></label>}
      {draft ? <a className="btn btn-wa" href={draft} target="_blank" rel="noreferrer"><WhatsAppIcon /> Open WhatsApp draft</a>
        : <button className="btn">Prepare WhatsApp draft</button>}
    </form>
  </div>
}
