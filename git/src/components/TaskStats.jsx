function TaskStats({ total, active, completed }) {
  return (
    <div className="stats">
      <span>Всего: {total}</span>
      <span>Активных: {active}</span>
      <span>Выполненных: {completed}</span>
    </div>
  )
}

export default TaskStats
