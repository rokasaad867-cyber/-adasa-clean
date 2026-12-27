import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
  return <label className="search-field"><Search size={20} aria-hidden="true" /><span className="sr-only">ابحث في المقالات</span><input type="search" placeholder="ابحث عن مقال..." value={value} onChange={(event) => onChange(event.target.value)} />{value && <button type="button" onClick={() => onChange('')} aria-label="مسح البحث"><X size={17} /></button>}</label>
}
