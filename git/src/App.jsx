import { useState, useEffect } from 'react'
import AddTask from './components/AddTask'
import SearchBar from './components/SearchBar'
import TaskStats from './components/TaskStats'
import TaskList from './components/TaskList'

var defaultTasks = [
  {
    id: 1,
    text: 'Изучить React',
    completed: false,
    createdAt: '24.05.2026',
    category: 'Учёба'
  },
  {
    id: 2,
    text: 'Купить продукты',
    completed: true,
    createdAt: '23.05.2026',
    category: 'Дом'
  }
]

function App() {
  const [tasks, setTasks] = useState(defaultTasks)
  const [nextId, setNextId] = useState(3)
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('Все')

  const categories = ['Учёба', 'Работа', 'Дом']
  const filterCategories = ['Все', 'Учёба', 'Работа', 'Дом']

  useEffect(() => {
    var saved = localStorage.getItem('taskManagerTasks')
    if (saved) {
      var data = JSON.parse(saved)
      setTasks(data.tasks)
      setNextId(data.nextId)
    }
  }, [])

  useEffect(() => {
    var data = {
      tasks: tasks,
      nextId: nextId
    }
    localStorage.setItem('taskManagerTasks', JSON.stringify(data))
  }, [tasks, nextId])

  function addTask(text, category) {
    var date = new Date().toLocaleDateString('ru-RU')
    setTasks(tasks.concat([{
      id: nextId,
      text: text,
      completed: false,
      createdAt: date,
      category: category
    }]))
    setNextId(nextId + 1)
  }

  function toggleTask(id) {
    setTasks(tasks.map(function (task) {
      if (task.id === id) {
        return {
          id: task.id,
          text: task.text,
          completed: !task.completed,
          createdAt: task.createdAt,
          category: task.category
        }
      }
      return task
    }))
  }

  function clearCompleted() {
    setTasks(tasks.filter(function (task) {
      return !task.completed
    }))
  }

  var total = tasks.length
  var completedCount = tasks.filter(function (t) { return t.completed }).length
  var activeCount = total - completedCount

  var visibleTasks = tasks
  if (search !== '') {
    visibleTasks = visibleTasks.filter(function (task) {
      return task.text.toLowerCase().indexOf(search.toLowerCase()) !== -1
    })
  }
  if (filterCategory !== 'Все') {
    visibleTasks = visibleTasks.filter(function (task) {
      return task.category === filterCategory
    })
  }

  return (
    <div className="app">
      <h1>Менеджер задач</h1>
      <AddTask categories={categories} onAdd={addTask} />
      <SearchBar value={search} onChange={setSearch} />
      <div className="panel">
        <label>Категория: </label>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          {filterCategories.map(function (cat) {
            return <option key={cat} value={cat}>{cat}</option>
          })}
        </select>
      </div>
      <TaskStats total={total} active={activeCount} completed={completedCount} />
      <div className="panel">
        <button type="button" onClick={clearCompleted}>
          Удалить выполненные
        </button>
      </div>
      <TaskList tasks={visibleTasks} onToggle={toggleTask} />
    </div>
  )
}

export default App
