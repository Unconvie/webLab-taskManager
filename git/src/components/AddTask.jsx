function AddTask({ categories, onAdd }) {
  function handleSubmit(e) {
    e.preventDefault()
    var form = e.target
    var text = form.text.value
    var category = form.category.value
    if (text.trim() === '') {
      return
    }
    onAdd(text.trim(), category)
    form.text.value = ''
  }

  return (
    <form className="add-form panel" onSubmit={handleSubmit}>
      <input type="text" name="text" placeholder="Текст задачи" />
      <select name="category">
        {categories.map(function (cat) {
          return (
            <option key={cat} value={cat}>{cat}</option>
          )
        })}
      </select>
      <button type="submit">Добавить</button>
    </form>
  )
}

export default AddTask
