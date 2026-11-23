import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { useRoute } from './router.js'
import Landing from './pages/Landing.jsx'
import Shop from './pages/Shop.jsx'
import Legal, { legalTitle } from './pages/Legal.jsx'
import { BagDrawer } from './ui.jsx'
import { ModelModeProvider } from './model-mode.jsx'
import './style.css'

function App() {
  const { path, params } = useRoute()
  const shop = path.startsWith('/shop')
  const legal = path === '/legal' || path.startsWith('/legal/')
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = (legal ? legalTitle(path) : shop ? 'Shop the edit' : 'The everyday edit') + ' · Gavena Fits'
  }, [path, legal, shop])
  return <><div className="page-in" key={legal ? path : shop ? 'shop' : 'home'}>{legal ? <Legal path={path} /> : shop ? <Shop params={params} /> : <Landing />}</div><BagDrawer /></>
}

createRoot(document.getElementById('root')).render(<ModelModeProvider><App /></ModelModeProvider>)
