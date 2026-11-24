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
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = (black ? 'BlACK' : geraldin ? 'Naia by Geraldin Knife' : investor ? stock ? 'Propose Stock' : 'Investors & Partners' : journal ? posts.find(post => post.slug === slug)?.title ?? 'Journal' : legal ? legalTitle(path) : shop ? 'Shop' : 'The everyday edit') + ' · Gavena Fits'
  }, [path, black, geraldin, investor, stock, journal, slug, legal, shop])
  return <><div className={black ? 'page-in black-theme' : 'page-in'} key={black || geraldin || investor || journal || legal ? path : shop ? 'shop' : 'home'}>
    <Suspense fallback={<PageSkeleton />}>
      {black ? <BlackCollection key={params.get('edition')} edition={params.get('edition')} pieceId={params.get('piece')} /> : geraldin ? <Naia pieceId={params.get('piece')} /> : investor ? <Investors stock={stock} /> : journal ? <Journal slug={slug} /> : legal ? <Legal path={path} /> : shop ? <Shop params={params} /> : <Landing />}
    </Suspense>
  </div><BagDrawer /></>
}

createRoot(document.getElementById('root')).render(<ModelModeProvider><App /></ModelModeProvider>)
