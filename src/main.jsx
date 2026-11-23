import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { useRoute } from './router.js'
import Landing from './pages/Landing.jsx'
import Shop from './pages/Shop.jsx'
import Legal, { legalTitle } from './pages/Legal.jsx'
import Sellers from './pages/Sellers.jsx'
import { BagDrawer } from './ui.jsx'
import { ModelModeProvider } from './model-mode.jsx'
import './style.css'

function App() {
  const { path, params } = useRoute()
  const shop = path.startsWith('/shop')
  const legal = path === '/legal' || path.startsWith('/legal/')
  const seller = path === '/sellers' || path === '/sellers/register'
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = (seller ? 'For Sellers' : legal ? legalTitle(path) : shop ? 'Shop' : 'The everyday edit') + ' · Gavena Fits'
  }, [path, seller, legal, shop])
  return <><div className="page-in" key={seller ? path + params.toString() : legal ? path : shop ? 'shop' : 'home'}>
    {seller ? <Sellers account={path.endsWith('/register')} mode={params.get('mode')} /> : legal ? <Legal path={path} /> : shop ? <Shop params={params} /> : <Landing />}
  </div><BagDrawer /></>
}

createRoot(document.getElementById('root')).render(<ModelModeProvider><App /></ModelModeProvider>)
