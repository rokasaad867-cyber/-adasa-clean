export default function CategoryFilter({ categories, selected, onChange }) {
  return <div className="category-filter" role="group" aria-label="تصفية حسب التصنيف">
    {['الكل', ...categories].map((category) => <button key={category} type="button" className={selected === category ? 'category-button active' : 'category-button'} onClick={() => onChange(category)} aria-pressed={selected === category}>{category}</button>)}
  </div>
}
