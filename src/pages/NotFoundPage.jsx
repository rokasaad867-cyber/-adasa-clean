import { Link } from 'react-router-dom'
import { ArrowRight, CameraOff } from 'lucide-react'

export default function NotFoundPage({ article = false }) {
  return <section className="not-found grid-background"><div className="container"><CameraOff size={46} /><span className="error-code">404</span><h1>{article ? 'المقال غير موجود' : 'الصفحة غير موجودة'}</h1><p>يبدو أنك وصلت إلى رابط غير صحيح. يمكنك العودة ومتابعة الاستكشاف.</p><Link className="button button-primary" to={article ? '/blog' : '/'}><ArrowRight size={18} /> {article ? 'العودة إلى المدونة' : 'العودة إلى الرئيسية'}</Link></div></section>
}
