import React, { lazy, Suspense, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { useRoute } from './router.js'
import Landing from './pages/Landing.jsx'
import Legal, { legalTitle } from './pages/Legal.jsx'
import { posts } from './journal-data.js'
import { BagDrawer } from './ui.jsx'
import { ModelModeProvider } from './model-mode.jsx'
import { PageSkeleton } from './loading.jsx'
import './style.css'

const Shop = lazy(() => import('./pages/Shop.jsx'))
const Investors = lazy(() => import('./pages/Investors.jsx'))
const Journal = lazy(() => import('./pages/Journal.jsx'))
const Naia = lazy(() => import('./pages/Naia.jsx'))
const BlackCollection = lazy(() => import('./pages/BlackCollection.jsx'))
const MusicGroup = lazy(() => import('./pages/MusicGroup.jsx'))
const MusicCourses = lazy(() => import('./pages/MusicCourses.jsx'))

function App() {
  const { path, params } = useRoute()
  const shop = path.startsWith('/shop')
  const legal = path === '/legal' || path.startsWith('/legal/')
  const investor = ['/investors', '/investors/stock', '/sellers', '/sellers/register'].includes(path)
  const stock = path === '/investors/stock' || path === '/sellers/register'
  const journal = path === '/journal' || path.startsWith('/journal/')
  const slug = journal ? path.split('/')[2] : undefined
  const geraldin = path === '/geraldin'
  const black = path === '/black'
  const course = ['/music/courses', '/music/lyrics', '/music/writing'].includes(path)
  const music = path === '/music' || course
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = (course ? path === '/music/writing' ? 'GMG Writing Room' : path === '/music/lyrics' ? 'GMG Lyrics Room' : 'GMG Courses' : music ? 'Gavena Music Group' : black ? 'BlACK' : geraldin ? 'Naia by Geraldin Knife' : investor ? stock ? 'Propose Stock' : 'Investors & Partners' : journal ? posts.find(post => post.slug === slug)?.title ?? 'Journal' : legal ? legalTitle(path) : shop ? 'Shop' : 'The everyday edit') + ' · Gavena Fits'
  }, [path, black, music, geraldin, investor, stock, journal, slug, legal, shop])
  return <><div className={black || music ? 'page-in black-theme' : 'page-in'} key={black || music || geraldin || investor || journal || legal ? path : shop ? 'shop' : 'home'}>
    <Suspense fallback={<PageSkeleton />}>
      {course ? <MusicCourses mode={path.split('/')[2]} /> : music ? <MusicGroup /> : black ? <BlackCollection key={params.get('edition')} edition={params.get('edition')} pieceId={params.get('piece')} /> : geraldin ? <Naia pieceId={params.get('piece')} /> : investor ? <Investors stock={stock} /> : journal ? <Journal slug={slug} /> : legal ? <Legal path={path} /> : shop ? <Shop params={params} /> : <Landing />}
    </Suspense>
  </div><BagDrawer /></>
}

createRoot(document.getElementById('root')).render(<ModelModeProvider><App /></ModelModeProvider>)
