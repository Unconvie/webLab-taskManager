function SearchBar({ value, onChange }) {
  return (
    <div className="panel">
      <input
        type="text"
        placeholder="Поиск по тексту"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar
