import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CalendarDays, Clock3, UserRound, Image as ImageIcon } from 'lucide-react'
import BlogCard from '../components/BlogCard.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import { articleBlocks, posts } from '../data/posts.js'

export default function BlogDetailsPage() {
  const { id } = useParams()
  const post = posts.find((item) => item.id === id || item.slug === id)
  if (!post) return <NotFoundPage article />
  const related = posts.filter((item) => item.id !== post.id && item.category === post.category).slice(0, 3)
  const blocks = articleBlocks(post)
  return <div className="page-wrap"><article className="article-page container">
    <Link className="back-link" to="/blog"><ArrowRight size={18} /> العودة إلى المدونة</Link>
    <div className="article-heading">{post.category && <span className="article-category">{post.category}</span>}<h1>{post.title}</h1>{post.excerpt && <p>{post.excerpt}</p>}<div className="article-meta">{post.author && <span className="article-author">{post.authorAvatar ? <img src={post.authorAvatar} alt="" /> : <UserRound size={17} />} <span>{post.author}{post.authorRole && <small>{post.authorRole}</small>}</span></span>}{post.date && <span><CalendarDays size={17} /> {post.date}</span>}{post.readingTime && <span><Clock3 size={17} /> {post.readingTime}</span>}</div></div>
    <div className="article-image">{post.image ? <img src={post.image} alt={post.title} /> : <ImageIcon size={52} />}</div>
    <div className="article-body">{blocks.length ? blocks.map((block, index) => block.type === 'heading' ? <h2 key={index}>{block.text}</h2> : <p key={index}>{block.text}</p>) : <p>{post.excerpt}</p>}{post.tags?.length > 0 && <div className="article-tags">{post.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>}</div>
  </article>{related.length > 0 && <section className="section container"><div className="section-heading"><div><span className="section-kicker">قد يعجبك أيضًا</span><h2>مقالات ذات صلة</h2></div><Link className="text-link" to="/blog">عرض الجميع <ArrowRight size={18} /></Link></div><div className="posts-grid">{related.map((item) => <BlogCard key={item.id} post={item} />)}</div></section>}</div>
}
