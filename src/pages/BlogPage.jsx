import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import BlogCard from '../components/BlogCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import Pagination from '../components/Pagination.jsx'
import ViewToggle from '../components/ViewToggle.jsx'
import { articleText, categories, posts } from '../data/posts.js'

const PAGE_SIZE = 6

export default function BlogPage() {
  const [params] = useSearchParams()
  const requestedCategory = params.get('category')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(categories.includes(requestedCategory) ? requestedCategory : 'الكل')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)

  useEffect(() => { setCategory(categories.includes(requestedCategory) ? requestedCategory : 'الكل') }, [requestedCategory])
  useEffect(() => { setPage(1) }, [query, category])

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('ar')
    return posts.filter((post) => {
      const matchesCategory = category === 'الكل' || post.category === category
      const haystack = [post.title, post.excerpt, post.category, post.author, articleText(post)].join(' ').toLocaleLowerCase('ar')
      return matchesCategory && (!needle || haystack.includes(needle))
    })
  }, [query, category])
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const changePage = (next) => { setPage(next); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return <div className="page-wrap"><div className="page-banner grid-background"><div className="container"><span className="section-kicker">مدونة عدسة</span><h1>استكشف عالم التصوير</h1><p>مقالات ملهمة ونصائح عملية تساعدك على تطوير نظرتك الإبداعية.</p></div></div>
    <section className="section container blog-section" aria-label="المقالات"><div className="blog-toolbar"><SearchBar value={query} onChange={setQuery} /><ViewToggle view={view} onChange={setView} /></div>
      <CategoryFilter categories={categories} selected={category} onChange={setCategory} />
      <div className="results-heading"><h2>جميع المقالات</h2><span>{filtered.length} مقالة</span></div>
      {visible.length ? <div className={view === 'list' ? 'posts-list' : 'posts-grid'}>{visible.map((post) => <BlogCard key={post.id} post={post} view={view} />)}</div> : <div className="content-empty"><SearchX size={40} /><h3>{posts.length ? 'لا توجد نتائج' : 'لا توجد مقالات بعد'}</h3><p>{posts.length ? 'جرّب كلمة بحث أخرى أو اختر تصنيفًا مختلفًا.' : 'أضف ملف البيانات الأصلي إلى src/data/posts.json لعرض المقالات.'}</p>{posts.length > 0 && <button type="button" className="button button-outline" onClick={() => { setQuery(''); setCategory('الكل') }}>إظهار كل المقالات</button>}</div>}
      <Pagination page={page} totalPages={totalPages} onChange={changePage} />
    </section></div>
}
