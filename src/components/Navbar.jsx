import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Aperture, Menu, Search, X } from 'lucide-react'

const links = [{ to: '/', label: 'الرئيسية', end: true }, { to: '/blog', label: 'المدونة' }, { to: '/about', label: 'من نحن' }]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const close = () => setOpen(false)
  return <header className="site-header">
    <div className="container navbar">
      <Link className="brand" to="/" onClick={close} aria-label="عدسة، الرئيسية">
        <span className="brand-icon"><Aperture size={27} strokeWidth={1.4} /></span>
        <span className="brand-copy"><strong>عدسة</strong><small>عالم التصوير الفوتوغرافي</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="التنقل الرئيسي">
        {links.map((link) => <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{link.label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <Link className="search-shortcut" to="/blog" aria-label="البحث في المقالات"><Search size={20} /></Link>
        <Link className="button button-primary nav-cta" to="/blog">ابدأ القراءة</Link>
        <button className="menu-button" type="button" aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
    </div>
    {open && <nav className="mobile-nav" aria-label="قائمة الهاتف">{links.map((link) => <NavLink key={link.to} to={link.to} end={link.end} onClick={close} className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}>{link.label}</NavLink>)}</nav>}
  </header>
}
