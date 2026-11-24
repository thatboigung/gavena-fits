import React, { useEffect, useRef } from 'react'
import ivoryPose from '../assets/editorial/runway-ivory.webp'
import denimPose from '../assets/editorial/runway-denim.webp'
import { Cutout } from '../ui.jsx'

const words = ['GAvEna', 'FIts']
const mannequins = [
  { id: 'clean', image: ivoryPose, mode: 'male', name: 'Ivory & Ink' },
  { id: 'plain', image: denimPose, mode: 'female', name: 'Grey Polo & Indigo' }
]
const clamp = value => Math.max(0, Math.min(1, value))

export default function Runway({ onBrowse }) {
  const stageRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const title = stage.querySelector('.runway-title')
    const caption = stage.querySelector('.runway-caption')
    const firstWord = title.firstElementChild
    const secondWord = title.lastElementChild
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobile = window.matchMedia('(max-width: 700px)')
    const models = stage.querySelectorAll('.runway-model')
    const letters = stage.querySelectorAll('.runway-letter')
    let frame = 0
    let active = true
    let lastProgress

    function fitTitle() {
      if (!active) return
      if (!mobile.matches) {
        title.style.removeProperty('--runway-title-size')
        return
      }
      if (!firstWord.offsetHeight || !secondWord.offsetHeight || !title.offsetWidth) return
      const fontSize = Number.parseFloat(getComputedStyle(title).fontSize)
      const availableHeight = Math.max(1, caption.offsetTop - title.offsetTop - 16)
      const firstWordRatio = availableHeight / firstWord.offsetHeight
      const secondWordRatio = Math.max(1, availableHeight - secondWord.offsetTop) / secondWord.offsetHeight
      const widthRatio = stage.clientWidth * .78 / title.offsetWidth
      const fittedSize = fontSize * Math.min(firstWordRatio, secondWordRatio, widthRatio)
      title.style.setProperty('--runway-title-size', fittedSize + 'px')
    }

    function draw() {
      frame = 0
      const { top, height } = stage.getBoundingClientRect()
      const progress = motion.matches || !height ? 0 : clamp(-top / height)
      if (progress === lastProgress) return
      lastProgress = progress

      models.forEach((model, index) => {
        const walk = clamp((progress - .18 - index * .055) / .82)
        model.style.setProperty('--exit', (index === 0 ? -1 : 1) * walk * 12 + 'vw')
        model.style.setProperty('--stride', Math.sin(walk * Math.PI * 6) * 4 + 'px')
      })
      letters.forEach((letter, index) => {
        letter.style.setProperty('--shift', clamp((progress - .7 - index * .01) / .3) * .2)
      })
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    fitTitle()
    document.fonts?.ready.then(fitTitle)
    draw()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', fitTitle)
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    return () => {
      active = false
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', fitTitle)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
    }
  }, [])

  return <section ref={stageRef} className="runway-stage" aria-labelledby="runway-title">
    <h1 id="runway-title" className="runway-title" aria-label="Gavena Fits">
      {words.map((word, wordIndex) => <span className="runway-word" key={word} aria-hidden="true">
        {[...word].map((letter, index) => <span key={index} className="runway-letter" style={{ '--letter-index': index + (wordIndex ? words[0].length : 0) }}><span>{letter}</span></span>)}
      </span>)}
    </h1>
    <div className="runway-models">
      {mannequins.map(({ id, image, mode, name }) => <div key={id} className="runway-model">
        <Cutout src={image} alt={name + ' on a ' + mode + ' faceless mannequin'} eager />
      </div>)}
    </div>
    <div className="runway-caption">
      <p>Fit goes hard. Feels like you.</p>
      <a className="btn" href="#edit" onClick={onBrowse}>Explore the fits</a>
    </div>
  </section>
}
