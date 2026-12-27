import { Link } from 'react-router-dom'
import { ArrowUpLeft, Clock3, Image as ImageIcon } from 'lucide-react'
import { postPath } from '../data/posts.js'

export default function BlogCard({ post, view = 'grid' }) {
  return <article className={`blog-card ${view === 'list' ? 'blog-card-list' : ''}`}>
    <Link to={postPath(post)} className="card-image-link" aria-label={`اقرأ ${post.title}`}>
      {post.image ? <img src={post.image} alt={post.title} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none' }} /> : <span className="image-fallback"><ImageIcon size={36} /></span>}
      {post.category && <span className="image-category">{post.category}</span>}
    </Link>
    <div className="card-content">
      <div className="card-meta">{post.date && <span>{post.date}</span>}{post.readingTime && <span><Clock3 size={14} /> {post.readingTime}</span>}</div>
      <h3><Link to={postPath(post)}>{post.title}</Link></h3>
      {post.excerpt && <p>{post.excerpt}</p>}
      <div className="card-bottom"><span className="card-author">{post.authorAvatar && <img src={post.authorAvatar} alt="" loading="lazy" />}{post.author || 'عدسة'}</span><Link to={postPath(post)} aria-label={`اقرأ ${post.title}`}><ArrowUpLeft size={20} /></Link></div>
    </div>
  </article>
}
