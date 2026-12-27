import { Link } from 'react-router-dom'
import { ArrowLeft, BookOpenText, Camera, FolderOpen, Info, PenLine, UsersRound } from 'lucide-react'
import BlogCard from '../components/BlogCard.jsx'
import { categoryDetails, posts } from '../data/posts.js'

const stats = [
  { icon: BookOpenText, value: '50+', label: 'مقالة' },
  { icon: UsersRound, value: '10ألف+', label: 'قارئ' },
  { icon: FolderOpen, value: '4', label: 'تصنيفات' },
  { icon: PenLine, value: '6', label: 'كاتب' },
]

export default function HomePage() {
  const featured = posts.filter((post) => post.featured).slice(0, 3)
  const topPosts = featured.length ? featured : posts.slice(0, 3)
  return <>
    <section className="hero grid-background">
      <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
      <div className="container hero-inner">
        <span className="eyebrow"><span className="eyebrow-dot" /> مرحباً بك في عدسة <span className="eyebrow-dot dim" /></span>
        <h1>اكتشف <span>فن</span><br />التصوير الفوتوغرافي</h1>
        <p className="hero-description">انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
        <div className="hero-actions"><Link className="button button-primary" to="/blog">استكشف المقالات <ArrowLeft size={19} /></Link><Link className="button button-outline" to="/about"><Info size={18} /> اعرف المزيد</Link></div>
        <div className="stats-grid" aria-label="عدسة بالأرقام">{stats.map(({ icon: Icon, value, label }) => <div className="stat-card" key={label}><Icon size={25} fill="currentColor" strokeWidth={1.7} /><strong>{value}</strong><span>{label}</span></div>)}</div>
      </div>
    </section>
    <section className="section container" aria-labelledby="featured-title">
      <div className="section-heading"><div><span className="section-kicker">مختارات عدسة</span><h2 id="featured-title">مقالات مميزة</h2><p>أفكار ونصائح تستحق القراءة.</p></div><Link to="/blog" className="text-link">عرض كل المقالات <ArrowLeft size={18} /></Link></div>
      {topPosts.length ? <div className="posts-grid">{topPosts.map((post) => <BlogCard key={post.id} post={post} />)}</div> : <div className="content-empty"><Camera size={36} /><h3>المقالات قادمة قريبًا</h3><p>ستظهر المقالات هنا بعد إضافة ملف البيانات الأصلي.</p></div>}
    </section>
    <section className="section category-section"><div className="container"><div className="section-heading"><div><span className="section-kicker">اكتشف شغفك</span><h2>تصفح حسب التصنيف</h2><p>اختر الموضوع الذي يلهمك.</p></div></div>
      {categoryDetails.length ? <div className="home-categories">{categoryDetails.map((category, index) => <Link to={`/blog?category=${encodeURIComponent(category.name)}`} className={`home-category color-${category.color}`} key={category.name}><span className="category-number">0{index + 1}</span><Camera size={29} /><strong>{category.name}</strong><small>{category.count} مقالات</small><ArrowLeft size={19} /></Link>)}</div> : <div className="content-empty compact"><FolderOpen size={32} /><p>ستظهر التصنيفات بعد إضافة ملف البيانات الأصلي.</p></div>}</div></section>
    <section className="section container" aria-labelledby="latest-title"><div className="section-heading"><div><span className="section-kicker">آخر ما نشرنا</span><h2 id="latest-title">أحدث المقالات</h2><p>تابع أحدث الأفكار في عالم التصوير.</p></div><Link to="/blog" className="text-link">جميع المقالات <ArrowLeft size={18} /></Link></div>
      {posts.length ? <div className="posts-grid">{posts.filter((post) => !post.featured).slice(0, 3).map((post) => <BlogCard key={post.id} post={post} />)}</div> : <div className="content-empty compact"><BookOpenText size={32} /><p>ستظهر أحدث المقالات هنا عند إضافة البيانات.</p></div>}</section>
    <section className="cta-section container"><div><span className="section-kicker">انطلق الآن</span><h2>ابدأ رحلتك مع التصوير</h2><p>مقال واحد قد يغيّر الطريقة التي ترى بها العالم من خلال عدستك.</p></div><Link to="/blog" className="button button-primary">ابدأ القراءة <ArrowLeft size={18} /></Link></section>
  </>
}
