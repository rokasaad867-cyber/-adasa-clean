import rawPosts from './posts.json'

// Keep the supplied data in posts.json. This adapter supports common JSON shapes
// without putting article text inside components.
const asText = (value) => {
  if (typeof value === 'string' || typeof value === 'number') return String(value)
  if (value && typeof value === 'object') return String(value.name || value.title || value.label || '')
  return ''
}

const getItems = (data) => {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.posts)) return data.posts
  if (Array.isArray(data?.articles)) return data.articles
  if (Array.isArray(data?.data)) return data.data
  if (Array.isArray(data?.data?.posts)) return data.data.posts
  return []
}

export const siteInfo = rawPosts.siteInfo || {}

export const posts = getItems(rawPosts).map((item, index) => ({
  ...item,
  id: String(item.id ?? item.slug ?? index + 1),
  slug: asText(item.slug ?? item.id ?? index + 1),
  title: asText(item.title ?? item.name),
  excerpt: asText(item.excerpt ?? item.summary ?? item.description),
  category: asText(item.category ?? item.categoryName ?? item.tag),
  image: item.image ? `/images/posts/${item.slug}.jpg` : asText(item.imageUrl ?? item.thumbnail ?? item.cover),
  originalImage: asText(item.image ?? item.imageUrl ?? item.thumbnail ?? item.cover),
  author: asText(item.author ?? item.authorName ?? item.writer),
  authorAvatar: item.author?.avatar ? `/images/authors/${item.id}.jpg` : asText(item.avatar),
  originalAuthorAvatar: asText(item.author?.avatar ?? item.avatar),
  authorRole: asText(item.author?.role),
  date: asText(item.date ?? item.publishedAt ?? item.publishDate ?? item.createdAt),
  readingTime: asText(item.readingTime ?? item.readTime ?? item.duration),
  content: item.content ?? item.body ?? item.article ?? '',
  featured: Boolean(item.featured ?? item.isFeatured),
}))

export const categories = [...new Set(posts.map((post) => post.category).filter(Boolean))]
export const categoryDetails = categories.map((name) => ({
  name,
  count: posts.filter((post) => post.category === name).length,
  color: rawPosts.categories?.find((item) => item.name === name)?.color || 'orange',
}))
export const postPath = (post) => `/blog/${encodeURIComponent(post.slug)}`

export const articleText = (post) => {
  const content = post.content
  if (typeof content === 'string') return content
  if (Array.isArray(content)) return content.map((part) => asText(part?.text ?? part?.content ?? part)).join(' ')
  return asText(content)
}

export const articleParagraphs = (post) => {
  const content = post.content
  if (Array.isArray(content)) return content.map((part) => asText(part?.text ?? part?.content ?? part)).filter(Boolean)
  return articleText(post).split(/\n\s*\n/).filter(Boolean)
}

export const articleBlocks = (post) => articleParagraphs(post).map((part) => {
  if (part.startsWith('## ')) return { type: 'heading', text: part.slice(3) }
  return { type: 'paragraph', text: part }
})
