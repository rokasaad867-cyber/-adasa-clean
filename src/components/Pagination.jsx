import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null
  return <nav className="pagination" aria-label="صفحات المقالات">
    <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="الصفحة السابقة"><ChevronRight size={18} /></button>
    {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => <button key={number} type="button" className={page === number ? 'active' : ''} aria-current={page === number ? 'page' : undefined} onClick={() => onChange(number)}>{number}</button>)}
    <button type="button" onClick={() => onChange(page + 1)} disabled={page === totalPages} aria-label="الصفحة التالية"><ChevronLeft size={18} /></button>
  </nav>
}
