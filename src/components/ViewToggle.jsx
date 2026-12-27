import { Grid2X2, List } from 'lucide-react'

export default function ViewToggle({ view, onChange }) {
  return <div className="view-toggle" role="group" aria-label="طريقة عرض المقالات">
    <button type="button" className={view === 'grid' ? 'active' : ''} aria-label="عرض شبكي" aria-pressed={view === 'grid'} onClick={() => onChange('grid')}><Grid2X2 size={18} /></button>
    <button type="button" className={view === 'list' ? 'active' : ''} aria-label="عرض قائمة" aria-pressed={view === 'list'} onClick={() => onChange('list')}><List size={19} /></button>
  </div>
}
