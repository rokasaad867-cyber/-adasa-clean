import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import useScrollToTop from '../hooks/useScrollToTop.js'

export default function SiteLayout() {
  useScrollToTop()
  return <div className="site-shell"><Navbar /><main id="main-content"><Outlet /></main><Footer /></div>
}
