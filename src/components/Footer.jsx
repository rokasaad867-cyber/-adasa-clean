import { Link } from 'react-router-dom'
import { Aperture, ArrowUpLeft, Globe, Mail, MessageCircle, UsersRound, Video } from 'lucide-react'
import { siteInfo } from '../data/posts.js'

const socialIcons = { twitter: MessageCircle, github: Globe, linkedin: UsersRound, youtube: Video }

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-top">
      <div className="footer-intro"><Link to="/" className="brand"><span className="brand-icon"><Aperture size={27} /></span><span className="brand-copy"><strong>{siteInfo.name || 'عدسة'}</strong><small>{siteInfo.tagline || 'عالم التصوير الفوتوغرافي'}</small></span></Link><p>{siteInfo.description}</p><div className="social-links">{Object.entries(siteInfo.social || {}).map(([name, url]) => { const Icon = socialIcons[name]; return Icon && <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon size={17} /></a> })}</div></div>
      <div><h3>استكشف</h3><Link to="/">الرئيسية</Link><Link to="/blog">المدونة</Link><Link to="/about">من نحن</Link></div>
      <div><h3>معلومات</h3><Link to="/privacy">سياسة الخصوصية</Link><Link to="/terms">شروط الاستخدام</Link>{siteInfo.email && <a href={`mailto:${siteInfo.email}`}><Mail size={15} /> {siteInfo.email}</a>}</div>
      <div className="footer-invite"><h3>قصتك تبدأ بصورة</h3><p>تصفح المقالات وتعلّم شيئًا جديدًا اليوم.</p><Link to="/blog">استكشف المدونة <ArrowUpLeft size={17} /></Link></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} عدسة. جميع الحقوق محفوظة.</span><span>صُنع بشغف للتصوير</span></div>
  </footer>
}
